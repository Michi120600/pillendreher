// S. 1 Membran und Zelle
FRAGEN["s1-leben"] = [
  { q: "Wofür steht LUCA?", richtig: "Den letzten gemeinsamen Vorfahren aller heutigen Arten", falsch: {
      "Das nachweislich allererste Lebewesen auf der Erde": "Vor oder neben LUCA kann es anderes Leben gegeben haben. LUCA ist nur der Zweig, der überlebt hat.",
      "Den letzten gemeinsamen Vorfahren nur der Eukaryoten": "Dieser heißt LECA und ist viel jünger. LUCA steht auch vor Bakterien und Archaea." },
    e: "Last Universal Common Ancestor: vor etwa 4,2 Milliarden Jahren, der einzige Zweig, der sich durchgesetzt hat.", s: 4 },
  { q: "Warum fehlen Viren im Stammbaum des Lebens?", richtig: "Sie haben keinen eigenen Stoffwechsel", falsch: {
      "Sie besitzen keine Erbinformation": "Viren enthalten sehr wohl DNA oder RNA.",
      "Sie befallen ausschließlich Bakterien": "Das tun nur Bakteriophagen. Andere Viren befallen Tiere, Pflanzen oder Pilze." },
    e: "Ohne eigenen Stoffwechsel gelten Viren nicht als Lebewesen. Man kann sie deshalb nicht abtöten, sondern nur inaktivieren.", s: 2 },
  { q: "Welche Gruppen gehören zu den Prokaryota?", richtig: ["Archaea", "Bacteria"], falsch: {
      "Pilze": "Pilze haben einen echten Zellkern und sind Eukaryoten.",
      "Protozoen": "Protozoen sind zwar einzellig, haben aber einen Zellkern und sind Eukaryoten." },
    e: "Prokaryoten haben keinen Zellkern, „eu“ heißt gut oder echt.", s: 5 },
  { q: "Wie sind die Ketten in den Membranlipiden der Archaea an das Glycerol gebunden?", richtig: "Über Etherbindungen", falsch: {
      "Über Esterbindungen": "So sind die Fettsäuren bei Bakterien und Eukaryoten gebunden.",
      "Über Amidbindungen": "So hängt die Fettsäure bei Sphingolipiden am Sphingosin." },
    e: "Archaea sind an ihren abweichenden Membranbausteinen erkennbar: verethert statt verestert.", s: 6 },
  { q: "Wie nennt man Organismen, die besonders extreme Lebensräume bevorzugen?", text: ["Extremophile", "extremophil", "Extremophil", "Extremophilen"],
    e: "„phil“ heißt liebend. Viele Archaea gehören dazu.", s: 6 },
  { q: "Was bedeutet die Angabe 18:1 bei einer Fettsäure?", richtig: "18 C-Atome und eine Doppelbindung", falsch: {
      "18 C-Atome und eine Verzweigung": "Die zweite Zahl zählt Doppelbindungen. Fettsäuren sind fast immer unverzweigt.",
      "18 H-Atome und eine Doppelbindung": "Die erste Zahl zählt die C-Atome, nicht die H-Atome." },
    e: "Ölsäure ist 18:1, die gesättigte Stearinsäure ist 18:0.", s: 7 },
  { q: "Ordne die Begriffe zu Fettsäuren richtig zu.", paare: { "cis (Z)": "Ketten auf derselben Seite", "trans (E)": "Ketten auf gegenüberliegenden Seiten", "Elaidinsäure": "ungesättigte trans-Fettsäure", "α-Linolensäure": "dreifach ungesättigte Omega-3-Fettsäure" },
    e: "Merkhilfe: Z wie „zusammen“, E wie „entgegen“.", s: 8 },
  { q: "Warum ist α-Linolensäure eine essentielle Fettsäure?", richtig: "Der Körper kann sie nicht selbst herstellen", falsch: {
      "Sie ist die einzige Fettsäure, die Energie liefert": "Auch andere Fettsäuren liefern Energie. Essentiell sagt nur etwas über die Herkunft aus.",
      "Sie enthält keine Doppelbindungen": "Sie hat drei Doppelbindungen (18:3). Ohne Doppelbindung wäre sie gesättigt." },
    e: "Essentiell heißt immer: Die Nahrung muss es liefern.", s: 8 },
  { q: "Was passiert bei der Härtung von Pflanzenöl zu Margarine?", richtig: "Doppelbindungen werden hydriert", falsch: {
      "Esterbindungen werden hydrolysiert": "Das wäre eine Fettspaltung in Glycerol und Fettsäuren. Bei der Härtung bleibt das Triglycerid erhalten.",
      "Doppelbindungen werden neu gebildet": "Umgekehrt: Doppelbindungen verschwinden. Mehr Doppelbindungen machen ein Fett flüssiger." },
    e: "Wasserstoff und ein Katalysator sättigen die Fettsäuren in den Triglyceriden, aus Öl wird festes Fett.", s: 9 },
];

