import AppKit

// swift scripts/render_telarana_source_infographics.swift <editorial.json> <ilustraciones> <salida> [Fxx]
// Las ilustraciones se pasan como F01.png, F02.png, etc.
struct Tile: Decodable {
    let title: String
    let period: String?
    let body: String
    let icon: String
}

struct Poster: Decodable {
    let code: String
    let file: String
    let tags: String
    let title: String
    let credit: String
    let accent: String
    let tint: String
    let thesis: String
    let section: String
    let keys: [Tile]
    let topics: [Tile]
    let reading: String
    let notes: [Tile]
    let footer: String
    let quoteCredit: String?
}

let page = NSSize(width: 1440, height: 2016)
let paper = pigment("FBF8EE")
let ink = pigment("172126")
let cream = pigment("F7F1E3")
let white = pigment("FFFEF9")
let lightRule = pigment("DED6C7")

func pigment(_ hex: String) -> NSColor {
    let value = UInt32(hex, radix: 16)!
    return NSColor(srgbRed: CGFloat((value >> 16) & 255) / 255,
                   green: CGFloat((value >> 8) & 255) / 255,
                   blue: CGFloat(value & 255) / 255, alpha: 1)
}

func rect(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat) -> NSRect {
    NSRect(x: x, y: y, width: w, height: h)
}

func panel(_ bounds: NSRect, _ fill: NSColor, radius: CGFloat = 0, stroke: NSColor? = nil) {
    let path = NSBezierPath(roundedRect: bounds, xRadius: radius, yRadius: radius)
    fill.setFill()
    path.fill()
    if let stroke {
        stroke.setStroke()
        path.lineWidth = 1.5
        path.stroke()
    }
}

@discardableResult
func type(_ string: String, _ bounds: NSRect, _ size: CGFloat, _ color: NSColor = ink,
          face: String = "Georgia", align: NSTextAlignment = .left, spacing: CGFloat = 4,
          centerVertically: Bool = false) -> CGFloat {
    let font = NSFont(name: face, size: size) ?? NSFont.systemFont(ofSize: size)
    let paragraph = NSMutableParagraphStyle()
    paragraph.alignment = align
    paragraph.lineSpacing = spacing
    paragraph.lineBreakMode = .byWordWrapping
    let text = NSAttributedString(string: string, attributes: [
        .font: font, .foregroundColor: color, .paragraphStyle: paragraph
    ])
    let options: NSString.DrawingOptions = [.usesLineFragmentOrigin, .usesFontLeading]
    let measured = ceil(text.boundingRect(with: NSSize(width: bounds.width, height: 10000), options: options).height)
    precondition(measured <= bounds.height + 1,
                 "Texto fuera de caja (\(measured) > \(bounds.height)): \(string)")
    var box = bounds
    if centerVertically { box.origin.y += max(0, (bounds.height - measured) / 2) }
    text.draw(with: box, options: options)
    return measured
}

func symbol(_ name: String, _ frame: NSRect, _ fill: NSColor) {
    guard let image = NSImage(systemSymbolName: name, accessibilityDescription: nil)?
        .withSymbolConfiguration(.init(pointSize: frame.height, weight: .semibold)) else {
        fatalError("Símbolo no disponible: \(name)")
    }
    let layer = NSImage(size: image.size, flipped: true) { bounds in
        image.draw(in: bounds)
        fill.set()
        bounds.fill(using: .sourceIn)
        return true
    }
    let scale = min(frame.width / image.size.width, frame.height / image.size.height)
    let width = image.size.width * scale
    let height = image.size.height * scale
    layer.draw(in: rect(frame.midX - width / 2, frame.midY - height / 2, width, height),
               from: .zero, operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)
}

func heading(_ name: String, _ y: CGFloat, _ icon: String, _ accent: NSColor) {
    panel(rect(50, y, 56, 56), accent, radius: 28)
    symbol(icon, rect(64, y + 14, 28, 28), white)
    let font = NSFont(name: "Georgia Bold", size: 44)!
    let labelWidth = min(1120, (name as NSString).size(withAttributes: [.font: font]).width + 144)
    type(name, rect(124, y + 1, 1200, 62), 44, face: "Georgia Bold")
    panel(rect(labelWidth, y + 29, 1390 - labelWidth, 2), accent.withAlphaComponent(0.55))
}

