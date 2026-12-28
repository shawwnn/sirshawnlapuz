import AppKit

// Run from the repository root on macOS after editing public/brand/sl.svg.
let source = URL(fileURLWithPath: "public/brand/sl.svg")
guard let image = NSImage(contentsOf: source) else { fatalError("Unable to read SVG") }
for size in [16, 32, 180, 192, 512] {
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: size, pixelsHigh: size, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  rep.size = NSSize(width: size, height: size)
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  NSGraphicsContext.current?.imageInterpolation = .high
  image.draw(in: NSRect(x: 0, y: 0, width: size, height: size))
  NSGraphicsContext.restoreGraphicsState()
  let data = rep.representation(using: .png, properties: [:])!
  try data.write(to: URL(fileURLWithPath: "public/brand").appendingPathComponent("sl-\(size).png"))
  if size == 180 {
    try data.write(to: URL(fileURLWithPath: "public/apple-touch-icon.png"))
  }
  if size == 512 {
    try data.write(to: URL(fileURLWithPath: "public/brand/sl-maskable-512.png"))
  }
}