FRAGEN["s1-lipide"] = [
  { q: "Womit ist das Glycerol in einem Phosphoglycerolipid verestert?", richtig: "Mit zwei Fettsäuren und Phosphorsäure", falsch: {
      "Mit drei Fettsäuren": "Das ist ein Triglycerid, also ein Speicherfett ohne polaren Kopf.",
      "Mit einer Fettsäure und Sphingosin": "Sphingosin ersetzt in Sphingolipiden das Glycerol und ist nicht daran gebunden." },
    e: "Zwei apolare Fettsäuren und ein polarer Phosphorsäureester machen das Molekül amphiphil.", s: 12 },
  { q: "Ordne den Lipidklassen ihre Bausteine zu.", paare: { "Phosphoglycerolipid": "Glycerol + Phosphat", "Phosphosphingolipid": "Sphingosin + Phosphat", "Glykoglycerolipid": "Glycerol + Zucker", "Glykosphingolipid": "Sphingosin + Zucker" },
    e: "Der Name verrät alles: Phospho oder Glyko nennt den Kopf, glycero oder sphingo das Rückgrat.", s: 11 },
  { q: "Wie ist die Fettsäure in Phosphosphingolipiden gebunden?", richtig: "Als Amid am Sphingosin", falsch: {
      "Als Ester am Glycerol": "Das gilt für Phosphoglycerolipide. Sphingolipide enthalten kein Glycerol.",
      "Als Ether am Glycerol": "Etherbindungen sind typisch für die Membranlipide der Archaea." },
    e: "Sphingosin trägt eine Aminogruppe, daher entsteht mit der Fettsäure ein Amid statt eines Esters.", s: 13 },
  { q: "Welcher Rest hängt im Lecithin am Phosphat?", text: ["Cholin", "Cholinrest", "Choline"],
    e: "Lecithin ist Phosphatidylcholin. Nur dieser Rest am Phosphat unterscheidet es von Phosphatidylethanolamin oder Phosphatidylserin.", s: 12 },
  { q: "Warum ist der Inosit im Phosphatidylinositol kein Kohlenhydrat?", richtig: "In seinem Ring fehlt der Sauerstoff", falsch: {
      "Er trägt keine Hydroxygruppen": "Inosit hat mehrere OH-Gruppen, deshalb sieht er einem Zucker so ähnlich.",
      "In seinem Ring sitzt ein Stickstoff": "Der Ring des Inosits besteht nur aus C-Atomen." },
    e: "Ein ringförmiger Zucker hat ein O-Atom im Ring, Inosit nur sechs C-Atome.", s: 12 },
  { q: "Wo kommen Cerebroside vor allem vor?", richtig: "In myelinhaltigem Gewebe des ZNS", falsch: {
      "In der Zellwand von Bakterien": "Dort sitzt Murein. Cerebroside sind Membranlipide.",
      "In der Membran von Archaea": "Archaea haben Etherlipide mit Glycerol, keine Cerebroside als Hauptbaustein." },
    e: "Cerebroside sind Glykosphingolipide: Zucker, Sphingosin und eine Fettsäure.", s: 15 },
  { q: "Welches Enzym der Arachidonsäure-Kaskade hemmt Acetylsalicylsäure?", richtig: "Cyclooxygenase (COX)", falsch: {
      "Lipoxygenase (LOX)": "Sie führt zu HETE und Leukotrienen und wird von Acetylsalicylsäure nicht gehemmt.",
      "Phospholipase A₂ (PLA₂)": "Sie löst Arachidonsäure aus der Membran, also einen Schritt vor dem Angriffspunkt." },
    e: "Ohne COX fehlt PGH₂, die Vorstufe der Prostaglandine, und die Entzündung wird gebremst.", s: 17 },
  { q: "Welche Stoffe entstehen über den COX-Weg aus Arachidonsäure?", richtig: ["Prostaglandine", "Thromboxan"], falsch: {
      "Leukotriene": "Sie entstehen über die Lipoxygenase (LOX).",
      "5-HETE": "Hydroxyeicosatetraensäuren wie 5-HETE entstehen über den LOX-Weg." },
    e: "COX macht aus Arachidonsäure zuerst PGH₂, daraus werden PGE₂, PGI₂, TXA₂ und andere.", s: 17 },
  { q: "Was kennzeichnet die Ferroptose?", richtig: "Eisenanreicherung und Lipidperoxidation", falsch: {
      "DNA-Fragmentierung und apoptotische Körper": "Das sind Merkmale der Apoptose.",
      "Caspase-1 und Freisetzung von Zytokinen": "Das ist typisch für die Pyroptose, einen entzündlichen Zelltod." },
    e: "Ferrum heißt Eisen: ein eisenabhängiger Zelltod, bei dem Membranlipide oxidiert werden.", s: 18 },
];

FRAGEN["s1-bakterien"] = [
  { q: "Welche Kokken lagern sich zu Trauben zusammen?", richtig: "Staphylokokken", falsch: {
      "Streptokokken": "Sie bilden Ketten.",
      "Diplokokken": "Sie liegen paarweise.",
      "Tetraden": "Hier liegen vier Kokken in einem Quadrat." },
    e: "Kokken sind kugelig, Bazillen stäbchenförmig wie E. coli.", s: 23 },
  { q: "Was gilt für fakultativ aerobe Bakterien?", richtig: "Sie kommen ohne O₂ aus, wachsen mit O₂ aber besser", falsch: {
      "Sie sterben, sobald O₂ vorhanden ist": "Das beschreibt obligat anaerobe Bakterien.",
      "Sie brauchen O₂, aber weniger als in der Luft enthalten ist": "Das beschreibt mikroaerobe Bakterien." },
    e: "Fakultativ heißt wahlweise, obligat heißt zwingend.", s: 25 },
  { q: "Was zeichnet lithotrophe Bakterien aus?", richtig: "Anorganische Stoffe als Elektronendonator", falsch: {
      "Organische Stoffe als Elektronendonator": "Das ist organotroph, z. B. mit Zuckern oder Fettsäuren.",
      "Organische Stoffe als Kohlenstoffquelle": "Das ist heterotroph. Lithotroph beschreibt den Elektronendonator." },
    e: "„lithos“ heißt Stein: Solche Bakterien nutzen z. B. Wasserstoff, Schwefel oder Eisen.", s: 26 },
  { q: "Woher nehmen autotrophe Bakterien ihren Zellkohlenstoff?", richtig: "Aus CO₂", falsch: {
      "Aus organischen Verbindungen": "Das machen heterotrophe Bakterien.",
      "Aus Licht": "Licht liefert nur Energie (phototroph), aber keinen Kohlenstoff." },
    e: "Autotroph und heterotroph beschreiben die Kohlenstoffquelle, photo und chemo die Energiequelle.", s: 26 },
  { q: "Bringe die Schritte der Gram-Färbung in die richtige Reihenfolge.", paare: { 1: "Färben mit Kristallviolett und Jod", 2: "Waschen mit Ethanol", 3: "Gegenfärben, z. B. mit Fuchsin" },
    e: "Grampositive Zellen behalten beim Waschen das Violett, gramnegative verlieren es und werden durch die Gegenfärbung rot.", s: 27 },
  { q: "Mykobakterien lassen sich mit der Gram-Färbung eindeutig als grampositiv einordnen.", wahr: false,
    e: "Mykobakterien gelten weder als grampositiv noch als gramnegativ. Nicht jedes Bakterium passt in dieses Schema.", s: 27 },
  { q: "Was findest du in der Hülle gramnegativer Bakterien?", richtig: ["Lipopolysaccharide", "Eine äußere Membran"], falsch: {
      "Teichonsäuren": "Sie sind typisch für die dicke Mureinschicht grampositiver Bakterien.",
      "Eine dicke, vielschichtige Mureinhülle": "Dick ist das Murein bei grampositiven Bakterien. Bei gramnegativen liegt nur eine dünne Schicht zwischen den Membranen." },
    e: "Gramnegativ heißt zwei Membranen mit wenig Murein dazwischen, grampositiv eine Membran mit viel Murein darüber.", s: 28 },
  { q: "Ordne die Bakterien ihrem Temperaturbereich zu.", paare: { "psychrophil": "0 bis 20 °C", "mesophil": "20 bis 45 °C", "thermophil": "45 bis 70 °C", "hyperthermophil": "70 bis 110 °C" },
    e: "Krankheitserreger des Menschen sind passend zur Körpertemperatur meist mesophil.", s: 29 },
  { q: "Wie nennt man Bakterien, die einen hohen Salzgehalt bevorzugen?", text: ["halophil", "Halophile", "halophile", "Halophile Bakterien"],
    e: "„hals“ heißt Salz. Hoher Zuckergehalt wäre saccharophil, hoher Druck barophil.", s: 29 },
];

