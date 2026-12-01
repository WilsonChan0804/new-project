# LWK Viewer sync - talking to the viewer (as plugins/common/lwk_publish.py does).
require "net/http"
require "uri"
require "json"

module LWKViewerSync
  class PublishError < StandardError
    attr_reader :status
    def initialize(msg, status = 0)
      super(msg)
      @status = status
    end
  end

  class Client
    attr_accessor :token
    attr_reader :server

    def initialize(server, token = "", retries: 3, wait: 2.0, timeout: 600)
      s = server.to_s.strip.sub(%r{/+\z}, "")
      s = "https://" + s unless s.empty? || s =~ %r{\Ahttps?://}i
      @server, @token, @retries, @wait, @timeout = s, token.to_s, retries, wait, timeout
    end

    def login(email, passphrase)
      d = request(:post, "/api/login", nil, JSON.generate(name: email, passphrase: passphrase, long: true), "application/json")
      @token = d["token"].to_s
      raise PublishError.new("The server did not give a token") if @token.empty?
      d
    end

    def publish_model(project, path, source, name: "", company: "", discipline: "")
      q = { file: File.basename(path), source: source, name: name, company: company, discipline: discipline }
      request(:post, "/api/admin/projects/#{esc(project)}/publish-model", q, File.binread(path))
    end

    def publish_sheet(project, path, number, name: "", set: "")
      q = { file: File.basename(path), number: number, name: name, set: set }
      request(:post, "/api/admin/projects/#{esc(project)}/publish-sheet", q, File.binread(path))
    end

    def view_url(project)
      "#{@server}/model.html?project=#{esc(project)}"
    end

    private

    def esc(s)
      URI.encode_www_form_component(s.to_s).gsub("+", "%20")
    end

    def request(method, path, query, body, type = "application/octet-stream")
      uri = URI(@server + path + (query ? "?" + URI.encode_www_form(query) : ""))
      last = nil
      (0..@retries).each do |attempt|
        begin
          http = Net::HTTP.new(uri.host, uri.port)
          http.use_ssl = uri.scheme == "https"
          http.read_timeout = @timeout
          http.open_timeout = 30
          req = method == :get ? Net::HTTP::Get.new(uri) : Net::HTTP::Post.new(uri)
          req["X-Viewer-Token"] = @token unless @token.empty?
          req["User-Agent"] = "LWK-Viewer-Sync-SketchUp/2027-04-17"
          req["Accept"] = "application/json"
          if body
            req["Content-Type"] = type
            req.body = body
          end
          res = http.request(req)
          code = res.code.to_i
          data = begin
            JSON.parse(res.body.to_s.empty? ? "{}" : res.body)
          rescue JSON::ParserError
            { "detail" => res.body.to_s[0, 300] }
          end
          return data if code < 400
          err = PublishError.new((data["detail"] || "HTTP #{code}").to_s, code)
          raise err if code < 500 || attempt == @retries
          last = err
        rescue PublishError
          raise
        rescue StandardError => e
          last = PublishError.new("No connection to #{@server} (#{e.message})")
          raise last if attempt == @retries
        end
        sleep(@wait * (2**attempt))
      end
      raise last
    end
  end
end
