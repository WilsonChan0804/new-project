# LWK Viewer sync - Extensions > LWK Viewer > Sign in / Publish.
require "sketchup.rb"
require "tmpdir"
require_relative "glb"
require_relative "collect"
require_relative "client"

module LWKViewerSync
  PREF = "LWKViewerSync"
  DOC_KEY = "lwk_viewer"

  def self.pref(k, d = "")
    Sketchup.read_default(PREF, k, d).to_s
  end

  def self.set_pref(k, v)
    Sketchup.write_default(PREF, k, v.to_s)
  end

  def self.sign_in
    html = <<~HTML
      <html><head><meta charset="utf-8"><style>
        body{font:13px system-ui,sans-serif;margin:14px} label{display:block;margin:8px 0 2px}
        input{width:100%;padding:5px;box-sizing:border-box} .b{margin-top:14px;text-align:right}
        button{padding:5px 14px;margin-left:6px} #e{color:#b42318;margin-top:8px}
      </style></head><body>
        <label>Viewer address</label><input id="s" value="#{esc(pref('server'))}">
        <label>Email</label><input id="m" value="#{esc(pref('email'))}">
        <label>Passphrase</label><input id="p" type="password">
        <label>Project (its short name)</label><input id="j" value="#{esc(pref('project'))}">
        <div id="e"></div>
        <div class="b"><button onclick="sketchup.cancel()">Cancel</button>
          <button onclick="sketchup.go(s.value, m.value, p.value, j.value)">Sign in</button></div>
        <script>document.getElementById(document.getElementById('m').value ? 'p' : 's').focus();
          addEventListener('keydown', function (e) { if (e.key === 'Enter') sketchup.go(s.value, m.value, p.value, j.value); });</script>
      </body></html>
    HTML
    dlg = UI::HtmlDialog.new(dialog_title: "LWK Viewer - sign in", width: 380, height: 360, resizable: false,
                             style: UI::HtmlDialog::STYLE_DIALOG)
    dlg.set_html(html)
    dlg.add_action_callback("cancel") { dlg.close }
    dlg.add_action_callback("go") do |_, server, email, pw, project|
      c = Client.new(server)
      begin
        d = c.login(email.strip, pw)
        set_pref("server", c.server)
        set_pref("email", email.strip)
        set_pref("token", c.token)
        set_pref("project", project.strip) unless project.strip.empty?
        dlg.close
        UI.messagebox("Signed in as #{d['name'] || email} on #{c.server}.")
      rescue PublishError => e
        dlg.execute_script("document.getElementById('e').textContent = #{e.message.to_s.inspect}")
      end
    end
    dlg.show
  end

  def self.esc(s)
    s.to_s.gsub("&", "&amp;").gsub('"', "&quot;").gsub("<", "&lt;")
  end

  def self.publish
    model = Sketchup.active_model
    token, server = pref("token"), pref("server")
    if token.empty? || server.empty?
      UI.messagebox("Sign in first: Extensions > LWK Viewer > Sign in.")
      return
    end
    if model.path.to_s.empty?
      UI.messagebox("Save the model first: its file name names it in the viewer.")
      return
    end
    pages = model.pages.to_a
    prompts = ["Viewer project", "What to publish", "Scenes as PDF sheets"]
    defaults = [model.get_attribute(DOC_KEY, "project", pref("project")), "Everything visible", pages.empty? ? "No" : "No"]
    lists = ["", "Everything visible|Only the selection", pages.empty? ? "No" : "No|All scenes"]
    res = UI.inputbox(prompts, defaults, lists, "LWK Viewer - publish")
    return unless res
    project, what, scenes = res
    project = project.to_s.strip
    return if project.empty?
    model.set_attribute(DOC_KEY, "project", project)
    set_pref("project", project)
    file = File.basename(model.path)
    stem = File.basename(model.path, ".*")
    source = "SketchUp: #{file}"
    sel = what.start_with?("Only") ? model.selection.to_a : nil
    if sel && sel.empty?
      UI.messagebox("Nothing is selected.")
      return
    end
    Sketchup.status_text = "LWK Viewer: reading the model ..."
    glb = Collect.model_to_glb(model, sel, "LWK Viewer sync for SketchUp #{Sketchup.version}")
    if glb.empty?
      UI.messagebox("Nothing to publish: no visible faces.")
      return
    end
    dir = Dir.mktmpdir("lwk-")
    out = File.join(dir, stem + ".glb")
    File.binwrite(out, glb.to_binary)
    c = Client.new(server, token)
    Sketchup.status_text = format("LWK Viewer: uploading %s (%.1f MB) ...", File.basename(out), File.size(out) / 1048576.0)
    d = c.publish_model(project, out, source, name: stem, company: "LWK")
    lines = ["#{stem}: #{d['updated'] ? 'updated' : 'added'} (#{glb.count} parts, version #{d.dig('ref', 'version') || 1})."]
    if scenes == "All scenes"
      view = model.active_view
      was = model.pages.selected_page
      pages.each do |pg|
        num, name = LWKViewerSync.split_sheet_name(pg.name)
        model.pages.selected_page = pg
        jpg = File.join(dir, "scene.jpg")
        view.write_image(filename: jpg, width: 3508, height: (3508.0 * view.vpheight / view.vpwidth).round,
                         antialias: true, compression: 0.9, transparent: false)
        pdf = File.join(dir, num.gsub(/[\\\/:*?"<>|]/, "-") + ".pdf")
        File.binwrite(pdf, JpegPdf.make(File.binread(jpg), pg.name))
        r = c.publish_sheet(project, pdf, num, name: name, set: source)
        lines << "Sheet #{num}: #{r['status']}."
      end
      model.pages.selected_page = was if was
    end
    Sketchup.status_text = ""
    if UI.messagebox("Published to #{project}.\n\n" + lines.join("\n") + "\n\nOpen it in the viewer?", MB_YESNO) == IDYES
      UI.openURL(c.view_url(project))
    end
  rescue PublishError => e
    Sketchup.status_text = ""
    hint = [401, 403].include?(e.status) ? "\n\nSign in again, or ask a project admin to make you Publisher on #{project}." : ""
    UI.messagebox("Not published: #{e.message}#{hint}")
  end

  unless file_loaded?(__FILE__)
    m = UI.menu("Extensions").add_submenu("LWK Viewer")
    m.add_item("Sign in ...") { sign_in }
    m.add_item("Publish to the viewer ...") { publish }
    file_loaded(__FILE__)
  end
end