FRAGEN["s1-bakterienbau"] = [
  { q: "Welche Aufgaben hat die Schleimkapsel von Bakterien?", richtig: ["Schutz im Biofilm", "Anheftung am Substrat"], falsch: {
      "Herstellung von Proteinen": "Das machen die Ribosomen im Zytoplasma.",
      "Speicherung der Erbinformation": "Die DNA liegt als Kernäquivalent und in Plasmiden im Zytoplasma." },
    e: "Die Kapsel besteht meist aus Polysacchariden, Polypeptiden oder Hyaluronsäure und hilft auch bei der Koloniebildung.", s: 30 },
  { q: "Welche Moleküle verstärken bei Bakterien meist anstelle von Sterolen die Membran?", text: ["Hopanoide", "Hopanoid", "Hopane", "Hopan"],
    e: "Sie übernehmen die Rolle, die Cholesterol bei Tieren und Ergosterol bei Pilzen hat.", s: 31 },
  { q: "Welches Lipid dominiert in der Membran vieler Bakterien?", richtig: "Phosphatidylethanolamin", falsch: {
      "Phosphatidylglycerin": "Es kommt zwar vor, aber in deutlich kleinerer Menge.",
      "Cholesterol": "Bakterien haben meist keine Sterole. Cholesterol ist typisch für tierische Membranen." },
    e: "Phosphatidylethanolamin (PE) macht oft 70 bis 80 % der Lipide aus.", s: 31 },
  { q: "Woraus bestehen die Zuckerketten des Mureins?", richtig: "Abwechselnd aus N-Acetyl-Muraminsäure und N-Acetyl-Glukosamin", falsch: {
      "Durchgehend aus N-Acetyl-Glukosamin ohne einen zweiten Baustein": "Das ist Chitin, das in der Zellwand von Pilzen vorkommt.",
      "Durchgehend aus β-1,4-verknüpfter Glucose ohne Stickstoff": "Das ist Cellulose in der pflanzlichen Zellwand." },
    e: "Murein ist ein Heteropolymer. Peptide verbinden die Ketten zum Mureinsacculus, der dem Bakterium die Form gibt.", s: 32 },
  { q: "Welches Enzym blockiert Penicillin irreversibel?", richtig: "D-Alanin-Transpeptidase", falsch: {
      "β-Lactamase": "Dieses Enzym zerstört Penicillin und macht Bakterien resistent.",
      "DNA-abhängige RNA-Polymerase": "Die bakterielle RNA-Polymerase wird von Rifampicin gehemmt, nicht von Penicillin." },
    e: "Ohne Transpeptidase fehlen die Peptidquerverbindungen im Murein, die Zellwand wird instabil.", s: 33 },
  { q: "Wie macht β-Lactamase ein Bakterium gegen Penicillin resistent?", richtig: "Sie wandelt Penicillin in eine unwirksame Form um", falsch: {
      "Sie pumpt Penicillin wieder aus der Zelle hinaus": "Das wäre eine Effluxpumpe. β-Lactamase ist ein spaltendes Enzym.",
      "Sie ersetzt das Murein durch einen anderen Baustoff": "Das Murein bleibt gleich. Verändert wird das Antibiotikum." },
    e: "Das Enzym öffnet den β-Lactam-Ring, es entsteht unwirksame Penicillinsäure.", s: 33 },
  { q: "Plasmide verdoppeln sich nur gemeinsam mit dem Bakterienchromosom.", wahr: false,
    e: "Plasmide replizieren unabhängig vom Chromosom. Sie tragen oft Resistenzgene und können durch horizontalen Gentransfer weitergegeben werden.", s: 35 },
  { q: "Aus welchen Untereinheiten besteht das bakterielle Ribosom?", richtig: "30S und 50S", falsch: {
      "40S und 60S": "Das sind die Untereinheiten des 80S-Ribosoms der Eukaryoten.",
      "20S und 50S": "Rechnerisch wären das 70, aber Svedberg-Einheiten darf man nicht einfach addieren." },
    e: "Zusammen ergeben sie 70S, weil S die Sedimentationsgeschwindigkeit und nicht die Masse angibt.", s: 36 },
  { q: "Ordne die Merkmale von Prokaryonten und Eukaryonten zu.", paare: { "DNA der Prokaryonten": "frei im Zytoplasma", "DNA der Eukaryonten": "vor allem im Zellkern", "Ribosomen der Prokaryonten": "70S", "Ribosomen der Eukaryonten": "80S im Zytoplasma" },
    e: "Prokaryonten haben auch keine Mitochondrien und kein ER und sind mit 0,2 bis 5 µm deutlich kleiner.", s: 37 },
  { q: "Was ist das Kernäquivalent eines Bakteriums?", richtig: "Das Chromosom, frei im Zytoplasma", falsch: {
      "Ein Zellkern mit einfacher Membran": "Bakterien haben gar keine Kernmembran, auch keine einfache.",
      "Ein Plasmid mit Resistenzgenen": "Plasmide liegen zusätzlich vor. Den Großteil der DNA enthält das Chromosom." },
    e: "Äquivalent heißt gleichwertig: Es erfüllt die Aufgabe des Zellkerns, hat aber keine Hülle. Die DNA ist typischerweise ringförmig geschlossen.", s: 34 },
];