func header(_ item: Poster, _ illustration: NSImage, _ accent: NSColor) {
    let artFrame = rect(0, 0, page.width, 426)
    NSGraphicsContext.saveGraphicsState()
    NSBezierPath(rect: artFrame).addClip()
    // Ajuste de la cabecera ilustrada al área panorámica del cartel.
    let ratio = max(artFrame.width / illustration.size.width, artFrame.height / illustration.size.height)
    let width = illustration.size.width * ratio
    let height = illustration.size.height * ratio
    illustration.draw(in: rect((artFrame.width - width) / 2, (artFrame.height - height) / 2, width, height),
                      from: .zero, operation: .sourceOver, fraction: 1, respectFlipped: true,
                      hints: [.interpolation: NSImageInterpolation.high])
    NSGraphicsContext.restoreGraphicsState()

    let veil = NSGradient(colorsAndLocations:
        (paper.withAlphaComponent(0),0), (paper.withAlphaComponent(0.98),0.17),
        (paper.withAlphaComponent(0.98),0.83), (paper.withAlphaComponent(0),1))!
    veil.draw(in: rect(340, 0, 760, 426), angle: 0)
    panel(rect(546, 36, 348, 44), accent, radius: 22)
    type(item.tags, rect(548, 37, 344, 44), 21, white, face: "Arial Bold",
         align: .center, spacing: 0, centerVertically: true)
    type(item.title, rect(378, 104, 684, 217), 62, ink, face: "Georgia Bold",
         align: .center, spacing: -1, centerVertically: true)
    type(item.credit, rect(403, 319, 634, 69), 27, accent, face: "Georgia Italic",
         align: .center, spacing: 2, centerVertically: true)
    panel(rect(0, 423, page.width, 3), accent)
}

func keyGrid(_ item: Poster, _ accent: NSColor, _ tint: NSColor) {
    let cardWidth: CGFloat = 436
    let cardHeight: CGFloat = 211
    for (index, key) in item.keys.enumerated() {
        let x = 50 + CGFloat(index % 3) * 452
        let y = 732 + CGFloat(index / 3) * 224
        panel(rect(x, y, cardWidth, cardHeight), index % 2 == 0 ? white : cream, radius: 20, stroke: lightRule)
        panel(rect(x + 22, y + 23, 35, 35), accent, radius: 17.5)
        type(String(index + 1), rect(x + 22, y + 23, 35, 35), 19, white, face: "Arial Bold",
             align: .center, spacing: 0, centerVertically: true)
        symbol(key.icon, rect(x + 362, y + 25, 50, 50), accent)
        type(key.title, rect(x + 70, y + 20, 282, 66), 28, ink, face: "Georgia Bold", spacing: 0)
        type(key.body, rect(x + 23, y + 91, 389, 104), 25, ink, spacing: 1)
    }

    heading("Temas principales", 1202, "square.stack.3d.up", accent)
    for (index, topic) in item.topics.enumerated() {
        let x = 50 + CGFloat(index % 4) * 339
        let y = 1273 + CGFloat(index / 4) * 72
        panel(rect(x, y, 323, 62), tint, radius: 13)
        symbol(topic.icon, rect(x + 18, y + 16, 29, 29), accent)
        type(topic.title, rect(x + 57, y + 2, 254, 58), 23, accent, face: "Arial Bold",
             spacing: 0, centerVertically: true)
    }
}

// En las cronologías la fecha y el caso comparten cabecera. La segunda
// columna de la retícula permite contar la consecuencia junto a cada hecho.
func chronology(_ keys: [Tile], _ accent: NSColor, _ tint: NSColor) {
    for (index, key) in keys.enumerated() {
        let row = index / 2
        let x = 50 + CGFloat(index % 2) * 678
        let y = 728 + CGFloat(row) * 234
        let fill = (row + index) % 2 == 0 ? white : cream
        panel(rect(x, y, 662, 220), fill, radius: 20, stroke: lightRule)
        symbol(key.icon, rect(x + 24, y + 20, 35, 35), accent)
        type(key.title, rect(x + 74, y + 16, 402, 44), 30, ink,
             face: "Georgia Bold", spacing: 0, centerVertically: true)
        panel(rect(x + 489, y + 18, 150, 40), tint, radius: 12)
        type(key.period!, rect(x + 490, y + 18, 148, 40), 23, accent,
             face: "Arial Bold", align: .center, spacing: 0, centerVertically: true)
        type(key.body, rect(x + 24, y + 71, 614, 135), 26, ink, spacing: 2)
    }
}

