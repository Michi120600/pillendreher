// Jede Unterlage ist ein Lernziel, darunter die Teilziele mit ihren Seiten: [id, Name, Seiten im PDF].
// Die Fragen dazu stehen in fragen/ (eine Datei je Unterlage) und hängen sich über die id ein.
const LERNZIELE = [
  { prof: "K", info: "K. Entstehung", name: "Entstehung der Zelle", teile: [
    ["kent-zelle", "Vom Prokaryoten zum Eukaryoten", "1–5"]] },
  { prof: "K", info: "K. tierische Zelle", name: "Die tierische Zelle", teile: [
    ["ktier-membran", "Zellmembran und Zellverbindungen", "1–8"],
    ["ktier-kern", "Zellkern und Ribosomen", "9–16"],
    ["ktier-organellen", "ER, Golgi, Lysosomen und Mitochondrien", "14–23"],
    ["ktier-skelett", "Cytoskelett", "24–34"]] },
  { prof: "K", info: "K. pflanzliche Zelle", name: "Die pflanzliche Zelle", teile: [
    ["kpfl-wand", "Zellwand und Verholzung", "1–6"],
    ["kpfl-innen", "Blatt, Vakuolen und Plastiden", "7–12"]] },
  { prof: "K", info: "K. Mitose-Meiose", name: "Mitose und Meiose", teile: [
    ["kmit-teilung", "Mitose, Cytokinese und Meiose", "1–5"],
    ["kmit-zyklus", "Zellzyklus und Kontrollpunkte", "6–10"]] },
  { prof: "K", info: "K. 1", name: "Transportprozesse", teile: [
    ["k1-diffusion", "Diffusion", "5–10"],
    ["k1-vesikel", "Endozytose und Exozytose", "11–19"],
    ["k1-wasser", "Osmose und Filtration", "20–24"]] },
  { prof: "K", info: "K. 2", name: "Transportproteine und Rezeptoren", teile: [
    ["k2-kanaele", "Kanäle und Aquaporine", "1–6"],
    ["k2-carrier", "Carrier und Pumpen", "7–17"],
    ["k2-intrazellulaer", "Signale und intrazelluläre Rezeptoren", "18–31"],
    ["k2-tyrosin", "Rezeptoren mit Tyrosinkinase", "32–37"],
    ["k2-ionenkanal", "Ionenkanalrezeptoren", "38–49"],
    ["k2-gprotein", "G-Protein-Rezeptoren, Botenstoffe und NO", "50–58"]] },
  { prof: "K", info: "K. 3", name: "Erregungsprozesse", teile: [
    ["k3-membran", "Membranpotential", "2–5"],
    ["k3-aktion", "Aktionspotential", "6–13"]] },
  { prof: "K", info: "K. 4 neuronales Gewebe", name: "Neuronales Gewebe", teile: [
    ["k41-neuron", "Aufbau und Typen von Neuronen", "4–8"],
    ["k41-leitung", "Erregungsleitung im Axon", "9–14"],
    ["k41-synapse", "Synapsen, Neurotransmitter und Glia", "15–25"]] },
  { prof: "K", info: "K. 4.2", name: "Spezialisierte Zellen und Gewebe", teile: [
    ["k42-sensoren", "Sensoren, Tasten und Riechen", "4–8"],
    ["k42-auge", "Auge", "9–12"],
    ["k42-ohr", "Ohr", "13–15"],
    ["k42-muskeltypen", "Muskeltypen und elektrische Synapsen", "17–23"],
    ["k42-kontraktion", "Skelettmuskel und Kontraktion", "24–31"],
    ["k42-epithelbau", "Epithel: Aufbau und Zellkontakte", "33–39"],
    ["k42-epithelarten", "Epithel: Formen und Drüsen", "40–48"],
    ["k42-bindegewebe", "Binde- und Fettgewebe", "50–56"],
    ["k42-knochen", "Knorpel und Knochen", "57–61"]] },
  { prof: "K", info: "K. 5", name: "Genetik", teile: [
    ["k5-grundlagen", "Grundbegriffe", "1–6"],
    ["k5-varianten", "Genetische Varianten und CYP2D6", "7–11"],
    ["k5-erbgang", "Genotyp, Phänotyp und Erbgänge", "12–16"],
    ["k5-splicing", "Transkription und Splicing", "17–21"],
    ["k5-sma", "Spinale Muskelatrophie", "22–28"]] },
  { prof: "K", info: "K. 6", name: "Tumorbiologie", teile: [
    ["k6-entstehung", "Entstehung und Grundbegriffe", "3–8"],
    ["k6-zyklus", "Zellzyklus und p53", "9–15"],
    ["k6-zelltod", "Apoptose und Nekrose", "13–18"],
    ["k6-therapie", "Angriffspunkte der Therapie", "19–27"],
    ["k6-metastasen", "Angiogenese und Metastasen", "28–31"],
    ["k6-resistenz", "Nebenwirkungen und Resistenz", "32–37"]] },

  { prof: "S", info: "S. 1", name: "Membran und Zelle", teile: [
    ["s1-leben", "Einteilung des Lebens, Archaea und Fettsäuren", "2–9"],
    ["s1-lipide", "Membranlipide und Signale", "10–19"],
    ["s1-bakterien", "Bakterien einteilen", "20–29"],
    ["s1-bakterienbau", "Aufbau der Bakterien", "30–37"],
    ["s1-tier", "Eukaryonten und tierische Zelle", "38–45"],
    ["s1-pilze", "Pilze: Einteilung und Aufbau", "46–54"],
    ["s1-einfachzucker", "Kohlenhydrate: Einfachzucker", "55–70"],
    ["s1-mehrfachzucker", "Kohlenhydrate: Mehrfachzucker", "71–76"],
    ["s1-pilzvermehrung", "Wachstum und Vermehrung der Pilze", "77–83"],
    ["s1-pilzinfektion", "Hefen, Schimmelpilze und Mykosen", "84–96"],
    ["s1-pilzgifte", "Arzneipilze und Mykotoxine", "97–104"],
    ["s1-pflanze", "Pflanzenzelle, Zellwand und Vakuole", "105–121"]] },
  { prof: "S", info: "S. 2", name: "Viren und Proteine", teile: [
    ["s2-viren", "Viren: Aufbau und Erbgut", "2–9"],
    ["s2-aminosaeuren", "Aminosäuren", "10–21"],
    ["s2-struktur", "Struktur und Faltung der Proteine", "22–27"],
    ["s2-transkription", "Genregulation und Transkription", "28–38"],
    ["s2-translation", "Translation und Modifikationen", "39–46"],
    ["s2-virusvermehrung", "Virusvermehrung und Therapie", "47–54"],
    ["s2-prione", "Prione", "55–60"]] },
  { prof: "S", info: "S. 3 Stoffwechsel 1", name: "Enzyme und Abbau", teile: [
    ["s31-energie", "Energie und ATP", "2–5"],
    ["s31-enzyme", "Enzyme: Aufbau und Einteilung", "6–18"],
    ["s31-kinetik", "Enzymkinetik und Regulation", "19–24"],
    ["s31-glycolyse", "Verdauung, Glycolyse und Pyruvat", "25–33"],
    ["s31-fette", "Abbau von Fetten und Aminosäuren", "34–39"],
    ["s31-citrat", "Citratzyklus", "40–45"]] },
  { prof: "S", info: "S. 3 Stoffwechsel 2", name: "Atmungskette und Aufbau", teile: [
    ["s32-mito", "Mitochondrien", "2–4"],
    ["s32-atmung", "Atmungskette", "5–11"],
    ["s32-gluconeogenese", "Gluconeogenese und Glycogen", "12–21"],
    ["s32-fettsaeuren", "Synthese von Fettsäuren", "22–26"]] },
  { prof: "S", info: "S. 3 Stoffwechsel 3", name: "Photosynthese und Pentosephosphatweg", teile: [
    ["s33-algen", "Algen, Endosymbiose und Chloroplasten", "3–13"],
    ["s33-pigmente", "Licht und Pigmente", "14–26"],
    ["s33-licht", "Lichtreaktion", "27–42"],
    ["s33-calvin", "Calvin-Zyklus und Photorespiration", "43–45"],
    ["s33-pentose", "Pentosephosphatweg", "46–48"]] },
  { prof: "S", info: "S. 4", name: "Bio- und Gentechnologie", teile: [
    ["s4-vermehrung", "Selektion und Vermehrung von Pflanzen", "2–14"],
    ["s4-pflanzenkultur", "Pflanzliche Zellkulturen", "15–22"],
    ["s4-tierkultur", "Tierische Zellkulturen und Modelle", "23–32"],
    ["s4-crispr", "Gentechnik und CRISPR/Cas9", "33–39"],
    ["s4-vektoren", "Plasmide, Virenvektoren und PCR", "40–44"],
    ["s4-therapie", "Anwendung und Gentherapie", "45–53"]] },
];
const FRAGEN = {}; // Teilziel-id → Liste der Fragen