FRAGEN["s1-tier"] = [
  { q: "Pilze sind näher mit Pflanzen verwandt als mit Tieren.", wahr: false,
    e: "Pilze und Tiere gehören gemeinsam zu den Opisthokonta. Höhere Pflanzen stehen bei den Archaeplastida.", s: 40 },
  { q: "Ordne das typische Membransterol zu.", paare: { "Tierzelle": "Cholesterol", "Pilzzelle": "Ergosterol", "Pflanzenzelle": "Phytosterine, z. B. Sitosterol" },
    e: "Dieser Unterschied ist pharmazeutisch wichtig: Viele Antimykotika zielen auf das Sterol der Pilze.", s: 41 },
  { q: "Was bewirkt Cholesterol in der tierischen Zellmembran?", richtig: "Es beeinflusst die Fluidität", falsch: {
      "Es bildet Kanäle für Ionen": "Kanäle werden von integralen Membranproteinen gebildet.",
      "Es dient als Erkennungsmerkmal außen auf der Zelle": "Das übernehmen Kohlenhydrate an Glykoproteinen und Glykolipiden." },
    e: "Cholesterol sitzt zwischen den Fettsäureschwänzen der Phospholipide.", s: 41 },
  { q: "Welche Strukturen haben eine Doppelmembran?", richtig: ["Zellkern", "Mitochondrium", "Plastiden"], falsch: {
      "Golgi-Apparat": "Er hat nur eine einfache Membran und gehört zum Endomembransystem.",
      "Lysosom": "Es ist von einer einzigen Biomembran umgeben." },
    e: "Merkhilfe: Alles mit eigener DNA (Kern, Mitochondrien, Plastiden) hat zwei Membranen.", s: 42 },
  { q: "Welche Struktur der Tierzelle hat gar keine Membran?", richtig: "Centriol", falsch: {
      "Peroxisom": "Es hat eine einfache Membran.",
      "Endoplasmatisches Reticulum": "Es besteht aus Membranschläuchen und Zisternen mit einfacher Membran." },
    e: "Auch Ribosomen und das Cytoskelett kommen ohne Membran aus.", s: 42 },
  { q: "Bringe den Weg eines Proteins, das die Zelle verlassen soll, in die richtige Reihenfolge.", paare: { 1: "Synthese am rauen ER", 2: "Vesikel zur cis-Seite des Golgi-Apparats", 3: "Modifikation im Golgi-Apparat", 4: "Versand von der trans-Seite" },
    e: "Der Golgi-Apparat ist die Poststelle der Zelle: annehmen, bearbeiten, verschicken.", s: 43 },
  { q: "Von welchem Organell stammen primäre Lysosomen?", richtig: "Vom Golgi-Apparat", falsch: {
      "Vom Mitochondrium": "Mitochondrien liefern ATP und schnüren keine Lysosomen ab.",
      "Vom Peroxisom": "Das Peroxisom ist ein eigenes Organell mit einfacher Membran und bildet keine Lysosomen." },
    e: "Verschmilzt ein primäres Lysosom mit einem Phagosom, entsteht ein sekundäres Lysosom, in dem verdaut wird.", s: 44 },
  { q: "Durch welchen Reaktionstyp zerlegen Lysosomen Makromoleküle in ihre Monomere?", text: ["Hydrolyse", "hydrolytische Spaltung", "hydrolytisch", "Hydrolysen", "Hydrolysereaktion", "Hydrolysis"],
    e: "Bindungen werden unter Einbau von Wasser gespalten. So werden Proteine, Polysaccharide, Nucleinsäuren und Lipide abgebaut.", s: 44 },
  { q: "Welche Bindungen spaltet die α-Amylase aus Speichel und Bauchspeicheldrüse?", richtig: "α-1,4-glykosidische Bindungen", falsch: {
      "β-1,4-glykosidische Bindungen": "Solche Bindungen in Cellulose kann α-Amylase nicht spalten. In Lactose spaltet sie die Lactase.",
      "Esterbindungen in Triglyceriden": "Dafür sind Lipasen zuständig." },
    e: "Stärke ist α-verknüpft und damit verdaubar. Diese erste Stufe der Verdauung läuft extrazellulär ab.", s: 45 },
  { q: "Welche Organellen gehören zum Endomembransystem?", richtig: ["Raues und glattes ER", "Golgi-Apparat", "Lysosomen"], falsch: {
      "Mitochondrien": "Sie haben eine Doppelmembran und eigene DNA und sind nicht über Vesikel an das System angebunden.",
      "Ribosomen": "Sie haben gar keine Membran, auch wenn viele außen am rauen ER sitzen." },
    e: "Alle drei haben eine einfache Membran und tauschen Material über Vesikel aus.", s: 43 },
];

FRAGEN["s1-pilze"] = [
  { q: "Was ist ein opportunistischer Pilzerreger?", richtig: "Er macht vor allem bei geschwächter Abwehr krank", falsch: {
      "Er macht jeden krank, der mit ihm in Kontakt kommt": "Das wäre kein Opportunist. Gesunde haben mit solchen Pilzen meist kein Problem.",
      "Er befällt nur Pflanzen und niemals Menschen": "Das sind Pflanzenparasiten. Opportunisten nutzen eine Schwäche des Menschen aus." },
    e: "Er ist oft in der Umgebung vorhanden und nutzt die Gelegenheit, z. B. bei starker Immunsuppression.", s: 47 },
  { q: "Welche Pilze sind die Ascomycota?", richtig: "Schlauchpilze", falsch: {
      "Ständerpilze": "Das sind die Basidiomycota.",
      "Knäuelpilze": "Das sind die Glomeromycotina, die Mykorrhiza bilden." },
    e: "Benannt sind sie nach ihren Fortpflanzungsstrukturen: Die Sporen liegen im Schlauch (Ascus) oder sitzen auf einem Ständer (Basidie).", s: 48 },
  { q: "Wie kommen saprophytische Pilze an ihre Nährstoffe?", richtig: "Sie geben Exoenzyme in das Substrat ab", falsch: {
      "Sie bauen Zucker mithilfe von Licht auf": "Pilze haben keine Chloroplasten und sind heterotroph.",
      "Sie verschlingen feste Partikel und verdauen sie innen": "Die Zellwand verhindert das. Verdaut wird außerhalb der Zelle." },
    e: "Pilze verdauen außerhalb und nehmen danach die gelösten Stoffe auf.", s: 50 },
  { q: "Ordne die Lebensweisen von Pilzen zu.", paare: { "Saprophyt": "nutzt totes organisches Material", "Parasit": "lebt auf Kosten eines lebenden Wirts", "Mykorrhiza": "Symbiose mit Pflanzenwurzeln", "Flechte": "Symbiose mit Algen oder Cyanobakterien" },
    e: "Mykorrhiza und Flechten sind Symbiosen, beide Partner haben etwas davon.", s: 50 },
  { q: "Welche Stoffe nutzen Pilze als Speicherstoffe?", richtig: ["Glykogen", "Fett", "Polyphosphat"], falsch: {
      "Stärke": "Sie ist der Speicherstoff der Pflanzen.",
      "Chitin": "Es ist ein Gerüststoff der Zellwand und kein Speicher." },
    e: "Glykogen speichern Pilze genauso wie Tiere.", s: 52 },
  { q: "Bringe den Aufbau der Pilzhülle von außen nach innen in die richtige Reihenfolge.", paare: { 1: "Mannoproteine", 2: "β-Glukane", 3: "Chitin", 4: "Zellmembran mit Ergosterol" },
    e: "Die ersten drei Schichten bilden die Zellwand. Sie ist ein guter Angriffspunkt für Arzneistoffe, weil tierische Zellen keine haben.", s: 53 },
  { q: "Wie heißt das Sterol, an dem viele Mittel gegen Pilze ansetzen?", text: ["Ergosterol", "Ergosterin"],
    e: "Menschliche Zellen haben stattdessen Cholesterol. Dadurch kann man den Pilz gezielt treffen.", s: 53 },
  { q: "Warum wirkt Penicillin nicht gegen Pilze?", richtig: "Pilze haben kein Murein", falsch: {
      "Pilze haben keine Zellwand": "Pilze haben eine Zellwand, sie besteht aber aus Glukanen, Chitin und Mannoproteinen.",
      "Pilze haben keine Zellmembran": "Jede Zelle hat eine Zellmembran, und Penicillin greift dort auch gar nicht an." },
    e: "Penicillin stört den Aufbau von Murein, und das gibt es nur bei Bakterien.", s: 53 },
  { q: "Worin unterscheiden sich die β-Glukane der Pilze von Cellulose?", richtig: "In der Verknüpfung: β-1,3 und β-1,6 statt β-1,4", falsch: {
      "Im Baustein: Galactose statt Glucose": "Beide bestehen aus Glucose.",
      "In der Form der Bindung: α-1,4 statt β-1,4": "α-1,4 ist die Verknüpfung der Stärke. β-Glukane sind β-verknüpft." },
    e: "Gleicher Baustein, andere Bindung und damit ein anderes Polymer.", s: 54 },
];

