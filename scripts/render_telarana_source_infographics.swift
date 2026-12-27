import AppKit
import ImageIO
import UniformTypeIdentifiers

// swift scripts/render_telarana_source_infographics.swift <editorial.json> <ilustraciones> <salida> [Fxx]
// Las ilustraciones se pasan como F01.png, F02.png, etc.
struct Chapter: Decodable {
    struct Block: Decodable {
        struct Evidence: Decodable {
            let idea: String
            let support: String
        }
        let evidence: Evidence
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
    let outline: [Chapter]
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

// Las cajas y las ilustraciones se pintan primero. El texto y los iconos se
// componen sobre la trama, para que la tinta y los tiempos queden intactos.
enum Pass { case paper, lettering }
var pass = Pass.paper

func panel(_ bounds: NSRect, _ fill: NSColor, radius: CGFloat = 0, stroke: NSColor? = nil) {
    guard pass == .paper else { return }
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
    guard pass == .lettering else { return 0 }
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
    guard pass == .lettering else { return }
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

// La firma va sobre el dibujo y queda en los píxeles del PNG descargado.
let handle = "@IdeaLabES"

// La misma matriz tipográfica permite comprobar la firma en el PNG final.
// --patron regenera la muestra negra sobre blanco para la prueba portátil.
let tile = NSSize(width: 200, height: 96)
func imprint(_ center: NSPoint, scale: CGFloat, color: NSColor) {
    NSGraphicsContext.saveGraphicsState()
    defer { NSGraphicsContext.restoreGraphicsState() }
    let tr = NSAffineTransform()
    tr.translateX(by: center.x, yBy: center.y)
    tr.scale(by: scale)
    tr.rotate(byDegrees: -20)
    tr.concat()
    let label = NSAttributedString(string: handle, attributes: [
        .font: NSFont(name: "Arial Bold", size: 27)!, .foregroundColor: color
    ])
    let size = label.size()
    label.draw(at: NSPoint(x: -size.width/2, y: -size.height/2))
}

func paperMarks(_ canvas: NSRect) {
    let scale = max(1, min(canvas.width,canvas.height) / 1800)
    let header = canvas.width * (canvas.width < 2100 ? 426/1440 : 426/2700)
    let side = header * 386/426
    var y: CGFloat = 74, row = 0
    while y < canvas.height / scale + tile.height/2 {
        var x: CGFloat = row.isMultiple(of: 2) ? 128 : -30
        while x < canvas.width / scale + tile.width/2 {
            let at = NSPoint(x: x*scale, y: y*scale)
            let art = at.y < header && min(at.x, canvas.width-at.x) < side
            imprint(at, scale: scale, color: art ? white.withAlphaComponent(0.15) : ink.withAlphaComponent(0.102))
            x += 316
        }
        row += 1
        y += 152
    }
}

func watermark(_ width: CGFloat) {
    let frame = rect(width - 248, 24, 224, 56)
    panel(frame, ink.withAlphaComponent(0.66), radius: 14)
    type(handle, frame, 32, white.withAlphaComponent(0.88), face: "Arial Bold",
         align: .center, spacing: 0, centerVertically: true)
}

func header(_ item: Poster, _ illustration: NSImage, _ accent: NSColor) {
    if pass == .paper {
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
    }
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

func locatorCredit(_ item: Poster) -> String {
    item.locatorLabel ?? "Tiempos de la transcripción hasta la última marca registrada"
}

func labelWidth(_ text: String, _ face: String, _ size: CGFloat) -> CGFloat {
    ceil((text as NSString).size(withAttributes: [.font: NSFont(name: face, size: size)!]).width)
}

func paragraphHeight(_ value: String, _ width: CGFloat, _ size: CGFloat,
                     face: String = "Georgia", spacing: CGFloat = 2) -> CGFloat {
    let style = NSMutableParagraphStyle()
    style.lineSpacing = spacing
    style.lineBreakMode = .byWordWrapping
    let text = NSAttributedString(string: value, attributes: [
        .font: NSFont(name: face, size: size)!, .paragraphStyle: style
    ])
    return ceil(text.boundingRect(with: NSSize(width: width, height: 10000),
                                  options: [.usesLineFragmentOrigin, .usesFontLeading]).height)
}

// La cabecera reúne autoría, intervalo y tesis. Conservar ambos extremos
// ilustrados con su escala original, sin ensanchar el libro ni el telescopio.
func sheetHeader(_ item: Poster, _ art: NSImage, _ size: NSSize, _ accent: NSColor, _ tint: NSColor) {
    NSGraphicsContext.saveGraphicsState()
    defer { NSGraphicsContext.restoreGraphicsState() }
    let scale = size.width / (size.width < 2100 ? 1440 : 2700)
    let transform = NSAffineTransform()
    transform.scale(by: scale)
    transform.concat()
    let groups = item.outline
    let span = groups.first!.blocks.first!.start + " – " + groups.last!.blocks.last!.end
    if size.width < 2100 {
        header(item, art, accent)
        panel(rect(50, 450, 1340, 164), tint, radius: 22)
        panel(rect(50, 450, 250, 164), accent, radius: 22)
        panel(rect(265, 450, 35, 164), accent)
        type("En resumen", rect(59, 481, 232, 46), 31, white, face: "Georgia Bold", align: .center)
        type(span, rect(55, 535, 240, 40), 24, white, face: "Arial Bold", align: .center)
        type(item.thesis, rect(332, 461, 1026, 142), 32, spacing: 2, centerVertically: true)
        return
    }
    let width: CGFloat = 2700
    if pass == .paper {
        for right in [false, true] {
            let frame = rect(right ? width-386 : 0, 0, 386, 426)
            let ratio = art.size.height / 426
            let src = rect(right ? art.size.width-386*ratio : 0, 0, 386*ratio, art.size.height)
            art.draw(in: frame, from: src, operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)
            NSGradient(starting: paper.withAlphaComponent(0), ending: paper)!
                .draw(in: rect(right ? frame.minX : frame.maxX-55, 0, 55, 426), angle: right ? 180 : 0)
        }
    }
    watermark(width)
    let tag = item.tags + "    ·    " + span
    let bar = min(1600, labelWidth(tag,"Arial Bold",26)+100)
    panel(rect((width-bar)/2, 32, bar, 56), accent, radius: 28)
    type(tag, rect((width-bar)/2, 32, bar, 56), 26, white, face: "Arial Bold",
         align: .center, spacing: 0, centerVertically: true)
    let title = item.title.replacingOccurrences(of: "\n", with: " ")
    let points = min(86, floor(86 * 1810 / labelWidth(title,"Georgia Bold",86)))
    type(title, rect(420, 98, 1860, 112), points, ink, face: "Georgia Bold",
         align: .center, spacing: 0, centerVertically: true)
    let credit = item.credit.replacingOccurrences(of: "\ncon ", with: " con ")
        .replacingOccurrences(of: "\n", with: "  ·  ")
    type(credit, rect(420, 209, 1860, 54), 36, accent, face: "Georgia Italic",
         align: .center, spacing: 0, centerVertically: true)
    panel(rect(1170, 277, 360, 3), pigment("CA974C"))
    type(item.thesis, rect(472, 287, 1756, 125), 34, ink, align: .center, spacing: 2, centerVertically: true)
    panel(rect(0, 422, width, 4), accent)
}

struct SheetRow {
    let blocks: [Chapter.Block]
    let width: CGFloat
    let titleHeight: CGFloat
    let height: CGFloat
}

struct SheetChapter {
    let index: Int
    let heading: String
    let rows: [SheetRow]
    var height: CGFloat { rows.reduce(86) { $0 + $1.height } }
}

struct Sheet {
    let size: NSSize
    let start: CGFloat
    let columnWidth: CGFloat
    let columns: [[SheetChapter]]
    var bodyHeight: CGFloat { size.height - start - 82 }
}

func sheetLayout(_ groups: [Chapter], landscape: Bool) -> Sheet {
    let count = groups.reduce(0) { $0 + $1.blocks.count }
    let double = groups.count >= 2 && count >= (landscape ? 24 : 34)
    let limit = landscape ? (double ? 3 : 5) : (double || count <= 16 ? 2 : 3)
    for factor in 21...75 {
        let width = CGFloat(factor * (landscape ? 99 : 70))
        let height = CGFloat(factor * (landscape ? 70 : 99))
        let colWidth = double ? (width-164)/2 : width-100
        let columns = min(limit, Int((colWidth+16)/535))
        if columns < (double ? 2 : 1) { continue }
        let start = ceil(width * (width < 2100 ? 621/1440 : 426/2700)) + 16
        let chapters = groups.enumerated().map { index, group -> SheetChapter in
            var rows: [SheetRow] = []
            let items = group.blocks
            var i = 0
            while i < items.count {
                // Repartir los bloques para evitar una última tarjeta huérfana.
                let left = items.count-i
                let remainingRows = (left+columns-1)/columns
                let n = (left+remainingRows-1)/remainingRows
                let w = (colWidth+16)/CGFloat(n)-16
                let blocks = Array(items[i..<(i+n)])
                var titleHeight: CGFloat = 42
                var bodyHeight: CGFloat = 0
                for block in blocks {
                    let span = block.start + " – " + block.end
                    let titleWidth = w-101-labelWidth(span, "Arial Bold",23)-30
                    let title = paragraphHeight(block.title, titleWidth, 30, face: "Georgia Bold", spacing: 0)
                    titleHeight = max(titleHeight,title)
                    bodyHeight = max(bodyHeight,paragraphHeight(block.body,w-44,27))
                }
                rows.append(SheetRow(blocks: blocks, width: w, titleHeight: titleHeight,
                                     height: titleHeight+bodyHeight+59))
                i += n
            }
            return SheetChapter(index: index, heading: group.heading, rows: rows)
        }
        let total = chapters.reduce(CGFloat(0)) { $0 + $1.height }
        var panes = [chapters]
        if double {
            // Solo se cambia de columna entre capítulos completos.
            var left: CGFloat = 0, best = total
            for cut in 1..<chapters.count {
                left += chapters[cut-1].height
                let tallest = max(left, total-left)
                if tallest < best {
                    best = tallest
                    panes = [Array(chapters[..<cut]),Array(chapters[cut...])]
                }
            }
        }
        let sheet = Sheet(size: NSSize(width:width,height:height), start:start,
                          columnWidth:colWidth,columns:panes)
        if panes.allSatisfy({ $0.reduce(CGFloat(0)) { $0 + $1.height } <= sheet.bodyHeight }) {
            return sheet
        }
    }
    fatalError("Revisar el reparto de capítulos para conservar la proporción A4")
}

func timedPoster(_ item: Poster, _ groups: [Chapter], _ art: NSImage) -> NSImage {
    let all = groups.flatMap(\.blocks)
    precondition(!all.isEmpty && groups.allSatisfy { !$0.blocks.isEmpty })
    precondition(all.allSatisfy { !$0.evidence.idea.isEmpty && !$0.evidence.support.isEmpty })
    precondition(item.orientation == nil || ["vertical","horizontal"].contains(item.orientation!))
    precondition(zip(all,all.dropFirst()).allSatisfy { $0.end == $1.start })
    let sheet = sheetLayout(groups, landscape: item.orientation == "horizontal")
    let accent = pigment(item.accent), tint = pigment(item.tint)
    let width = sheet.size.width, height = sheet.size.height
    return NSImage(size: sheet.size, flipped: true) { canvas in
        for layer in [Pass.paper, .lettering] {
            pass = layer
            if pass == .lettering { paperMarks(canvas) }
            panel(canvas,paper)
            sheetHeader(item,art,sheet.size,accent,tint)
            if sheet.columns.count == 2 {
                panel(rect(width/2-1,sheet.start+10,2,sheet.bodyHeight-26),accent.withAlphaComponent(0.32))
            }
            for (c,chapters) in sheet.columns.enumerated() {
                let left = 50+CGFloat(c)*(sheet.columnWidth+64)
                let space = sheet.bodyHeight - chapters.reduce(CGFloat(0)) { $0+$1.height }
                let extra = space / CGFloat(chapters.reduce(0) { $0 + $1.rows.count })
                var y = sheet.start
                for chapter in chapters {
                    let badge = rect(left,y+11,58,58)
                    panel(badge,accent,radius:29)
                    type(String(format:"%02d",chapter.index+1), badge, 26, white, face:"Arial Bold",
                         align:.center, spacing:0, centerVertically:true)
                    let line = chapter.heading
                    let available = sheet.columnWidth-88
                    let size = min(43, floor(43*(available-5)/labelWidth(line,"Georgia Bold",43)))
                    type(line,rect(left+78,y+5,available,70),size,ink,face:"Georgia Bold",spacing:0,centerVertically:true)
                    let rule = labelWidth(line,"Georgia Bold",size)+102
                    if rule < sheet.columnWidth {
                        panel(rect(left+rule,y+41,sheet.columnWidth-rule,2),accent.withAlphaComponent(0.50))
                    }
                    y += 86
                    for (r,row) in chapter.rows.enumerated() {
                        let h = row.height + extra - 14, w = row.width
                        for (n,block) in row.blocks.enumerated() {
                            let x = left+CGFloat(n)*(w+16)
                            let fill = (r+n)%2 == 0 ? white : cream
                            panel(rect(x,y,w,h),fill,radius:18,stroke:lightRule)
                            let headY = y+14+extra*0.20
                            let stamp = block.start+" – "+block.end
                            let stampWidth = labelWidth(stamp,"Arial Bold",23)+30
                            let pill = rect(x+w-20-stampWidth,headY+(row.titleHeight-40)/2,stampWidth,40)
                            if pass == .lettering && ProcessInfo.processInfo.environment["TELARANA_RECTS"] == "1" {
                                print("RECT", item.code, block.start.replacingOccurrences(of:" ",with:"_"),
                                      x, y, w, h, pill.minX, pill.minY, pill.width, pill.height)
                            }
                            panel(pill,tint,radius:10)
                            type(stamp,pill,23,accent,face:"Arial Bold",align:.center,spacing:0,centerVertically:true)
                            symbol(block.icon,rect(x+20,pill.midY-16,32,32),accent)
                            type(block.title,rect(x+65,headY,w-101-stampWidth,row.titleHeight),30,
                                 ink,face:"Georgia Bold",spacing:0,centerVertically:true)
                            let bodyY = headY+row.titleHeight+10
                            type(block.body,rect(x+22,bodyY,w-44,y+h-12-bodyY),27,ink,spacing:2)
                        }
                        y += row.height+extra
                    }
                }
                precondition(abs(y - (height-82)) < 0.5)
            }
            panel(rect(50,height-65,width-100,2),accent.withAlphaComponent(0.45))
            type(locatorCredit(item),rect(50,height-58,width-520,46),23,accent,face:"Arial",centerVertically:true)
            type("IDEA LAB  ·  LA TELARAÑA",rect(width-465,height-58,415,46),25,accent,face:"Arial Bold",
                 align:.right,centerVertically:true)
        }
        return true
    }
}

let arguments = CommandLine.arguments
if arguments.count == 5 && arguments[1] == "--fondo" {
    let w = CGFloat(Int(arguments[2]) ?? 0), h = CGFloat(Int(arguments[3]) ?? 0)
    precondition(min(w,h) >= 1440 && w*h <= 40000000 && abs(max(w,h) - min(w,h)*297/210) <= 1,
                 "La trama necesita una lámina A4 a la resolución editorial")
    let layer = NSImage(size: NSSize(width: w, height: h), flipped: true) { b in
        paperMarks(b)
        return true
    }
    let bitmap = NSBitmapImageRep(data: layer.tiffRepresentation!)!
    try bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: arguments[4]))
    exit(0)
}
if arguments.count == 3 && arguments[1] == "--patron" {
    let sample = NSImage(size: tile, flipped: true) { b in
        NSColor.white.setFill()
        b.fill()
        imprint(NSPoint(x: b.midX, y: b.midY), scale: 1, color: .black)
        return true
    }
    let image = NSBitmapImageRep(data: sample.tiffRepresentation!)!
    try image.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: arguments[2]))
    exit(0)
}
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
    let image = timedPoster(poster, poster.outline, art)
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
