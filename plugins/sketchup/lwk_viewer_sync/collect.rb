# LWK Viewer sync - the SketchUp model as meshes for glb.rb.
# Inches and Z-up in SketchUp; metres and Y-up in glTF.
module LWKViewerSync
  module Collect
    INCH = 0.0254

    # model: Sketchup.active_model (or a stand-in with #entities);
    # selection: entities to take instead of everything, or nil.
    # -> Glb, ready to write
    def self.model_to_glb(model, selection = nil, generator = "LWK Viewer sync for SketchUp")
      glb = Glb.new(generator)
      acc = {}   # [category, element name, material key] => {pos:, nrm:, idx:, mat:}
      top = selection && !selection.to_a.empty? ? selection.to_a : model.entities.to_a
      walk(top, nil, nil, nil, nil, acc, glb)
      acc.each do |(cat, name, _), b|
        glb.add(cat, name, b[:pos], b[:nrm], b[:idx], b[:mat])
      end
      glb
    end

    def self.visible?(e)
      return false if e.respond_to?(:hidden?) && e.hidden?
      l = e.respond_to?(:layer) ? e.layer : nil
      return false if l && l.respond_to?(:visible?) && !l.visible?
      true
    end

    def self.tag_name(e)
      l = e.respond_to?(:layer) ? e.layer : nil
      n = l ? l.name.to_s : ""
      ["", "Layer0", "Untagged"].include?(n) ? nil : n
    end

    def self.instance_name(e)
      n = e.name.to_s
      return n unless n.empty?
      d = e.respond_to?(:definition) ? e.definition : nil
      d && !d.name.to_s.empty? ? d.name.to_s.sub(/#\d+\z/, "") : "Group"
    end

    # tr: the transformation to the model (nil: none); cat / el: the
    # category (the outer tag or group) and element (the outer group) names;
    # mat: the material painted on an outer group
    def self.walk(ents, tr, cat, el, mat, acc, glb)
      ents.each do |e|
        next unless visible?(e)
        if e.is_a?(face_class)
          face(e, tr, cat || tag_name(e) || "Model", el || "Loose geometry", mat, acc, glb)
        elsif e.is_a?(group_class) || e.is_a?(instance_class)
          t2 = tr ? tr * e.transformation : e.transformation
          name = instance_name(e)
          walk(e.definition.entities.to_a, t2, cat || tag_name(e) || name, el || name, e.material || mat, acc, glb)
        end
      end
    end

    def self.face_class
      defined?(::Sketchup::Face) ? ::Sketchup::Face : Fake::Face
    end

    def self.group_class
      defined?(::Sketchup::Group) ? ::Sketchup::Group : Fake::Group
    end

    def self.instance_class
      defined?(::Sketchup::ComponentInstance) ? ::Sketchup::ComponentInstance : Fake::Instance
    end

    def self.colour_of(m)
      return ["Default", [0.82, 0.82, 0.82, 1.0]] unless m
      c = m.color
      a = m.respond_to?(:alpha) ? m.alpha.to_f : 1.0
      [m.respond_to?(:display_name) ? m.display_name : m.name.to_s, [c.red / 255.0, c.green / 255.0, c.blue / 255.0, a]]
    end

    def self.face(f, tr, cat, el, inherited, acc, glb)
      m = f.material || f.back_material || inherited
      mname, rgba = colour_of(m)
      mi = glb.material(mname, rgba)
      b = (acc[[cat, el + (mname == "Default" ? "" : " · " + mname), mi]] ||= { pos: [], nrm: [], idx: [], mat: mi })
      mesh = f.mesh(5)          # points and normals
      flip = tr && det(tr) < 0
      base = b[:pos].length / 3
      n = mesh.count_points
      (1..n).each do |i|
        p = mesh.point_at(i)
        p = tr * p if tr                       # Geom::Transformation * Point3d
        b[:pos].push(p.x.to_f * INCH, p.z.to_f * INCH, -p.y.to_f * INCH)
        v = mesh.normal_at(i)
        v = tr * v if tr                       # ... * Vector3d: turned, not moved
        l = Math.sqrt(v.x.to_f**2 + v.y.to_f**2 + v.z.to_f**2)
        l = 1.0 if l < 1e-12
        b[:nrm].push(v.x.to_f / l, v.z.to_f / l, -v.y.to_f / l)
      end
      mesh.polygons.each do |poly|
        ix = poly.map { |k| k.abs - 1 + base }
        (1...(ix.length - 1)).each do |k|
          tri = [ix[0], ix[k], ix[k + 1]]
          tri = [tri[0], tri[2], tri[1]] if flip
          b[:idx].concat(tri)
        end
      end
    end

    def self.det(tr)
      a = tr.to_a        # 16 numbers, column by column
      a[0] * (a[5] * a[10] - a[9] * a[6]) - a[4] * (a[1] * a[10] - a[9] * a[2]) + a[8] * (a[1] * a[6] - a[5] * a[2])
    end
  end

  # Stand-ins with the bits of the SketchUp API used above, for the tests
  # (tests/test_glb.rb) - never used inside SketchUp.
  module Fake
    V = Struct.new(:x, :y, :z)
    class Tr
      attr_reader :m
      def initialize(m = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) @m = m end
      def self.move(x, y, z) new([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]) end
      def self.scale(sx, sy, sz) new([sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, 0, 0, 0, 1]) end
      def to_a() @m end
      def *(o)
        if o.is_a?(Tr)
          a, b = @m, o.m
          Tr.new((0...16).map { |k| c, r = k.divmod(4); (0...4).sum { |i| a[i * 4 + r] * b[c * 4 + i] } })
        elsif o.is_a?(FakePoint)
          V.new(@m[0] * o.x + @m[4] * o.y + @m[8] * o.z + @m[12], @m[1] * o.x + @m[5] * o.y + @m[9] * o.z + @m[13],
                @m[2] * o.x + @m[6] * o.y + @m[10] * o.z + @m[14])
        else
          V.new(@m[0] * o.x + @m[4] * o.y + @m[8] * o.z, @m[1] * o.x + @m[5] * o.y + @m[9] * o.z, @m[2] * o.x + @m[6] * o.y + @m[10] * o.z)
        end
      end
    end
    class FakePoint < Struct.new(:x, :y, :z); end
    Color = Struct.new(:red, :green, :blue)
    Material = Struct.new(:name, :color, :alpha)
    Layer = Struct.new(:name, :visible) do
      def visible?() visible end
    end
    class Mesh
      def initialize(pts, nrm, polys) @pts, @nrm, @polys = pts, nrm, polys end
      def count_points() @pts.length end
      def point_at(i) FakePoint.new(*@pts[i - 1]) end
      def normal_at(i) V.new(*@nrm[i - 1]) end
      def polygons() @polys end
    end
    class Face
      attr_accessor :material, :back_material, :layer, :hidden
      def initialize(pts, normal, material = nil, layer = nil)
        @pts, @normal, @material, @layer = pts, normal, material, layer
        @back_material, @hidden = nil, false
      end
      def hidden?() @hidden end
      # a convex polygon, as SketchUp gives it (1-based, negative: a hidden edge)
      def mesh(_flags)
        n = @pts.length
        Mesh.new(@pts, [@normal] * n, (1...(n - 1)).map { |k| [1, -(k + 1), k + 2] })
      end
    end
    class Entities
      def initialize(a) @a = a end
      def to_a() @a end
      def each(&b) @a.each(&b) end
    end
    Definition = Struct.new(:name, :entities)
    class Group
      attr_accessor :name, :definition, :transformation, :material, :layer, :hidden
      def initialize(name, ents, tr = Tr.new, material = nil, layer = nil)
        @name, @definition, @transformation, @material, @layer, @hidden = name, Definition.new(name, Entities.new(ents)), tr, material, layer, false
      end
      def hidden?() @hidden end
    end
    class Instance < Group
      def initialize(defn, tr = Tr.new, material = nil, layer = nil)
        @name, @definition, @transformation, @material, @layer, @hidden = "", defn, tr, material, layer, false
      end
    end
    Model = Struct.new(:entities)
  end
end
