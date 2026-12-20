import AppKit

struct Panel {
    let label: String
    let heading: String
    let body: String
    let basis: String
    let accent: UInt32
}

struct Infographic {
    let source: String
    let file: String
    let title: String
    let subtitle: String
    let columns: String
    let panels: [Panel]
    let takeaway: String
}

let teal: UInt32 = 0x91DEDC
let violet: UInt32 = 0xCBB6F2
let amber: UInt32 = 0xF4BD7D

let graphics = [
    Infographic(source: "F02  /  CEUTA", file: "f02-ceuta-entrevista-y-documentos.png",
        title: "Ceuta, de la entrevista\nal documento",
        subtitle: "Pedro Baños entrevista a José Manuel Villarejo",
        columns: "QUÉ DICE LA FUENTE                                        QUÉ PERMITE COMPROBARLO",
        panels: [
            Panel(label: "ENTREVISTA", heading: "La crisis fronteriza", body: "Villarejo presenta su libro y da su versión de la crisis de Ceuta de julio de 2026.", basis: "Introducción del episodio y pasajes sobre la frontera. La interpretación queda atribuida al invitado.", accent: violet),
            Panel(label: "ACTO OFICIAL", heading: "Respuesta del Gobierno", body: "El 25 de agosto se declaró la situación de interés para la Seguridad Nacional en Ceuta.", basis: "El Real Decreto 681/2026 documenta la declaración y define el alcance de la coordinación.", accent: teal),
            Panel(label: "CONTRASTE", heading: "Crisis y responsabilidades", body: "El Parlamento Europeo aprobó el 17 de septiembre una resolución sobre los sucesos de Ceuta.", basis: "El expediente 2026/2870(RSP) documenta la posición de la Eurocámara. Las atribuciones concretas requieren pruebas propias.", accent: amber)
        ], takeaway: "Una declaración pública, una resolución y una alegación son tres tipos distintos de evidencia."),
    Infographic(source: "F03  /  VAQUERO PODCAST #145", file: "f03-entrevista-y-evidencia.png",
        title: "La entrevista y sus\nlímites probatorios",
        subtitle: "Roberto Vaquero entrevista a Joaquín Abad",
        columns: "CAPA DE LECTURA                                            DOCUMENTO O PASAJE DE APOYO",
        panels: [
            Panel(label: "IDENTIFICACIÓN", heading: "Presentador e invitado", body: "El presentador saluda al público del pódcast y anuncia a Joaquín Abad al comenzar el episodio.", basis: "Subtítulos de 00:58 a 01:07 y ficha editorial para identificar al presentador.", accent: teal),
            Panel(label: "RELATO", heading: "Titular y declaraciones", body: "El título y el invitado plantean afirmaciones sobre política y monarquía.", basis: "La ficha de análisis distingue una cita del entrevistado, una descripción editorial y un hecho documentado.", accent: violet),
            Panel(label: "DOCUMENTACIÓN", heading: "Antecedentes públicos", body: "Se documentan la integración de Nueva Izquierda en el PSOE y la proclamación de Felipe VI.", basis: "Crónica contemporánea de Servimedia y biografía institucional de Casa Real, con sus referencias en la vista.", accent: amber)
        ], takeaway: "La entrevista sirve para estudiar lo que se afirma y contrastarlo con fuentes independientes."),
    Infographic(source: "F04  /  HISTORIA DEL PODER", file: "f04-lerma-poder-y-patrimonio.png",
        title: "Lerma, la Corte\ny el patrimonio",
        subtitle: "Entrevista a Margarita Torres Sevilla · Traslado a Valladolid",
        columns: "SECUENCIA DOCUMENTADA                             ARCHIVO GENERAL DE SIMANCAS",
        panels: [
            Panel(label: "20 DIC 1600", heading: "Compra de la casa palacio", body: "Lerma adquiere en Valladolid las casas principales del marqués de Camarasa.", basis: "La escritura de venta está inserta en la documentación de toma de posesión, unidad 13.3.", accent: teal),
            Panel(label: "10 ENE 1601", heading: "Traslado de la Corte", body: "Se promulga la decisión de trasladar la Corte de Madrid a Valladolid.", basis: "La exposición del Archivo de Simancas reconstruye la secuencia y presenta las piezas documentales.", accent: violet),
            Panel(label: "11 DIC 1601", heading: "Venta a Felipe III", body: "Lerma otorga la escritura de venta de bienes vallisoletanos al monarca.", basis: "La unidad 13.1 recoge la venta y la aceptación regia. Su lectura permite separar operación e interpretación histórica.", accent: amber)
        ], takeaway: "Las escrituras prueban qué se compró y vendió. La explicación de los motivos requiere otras evidencias."),
    Infographic(source: "F05  /  DOCUMENTO POLÍTICO", file: "f05-mapa-politico-y-prueba-judicial.png",
        title: "Un mapa político bajo\ncontraste judicial",
        subtitle: "Portal del Partido Popular · Captura del 5 de diciembre de 2026",
        columns: "LO QUE REGISTRA EL ANÁLISIS                          CÓMO LEER ESA EVIDENCIA",
        panels: [
            Panel(label: "INVENTARIO DEL PORTAL", heading: "19 causas y 131 fichas", body: "La copia analizada contiene 19 fichas de causas y 131 registros del directorio del editor.", basis: "Los recuentos describen la captura revisada. La selección de causas y personas procede del partido editor.", accent: teal),
            Panel(label: "ESTADO PROCESAL", heading: "Investigar, acusar y condenar", body: "Una investigación, una petición de pena y una condena son fases o decisiones distintas.", basis: "La situación de cada persona se contrasta con su resolución, fecha y estado de firmeza.", accent: violet),
            Panel(label: "LÍMITES DE LA REVISIÓN", heading: "Contraste parcial por causa", body: "Hay contraste parcial de las 19 causas. Queda por revisar los expedientes completos.", basis: "El máximo teórico que calcula el portal es una suma editorial. No representa penas impuestas por los tribunales.", accent: amber)
        ], takeaway: "La captura permite auditar lo que publicó el editor y qué documentación respalda cada afirmación.")
]

