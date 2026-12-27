const normalize = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const tokens = text => [...text.matchAll(/[\p{L}\p{M}\p{N}]+/gu)];
const publicLabel = /^(?:fuente|publicaci[oó]n)$/i;

const aliases = {
    "cv26-sanz-roldan": ["Sanz Roldán"],
    "cv26-rey-emerito": ["Juan Carlos","rey emérito"],
    "cv26-jordi-pujol": ["Jordi Pujol Soley"],
    "cv26-pujol-ferrusola": ["Pujol Ferrusola"],
    "cv26-emilio-botin": ["Botín"],
    "cv26-corcuera": ["Corcuera"],
    "cv26-bono": ["Bono"],
    "cv26-rajoy": ["Rajoy"],
    "cv26-soraya": ["Sáenz de Santamaría","Soraya"],
    "cv26-robles": ["Margarita Robles"],
    "cv26-cospedal": ["Dolores de Cospedal","Cospedal"],
    "cv26-barcenas": ["Bárcenas"],
    "cv26-fernandez-diaz": ["Fernández Díaz"],
    "cv26-dolset": ["Pérez Dolset","Dolset"],
    "cv26-santos-cerdan": ["Cerdán"],
    "cv26-rubalcaba": ["Rubalcaba"],
    "cv26-aznar": ["Aznar"],
    "cv26-carrero": ["Carrero Blanco"],
    "cv26-kissinger": ["Kissinger"],
    "cv26-manglano": ["Alonso Manglano","Manglano"],
    "cv26-carvajal": ["el Pollo Carvajal"],
    "cv26-sebastian": ["Miguel Sebastián","Sebastián"],
    "cv26-martin-blas": ["Martín Blas"],
    "cv26-fraga": ["Fraga"],
    "cv26-roson": ["Rosón"],
    "cv26-ferreras": ["García Ferreras","Ferreras"],
    "cv26-zapatero": ["Zapatero"],
    "cv26-11m-atentado": ["atentados del 11 M","atentado del 11 M","el 11M"],
    "cv26-golpe-23f": ["el 23F"],
    "cv26-cni": ["CNI"],
    "cv26-audiencia": ["Audiencia Nacional"],
    "f04-villamizar-epigrafe": ["Pedro de Villamizar y Tobar","Pedro de Villamizar","regidor Villamizar"],
    "f04-maria-cristina": ["María Cristina de Borbón","María Cristina"],
    "f04-daniel-strauss": ["Daniel Straus","Strauss"],
    "ce26-espana-gobierno": ["Gobierno de España"],
    "ce26-interior": ["Ministerio del Interior"],
    "ce26-defensa": ["Ministerio de Defensa"],
    "ce26-delegacion": ["Delegación del Gobierno"],
    "ce26-dgst": ["DGST","Dirección General de Vigilancia del Territorio"],
    "ce26-dged": ["DGED","Dirección General de Estudios y Documentación"],
    "ce26-bolanos": ["Bolaños"],
    "ce26-casteleiro": ["Casteleiro"],
    "ce26-jose-bono": ["Bono"],
    "ce26-zapatero": ["Zapatero"],
    "ce26-hassan-ii": ["Hassan segundo"],
    "ce26-pablo-iglesias": ["Pablo Iglesias"],
    "ce26-pegasus": ["Pegasus"],
    "ce26-libro-ceuta-invadida": ["Ceuta invadida"],
    "ce26-tanger-med": ["Tánger Med"],
    "ce26-regulares-ceuta": ["Regulares de Ceuta"],
    "ce26-sanz-roldan": ["Sanz Roldán"],
    "ce26-fuerzas-armadas": ["Fuerzas Armadas"],
    "ce26-iran-contra": ["Irán Contra"],
    "ce26-memoria-democratica": ["ley de memoria democrática"],
    "rv145-felipe-vi": ["Felipe sexto","Felipe VI"],
    "rv145-almeida": ["Cristina Almeida"],
    "rv145-juan-carlos-i": ["Juan Carlos primero","rey Juan Carlos","Juan Carlos I","rey emérito"],
    "rv145-pablo-i": ["Pablo primero de Grecia"],
    "rv145-federica": ["Federica de Grecia"],
    "rv145-botsuana-2012": ["Botsuana"],
    "rv145-letizia": ["reina Letizia","Letizia Ortiz"],
    "rv145-rajoy": ["Rajoy"],
    "rv145-zapatero": ["Zapatero"],
    "rv145-barrionuevo": ["Barrionuevo"],
    "rv145-conde-pumpido": ["Conde Pumpido"],
    "rv145-tamames": ["Tamames"],
    "rv145-anguita": ["Anguita"],
    "rv145-amedo": ["Amedo"],
    "rv145-galindo": ["general Galindo"],
    "rv145-bolanos": ["Bolaños"],
    "rv145-villarejo": ["Villarejo"],
    "rv145-garcia-castellon": ["García Castellón"],
    "rv145-tve": ["TVE","Televisión Española"],
    "rv145-efe": ["EFE"],
    "rv145-constitucion": ["Constitución del 78","Constitución de 1978"],
    "rv145-tandem": ["caso Tándem"],
    "rv145-ley-52-2007": ["ley de memoria histórica"],
    "rv145-ley-20-2022": ["ley de memoria democrática"],
    "f04-lerma": ["duque de Lerma"],
    "f04-felipe-iii": ["Felipe tercero"],
    "f04-corte-valladolid": ["la corte a Valladolid"],
    "f04-fernando-munoz": ["Fernando Muñoz","duque de Riánsares"],
    "f04-straperlo": ["estraperlo","straperlo"],
    "f04-ana-mendoza": ["princesa de Éboli"],
    "f04-enrique-iv": ["Enrique cuarto de Francia"],
    "f04-essex": ["conde de Essex"],
    "f04-inquisicion": ["la Inquisición"],
    "f04-juana-i": ["Juana la Loca"],
    "f04-carlos-i": ["Carlos quinto","Carlos primero","Carlos V"],
    "f04-felipe-i": ["Felipe el Hermoso"],
    "f04-isabel-i": ["Isabel la Católica"],
    "f04-fernando-ii": ["Fernando el Católico"],
    "f04-bernardo-denia": ["marqués de Denia"],
    "f04-conde-duque-olivares": ["conde duque de Olivares"],
    "f04-duque-uceda": ["duque de Uceda"],
    "f04-pablo-v": ["Pablo quinto"],
    "f04-fernando-vii": ["Fernando séptimo"],
    "f04-luisa-fernanda": ["Luisa Fernanda"],
    "f04-manuel-gaviria": ["Manuel Gaviria"],
    "f04-julian-zulueta": ["Julián de Zulueta","Julián Zulueta"],
    "f04-prim": ["general Prim","Juan Prim"],
    "f04-amadeo-i": ["Amadeo de Saboya","Amadeo primero"],
    "f04-eduardo-benzo": ["Eduardo Benzo"],
    "twp253-pequeno-nicolas": ["Pequeño Nicolás"],
    "twp253-jordi-pujol": ["Jordi Pujol"],
    "twp253-11m": ["atentado del 11 M","atentado de 11m","atentados del 11 M","el 11m"],
    "twp253-alkassar-extradicion": ["extradición de Al Kassar"],
    "twp312-javier-chicote": ["Javier Chicote","Javi Chicote"],
    "twp312-guantanamo": ["cárcel de Guantánamo","el tema de Guantánamo"],
    "twp312-luis-roldan": ["Luis Roldán"],
    "twp312-jose-luis-abalos": ["José Luis Ábalos","Ábalos"],
    "twp312-victor-aldama": ["Víctor Aldama","Víctor de Aldama"],
    "twp312-koldo-garcia": ["Koldo"],
    "twp312-delcy-rodriguez": ["Delcy Rodríguez","Delcy"],
    "twp312-miguel-bernad": ["Miguel Bernad"],
    "twp312-gurtel": ["caso Gürtel","caso Gurtel"],
    "f08-maduro": ["Maduro"],
    "f08-zapatero": ["Zapatero"],
    "f08-iglesias": ["Pablo Iglesias"],
    "f08-antonio-tejero": ["Tejero"],
    "f09-cni": ["CNI"],
    "f09-iglesias": ["Pablo Iglesias"],
    "f09-garcia": ["García Castellón"],
    "f09-rubalcaba": ["Rubalcaba"],
    "f09-rey": ["Juan Carlos","rey emérito"],
    "f09-marlaska": ["Grande Marlaska","Marlaska"],
    "f10-franco": ["Franco"],
    "f10-hitler": ["Hitler"]
};