FRAGEN["s1-einfachzucker"] = [
  { q: "Zu welcher Zuckergruppe gehört Fructose?", richtig: "Ketohexosen", falsch: {
      "Aldohexosen": "Dazu gehört Glucose mit ihrer Aldehydgruppe an C1.",
      "Ketopentosen": "Fructose hat sechs C-Atome, nicht fünf." },
    e: "Fructose trägt die Ketogruppe an C2 und hat wie Glucose sechs C-Atome.", s: 57 },
  { q: "Ordne die Begriffe zur Ringform der Zucker zu.", paare: { "Furan": "Fünfring mit Sauerstoff", "Pyran": "Sechsring mit Sauerstoff", "Halbacetal": "freie OH-Gruppe am C-Atom", "Acetal": "zwei OR-Gruppen, keine freie OH-Gruppe" },
    e: "Daher kommen die Namen Furanose und Pyranose.", s: 58 },
  { q: "Wann ist ein C-Atom ein Chiralitätszentrum?", richtig: "Wenn es vier verschiedene Substituenten trägt", falsch: {
      "Wenn es an einer Doppelbindung beteiligt ist": "Dann hat es höchstens drei Bindungspartner. Doppelbindungen beschreibt man mit E und Z.",
      "Wenn es mindestens zwei gleiche Substituenten trägt": "Zwei gleiche Reste machen das Atom gerade nicht chiral." },
    e: "Bild und Spiegelbild lassen sich dann nicht zur Deckung bringen, wie linke und rechte Hand.", s: 60 },
  { q: "Bringe die Bestimmung von R und S in die richtige Reihenfolge.", paare: { 1: "Prioritäten 1 bis 4 vergeben", 2: "Substituent 4 nach hinten drehen", 3: "Von 1 über 2 nach 3 zählen", 4: "Drehsinn ablesen" },
    e: "Diese Regeln heißen Cahn-Ingold-Prelog-Konvention.", s: 60 },
  { q: "Priorität 4 zeigt nach hinten: Verläuft die Zählrichtung von 1 nach 3 im Uhrzeigersinn, ist das Zentrum S-konfiguriert.", wahr: false,
    e: "Im Uhrzeigersinn ist R (rectus = rechts herum). S (sinister) steht für links herum.", s: 61 },
  { q: "Wann liegt bei D-Glucopyranose das β-Anomer vor?", richtig: "Anomeres Zentrum und Referenzatom sind gleich konfiguriert", falsch: {
      "Anomeres Zentrum und Referenzatom sind verschieden konfiguriert": "R/S ergibt das α-Anomer.",
      "Das anomere Zentrum trägt die höchste Lokantenziffer": "Das anomere Zentrum hat bei Glucose die Ziffer 1. Die höchste Ziffer unter den chiralen Atomen hat das Referenzatom." },
    e: "β heißt „beide gleich“ (R/R oder S/S), bei α sind sie unterschiedlich.", s: 63 },
  { q: "Wie heißt die Umwandlung zwischen α- und β-D-Glucose in wässriger Lösung?", text: ["Mutarotation", "Anomerisierung"],
    e: "Der Ring öffnet sich kurz zur offenen Form und schließt sich neu. Dabei ändert sich der Drehwinkel der Lösung.", s: 66 },
  { q: "Was gilt für β-D-Glucose in Wasser?", richtig: ["Die OH-Gruppe an C1 steht äquatorial", "Sie überwiegt gegenüber der α-Form"], falsch: {
      "Die OH-Gruppe an C1 steht axial": "Das ist bei der α-Form so.",
      "Sie liegt überwiegend offenkettig vor": "Offenkettig sind nur etwa 0,02 % der Glucosemoleküle." },
    e: "Im Gleichgewicht liegen etwa 64 % β- und 36 % α-Form vor, weil äquatorial mehr Platz ist.", s: 66 },
  { q: "Wodurch unterscheidet sich D-Glucuronsäure von D-Glucose?", richtig: "C6 ist zur Carbonsäure oxidiert", falsch: {
      "C1 und C6 sind zu Carbonsäuren oxidiert": "Das ist die Glucarsäure, eine Arsäure.",
      "C1 ist zum Alkohol reduziert": "Das ist Sorbit, ein Zuckeralkohol." },
    e: "Bei Uronsäuren wird die CH₂OH-Gruppe am Ende oxidiert, die Aldehydfunktion bleibt erhalten.", s: 68 },
];

FRAGEN["s1-mehrfachzucker"] = [
  { q: "Wie sind die Bausteine der Saccharose verknüpft?", richtig: "Glucose-α-(1→2)-Fructose", falsch: {
      "Galactose-β-(1→4)-Glucose": "Das ist Lactose, der Milchzucker.",
      "Glucose-α-(1→4)-Glucose": "Das ist Maltose, der Malzzucker." },
    e: "Saccharose ist Rohr- oder Rübenzucker. Beide anomeren Zentren sind an der Bindung beteiligt.", s: 71 },
  { q: "Was gilt für Lactose?", richtig: ["Sie enthält Galactose und Glucose", "Sie ist β-1→4-verknüpft"], falsch: {
      "Sie heißt auch Rübenzucker": "Rübenzucker ist Saccharose. Lactose ist Milchzucker.",
      "Sie ist ein Polysaccharid": "Lactose besteht nur aus zwei Bausteinen und ist ein Disaccharid." },
    e: "Lac heißt Milch. Lactase, eine β-Galactosidase, spaltet diesen Zucker im Darm.", s: 71 },
  { q: "Ordne die Begriffe zu Polysacchariden zu.", paare: { "Homoglykan": "nur eine Art Einfachzucker", "Heteroglykan": "mehrere verschiedene Bausteine", "Ballaststoff": "unverdaubares Polysaccharid" },
    e: "Stärke ist ein verdaubares Homoglykan, Cellulose ein unverdaubares und damit ein Ballaststoff.", s: 72 },
  { q: "Was unterscheidet Amylopektin von Amylose?", richtig: "Es hat zusätzliche α-1,6-Verzweigungen", falsch: {
      "Es hat β-1,4- statt α-1,4-Bindungen": "β-1,4 kommt in Cellulose vor. Beide Stärkeanteile sind α-verknüpft.",
      "Es macht den kleineren Teil der Stärke aus": "Amylopektin stellt 70 bis 80 %, Amylose nur 20 bis 30 %." },
    e: "Amylose ist linear, Amylopektin stark verzweigt.", s: 73 },
  { q: "Warum kannst du Cellulose nicht verdauen, Stärke aber schon?", richtig: "Cellulose ist β-1,4-verknüpft", falsch: {
      "Cellulose besteht aus Fructose": "Beide bestehen aus Glucose. Der Unterschied liegt in der Bindung.",
      "Cellulose ist stärker verzweigt": "Cellulose ist unverzweigt. Verzweigt ist das Amylopektin der Stärke." },
    e: "Unsere Amylasen spalten nur α-Bindungen. Für die β-Bindung der Cellulose fehlt uns das Enzym.", s: 74 },
  { q: "Aus welchem Baustein ist Chitin aufgebaut?", text: ["N-Acetylglucosamin", "N-Acetyl-Glucosamin", "N-Acetylglukosamin", "N-Acetyl-Glukosamin", "N-Acetyl-D-Glucosamin", "N-Acetyl-D-Glukosamin", "Acetylglucosamin", "Acetylglukosamin", "GlcNAc"],
    e: "Chitin ist ein β-1,4-verknüpftes Homopolymer. Derselbe Baustein steckt auch im Murein der Bakterien.", s: 76 },
  { q: "Ordne den Kohlenhydraten ihre glykosidischen Bindungen zu.", paare: { "Amylose": "nur α-1,4", "Amylopektin": "α-1,4 und α-1,6", "Cellulose": "nur β-1,4", "Saccharose": "α-1,2" },
    e: "Merkhilfe: A wie Amylose, A wie α. Die 1,6-Bindungen sind die Verzweigungsstellen.", s: 73 },
  { q: "Worin unterscheidet sich Chitin von Cellulose?", richtig: "Seine Bausteine tragen eine N-Acetylgruppe", falsch: {
      "Seine Bausteine sind α- statt β-verknüpft": "Beide sind β-1,4-glykosidisch verknüpft.",
      "Seine Ketten enthalten verschiedene Bausteine": "Chitin ist wie Cellulose ein Homopolymer aus nur einem Baustein." },
    e: "Bei Chitin sitzt an C2 statt der OH-Gruppe eine NH-Gruppe mit Acetylrest. Es kommt in der Zellwand der Pilze vor.", s: 76 },
];