func color(_ hex: UInt32, alpha: CGFloat = 1) -> NSColor {
    NSColor(srgbRed: CGFloat((hex >> 16) & 255) / 255, green: CGFloat((hex >> 8) & 255) / 255, blue: CGFloat(hex & 255) / 255, alpha: alpha)
}

func blocks(_ text: String, _ rect: NSRect, _ size: CGFloat, _ ink: UInt32, bold: Bool = false, serif: Bool = false) {
    let name = serif ? "Georgia Bold" : bold ? "Arial Bold" : "Arial"
    let font = NSFont(name: name, size: size) ?? (bold ? NSFont.boldSystemFont(ofSize: size) : NSFont.systemFont(ofSize: size))
    let style = NSMutableParagraphStyle()
    style.lineSpacing = 4
    let value = NSAttributedString(string: text, attributes: [.font: font, .foregroundColor: color(ink), .paragraphStyle: style])
    let height = value.boundingRect(with: NSSize(width: rect.width, height: 10000), options: [.usesLineFragmentOrigin, .usesFontLeading]).height
    precondition(height <= rect.height + 1, "Texto recortado: \(text) (\(height) > \(rect.height))")
    value.draw(with: rect, options: [.usesLineFragmentOrigin, .usesFontLeading])
}

func box(_ rect: NSRect, _ ink: UInt32, radius: CGFloat = 0) {
    color(ink).setFill()
    NSBezierPath(roundedRect: rect, xRadius: radius, yRadius: radius).fill()
}

let size = NSSize(width: 1280, height: 1100)
let args = CommandLine.arguments
precondition(args.count == 2, "Uso: swift render_telarana_infografias_02_05.swift <directorio>")
let output = URL(fileURLWithPath: args[1], isDirectory: true)
for graphic in graphics {
    let image = NSImage(size: size, flipped: true) { bounds in
        box(bounds, 0x0C1C29)
        box(NSRect(x: 0, y: 0, width: 1280, height: 9), teal)
        blocks("LA TELARAÑA   /   \(graphic.source)", NSRect(x: 62, y: 45, width: 1156, height: 28), 21, teal, bold: true)
        blocks(graphic.title, NSRect(x: 60, y: 94, width: 1150, height: 180), 65, 0xF4F1E8, bold: true, serif: true)
        blocks(graphic.subtitle, NSRect(x: 64, y: 270, width: 1150, height: 45), 26, 0xB9CDD5)
        box(NSRect(x: 62, y: 329, width: 1156, height: 1), 0x44606A)
        let headings = graphic.columns.components(separatedBy: "   ").filter { !$0.trimmingCharacters(in: .whitespaces).isEmpty }
        blocks(headings[0].trimmingCharacters(in: .whitespaces), NSRect(x: 88, y: 351, width: 500, height: 27), 19, 0xB9CDD5, bold: true)
        blocks(headings[1].trimmingCharacters(in: .whitespaces), NSRect(x: 688, y: 351, width: 500, height: 27), 19, 0xB9CDD5, bold: true)
        for (i,panel) in graphic.panels.enumerated() {
            let y = CGFloat(394 + i * 193)
            box(NSRect(x: 62, y: y, width: 1156, height: 172), 0x172E3C, radius: 11)
            box(NSRect(x: 62, y: y + 10, width: 5, height: 152), panel.accent, radius: 2)
            box(NSRect(x: 650, y: y + 20, width: 1, height: 132), 0x354C57)
            blocks(panel.label, NSRect(x: 88, y: y + 16, width: 500, height: 22), 16, panel.accent, bold: true)
            blocks(panel.heading, NSRect(x: 88, y: y + 43, width: 540, height: 39), 27, 0xF1F4F0, bold: true)
            blocks(panel.body, NSRect(x: 88, y: y + 86, width: 535, height: 78), 22, 0xC5D6DB)
            blocks(panel.basis, NSRect(x: 688, y: y + 42, width: 500, height: 116), 23, 0xE2EBEC)
        }
        box(NSRect(x: 62, y: 989, width: 1156, height: 1), 0x44606A)
        blocks(graphic.takeaway, NSRect(x: 64, y: 1014, width: 1150, height: 66), 23, teal, bold: true)
        return true
    }
    guard let tiff = image.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
          let bytes = rep.representation(using: .png, properties: [:]) else {
        fatalError("No se pudo generar la infografía \(graphic.file)")
    }
    try bytes.write(to: output.appendingPathComponent(graphic.file), options: .atomic)
}
