# LWK Viewer sync - a small glTF 2.0 binary (.glb) writer in plain Ruby.
# No SketchUp in here: collect.rb hands it meshes in metres, Y-up.
module LWKViewerSync
  class Glb
    Part = Struct.new(:name, :positions, :normals, :indices, :material)

    def initialize(generator = "LWK Viewer sync")
      @generator = generator
      @groups = {}          # node name => [Part]
      @materials = []       # [{name, rgba}]
      @mat_index = {}
    end

    # rgba: 0..1, sRGB as SketchUp shows it (stored linear, as glTF wants)
    def material(name, rgba)
      key = [name, rgba.map { |v| v.round(4) }]
      return @mat_index[key] if @mat_index.key?(key)
      @materials << { name: name, rgba: rgba }
      @mat_index[key] = @materials.length - 1
    end

    # positions / normals: flat [x, y, z, ...] floats; indices: flat triangles
    def add(group, name, positions, normals, indices, material)
      return if indices.empty?
      (@groups[group] ||= []) << Part.new(name, positions, normals, indices, material)
    end

    def empty?
      @groups.empty?
    end

    def count
      @groups.values.map(&:length).sum
    end

    def to_binary
      bin = "".b
      views, accessors, meshes, nodes = [], [], [], []
      push = lambda do |data, target|
        bin << "\0" * ((4 - bin.bytesize % 4) % 4)
        views << { buffer: 0, byteOffset: bin.bytesize, byteLength: data.bytesize, target: target }
        bin << data
        views.length - 1
      end
      tops = []
      @groups.each do |gname, parts|
        kids = []
        parts.each do |p|
          n = p.positions.length / 3
          mn = [0, 1, 2].map { |a| (0...n).map { |i| p.positions[i * 3 + a] }.min }
          mx = [0, 1, 2].map { |a| (0...n).map { |i| p.positions[i * 3 + a] }.max }
          pv = push.call(p.positions.pack("e*"), 34962)
          accessors << { bufferView: pv, componentType: 5126, count: n, type: "VEC3", min: mn, max: mx }
          attrs = { POSITION: accessors.length - 1 }
          if p.normals && p.normals.length == p.positions.length
            nv = push.call(p.normals.pack("e*"), 34962)
            accessors << { bufferView: nv, componentType: 5126, count: n, type: "VEC3" }
            attrs[:NORMAL] = accessors.length - 1
          end
          iv = push.call(p.indices.pack("V*"), 34963)
          accessors << { bufferView: iv, componentType: 5125, count: p.indices.length, type: "SCALAR" }
          meshes << { name: p.name, primitives: [{ attributes: attrs, indices: accessors.length - 1, material: p.material }] }
          nodes << { name: p.name, mesh: meshes.length - 1 }
          kids << nodes.length - 1
        end
        nodes << { name: gname, children: kids }
        tops << nodes.length - 1
      end
      bin << "\0" * ((4 - bin.bytesize % 4) % 4)
      mats = @materials.map do |m|
        r, g, b, a = m[:rgba]
        lin = [r, g, b].map { |c| c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055)**2.4 }
        h = { name: m[:name], pbrMetallicRoughness: { baseColorFactor: lin + [a], metallicFactor: 0.0, roughnessFactor: 0.7 },
              doubleSided: true }
        h[:alphaMode] = "BLEND" if a < 0.999
        h
      end
      mats << { name: "Default", pbrMetallicRoughness: { baseColorFactor: [0.8, 0.8, 0.8, 1.0], metallicFactor: 0.0 } } if mats.empty?
      json = { asset: { version: "2.0", generator: @generator }, scene: 0, scenes: [{ name: "Model", nodes: tops }],
               nodes: nodes, meshes: meshes, accessors: accessors, bufferViews: views, materials: mats,
               buffers: [{ byteLength: bin.bytesize }] }
      js = to_json(json).b
      js << " " * ((4 - js.bytesize % 4) % 4)
      total = 12 + 8 + js.bytesize + 8 + bin.bytesize
      ["glTF", 2, total].pack("a4VV") + [js.bytesize, "JSON"].pack("Va4") + js + [bin.bytesize, "BIN\0"].pack("Va4") + bin
    end

    # a JSON writer of our own: SketchUp's Ruby has 'json', plain tests too,
    # but floats must not come out as NaN or with a locale's comma
    def to_json(v)
      case v
      when Hash then "{" + v.map { |k, x| to_json(k.to_s) + ":" + to_json(x) }.join(",") + "}"
      when Array then "[" + v.map { |x| to_json(x) }.join(",") + "]"
      when String then '"' + v.gsub(/[\\"\u0000-\u001f]/) { |c| c == '"' ? '\\"' : c == "\\" ? "\\\\" : format("\\u%04x", c.ord) } + '"'
      when Float then v.finite? ? format("%.7g", v) : "0"
      when Integer then v.to_s
      when true then "true"
      when false then "false"
      when nil then "null"
      else to_json(v.to_s)
      end
    end
  end

  # A JPEG (a scene exported by SketchUp) as a one-page PDF, the picture
  # filling the page: the viewer's sheets are PDFs.
  module JpegPdf
    def self.size(jpg)
      i = 2
      while i < jpg.bytesize
        raise "not a JPEG" unless jpg.getbyte(i) == 0xFF
        marker = jpg.getbyte(i + 1)
        len = jpg.byteslice(i + 2, 2).unpack1("n")
        if [0xC0, 0xC1, 0xC2].include?(marker)
          h, w = jpg.byteslice(i + 5, 4).unpack("nn")
          return [w, h]
        end
        i += 2 + len
      end
      raise "no JPEG size found"
    end

    def self.make(jpg, title = "")
      jpg = jpg.b
      raise "not a JPEG" unless jpg.byteslice(0, 2) == "\xFF\xD8".b
      w, h = size(jpg)
      # an A3-ish page at the picture's proportions (points)
      pw = 1190.0
      ph = (pw * h / w).round(2)
      content = "q #{pw} 0 0 #{ph} 0 0 cm /Im0 Do Q".b
      objs = []
      objs << "<< /Type /Catalog /Pages 2 0 R >>"
      objs << "<< /Type /Pages /Kids [3 0 R] /Count 1 >>"
      objs << "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 #{pw} #{ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>"
      objs << ["<< /Type /XObject /Subtype /Image /Width #{w} /Height #{h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length #{jpg.bytesize} >>", jpg]
      objs << ["<< /Length #{content.bytesize} >>", content]
      t = title.to_s.gsub(/[()\\]/) { |c| "\\" + c }
      objs << "<< /Title (#{t}) /Producer (LWK Viewer sync) >>"
      out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n".b
      offs = []
      objs.each_with_index do |o, k|
        offs << out.bytesize
        out << "#{k + 1} 0 obj\n".b
        if o.is_a?(Array)
          out << o[0].b << "\nstream\n".b << o[1] << "\nendstream".b
        else
          out << o.b
        end
        out << "\nendobj\n".b
      end
      x = out.bytesize
      out << "xref\n0 #{objs.length + 1}\n0000000000 65535 f \n".b
      offs.each { |o| out << format("%010d 00000 n \n", o).b }
      out << "trailer\n<< /Size #{objs.length + 1} /Root 1 0 R /Info #{objs.length} 0 R >>\nstartxref\n#{x}\n%%EOF\n".b
      out
    end
  end

  # "FE-01 East elevation" -> ["FE-01", "East elevation"] (as lwk_publish.py)
  def self.split_sheet_name(title)
    t = title.to_s.gsub(/\s+/, " ").strip
    m = t.match(/\A([A-Za-z]{0,4}[-_ ]?\d[\w.\-\/]*)\s*[-:–]?\s+(.+)\z/)
    m ? [m[1], m[2]] : [t.empty? ? "Sheet" : t, t]
  end
end
