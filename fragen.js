// Alle Lerninhalte. Aufbau: Themen > Lektionen > Fragen. Fragearten (am Feld erkennbar):
//   Auswahl:      { q, richtig: "…", falsch: { "Antwort": "warum falsch" }, e }
//   Mehrfach:     { q, richtig: ["…", "…"], falsch: { … }, e }
//   Wahr/Falsch:  { q, wahr: true|false, e }
//   Eintippen:    { q, text: ["Antwort", "auch gültig"], e }
//   Zuordnen:     { q, paare: { "links": "rechts" }, e }
// e = kurze Erklärung. Nach Änderungen: node pruefen.mjs
const BEISPIEL = true; // auf false, sobald die echten Unterlagen drin sind
const THEMEN = [
  {
    name: "Weg durch den Körper", info: "Pharmakokinetik", farbe: "#5b4bc4",
    lektionen: [
      { id: "ladme", name: "Aufnahme und Verteilung", fragen: [
        { q: "Was beschreibt die Pharmakokinetik?",
          richtig: "Was der Körper mit dem Arzneistoff macht",
          falsch: {
            "Was der Arzneistoff mit dem Körper macht": "Das ist die Pharmakodynamik, also Wirkung und Wirkmechanismus.",
            "Wie ein Arzneistoff hergestellt wird": "Damit beschäftigen sich die pharmazeutische Chemie und Technologie.",
            "Wie teuer eine Therapie ist": "Das ist Thema der Pharmakoökonomie." },
          e: "Kinetik heißt Bewegung: Aufnahme, Verteilung, Stoffwechsel und Ausscheidung." },
        { q: "Ordne die Buchstaben von ADME zu.",
          paare: { "A": "Aufnahme ins Blut", "D": "Verteilung im Körper", "M": "Umbau, vor allem in der Leber", "E": "Ausscheidung, z. B. über die Niere" },
          e: "ADME steht für Absorption, Distribution, Metabolismus und Exkretion." },
        { q: "Wie heißt der Anteil einer Dosis, der unverändert im Blutkreislauf ankommt?",
          text: ["Bioverfügbarkeit", "absolute Bioverfügbarkeit", "systemische Bioverfügbarkeit"],
          e: "Bei intravenöser Gabe beträgt die Bioverfügbarkeit definitionsgemäß 100 %." },
        { q: "Welche Form eines Arzneistoffs gelangt am leichtesten durch Zellmembranen (passive Diffusion)?",
          richtig: "Ungeladen und ausreichend lipophil",
          falsch: {
            "Geladen und hydrophil": "Geladene, hydrophile Teilchen kommen schlecht durch die lipophile Membran.",
            "An Plasmaproteine gebunden": "Der Komplex mit dem Protein ist zu groß. Nur der freie Anteil kann diffundieren.",
            "Als große, geladene Peptidkette": "Große, geladene Moleküle überwinden die Membran kaum durch passive Diffusion." },
          e: "Die Membran ist innen lipophil. Deshalb beeinflussen pKa und pH-Wert die Aufnahme." },
        { q: "Nur der nicht an Plasmaproteine gebundene Anteil eines Arzneistoffs kann am Rezeptor wirken.",
          wahr: true,
          e: "Der gebundene Anteil dient als Depot. Er steht mit dem freien Anteil im Gleichgewicht." } ] },
      { id: "abbau", name: "Abbau und Ausscheidung", fragen: [
        { q: "Was ist der First-Pass-Effekt?",
          richtig: "Abbau eines Teils des Stoffs, bevor er den großen Kreislauf erreicht",
          falsch: {
            "Die stärkere Wirkung der ersten Dosis": "Der Name meint die erste Passage durch Darmwand und Leber, nicht die erste Einnahme.",
            "Die Ausscheidung über die Niere": "Das ist die renale Elimination. Sie erfolgt aus dem Blutkreislauf.",
            "Die Bindung an Plasmaproteine": "Das betrifft die Verteilung, nicht den Abbau." },
          e: "Oral aufgenommene Stoffe gelangen über die Pfortader zuerst in die Leber." },
        { q: "Bei welchen Darreichungen wird der First-Pass-Effekt der Leber weitgehend umgangen?",
          richtig: ["Intravenöse Injektion", "Sublingualtablette", "Transdermales Pflaster"],
          falsch: { "Magensaftresistente Tablette": "Sie löst sich erst im Darm auf. Der Wirkstoff kommt trotzdem über die Pfortader in die Leber." },
          e: "Alles, was nicht über den Magen-Darm-Trakt aufgenommen wird, umgeht die Pfortader." },
        { q: "Wie viel Prozent der Ausgangskonzentration sind nach 2 Halbwertszeiten noch übrig (Kinetik 1. Ordnung)?",
          richtig: "25 %",
          falsch: {
            "50 %": "So viel ist nach einer Halbwertszeit übrig.",
            "12,5 %": "So viel ist nach drei Halbwertszeiten übrig.",
            "0 %": "Pro Halbwertszeit halbiert sich der Rest. Null wird rechnerisch nie erreicht." },
          e: "100 % → 50 % → 25 %. Nach etwa 5 Halbwertszeiten gilt ein Stoff als praktisch eliminiert." },
        { q: "Phase-I-Reaktionen koppeln den Arzneistoff an Glucuronsäure.",
          wahr: false,
          e: "Die Kopplung (Konjugation) ist Phase II. In Phase I wird oxidiert, reduziert oder hydrolysiert, oft durch CYP-Enzyme." },
        { q: "Wie heißt eine Vorstufe, die erst im Körper zum wirksamen Arzneistoff wird?",
          text: ["Prodrug", "Pro-Drug", "ein Prodrug"],
          e: "Beispiel: Enalapril wird im Körper zum wirksamen Enalaprilat." } ] },
    ],
  },
  {
    name: "Wirkstoffe erkennen", info: "Pharmakologie", farbe: "#0b7a75",
    lektionen: [
      { id: "endungen", name: "Endungen verraten viel", fragen: [
        { q: "Ordne jeden Wirkstoff seiner Gruppe zu.",
          paare: { "Ramipril": "ACE-Hemmer", "Bisoprolol": "Betablocker", "Simvastatin": "Statin", "Pantoprazol": "Protonenpumpenhemmer" },
          e: "Typische Endungen: -pril, -olol, -statin und -prazol." },
        { q: "Zu welcher Gruppe gehört Candesartan?",
          richtig: "AT1-Rezeptor-Antagonisten",
          falsch: {
            "ACE-Hemmer": "Die enden auf -pril, z. B. Ramipril oder Lisinopril.",
            "Calciumkanalblocker": "Dihydropyridine enden auf -dipin, z. B. Amlodipin.",
            "Betablocker": "Die enden meist auf -olol, z. B. Metoprolol." },
          e: "Die Endung -sartan steht für Antagonisten am AT1-Rezeptor. Sie senken den Blutdruck." },
        { q: "Welche dieser Wirkstoffe sind Statine?",
          richtig: ["Atorvastatin", "Rosuvastatin"],
          falsch: {
            "Nystatin": "Vorsicht, Falle: Nystatin ist ein Antimykotikum gegen Hefepilze.",
            "Somatostatin": "Das ist ein körpereigenes Hormon, das unter anderem die Ausschüttung von Wachstumshormon hemmt." },
          e: "Statine enden auf -vastatin und hemmen die HMG-CoA-Reduktase." },
        { q: "Welche Nebenwirkung ist für ACE-Hemmer typisch?",
          richtig: "Trockener Reizhusten",
          falsch: {
            "Hypokaliämie": "Eher umgekehrt: ACE-Hemmer können den Kaliumspiegel erhöhen.",
            "Gingivahyperplasie": "Zahnfleischwucherungen kennt man z. B. von Phenytoin, Ciclosporin und Calciumkanalblockern.",
            "Gelbfärbung der Zähne": "Das ist für Tetracycline während der Zahnentwicklung typisch." },
          e: "ACE baut auch Bradykinin ab. Wird es gehemmt, sammelt sich Bradykinin an und reizt die Atemwege." },
        { q: "Protonenpumpenhemmer neutralisieren bereits vorhandene Magensäure.",
          wahr: false,
          e: "Das tun Antazida. Protonenpumpenhemmer blockieren die H⁺/K⁺-ATPase und damit die Bildung neuer Säure." } ] },
      { id: "schmerz", name: "Schmerzmittel", fragen: [
        { q: "Welches Enzym hemmen klassische NSAR wie Ibuprofen?",
          richtig: "Cyclooxygenase",
          falsch: {
            "Acetylcholinesterase": "Die hemmen z. B. Donepezil und Rivastigmin.",
            "Xanthinoxidase": "Die hemmt Allopurinol, eingesetzt bei Gicht.",
            "HMG-CoA-Reduktase": "Die hemmen Statine." },
          e: "Ohne Cyclooxygenase (COX) entstehen weniger Prostaglandine. Das lindert Schmerz, Fieber und Entzündung." },
        { q: "Welches Organ ist bei einer Paracetamol-Überdosierung besonders gefährdet?",
          text: ["Leber", "die Leber"],
          e: "Das toxische Stoffwechselprodukt NAPQI wird durch Glutathion entgiftet. Ist dieses verbraucht, sterben Leberzellen ab." },
        { q: "Welcher Stoff ist das Antidot bei Paracetamol-Vergiftung?",
          richtig: "N-Acetylcystein",
          falsch: {
            "Naloxon": "Das ist das Antidot bei Opioid-Überdosierung.",
            "Flumazenil": "Das hebt die Wirkung von Benzodiazepinen auf.",
            "Vitamin K": "Das wird bei Überdosierung von Vitamin-K-Antagonisten gegeben." },
          e: "N-Acetylcystein liefert Cystein, aus dem die Leber neues Glutathion bildet." },
        { q: "Acetylsalicylsäure hemmt die Cyclooxygenase irreversibel.",
          wahr: true,
          e: "Sie acetyliert das Enzym. Thrombozyten haben keinen Zellkern und können es nicht nachbilden, daher hält die Wirkung ihre Lebensdauer lang an." },
        { q: "Welche Nebenwirkungen sind für Opioide wie Morphin typisch?",
          richtig: ["Obstipation", "Atemdepression", "Miosis"],
          falsch: { "Durchfall": "Opioide hemmen die Darmbewegung. Loperamid nutzt genau das gegen Durchfall." },
          e: "Diese Effekte werden vor allem über µ-Rezeptoren vermittelt. An Obstipation gewöhnt sich der Körper kaum." } ] },
    ],
  },
  {
    name: "Arzneiformen", info: "Pharmazeutische Technologie", farbe: "#b8336a",
    lektionen: [
      { id: "tabletten", name: "Tabletten und Kapseln", fragen: [
        { q: "Ordne jedem Hilfsstoff seine Aufgabe in der Tablette zu.",
          paare: { "Lactose": "Füllstoff", "Magnesiumstearat": "Schmiermittel", "Crospovidon": "Zerfallsmittel", "Povidon": "Bindemittel" },
          e: "Achtung bei den ähnlichen Namen: Povidon bindet, das quervernetzte Crospovidon quillt und sprengt die Tablette." },
        { q: "Warum bekommen manche Tabletten einen magensaftresistenten Überzug?",
          richtig: "Zum Schutz des Wirkstoffs vor Säure oder des Magens vor dem Wirkstoff",
          falsch: {
            "Damit sie im Magen schneller zerfallen": "Genau das soll der Überzug verhindern. Er löst sich erst bei höherem pH-Wert im Dünndarm.",
            "Damit der Wirkstoff den First-Pass-Effekt umgeht": "Der Wirkstoff wird im Darm aufgenommen und passiert weiterhin die Leber.",
            "Damit man sie unter der Zunge auflösen kann": "Dafür gibt es Sublingualtabletten, die im Mund rasch zerfallen." },
          e: "Beispiel: Pantoprazol ist säurelabil und braucht deshalb diesen Schutz." },
        { q: "Magensaftresistente Tabletten darf man bedenkenlos zerkauen.",
          wahr: false,
          e: "Dabei wird der Überzug zerstört und der Schutz geht verloren." },
        { q: "Aus welchem tierischen Material bestehen klassische Hartkapseln meist?",
          text: ["Gelatine", "aus Gelatine"],
          e: "Pflanzliche Alternativen bestehen meist aus Hypromellose (HPMC)." },
        { q: "Was bedeutet „retardiert“?",
          richtig: "Der Wirkstoff wird verlängert freigesetzt",
          falsch: {
            "Der Wirkstoff wird besonders schnell freigesetzt": "Das nennt man schnell freisetzend, z. B. bei Schmelztabletten.",
            "Die Tablette ist abgelaufen": "Mit der Haltbarkeit hat der Begriff nichts zu tun.",
            "Die Dosis ist niedriger": "Retardformen enthalten oft sogar mehr Wirkstoff, weil er über Stunden abgegeben wird." },
          e: "Vorteil: gleichmäßigere Blutspiegel und seltenere Einnahme." } ] },
      { id: "salben", name: "Salben und Emulsionen", fragen: [
        { q: "Bei welcher Emulsion ist Wasser die äußere Phase?",
          richtig: "O/W-Emulsion",
          falsch: {
            "W/O-Emulsion": "Hier sind Wassertröpfchen in Öl verteilt. Öl ist also die äußere Phase." },
          e: "Der erste Buchstabe nennt die innere Phase, der zweite die äußere. O/W heißt Öl in Wasser." },
        { q: "Wie heißt ein Hilfsstoff, der Öl und Wasser dauerhaft mischbar macht?",
          text: ["Emulgator", "ein Emulgator", "Emulgatoren"],
          e: "Emulgatoren besitzen einen hydrophilen und einen lipophilen Teil und lagern sich an der Grenzfläche an." },
        { q: "Ordne die Arzneiform ihrer Beschreibung zu.",
          paare: { "Salbe": "Einphasige Grundlage", "Creme": "Mehrphasig, mit Wasser und Fett", "Paste": "Hoher Anteil an Feststoff", "Gel": "Mit Gelbildner verdickte Flüssigkeit" },
          e: "Diese Einteilung halbfester Zubereitungen folgt dem Europäischen Arzneibuch." },
        { q: "Ein hoher HLB-Wert steht für einen eher hydrophilen Emulgator.",
          wahr: true,
          e: "Hohe HLB-Werte (etwa 8 bis 18) eignen sich für O/W-, niedrige (etwa 3 bis 6) für W/O-Emulsionen." },
        { q: "Was ist das Aufrahmen einer Emulsion?",
          richtig: "Tröpfchen sammeln sich oben, lassen sich aber wieder verteilen",
          falsch: {
            "Tröpfchen fließen unwiderruflich zusammen": "Das ist Koaleszenz. Sie führt zum Brechen der Emulsion.",
            "Die Emulsion wird durch Keime verdorben": "Das ist mikrobieller Verderb.",
            "Fett wird durch Sauerstoff ranzig": "Das ist Oxidation, also eine chemische Veränderung." },
          e: "Aufrahmen ist reversibel: Aufschütteln genügt. Eine gebrochene Emulsion lässt sich so nicht retten." } ] },
    ],
  },
];
