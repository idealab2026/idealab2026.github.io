import AppKit
import ImageIO
import UniformTypeIdentifiers

// swift scripts/render_telarana_source_infographics.swift <editorial.json> <ilustraciones> <salida> [Fxx]
// Las ilustraciones se pasan como F01.png, F02.png, etc.
struct Tile: Decodable {
    let title: String
    let period: String?
    let body: String
    let icon: String
}

struct Chapter: Decodable {
    struct Block: Decodable {
        let start: String
        let end: String
        let title: String
        let body: String
        let icon: String
    }
    let heading: String
    let icon: String
    let blocks: [Block]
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
    let orientation: String?
    let locatorLabel: String?
    let outline: [Chapter]?
    let section: String?
    let keys: [Tile]?
    let topics: [Tile]?
    let reading: String?
    let notes: [Tile]?
    let footer: String?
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

// La firma va sobre el dibujo y queda en los píxeles del PNG descargado.
let handle = "@IdeaLabES"

func watermark(_ width: CGFloat) {
    let frame = rect(width - 248, 24, 224, 56)
    panel(frame, ink.withAlphaComponent(0.66), radius: 14)
    type(handle, frame, 32, white.withAlphaComponent(0.88), face: "Arial Bold",
         align: .center, spacing: 0, centerVertically: true)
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
    watermark(page.width)
}

func keyGrid(_ keys: [Tile], _ topics: [Tile], _ accent: NSColor, _ tint: NSColor) {
    let cardWidth: CGFloat = 436
    let cardHeight: CGFloat = 211
    for (index, key) in keys.enumerated() {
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
    for (index, topic) in topics.enumerated() {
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

// Mismos capítulos y localizadores en una composición apaisada.
// El número de columnas responde al contenido de cada fila.
func widePoster(_ item: Poster, _ groups: [Chapter], _ art: NSImage) -> NSImage {
    let accent = pigment(item.accent)
    let tint = pigment(item.tint)
    let width: CGFloat = 2560
    let rowCount = groups.reduce(0) { $0 + ($1.blocks.count + 4) / 5 }
    let h = max(1600, 544 + 96 * groups.count + 432 * rowCount)
    precondition(h < Int(width), "Demasiados tramos para una sola lámina apaisada. Usar la versión vertical.")
    let cellHeight = (CGFloat(h - 544 - 96 * groups.count) / CGFloat(rowCount)) - 16
    return NSImage(size: NSSize(width: width, height: CGFloat(h)), flipped: true) { canvas in
        panel(canvas, paper)
        for right in [false, true] {
            let frame = rect(right ? width-386 : 0, 0, 386, 426)
            let src = rect(right ? art.size.width-386 : 0, 0, 386, 426)
            art.draw(in: frame, from: src, operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)
            NSGradient(starting: paper.withAlphaComponent(0), ending: paper)!
                .draw(in: rect(right ? frame.minX : frame.maxX-55, 0, 55, 426), angle: right ? 180 : 0)
        }
        watermark(width)
        let first = groups.first!.blocks.first!.start
        let last = groups.last!.blocks.last!.end
        let tag = item.tags + "    ·    " + first + " – " + last
        panel(rect(1000, 32, 560, 56), accent, radius: 28)
        type(tag, rect(1004, 33, 552, 53), 25, white, face: "Arial Bold", align: .center, centerVertically: true)
        type(item.title.replacingOccurrences(of: "\n", with: " "), rect(395, 100, 1770, 110), 78,
             ink, face: "Georgia Bold", align: .center, spacing: 0, centerVertically: true)
        type(item.credit.replacingOccurrences(of: "\n", with: "  ·  "), rect(405, 208, 1750, 52), 35,
             accent, face: "Georgia Italic", align: .center, centerVertically: true)
        panel(rect(1100, 277, 360, 2), accent.withAlphaComponent(0.45))
        type(item.thesis, rect(457, 291, 1646, 112), 33, ink, align: .center, spacing: 2, centerVertically: true)
        panel(rect(0, 422, width, 4), accent)
        var y: CGFloat = 442
        var position = 1
        for group in groups {
            panel(rect(54, y+13, 60, 60), accent, radius: 30)
            symbol(group.icon, rect(68, y+27, 32, 32), white)
            type(group.heading, rect(134, y+9, 1880, 65), 46, ink, face: "Georgia Bold", centerVertically: true)
            let span = group.blocks.first!.start + " – " + group.blocks.last!.end
            type(span, rect(2115, y+16, 390, 52), 32, accent, face: "Arial Bold",
                 align: .right, centerVertically: true)
            y += 96
            var start = 0
            while start < group.blocks.count {
                let left = group.blocks.count - start
                let cols = (left + (left+4)/5 - 1) / ((left+4)/5)
                let w = (width - 108 - CGFloat(cols - 1) * 20) / CGFloat(cols)
                for j in 0..<cols {
                    let x = 54 + CGFloat(j) * (w + 20)
                    let block = group.blocks[start+j]
                    panel(rect(x, y, w, cellHeight), j % 2 == 0 ? white : cream, radius: 23, stroke: lightRule)
                    panel(rect(x+24, y+22, 56, 56), accent, radius: 28)
                    type(String(format: "%02d", position), rect(x+24, y+22, 56, 56), 25, white,
                         face: "Arial Bold", align: .center, centerVertically: true)
                    symbol(block.icon, rect(x+97, y+28, 44, 44), accent)
                    panel(rect(x+w-275, y+25, 250, 50), tint, radius: 12)
                    type(block.start + " – " + block.end, rect(x+w-273, y+25, 246, 50), 27, accent,
                         face: "Arial Bold", align: .center, spacing: 0, centerVertically: true)
                    type(block.title, rect(x+25, y+99, w-50, 55), 34, ink, face: "Georgia Bold", spacing: 0)
                    panel(rect(x+25, y+162, w-50, 2), accent.withAlphaComponent(0.30))
                    type(block.body, rect(x+25, y+185, w-50, cellHeight-203), 28, ink, spacing: 3)
                    position += 1
                }
                start += cols
                y += cellHeight + 16
            }
        }
        panel(rect(54, y+16, width-108, 2), accent.withAlphaComponent(0.42))
        type(locatorCredit(item), rect(54, y+28, 1740, 46), 25, accent, face: "Arial", centerVertically: true)
        type("IDEA LAB  ·  LA TELARAÑA", rect(1820, y+28, 686, 46), 26, accent,
             face: "Arial Bold", align: .right, centerVertically: true)
        return true
    }
}

func locatorCredit(_ item: Poster) -> String {
    item.locatorLabel ?? "Tiempos de la transcripción hasta la última marca registrada"
}

// Todos los intervalos, incluido el último, llevan el mismo tratamiento.
// Los límites son marcas de subtítulos. La última no mide la duración del vídeo.
func timedPoster(_ item: Poster, _ groups: [Chapter], _ art: NSImage) -> NSImage {
    let accent = pigment(item.accent)
    let tint = pigment(item.tint)
    let all = groups.flatMap(\.blocks)
    precondition(!all.isEmpty && groups.allSatisfy { !$0.blocks.isEmpty })
    precondition(zip(all, all.dropFirst()).allSatisfy { $0.end == $1.start })
    if item.orientation == "horizontal" { return widePoster(item, groups, art) }
    let last = all.last!.end
    let rows = groups.reduce(0) { $0 + ($1.blocks.count + 1) / 2 }
    let strideY = max(228, ceil((2016 - 764 - CGFloat(groups.count) * 86) / CGFloat(rows)))
    // Medir ambas tarjetas de cada fila antes de dibujar. El argumento y el
    // ejemplo pueden necesitar más espacio que una enumeración de datos.
    let rowHeights: [[CGFloat]] = groups.map { group in
        stride(from: 0, to: group.blocks.count, by: 2).map { first in
            let single = first + 1 == group.blocks.count
            let width: CGFloat = single ? 1294 : 616
            let paragraph = NSMutableParagraphStyle()
            paragraph.lineSpacing = 2
            let font = NSFont(name: "Georgia", size: single ? 30 : 26)!
            let needed = group.blocks[first..<min(first + 2, group.blocks.count)].map { block in
                let str = NSAttributedString(string: block.body, attributes: [
                    .font: font, .paragraphStyle: paragraph
                ])
                return ceil(str.boundingRect(with: NSSize(width: width, height: 10000),
                    options: [.usesLineFragmentOrigin, .usesFontLeading]).height)
            }.max() ?? 0
            return max(strideY, needed + 103)
        }
    }
    let height = 764 + CGFloat(groups.count) * 86 + rowHeights.flatMap { $0 }.reduce(0, +)
    return NSImage(size: NSSize(width: page.width, height: height), flipped: true) { canvas in
        panel(canvas, paper)
        header(item, art, accent)
        panel(rect(50, 454, 1340, 164), tint, radius: 22)
        panel(rect(50, 454, 250, 164), accent, radius: 22)
        panel(rect(265, 454, 35, 164), accent)
        type("En resumen", rect(59, 483, 232, 46), 31, white, face: "Georgia Bold", align: .center)
        type(all[0].start + " – " + last, rect(55, 537, 240, 40), 24, white, face: "Arial Bold",
             align: .center, spacing: 0, centerVertically: true)
        type(item.thesis, rect(332, 465, 1026, 142), 33, centerVertically: true)

        var y: CGFloat = 640
        for (groupIndex, group) in groups.enumerated() {
            heading(group.heading, y + 6, group.icon, accent)
            y += 86
            for (i, block) in group.blocks.enumerated() {
                let single = i % 2 == 0 && i == group.blocks.count - 1
                let x: CGFloat = i % 2 == 0 ? 50 : 728
                let w: CGFloat = single ? 1340 : 662
                let rowHeight = rowHeights[groupIndex][i / 2]
                let h = rowHeight - 14
                let fill = single ? tint : ((i / 2 + i) % 2 == 0 ? white : cream)
                panel(rect(x, y, w, h), fill, radius: 18, stroke: lightRule)
                symbol(block.icon, rect(x + 21, y + 21, 33, 33), accent)
                let stamp = block.start + " – " + block.end
                let stampWidth = ceil((stamp as NSString).size(withAttributes:
                    [.font: NSFont(name: "Arial Bold", size: 23)!]).width) + 32
                let titleWidth = w - 105 - stampWidth
                type(block.title, rect(x + 68, y + 15, titleWidth, 44), 30, ink,
                     face: "Georgia Bold", spacing: 0, centerVertically: true)
                panel(rect(x + w - stampWidth - 20, y + 17, stampWidth, 40), single ? accent : tint, radius: 10)
                type(stamp, rect(x + w - stampWidth - 20, y + 17, stampWidth, 40), 23,
                     single ? white : accent, face: "Arial Bold", align: .center, spacing: 0, centerVertically: true)
                type(block.body, rect(x + 23, y + 68, w - 46, h - 81), single ? 30 : 26,
                     ink, spacing: 2, centerVertically: single)
                if i % 2 == 1 || single { y += rowHeight }
            }
        }
        let line = locatorCredit(item)
        type(line, rect(50, y + 5, 1340, 33), 22, accent, face: "Arial", align: .center)
        panel(rect(50, y + 66, 420, 1.5), accent.withAlphaComponent(0.55))
        panel(rect(970, y + 66, 420, 1.5), accent.withAlphaComponent(0.55))
        type("IDEA LAB  ·  LA TELARAÑA", rect(470, y + 43, 500, 48), 22, accent,
             face: "Arial Bold", align: .center, centerVertically: true)
        return true
    }
}

func compose(_ item: Poster, _ art: NSImage) -> NSImage {
    if let outline = item.outline {
        return timedPoster(item, outline, art)
    }
    guard let section = item.section, let keys = item.keys, let topics = item.topics,
          let notes = item.notes, let reading = item.reading, let footer = item.footer else {
        fatalError("Guion incompleto en F" + item.code)
    }
    precondition(keys.count == 6 && notes.count == 2)
    precondition(topics.isEmpty ? keys.allSatisfy { !($0.period ?? "").isEmpty } : topics.count == 8)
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

        heading(section, 655, topics.isEmpty ? "clock" : "key", accent)
        if topics.isEmpty {
            chronology(keys, accent, tint)
        } else {
            keyGrid(keys, topics, accent, tint)
        }

        heading(reading, 1440, "text.magnifyingglass", accent)
        for (index, note) in notes.enumerated() {
            let x = 50 + CGFloat(index) * 677
            let y: CGFloat = 1515
            panel(rect(x, y, 663, 238), index == 0 ? cream : tint, radius: 20, stroke: lightRule)
            symbol(note.icon, rect(x + 28, y + 27, 38, 38), accent)
            type(note.title, rect(x + 83, y + 27, 550, 54), 31, accent, face: "Georgia Bold")
            type(note.body, rect(x + 28, y + 92, 610, 130), 28, spacing: 3)
        }

        panel(rect(50, 1786, 1340, 136), accent, radius: 21)
        if let credit = item.quoteCredit {
            type(footer, rect(72, 1795, 1296, 70), 39, white, face: "Georgia Italic",
                 align: .center, spacing: 0, centerVertically: true)
            type(credit, rect(72, 1866, 1296, 37), 23, tint, face: "Arial Bold",
                 align: .center, spacing: 0, centerVertically: true)
        } else {
            symbol("scope", rect(77, 1830, 50, 50), white)
            type(footer, rect(151, 1793, 1198, 118), 31, white, face: "Georgia Italic", centerVertically: true)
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
    guard let art = NSImage(contentsOf: illustrations.appendingPathComponent("F" + poster.code + ".png")) else {
        fatalError("Ilustración ausente para F" + poster.code)
    }
    let image = compose(poster, art)
    let png = NSMutableData()
    guard let tiff = image.tiffRepresentation, let bitmap = NSBitmapImageRep(data: tiff),
          let pixels = bitmap.cgImage,
          let dest = CGImageDestinationCreateWithData(png, UTType.png.identifier as CFString, 1, nil) else {
        fatalError("No se pudo renderizar " + poster.file)
    }
    let metadata = [kCGImagePropertyPNGDictionary: [kCGImagePropertyPNGAuthor: handle]]
    CGImageDestinationAddImage(dest, pixels, metadata as CFDictionary)
    precondition(CGImageDestinationFinalize(dest), "Error al exportar " + poster.file)
    try png.write(to: output.appendingPathComponent(poster.file), options: .atomic)
    print("F\(poster.code) \(bitmap.pixelsWide) × \(bitmap.pixelsHigh) \(poster.file)")
}