export function reviewedAliases(id) {
    return aliases[id] || [];
}

export function labelForms(name) {
    const sansAlias = name.replace(/\s*\([^()]+\)\s*$/, "");
    const beforeEpithet = sansAlias.split(/,\s+(?=(?:el|la)\s+)/i)[0];
    const variants = [beforeEpithet, sansAlias, name];
    const acronym = name.match(/\(([A-ZÁÉÍÓÚÑ]{2,9})\)\s*$/)?.[1];
    if (acronym) variants.push(acronym);
    return [...new Set(variants)].filter(value => tokens(value).length > 0);
}

export function evidenceText(captions) {
    const wordIndex = new Map();
    const words = [];
    for (const [index, caption] of captions.entries()) {
        for (const match of tokens(caption.text)) {
            const word = {key: normalize(match[0]), text: match[0], index, start: match.index, end: match.index + match[0].length};
            const positions = wordIndex.get(word.key) || [];
            positions.push(words.length);
            wordIndex.set(word.key, positions);
            words.push(word);
        }
    }

    return (name, {kind = "", time, aliases = [], allLiteral = false} = {}) => {
        if (!name || publicLabel.test(kind)) return allLiteral ? [] : null;
        const forms = allLiteral ? [name] : [...new Set([...labelForms(name), ...aliases])];
        const mentions = [];
        let result;
        for (const [priority, form] of forms.entries()) {
            const target = tokens(form).map(match => normalize(match[0]));
            if (target.length === 0 || target.length > 12) continue;
            const uppercase = /^[A-ZÁÉÍÓÚÑ]{2,9}$/.test(form);
            const single = target.length === 1;
            if (single && !/^\p{Lu}/u.test(form)) continue;
            for (const offset of wordIndex.get(target[0]) || []) {
                const end = words[offset + target.length - 1];
                const start = words[offset];
                if (!end || end.index - start.index > 2 || !target.every((key, i) => words[offset + i].key === key)) continue;
                if (uppercase && start.text !== form) continue;
                const sec = stamp(captions[start.index].time);
                if (stamp(captions[end.index].time) - sec > 12) continue;
                const gap = Number.isFinite(time) ? Math.abs(sec - time) : 0;
                if (single && !uppercase && start.text !== form && (!Number.isFinite(time) || gap > 25)) continue;
                // Prefer a nearby recorded passage and then the primary name before aliases.
                const score = (gap > 25 ? 100000 : 0) + priority * 10000 + Math.min(gap, 9999);
                if (!allLiteral && result && result.score <= score) continue;
                const spans = [];
                for (const word of words.slice(offset, offset + target.length)) {
                    const last = spans.at(-1);
                    if (last?.index === word.index) last.end = word.end;
                    else spans.push({index: word.index, start: word.start, end: word.end});
                }
                if (allLiteral) mentions.push(spans);
                else result = {score, spans};
            }
        }
        return allLiteral ? mentions : result?.spans || null;
    };
}

function stamp(time) {
    return time.split(":").reduce((seconds, value) => seconds * 60 + Number(value), 0);
}

export const publicationMention = /^(?:tema (?:discutido|anunciado)|asunto discutido|documentaci[oó]n discutida|personaje (?:tratado|hist[oó]rico citado)|persona (?:mencionada|citada)|menci[oó]n (?:tem[aá]tica|o intervenci[oó]n))/i;

export function passageFromSpans(spans, captions, original, observation) {
    const index = spans[0].index;
    const range = [index, spans.at(-1).index + 1];
    const qualifier = original.includes("?") ? "&" : "?";
    const url = original.includes("youtube.com") ? original + qualifier + "t=" + stamp(captions[index].time) + "s" : original;
    return {index, range, spans, mode: "mencion", observation, url};
}
