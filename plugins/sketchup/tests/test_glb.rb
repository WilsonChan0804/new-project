# The SketchUp extension's own parts, run under plain Ruby with stand-in
# SketchUp classes:   ruby plugins/sketchup/tests/test_glb.rb [out.glb] [scene.jpg]
require "minitest/autorun"
require "json"
require_relative "../lwk_viewer_sync/glb"
require_relative "../lwk_viewer_sync/collect"

F = LWKViewerSync::Fake
C = LWKViewerSync::Collect

def read_glb(bin)
  magic, ver, total = bin.unpack("a4VV")
  jl, jt = bin.byteslice(12, 8).unpack("Va4")
  js = JSON.parse(bin.byteslice(20, jl))
  bl, bt = bin.byteslice(20 + jl, 8).unpack("Va4")
  [magic, ver, total, jt, bt, js, bin.byteslice(28 + jl, bl)]
end

def floats(js, bin, acc)
  a = js["accessors"][acc]
  v = js["bufferViews"][a["bufferView"]]
  bin.byteslice(v["byteOffset"], v["byteLength"]).unpack("e*")
end

def ints(js, bin, acc)
  a = js["accessors"][acc]
  v = js["bufferViews"][a["bufferView"]]
  bin.byteslice(v["byteOffset"], v["byteLength"]).unpack("V*")
end

# a 1 m (39.37 in) square panel in the XZ plane (a facade), facing -Y
def panel(x0, mat = nil, layer = nil)
  i = 1 / 0.0254
  F::Face.new([[x0 * i, 0, 0], [(x0 + 1) * i, 0, 0], [(x0 + 1) * i, 0, i], [x0 * i, 0, i]], [0, -1, 0], mat, layer)
end

class TestGlb < Minitest::Test
  def model
    glass = F::Material.new("Glass", F::Color.new(140, 190, 215), 0.4)
    alu = F::Material.new("Aluminium", F::Color.new(60, 64, 70), 1.0)
    facade = F::Layer.new("Facade", true)
    off = F::Layer.new("Hidden tag", false)
    bay = F::Definition.new("Bay#2", F::Entities.new([panel(0, glass), panel(1, alu)]))
    # the bay twice, the second mirrored (x -> -x): its triangles must turn round
    i1 = F::Instance.new(bay, F::Tr.move(0, 0, 0))
    i2 = F::Instance.new(bay, F::Tr.move(-1 / 0.0254, 0, 0) * F::Tr.scale(-1, 1, 1))
    tower = F::Group.new("Tower", [i1, i2], F::Tr.move(0, 0, 10 / 0.0254), nil, facade)
    hid = panel(5); hid.hidden = true
    F::Model.new(F::Entities.new([tower, panel(3), hid, panel(4, nil, off)]))
  end

  def test_model_to_glb
    g = C.model_to_glb(model)
    bin = g.to_binary
    magic, ver, total, jt, bt, js, data = read_glb(bin)
    assert_equal ["glTF", 2, bin.bytesize, "JSON", "BIN\0"], [magic, ver, total, jt, bt]
    assert_equal 0, bin.bytesize % 4
    # categories: the tag of the outer group, then loose geometry under "Model"
    tops = js["scenes"][0]["nodes"].map { |n| js["nodes"][n]["name"] }
    assert_equal ["Facade", "Model"], tops
    names = js["meshes"].map { |m| m["name"] }
    assert_equal ["Tower · Glass", "Tower · Aluminium", "Loose geometry"], names
    # the hidden face and the face on a hidden tag are left out: 3 parts, 5 panels
    tri = js["meshes"].map { |m| js["accessors"][m["primitives"][0]["indices"]]["count"] / 3 }
    assert_equal [4, 4, 2], tri
    # glass: see-through, its colour linear
    m0 = js["materials"][js["meshes"][0]["primitives"][0]["material"]]
    assert_equal "BLEND", m0["alphaMode"]
    assert_in_delta 0.4, m0["pbrMetallicRoughness"]["baseColorFactor"][3], 1e-6
    assert_in_delta (140 / 255.0 + 0.055) / 1.055, m0["pbrMetallicRoughness"]["baseColorFactor"][0]**(1 / 2.4), 1e-4
    # metres, Y-up: the tower's panels 10 m up, 1 m high; the mirrored copy at x -2 .. -1
    p = floats(js, data, js["meshes"][0]["primitives"][0]["attributes"]["POSITION"])
    ys = p.each_slice(3).map { |v| v[1] }
    xs = p.each_slice(3).map { |v| v[0] }
    assert_in_delta 10.0, ys.min, 1e-5
    assert_in_delta 11.0, ys.max, 1e-5
    assert_in_delta(-2.0, xs.min, 1e-5)
    assert_in_delta 1.0, xs.max, 1e-5
    acc = js["accessors"][js["meshes"][0]["primitives"][0]["attributes"]["POSITION"]]
    assert_in_delta 10.0, acc["min"][1], 1e-5
    # every triangle of the glass faces the same way (-Y in SketchUp = +Z here), the mirrored copy turned round
    ix = ints(js, data, js["meshes"][0]["primitives"][0]["indices"])
    ix.each_slice(3) do |a, b, c|
      pa, pb, pc = [a, b, c].map { |k| p[k * 3, 3] }
      u = pb.zip(pa).map { |q, r| q - r }
      v = pc.zip(pa).map { |q, r| q - r }
      nz = u[0] * v[1] - u[1] * v[0]
      assert nz > 0, "a triangle facing away"
    end
    # normals: unit length, along +Z (SketchUp's -Y)
    nrm = floats(js, data, js["meshes"][0]["primitives"][0]["attributes"]["NORMAL"])
    nrm.each_slice(3) { |n| assert_in_delta 1.0, n[2].abs, 1e-6 }
    File.binwrite(ARGV[0], bin) if ARGV[0]
  end

  def test_selection_only
    m = model
    g = C.model_to_glb(m, [m.entities.to_a[1]])
    assert_equal 1, g.count
  end

  def test_sheet_names_and_json
    assert_equal ["FE-01", "East elevation"], LWKViewerSync.split_sheet_name("FE-01 East elevation")
    assert_equal ["Scene 3", "Scene 3"], LWKViewerSync.split_sheet_name("Scene 3")
    g = LWKViewerSync::Glb.new
    assert_equal '{"a":"x\"y\\\\z\u000a","b":[1,0.5,null,true]}', g.to_json({ a: "x\"y\\z\n", b: [1, 0.5, nil, true] })
    assert_equal "0", g.to_json(Float::NAN)
  end

  def test_jpeg_pdf
    jpg = ARGV[1] && File.exist?(ARGV[1]) ? File.binread(ARGV[1]) : nil
    skip "no JPEG given" unless jpg
    w, h = LWKViewerSync::JpegPdf.size(jpg)
    pdf = LWKViewerSync::JpegPdf.make(jpg, "Scene (1)")
    assert pdf.start_with?("%PDF-1.4")
    assert_includes pdf, "/Width #{w} /Height #{h}"
    x = pdf[/startxref\n(\d+)/, 1].to_i
    assert_equal "xref", pdf.byteslice(x, 4)
    File.binwrite(ARGV[1].sub(/\.jpg\z/, ".pdf"), pdf)
    assert_raises(RuntimeError) { LWKViewerSync::JpegPdf.make("not a jpeg") }
  end
end