FRAGEN["s1-pilzvermehrung"] = [
  { q: "Was ist das Mycel eines Pilzes?", richtig: "Die Gesamtheit aller Hyphen", falsch: {
      "Der oberirdische Hut mit Stiel": "Das ist der Fruchtkörper, ein Produkt der sexuellen Vermehrung.",
      "Die Querwand zwischen zwei Pilzzellen": "Das ist ein Septum. Es hat einen Porus für den Austausch." },
    e: "Hyphen sind die einzelnen Zellfäden, zusammen bilden sie den eigentlichen Pilzkörper.", s: 77 },
  { q: "Hyphen wachsen nur an ihrer Spitze.", wahr: true,
    e: "Neues Zellmaterial wird an der Spitze eingebaut. So dringt der Pilz immer weiter in sein Substrat vor.", s: 77 },
  { q: "Bringe die sexuelle Vermehrung der Dikarya in die richtige Reihenfolge.", paare: { 1: "Plasmogamie", 2: "Heterokaryotisches Stadium", 3: "Karyogamie", 4: "Meiose", 5: "Keimung der Sporen" },
    e: "Besonders ist die lange Phase, in der zwei verschiedene Kerne nebeneinander in einer Zelle liegen.", s: 78 },
  { q: "Wie heißt die Verschmelzung der Zellkerne?", text: ["Karyogamie", "Kariogamie", "Caryogamie", "Karyogamy"],
    e: "„karyon“ heißt Kern. Erst dadurch entsteht die diploide Zygote. Plasmogamie ist nur die Verschmelzung der Cytoplasmen.", s: 78 },
  { q: "Ordne die Sporenbegriffe der Pilze zu.", paare: { "Endosporen": "entstehen innen im Behälter", "Exosporen": "werden nach außen abgeschnürt", "Mitosporocysten": "vegetativer Weg", "Meiosporocysten": "sexueller Weg" },
    e: "Mitose liefert Klone, Meiose mischt das Erbgut neu.", s: 79 },
  { q: "Welche Spore ist der wichtigste asexuelle Sporentyp der Pilze?", richtig: "Konidie", falsch: {
      "Ascospore": "Sie entsteht sexuell im Schlauch der Schlauchpilze.",
      "Basidiospore": "Sie entsteht sexuell am Ständer der Ständerpilze." },
    e: "Konidien entstehen durch Mitose und werden sehr weit verstreut.", s: 80 },
  { q: "Wie können sich Pilze asexuell vermehren?", richtig: ["Durch Knospung", "Durch Zerbrechen von Hyphen", "Durch mitotisch gebildete Sporen"], falsch: {
      "Durch Meiosporen": "Sie entstehen nach Karyogamie durch Meiose, also sexuell." },
    e: "Asexuell heißt ohne Neumischung des Erbguts. Knospung ist typisch für Hefen.", s: 80 },
  { q: "Was kennzeichnet das Paarkernstadium?", richtig: "Das Plasma ist verschmolzen, die Kerne bleiben getrennt", falsch: {
      "Die Kerne sind verschmolzen, das Plasma bleibt getrennt": "Umgekehrt: Zuerst kommt die Plasmogamie, die Kerne bleiben noch für sich.",
      "Plasma und Kerne sind verschmolzen, die Zelle ist diploid": "Das ist erst nach der Karyogamie der Fall." },
    e: "Beide Kerne teilen sich synchron durch Mitose, so hat jede neue Zelle wieder ein Kernpaar.", s: 82 },
  { q: "Der Fruchtkörper eines Pilzes trägt Meiosporocysten.", wahr: true,
    e: "Was wir umgangssprachlich „Pilz“ nennen, dient der sexuellen Vermehrung. Der Großteil des Pilzes lebt als Mycel im Substrat.", s: 82 },
  { q: "Was ist das Hymenium?", richtig: "Die Fruchtschicht mit den Meiosporocysten", falsch: {
      "Der Träger der Fruchtschicht, z. B. Lamellen oder Röhren": "Das ist der Hymenophor. Das Hymenium überzieht ihn.",
      "Das Geflecht aus Hyphen im Boden": "Das ist das Mycel." },
    e: "Bei Lamellenpilzen liegt das Hymenium außen auf den Lamellen und gibt dort die Sporen ab.", s: 83 },
];

