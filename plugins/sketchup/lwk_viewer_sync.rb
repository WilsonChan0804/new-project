# LWK Viewer sync for SketchUp 2023 and later: publishes the model to the
# LWK Viewer's 3D page as a review model (glTF), and its scenes as sheets.
require "sketchup.rb"
require "extensions.rb"

module LWKViewerSync
  unless file_loaded?(__FILE__)
    ex = SketchupExtension.new("LWK Viewer sync", "lwk_viewer_sync/main")
    ex.description = "Publish this model to the LWK Viewer (3D review model, scenes as PDF sheets)."
    ex.version = "2027.04.17"
    ex.creator = "LWK + Partners"
    ex.copyright = "LWK + Partners"
    Sketchup.register_extension(ex, true)
    file_loaded(__FILE__)
  end
end