func compose(_ item: Poster, _ art: NSImage) -> NSImage {
    let accent = pigment(item.accent)
    let tint = pigment(item.tint)
    return NSImage(size: page, flipped: true) { canvas in
        panel(canvas, paper)
        header(item, art, accent)

        panel(rect(50, 455, 1340, 166), tint, radius: 24)
        panel(rect(50, 455, 235, 166), accent, radius: 24)
        panel(rect(245, 455, 40, 166), accent)
        symbol("lightbulb.max", rect(142, 478, 50, 47), white)
        type("Idea central", rect(65, 532, 205, 47), 31, white, face: "Georgia Bold", align: .center)
        type(item.thesis, rect(317, 465, 1040, 145), 34, centerVertically: true)

        heading(item.section, 655, item.topics.isEmpty ? "clock" : "key", accent)
        if item.topics.isEmpty {
            chronology(item.keys, accent, tint)
        } else {
            keyGrid(item, accent, tint)
        }

        heading(item.reading, 1440, "text.magnifyingglass", accent)
        for (index, note) in item.notes.enumerated() {
            let x = 50 + CGFloat(index) * 677
            let y: CGFloat = 1515
            panel(rect(x, y, 663, 238), index == 0 ? cream : tint, radius: 20, stroke: lightRule)
            symbol(note.icon, rect(x + 28, y + 27, 38, 38), accent)
            type(note.title, rect(x + 83, y + 27, 550, 54), 31, accent, face: "Georgia Bold")
            type(note.body, rect(x + 28, y + 92, 610, 130), 28, spacing: 3)
        }

        panel(rect(50, 1786, 1340, 136), accent, radius: 21)
        if let credit = item.quoteCredit {
            type(item.footer, rect(72, 1795, 1296, 70), 39, white, face: "Georgia Italic",
                 align: .center, spacing: 0, centerVertically: true)
            type(credit, rect(72, 1866, 1296, 37), 23, tint, face: "Arial Bold",
                 align: .center, spacing: 0, centerVertically: true)
        } else {
            symbol("scope", rect(77, 1830, 50, 50), white)
            type(item.footer, rect(151, 1793, 1198, 118), 31, white, face: "Georgia Italic", centerVertically: true)
        }
        panel(rect(50, 1964, 420, 1.5), accent.withAlphaComponent(0.55))
        panel(rect(970, 1964, 420, 1.5), accent.withAlphaComponent(0.55))
        type("IDEA LAB  ·  LA TELARAÑA", rect(470, 1941, 500, 48), 22, accent,
             face: "Arial Bold", align: .center, centerVertically: true)
        return true
    }
}

let arguments = CommandLine.arguments
precondition((4...5).contains(arguments.count),
             "Uso: swift render_telarana_source_infographics.swift <editorial.json> <ilustraciones> <salida> [Fxx]")
let editorial = try JSONDecoder().decode([Poster].self, from: Data(contentsOf: URL(fileURLWithPath: arguments[1])))
let posters = arguments.count == 5 ? editorial.filter { "F" + $0.code == arguments[4] } : editorial
precondition(!posters.isEmpty, "El guion no contiene la fuente solicitada")
let illustrations = URL(fileURLWithPath: arguments[2], isDirectory: true)
let output = URL(fileURLWithPath: arguments[3], isDirectory: true)
for poster in posters {
    precondition(poster.keys.count == 6 && poster.notes.count == 2)
    precondition(poster.topics.isEmpty
        ? poster.keys.allSatisfy { !($0.period ?? "").isEmpty }
        : poster.topics.count == 8)
    guard let art = NSImage(contentsOf: illustrations.appendingPathComponent("F" + poster.code + ".png")) else {
        fatalError("Ilustración ausente para F" + poster.code)
    }
    let image = compose(poster, art)
    guard let tiff = image.tiffRepresentation, let bitmap = NSBitmapImageRep(data: tiff),
          let png = bitmap.representation(using: .png, properties: [:]) else {
        fatalError("No se pudo renderizar " + poster.file)
    }
    try png.write(to: output.appendingPathComponent(poster.file), options: .atomic)
    print("F\(poster.code) \(bitmap.pixelsWide) × \(bitmap.pixelsHigh) \(poster.file)")
}