FRAGEN["s1-pilzinfektion"] = [
  { q: "Was trifft auf die Bäckerhefe Saccharomyces cerevisiae zu?", richtig: ["Sie vermehrt sich durch Sprossung", "Sie bildet keinen Fruchtkörper"], falsch: {
      "Sie gehört zu den Ständerpilzen": "Sie gehört zu den Schlauchpilzen (Ascomyceten) und bildet sexuell Ascosporen.",
      "Ihre Zellwand besteht aus Murein": "Murein haben Bakterien. Die Hefewand besteht aus Mannan-Glucan-Komplexen." },
    e: "Bier-, Wein- und Bäckerhefe sind Stämme derselben Art.", s: 84 },
  { q: "Wann wird Candida albicans typischerweise zum Krankheitserreger?", richtig: "Wenn Bakterienflora oder Abwehr gestört sind", falsch: {
      "Sobald er das erste Mal in den Körper gelangt": "In kleiner Menge gehört er zur normalen Flora und stört nicht.",
      "Wenn er von einem Tier übertragen wird": "Das gilt für zoophile Dermatophyten. Candida ist meist schon da." },
    e: "Candida ist ein typischer Opportunist. Auch Diabetes und Hautschäden in feucht-warmen Bereichen fördern ihn.", s: 85 },
  { q: "Wie heißen die leberschädigenden Mykotoxine von Aspergillus flavus?", text: ["Aflatoxine", "Aflatoxin", "Aflatoxin B1", "Aflatoxin B₁"],
    e: "Der Name kommt von A. flavus. Aflatoxin B1 schädigt die Leber und ist stark krebserregend.", s: 89 },
  { q: "Bei schimmeligem Brot reicht es, die sichtbar befallene Stelle wegzuschneiden.", wahr: false,
    e: "Auch Stellen, die sauber aussehen, können schon von Pilzfäden durchzogen sein und Aflatoxine enthalten.", s: 89 },
  { q: "Wie wird eine Mukormykose behandelt?", richtig: "Mit radikaler Operation und Antimykotika", falsch: {
      "Mit Penicillin": "Penicillin wirkt nur gegen Bakterien, weil Pilze kein Murein haben.",
      "Nur mit Trocknen der Haut und Abwarten": "Das ist viel zu wenig. Die Infektion ist invasiv und oft tödlich." },
    e: "Erreger sind Schimmelpilze wie Rhizopus und Mucor. Trotz Therapie ist die Sterblichkeit hoch, in der Vorlesung wird eine Überlebensrate von etwa 25 % genannt.", s: 92 },
  { q: "Worin unterscheiden sich Dermatophyten von opportunistischen Pilzen?", richtig: "Sie infizieren auch Menschen mit gesunder Abwehr", falsch: {
      "Sie befallen vor allem innere Organe wie die Lunge": "Sie bleiben an Haut, Haaren und Nägeln. Die Lunge betrifft z. B. die Aspergillose.",
      "Sie kommen nur bei Tieren und nie beim Menschen vor": "Es gibt anthropophile, zoophile und geophile Arten." },
    e: "Sie gelten als „echte“ Pathogene. Gattungen sind Trichophyton, Epidermophyton und Microsporum.", s: 93 },
  { q: "Wann fällt die Entzündung bei einer Dermatophyten-Infektion meist besonders stark aus?", richtig: "Wenn der Pilz schlecht an den Wirt angepasst ist", falsch: {
      "Wenn der Pilz sehr gut an den Menschen angepasst ist": "Gut angepasste Pilze lösen eher schwache Reaktionen aus und bleiben länger unbemerkt.",
      "Wenn der Pilz tief in den Muskel eindringt": "Dermatophyten breiten sich im Stratum corneum aus, also in der Hornschicht." },
    e: "Je fremder der Pilz für den Wirt, desto heftiger die Reaktion.", s: 94 },
  { q: "Ordne den Antimykotika ihre Wirkung zu.", paare: { "Polyene": "lagern sich an Ergosterol an", "Azole": "unbrauchbares Zwischenprodukt statt Ergosterol", "Allylamine": "Squalen häuft sich an", "Echinocandine": "hemmen die β-1,3-Glukan-Synthese", "5-Flucytosin": "wird als falsche Base eingebaut" },
    e: "Polyene, Azole und Allylamine betreffen die Membran, Echinocandine die Zellwand.", s: 95 },
  { q: "Wie werden Pilze gegen Antimykotika resistent?", richtig: ["Mit Effluxpumpen", "Mit einer verdickten Zellwand", "Mit einer veränderten Zielstruktur"], falsch: {
      "Mit plasmidkodierten Resistenzgenen": "Das ist typisch für Bakterien. Bei Pilzen spielt es keine Rolle.",
      "Mit Enzymen, die das Mittel abbauen": "So arbeitet z. B. die β-Lactamase der Bakterien. Pilze verändern das Antimykotikum nicht enzymatisch." },
    e: "Der Wirkstoff kommt schlechter hinein, wird hinausgepumpt oder bindet schlechter an sein Ziel.", s: 96 },
  { q: "Was gilt für Schimmelpilze der Gattung Penicillium?", richtig: ["Manche Arten verfeinern Käse", "Manche Arten bilden das Mykotoxin Patulin"], falsch: {
      "Sie sind häufige Infektionserreger": "Sie verunreinigen zwar oft klinische Proben, lösen aber nur sehr selten Infektionen aus.",
      "Sie bilden Aflatoxine": "Aflatoxine stammen von Aspergillus flavus." },
    e: "P. camemberti und P. roqueforti kennst du vom Käse. Auch das Antibiotikum Penicillin stammt aus dieser Gattung.", s: 91 },
];

FRAGEN["s1-pilzgifte"] = [
  { q: "Ordne die Arzneipilze ihren wissenschaftlichen Namen zu.", paare: { "Lackporling": "Ganoderma lucidum", "Maitake": "Grifola frondosa", "Shiitake": "Lentinula edodes" },
    e: "Alle drei werden in der Traditionellen Chinesischen Medizin verwendet, bei uns sind sie wenig verbreitet.", s: 97 },
  { q: "Mit welchem Arzneistoff ist Monacolin K aus Rotschimmelreis identisch?", richtig: "Lovastatin", falsch: {
      "Ergotamin": "Das ist ein Alkaloid aus Mutterkorn.",
      "Muscimol": "Das ist ein Gift des Fliegenpilzes." },
    e: "Es senkt als Statin den Cholesterinspiegel. Deshalb ist die freie Tagesdosis in Nahrungsergänzungsmitteln begrenzt.", s: 99 },
  { q: "Welche Nebenwirkungen kann Lovastatin haben?", richtig: ["Rhabdomyolyse", "Fruchtschädigende Wirkung", "Erhöhtes Diabetesrisiko"], falsch: {
      "Massive Verengung der Blutgefäße": "Das ist typisch für Mutterkornalkaloide wie Ergotamin.",
      "Blockade der RNA-Polymerase": "So wirken die Amatoxine des Knollenblätterpilzes." },
    e: "Rhabdomyolyse ist die Zerstörung quergestreifter Muskulatur. Muskelschmerzen unter Statinen sind deshalb ein Warnzeichen.", s: 99 },
  { q: "Welches gefäßverengende Mutterkornalkaloid mit Lysergsäure als Grundgerüst ist auch als Migränemittel bekannt?", text: ["Ergotamin", "Ergotamine"],
    e: "Mutterkorn heißt auf Französisch „ergot“. Gebildet wird es von Claviceps purpurea in Roggenähren.", s: 100 },
  { q: "Was steckt hinter dem „Antoniusfeuer“?", richtig: "Eine Vergiftung mit Mutterkorn", falsch: {
      "Eine Vergiftung mit Knollenblätterpilz": "Sie führt zum Leberversagen und nicht zum Antoniusfeuer.",
      "Eine Hautinfektion mit Dermatophyten": "Das ist eine Tinea, also eine Infektion und keine Vergiftung." },
    e: "Der Ergotismus war im Mittelalter durch verunreinigtes Getreide weit verbreitet. Die Gefäße verengen sich massiv.", s: 101 },
  { q: "Wie entsteht Muscimol aus Ibotensäure?", richtig: "Durch Abspaltung von CO₂", falsch: {
      "Durch Abspaltung von Wasser": "Es verschwindet die Carboxygruppe, nicht Wasser.",
      "Durch Anlagerung von Sauerstoff": "Es kommt nichts dazu, das Molekül wird kleiner." },
    e: "Diese Decarboxylierung macht aus der Säure das Amin Muscimol. Beide Stoffe stammen aus dem Fliegenpilz.", s: 102 },
  { q: "Wie wirken die Amatoxine des Knollenblätterpilzes?", richtig: "Sie blockieren die RNA-Polymerase", falsch: {
      "Sie blockieren die Ribosomen": "Dann wäre direkt die Translation gestört. Amatoxine greifen schon bei der Transkription an.",
      "Sie verengen die Blutgefäße": "Das machen Mutterkornalkaloide." },
    e: "Ohne Transkription fehlen neue Proteine. Tödlich ist am Ende das Leberversagen.", s: 103 },
  { q: "Amatoxine sind zyklische Oligopeptide aus acht Aminosäuren.", wahr: true,
    e: "Sie sind extrem giftig: Etwa 0,1 mg pro kg Körpergewicht sind tödlich, das steckt schon in einem einzigen Pilz.", s: 104 },
  { q: "Womit behandelt man eine Vergiftung mit Knollenblätterpilz?", richtig: "Mit Stoffen aus der Mariendistel", falsch: {
      "Mit hochdosierten Antimykotika": "Sie töten Pilzzellen. Hier wirkt aber ein bereits aufgenommenes Gift.",
      "Mit Ergotamin aus Mutterkorn": "Das ist selbst ein Pilzgift und verengt die Gefäße." },
    e: "Die Leber soll geschützt werden. Reicht das nicht, bleibt eine Lebertransplantation.", s: 104 },
];

FRAGEN["s1-pflanze"] = [
  { q: "Was haben Pflanzenzellen, tierische Zellen aber nicht?", richtig: ["Zellwand", "Plasmodesmen", "Chloroplasten"], falsch: {
      "Mitochondrien": "Beide Zelltypen haben Mitochondrien. Auch Pflanzen betreiben Zellatmung.",
      "Golgi-Apparat": "Ihn gibt es in beiden, bei Pflanzen heißen die einzelnen Stapel Dictyosomen." },
    e: "Dazu kommt die große Zellsaftvakuole.", s: 108 },
  { q: "Wie heißt der ER-Schlauch, der durch einen Plasmodesmos zieht?", text: ["Desmotubulus", "Desmotubuli"],
    e: "Er verbindet das ER benachbarter Zellen. Außen ist der Plasmodesmos von einem Callosemantel umgeben.", s: 109 },
  { q: "Wann bildet die Pflanzenzelle ihre sekundäre Zellwand?", richtig: "Nach dem Ende des Zellwachstums", falsch: {
      "Gleich nach der Zellteilung als erste Schicht": "Zuerst entstehen Mittellamelle und Primärwand.",
      "Laufend, solange die Zelle sich streckt": "Eine dicke, feste Wand würde die Streckung verhindern. Mitwachsen kann nur die dünne Primärwand." },
    e: "Sie besteht bis zu 95 % aus Cellulose und ist das eigentliche Stützskelett. Tüpfel lassen Verbindungen zu Nachbarzellen offen.", s: 112 },
  { q: "Ordne den Veränderungen der Zellwand den passenden Stoff zu.", paare: { "Verholzung": "Einlagerung von Lignin", "Verkorkung": "Auflagerung von Suberin", "Schutzschicht außen auf der Pflanze": "Auflagerung von Kutin", "Härtung beim Schachtelhalm": "Einlagerung von Kieselsäure" },
    e: "Lignin macht fest, Suberin und Kutin machen dicht gegen Wasser und Gase.", s: 113 },
  { q: "Woraus bestehen die Kristalle in Vakuolen, an denen man pflanzliche Drogen erkennen kann?", richtig: "Calciumoxalat", falsch: {
      "Calciumcarbonat": "Kalk wird eher in Zellwände eingelagert.",
      "Stärke": "Stärke bildet Körner in Amyloplasten und keine Kristalle in der Vakuole." },
    e: "Es gibt sie z. B. als nadelförmige Raphiden, als Drusen oder als Kristallsand.", s: 116 },
  { q: "Wie entsteht der Turgordruck einer Pflanzenzelle?", richtig: "Wasser strömt osmotisch ein und drückt gegen die Wand", falsch: {
      "Die Zellwand zieht sich aktiv zusammen und presst Wasser aus": "Die Wand ist nicht lebend. Sie hält dem Druck nur dagegen.",
      "Gelöste Stoffe werden abgegeben, bis die Zelle innen fast leer ist": "Umgekehrt: Der Druck entsteht, weil innen mehr gelöste Stoffe sind als außen." },
    e: "Die Vakuole sammelt gelöste Stoffe, dadurch folgt Wasser. Der Protoplast drückt mit etwa 5 bis 10 bar gegen die Wand.", s: 117 },
  { q: "Wo lagert die Pflanzenzelle Stärke?", richtig: "In Amyloplasten", falsch: {
      "In der Vakuole": "Dort sind Zucker gelöst. Stärke liegt nie in der Vakuole.",
      "In Oleosomen": "Sie speichern Fett in Form von Triglyceriden." },
    e: "Amylum heißt Stärke. Amyloplasten sind farblose Plastiden, z. B. in der Kartoffel.", s: 118 },
  { q: "Oleosomen sind von einer Doppelmembran umgeben.", wahr: false,
    e: "Sie haben nur eine einfache Lipidschicht, also eine „halbe Membran“. Die hydrophile Seite zeigt nach außen, innen liegt das Fett.", s: 120 },
  { q: "Ordne die Plastiden zu.", paare: { "Proplastid": "Vorstufe aller Plastiden", "Leukoplast": "farblos, speichert Stärke", "Chromoplast": "enthält Carotinoide", "Chloroplast": "grün, im Blatt bei Licht", "Etioplast": "entsteht im Dunkeln" },
    e: "Plastiden können sich ineinander umwandeln, z. B. bei der Fruchtreifung vom Chloroplasten zum Chromoplasten.", s: 121 },
  { q: "Ordne die Speicherstoffe ihrem typischen Vorkommen zu.", paare: { "Inulin": "Topinambur und andere Korbblütler", "Glykogen": "Tiere, Pilze und Bakterien", "Reserveproteine": "Aleuronkörner im Getreidekorn", "Stärke": "Amyloplasten der Kartoffel" },
    e: "Inulin besteht aus Fructose, Stärke und Glykogen aus Glucose. Glykogen kommt in Pflanzen nicht vor.", s: 118 },
];
