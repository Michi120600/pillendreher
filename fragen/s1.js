// S. 1 Membran und Zelle
FRAGEN["s1-leben"] = [
  { q: "Wofür steht LUCA?", richtig: "Den letzten gemeinsamen Vorfahren aller heutigen Arten", falsch: {
      "Das nachweislich allererste Lebewesen auf der Erde": "Vor oder neben LUCA kann es anderes Leben gegeben haben. LUCA ist nur der Zweig, der überlebt hat.",
      "Den letzten gemeinsamen Vorfahren nur der Eukaryoten": "Dieser heißt LECA und ist viel jünger. LUCA steht auch vor Bakterien und Archaea." },
    e: "Last Universal Common Ancestor: vor etwa 4,2 Milliarden Jahren, der einzige Zweig, der sich durchgesetzt hat.", s: 4, m: true },
  { q: "Warum fehlen Viren im Stammbaum des Lebens?", richtig: "Sie haben keinen eigenen Stoffwechsel", falsch: {
      "Sie besitzen keine Erbinformation": "Viren enthalten sehr wohl DNA oder RNA.",
      "Sie befallen ausschließlich Bakterien": "Das tun nur Bakteriophagen. Andere Viren befallen Tiere, Pflanzen oder Pilze." },
    e: "Ohne eigenen Stoffwechsel gelten Viren nicht als Lebewesen. Man kann sie deshalb nicht abtöten, sondern nur inaktivieren.", s: 2 },
  { q: "Welche Gruppen gehören zu den Prokaryota?", richtig: ["Archaea", "Bacteria"], falsch: {
      "Pilze": "Pilze haben einen echten Zellkern und sind Eukaryoten.",
      "Protozoen": "Protozoen sind zwar einzellig, haben aber einen Zellkern und sind Eukaryoten." },
    e: "Prokaryoten haben keinen Zellkern, „eu“ heißt gut oder echt.", s: 5, m: true },
  { q: "Wie sind die Ketten in den Membranlipiden der Archaea an das Glycerol gebunden?", richtig: "Über Etherbindungen", falsch: {
      "Über Esterbindungen": "So sind die Fettsäuren bei Bakterien und Eukaryoten gebunden.",
      "Über Amidbindungen": "So hängt die Fettsäure bei Sphingolipiden am Sphingosin." },
    e: "Archaea sind an ihren abweichenden Membranbausteinen erkennbar: verethert statt verestert.", s: 6, m: true },
  { q: "Wie nennt man Organismen, die besonders extreme Lebensräume bevorzugen?", text: ["Extremophile", "extremophil", "Extremophil", "Extremophilen"],
    e: "„phil“ heißt liebend. Viele Archaea gehören dazu.", s: 6, m: true },
  { q: "Was bedeutet die Angabe 18:1 bei einer Fettsäure?", richtig: "18 C-Atome und eine Doppelbindung", falsch: {
      "18 C-Atome und eine Verzweigung": "Die zweite Zahl zählt Doppelbindungen. Fettsäuren sind fast immer unverzweigt.",
      "18 H-Atome und eine Doppelbindung": "Die erste Zahl zählt die C-Atome, nicht die H-Atome." },
    e: "Ölsäure ist 18:1, die gesättigte Stearinsäure ist 18:0.", s: 7, m: true },
  { q: "Ordne die Begriffe zu Fettsäuren richtig zu.", paare: { "cis (Z)": "Ketten auf derselben Seite", "trans (E)": "Ketten auf gegenüberliegenden Seiten", "Elaidinsäure": "ungesättigte trans-Fettsäure", "α-Linolensäure": "dreifach ungesättigte Omega-3-Fettsäure" },
    e: "Merkhilfe: Z wie „zusammen“, E wie „entgegen“.", s: 8, m: true },
  { q: "Warum ist α-Linolensäure eine essentielle Fettsäure?", richtig: "Der Körper kann sie nicht selbst herstellen", falsch: {
      "Sie ist die einzige Fettsäure, die Energie liefert": "Auch andere Fettsäuren liefern Energie. Essentiell sagt nur etwas über die Herkunft aus.",
      "Sie enthält keine Doppelbindungen": "Sie hat drei Doppelbindungen (18:3). Ohne Doppelbindung wäre sie gesättigt." },
    e: "Essentiell heißt immer: Die Nahrung muss es liefern.", s: 8, m: true },
  { q: "Was passiert bei der Härtung von Pflanzenöl zu Margarine?", richtig: "Doppelbindungen werden hydriert", falsch: {
      "Esterbindungen werden hydrolysiert": "Das wäre eine Fettspaltung in Glycerol und Fettsäuren. Bei der Härtung bleibt das Triglycerid erhalten.",
      "Doppelbindungen werden neu gebildet": "Umgekehrt: Doppelbindungen verschwinden. Mehr Doppelbindungen machen ein Fett flüssiger." },
    e: "Wasserstoff und ein Katalysator sättigen die Fettsäuren in den Triglyceriden, aus Öl wird festes Fett.", s: 9, m: true },
  { q: "Welche Beschreibung trifft auf eine typische Fettsäure zu?", richtig: "Monocarbonsäure mit meist unverzweigter Kette", falsch: {
      "Monocarbonsäure mit meist stark verzweigter Kette": "Die Säuregruppe stimmt, die Kette ist aber fast immer unverzweigt.",
      "Dicarbonsäure mit meist unverzweigter Kette": "Fettsäuren tragen nur eine Carboxygruppe, daher „mono“." },
    e: "Eine einzige COOH-Gruppe plus eine unterschiedlich lange, fast immer unverzweigte Kohlenwasserstoffkette.", s: 7, m: true },
  { q: "Ölsäure und Elaidinsäure sind beide 18:1. Worin unterscheiden sie sich?", richtig: "Ölsäure ist cis, Elaidinsäure ist trans", falsch: {
      "Ölsäure ist trans, Elaidinsäure ist cis": "Genau vertauscht. Die Ölsäure hat den Knick der cis-Doppelbindung.",
      "Ölsäure ist ungesättigt, Elaidinsäure ist gesättigt": "Beide haben eine Doppelbindung. Gesättigt mit 18 C-Atomen ist die Stearinsäure (18:0)." },
    e: "Gleiche Kettenlänge, gleiche Zahl an Doppelbindungen, nur die Geometrie ist anders.", s: 8, m: true },
  { q: "Welche dieser Fettsäuren enthält KEINE Doppelbindung?", richtig: "Stearinsäure", falsch: {
      "Ölsäure": "Sie hat eine cis-Doppelbindung (18:1).",
      "Elaidinsäure": "Sie hat eine trans-Doppelbindung (18:1). Auch trans-Fettsäuren sind ungesättigt.",
      "α-Linolensäure": "Sie hat sogar drei Doppelbindungen (18:3)." },
    e: "Alle vier haben 18 C-Atome. Nur die Stearinsäure (18:0) ist gesättigt.", s: 7, m: true },
  { q: "In welcher Form liegen Fettsäuren in Fetten und Ölen überwiegend vor?", richtig: "Als Glycerol, dreifach mit Fettsäuren verestert", falsch: {
      "Als Glycerol, dreifach mit Fettsäuren verethert": "Der Rest stimmt, es sind aber Esterbindungen. Etherbindungen kennst du von den Archaea.",
      "Als Glycerol, zweifach mit Fettsäuren verestert": "Zwei Fettsäuren plus Phosphorsäure ergeben ein Phosphoglycerolipid, also einen Membranbaustein." },
    e: "Das sind Triglyceride: ein Glycerol, drei Fettsäuren, drei Esterbindungen.", s: 9, m: true },
];

FRAGEN["s1-lipide"] = [
  { q: "Womit ist das Glycerol in einem Phosphoglycerolipid verestert?", richtig: "Mit zwei Fettsäuren und Phosphorsäure", falsch: {
      "Mit drei Fettsäuren": "Das ist ein Triglycerid, also ein Speicherfett ohne polaren Kopf.",
      "Mit einer Fettsäure und Sphingosin": "Sphingosin ersetzt in Sphingolipiden das Glycerol und ist nicht daran gebunden." },
    e: "Zwei apolare Fettsäuren und ein polarer Phosphorsäureester machen das Molekül amphiphil.", s: 12, m: true },
  { q: "Ordne den Lipidklassen ihre Bausteine zu.", paare: { "Phosphoglycerolipid": "Glycerol + Phosphat", "Phosphosphingolipid": "Sphingosin + Phosphat", "Glykoglycerolipid": "Glycerol + Zucker", "Glykosphingolipid": "Sphingosin + Zucker" },
    e: "Der Name verrät alles: Phospho oder Glyko nennt den Kopf, glycero oder sphingo das Rückgrat.", s: 11, m: true },
  { q: "Wie ist die Fettsäure in Phosphosphingolipiden gebunden?", richtig: "Als Amid am Sphingosin", falsch: {
      "Als Ester am Glycerol": "Das gilt für Phosphoglycerolipide. Sphingolipide enthalten kein Glycerol.",
      "Als Ether am Glycerol": "Etherbindungen sind typisch für die Membranlipide der Archaea." },
    e: "Sphingosin trägt eine Aminogruppe, daher entsteht mit der Fettsäure ein Amid statt eines Esters.", s: 13, m: true },
  { q: "Welcher Rest hängt im Lecithin am Phosphat?", text: ["Cholin", "Cholinrest", "Choline"],
    e: "Lecithin ist Phosphatidylcholin. Nur dieser Rest am Phosphat unterscheidet es von Phosphatidylethanolamin oder Phosphatidylserin.", s: 12, m: true },
  { q: "Warum ist der Inosit im Phosphatidylinositol kein Kohlenhydrat?", richtig: "In seinem Ring fehlt der Sauerstoff", falsch: {
      "Er trägt keine Hydroxygruppen": "Inosit hat mehrere OH-Gruppen, deshalb sieht er einem Zucker so ähnlich.",
      "In seinem Ring sitzt ein Stickstoff": "Der Ring des Inosits besteht nur aus C-Atomen." },
    e: "Ein ringförmiger Zucker hat ein O-Atom im Ring, Inosit nur sechs C-Atome.", s: 12 },
  { q: "Wo kommen Cerebroside vor allem vor?", richtig: "In myelinhaltigem Gewebe des ZNS", falsch: {
      "In der Zellwand von Bakterien": "Dort sitzt Murein. Cerebroside sind Membranlipide.",
      "In der Membran von Archaea": "Archaea haben Etherlipide mit Glycerol, keine Cerebroside als Hauptbaustein." },
    e: "Cerebroside sind Glykosphingolipide: Zucker, Sphingosin und eine Fettsäure.", s: 15, m: true },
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
    e: "Ferrum heißt Eisen: ein eisenabhängiger Zelltod, bei dem Membranlipide oxidiert werden.", s: 18, m: true },
  { q: "Wie ordnen sich Phospholipide in der Zellmembran an?", richtig: "Hydrophile Köpfe zum Wasser, hydrophobe Ketten nach innen", falsch: {
      "Hydrophobe Köpfe zum Wasser, hydrophile Ketten nach innen": "Die Lage stimmt, die Eigenschaften sind vertauscht. Der Kopf ist hydrophil, die Fettsäureketten sind hydrophob.",
      "Hydrophile Köpfe nach innen, hydrophobe Ketten zum Wasser": "Umgekehrt: Die wasserscheuen Ketten verstecken sich im Inneren der Doppelschicht." },
    e: "Phospholipide sind der Grundbaustein der Membran bei Bakterien und Eukaryonten.", s: 10, m: true },
  { q: "Welche Glykolipide findest du vor allem in Pflanzenzellen und kaum in tierischen Zellen?", richtig: "Glykoglycerolipide", falsch: {
      "Glykosphingolipide": "Sie kommen in Tier- und Pflanzenzellen vor.",
      "Phosphoglycerolipide": "Sie tragen Phosphat statt Zucker, sind also keine Glykolipide, und kommen auch bei Tieren häufig vor." },
    e: "Glycero mit Zucker: vor allem Pflanze. Sphingo mit Zucker: Tier und Pflanze.", s: 11, m: true },
  { q: "Welche Bausteine enthält ein Phosphosphingolipid?", richtig: ["Phosphorsäure", "Sphingosin", "Eine Fettsäure"], falsch: {
      "Glycerol": "Sphingosin übernimmt die Rolle des Rückgrats. Glycerol kommt hier gar nicht vor.",
      "Eine zweite Fettsäure": "Zwei Fettsäuren haben die Phosphoglycerolipide. Hier ist es nur eine." },
    e: "Dazu kommt ein organischer Rest wie Cholin.", s: 13, m: true },
  { q: "Ein Triglycerid und ein Glykoglycerolipid enthalten beide Glycerol. Was sitzt beim Glykoglycerolipid anstelle der dritten Fettsäure?", richtig: "Ein Zucker", falsch: {
      "Ein Phosphorsäureester": "Dann wäre es ein Phosphoglycerolipid.",
      "Ein Sphingosin": "Sphingosin ersetzt in Sphingolipiden das Glycerol und nicht eine Fettsäure." },
    e: "Bestandteile sind Zucker, Glycerin und zwei Fettsäuren, z. B. mit Galactose im Monogalactosyldiglycerid.", s: 14, m: true },
  { q: "Was hängt bei der Phosphatidsäure als Rest am Phosphat?", richtig: "Nur ein Wasserstoffatom", falsch: {
      "Ein Cholinrest": "Damit wäre es Phosphatidylcholin, also Lecithin.",
      "Ein Ethanolaminrest": "Damit wäre es Phosphatidylethanolamin." },
    e: "Phosphatidsäure ist der einfachste Fall. Erst andere Reste am Phosphat machen daraus Lecithin und Co.", s: 12, m: true },
  { q: "Woran erkennst du in der Strukturformel, dass ein Rest Cholin und nicht Ethanolamin ist?", richtig: "Am Stickstoff sitzen drei Methylgruppen", falsch: {
      "Am Stickstoff sitzen drei Wasserstoffatome": "Das ist das Ethanolamin in seiner geladenen Form.",
      "Am Stickstoff sitzt eine Carboxygruppe": "Eine Carboxygruppe hat das Serin, sie sitzt dort aber am C-Atom und nicht am Stickstoff." },
    e: "Beide Reste sind sonst gleich gebaut: zwei C-Atome zwischen Sauerstoff und Stickstoff.", s: 12, m: true },
  { q: "Auf welchen Stoffen kann der Stoffwechsel von Archaea beruhen?", richtig: ["Methan", "Elementarer Schwefel"], falsch: {
      "Cellulose aus der eigenen Zellwand": "Cellulose ist ein Baustoff der Pflanzenzellwand. Archaea haben keine Cellulosewand." },
    e: "Das passt zu ihren oft extremen Lebensräumen. Es gilt aber nur für einen Teil der Archaea.", s: 16, m: true },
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
    e: "Fakultativ heißt wahlweise, obligat heißt zwingend.", s: 25, m: true },
  { q: "Was zeichnet lithotrophe Bakterien aus?", richtig: "Anorganische Stoffe als Elektronendonator", falsch: {
      "Organische Stoffe als Elektronendonator": "Das ist organotroph, z. B. mit Zuckern oder Fettsäuren.",
      "Organische Stoffe als Kohlenstoffquelle": "Das ist heterotroph. Lithotroph beschreibt den Elektronendonator." },
    e: "„lithos“ heißt Stein: Solche Bakterien nutzen z. B. Wasserstoff, Schwefel oder Eisen.", s: 26, m: true },
  { q: "Woher nehmen autotrophe Bakterien ihren Zellkohlenstoff?", richtig: "Aus CO₂", falsch: {
      "Aus organischen Verbindungen": "Das machen heterotrophe Bakterien.",
      "Aus Licht": "Licht liefert nur Energie (phototroph), aber keinen Kohlenstoff." },
    e: "Autotroph und heterotroph beschreiben die Kohlenstoffquelle, photo und chemo die Energiequelle.", s: 26, m: true },
  { q: "Bringe die Schritte der Gram-Färbung in die richtige Reihenfolge.", paare: { 1: "Färben mit Kristallviolett und Jod", 2: "Waschen mit Ethanol", 3: "Gegenfärben, z. B. mit Fuchsin" },
    e: "Grampositive Zellen behalten beim Waschen das Violett, gramnegative verlieren es und werden durch die Gegenfärbung rot.", s: 27, m: true },
  { q: "Mykobakterien lassen sich mit der Gram-Färbung eindeutig als grampositiv einordnen.", wahr: false,
    e: "Mykobakterien gelten weder als grampositiv noch als gramnegativ. Nicht jedes Bakterium passt in dieses Schema.", s: 27, m: true },
  { q: "Was findest du in der Hülle gramnegativer Bakterien?", richtig: ["Lipopolysaccharide", "Eine äußere Membran"], falsch: {
      "Teichonsäuren": "Sie sind typisch für die dicke Mureinschicht grampositiver Bakterien.",
      "Eine dicke, vielschichtige Mureinhülle": "Dick ist das Murein bei grampositiven Bakterien. Bei gramnegativen liegt nur eine dünne Schicht zwischen den Membranen." },
    e: "Gramnegativ heißt zwei Membranen mit wenig Murein dazwischen, grampositiv eine Membran mit viel Murein darüber.", s: 28, m: true },
  { q: "Ordne die Bakterien ihrem Temperaturbereich zu.", paare: { "psychrophil": "0 bis 20 °C", "mesophil": "20 bis 45 °C", "thermophil": "45 bis 70 °C", "hyperthermophil": "70 bis 110 °C" },
    e: "Krankheitserreger des Menschen sind passend zur Körpertemperatur meist mesophil.", s: 29 },
  { q: "Wie nennt man Bakterien, die einen hohen Salzgehalt bevorzugen?", text: ["halophil", "Halophile", "halophile", "Halophile Bakterien"],
    e: "„hals“ heißt Salz. Hoher Zuckergehalt wäre saccharophil, hoher Druck barophil.", s: 29 },
  { q: "Nach welchen Merkmalen teilt man Bakterien ein?", richtig: ["Sauerstoffbedarf", "Gram-Reaktion", "Genetische Verwandtschaft"], falsch: {
      "Bau der Kernmembran": "Bakterien haben gar keine Kernmembran, ihre DNA liegt frei im Zytoplasma.",
      "Art der Mitochondrien": "Auch Mitochondrien fehlen allen Bakterien." },
    e: "Dazu kommen Form, Ernährung und physiologische Optima wie Temperatur und pH-Wert.", s: 22, m: true },
  { q: "Welche Zuordnung von Bakterienform und Name stimmt?", richtig: "Kokken kugelig, Bazillen stäbchenförmig", falsch: {
      "Kokken stäbchenförmig, Bazillen kugelig": "Genau vertauscht.",
      "Kokken kugelig, Bazillen schraubenförmig": "Kokken stimmt. Schraubenförmig sind z. B. Spirochäten, Bazillen sind Stäbchen." },
    e: "Staphylokokken sind also Kugeln, E. coli ist ein Stäbchen.", s: 23, m: true },
  { q: "Aus Verwandten welcher Bakteriengruppe sind die Chloroplasten der Pflanzen hervorgegangen?", richtig: "Cyanobakterien", falsch: {
      "Proteobakterien": "Auf sie gehen die Mitochondrien zurück.",
      "Spirochäten": "Sie sind schraubenförmige Bakterien, betreiben keine Photosynthese und haben nichts mit Plastiden zu tun." },
    e: "Cyanobakterien betreiben wie Chloroplasten Photosynthese.", s: 24, m: true },
  { q: "In einem Bakterienstammbaum steht an einer Verzweigung der Bootstrap-Wert 95. Was bedeutet das?", richtig: "Die Verzweigung ist gut abgesichert", falsch: {
      "Die beiden Gruppen teilen 95 % ihrer Gene": "Der Wert misst keine Ähnlichkeit, sondern wie verlässlich die Verzweigung ist.",
      "Die Trennung geschah vor 95 Millionen Jahren": "Der Bootstrap-Wert ist keine Zeitangabe." },
    e: "Die Verzweigung kam in 95 von 100 Testdurchgängen heraus. Als Faustregel gelten Werte über 80 als gut.", s: 24, m: true },
  { q: "Worin unterscheiden sich aerotolerante von obligat anaeroben Bakterien?", richtig: "Aerotolerante vertragen O₂ ohne Nutzen", falsch: {
      "Aerotolerante brauchen O₂ zum Wachsen": "Beide Gruppen sind anaerob und brauchen kein O₂.",
      "Aerotolerante wachsen mit O₂ am besten": "Besser mit O₂ wachsen die fakultativ aeroben. Aerotolerante haben von O₂ keinen Vorteil." },
    e: "Tolerieren heißt nur aushalten. Für obligat anaerobe Bakterien ist O₂ dagegen schädlich oder tödlich.", s: 25, m: true },
  { q: "Welche Stoffe kann ein organotrophes Bakterium als Elektronendonator nutzen?", richtig: ["Zucker", "Aminosäuren", "Fettsäuren"], falsch: {
      "Wasserstoff": "H₂ ist anorganisch und typisch für lithotrophe Bakterien.",
      "Schwefel": "Elementarer Schwefel ist anorganisch, also etwas für lithotrophe Bakterien." },
    e: "Organotroph heißt: Organische Verbindungen dienen als Reduktionsmittel.", s: 26, m: true },
  { q: "Ein Bakterium gewinnt Energie, indem es H₂ oxidiert, und baut seine Zellsubstanz aus CO₂ auf. Wie nennt man es?", richtig: "Chemolithoautotroph", falsch: {
      "Chemoorganoautotroph": "Chemo und auto stimmen. H₂ ist aber ein anorganischer Donator, also litho.",
      "Chemolithoheterotroph": "Chemo und litho stimmen. Kohlenstoff aus CO₂ heißt aber autotroph.",
      "Photolithoautotroph": "Die Energie kommt hier aus einer Oxidation und nicht aus Licht." },
    e: "Drei Fragen, drei Silben: Woher kommt die Energie, woher die Elektronen, woher der Kohlenstoff?", s: 26, m: true },
  { q: "Heterotroph und organotroph bedeuten dasselbe.", wahr: false,
    e: "Heterotroph beschreibt die Kohlenstoffquelle (organische Verbindungen), organotroph den Elektronendonator. Oft trifft beides zu, es sind aber zwei verschiedene Merkmale.", s: 26, m: true },
  { q: "Warum sind gramnegative Bakterien am Ende der Gram-Färbung rot?", richtig: "Das Violett wird ausgewaschen, Fuchsin färbt sie neu", falsch: {
      "Das Violett bleibt und schlägt durch Ethanol nach Rot um": "Der Farbstoff ändert seine Farbe nicht, er verschwindet beim Waschen aus der Zelle.",
      "Das Violett dringt nie ein, sie zeigen ihre Eigenfarbe": "Zuerst färben sich alle Zellen violett. Das Rot stammt von der Gegenfärbung." },
    e: "Grampositive Zellen halten das Violett fest. Gramnegative sieht man erst durch die Gegenfärbung wieder.", s: 27, m: true },
  { q: "Welcher Hüllbestandteil kommt bei grampositiven UND gramnegativen Bakterien vor?", richtig: "Murein", falsch: {
      "Teichonsäuren": "Sie sind nur für grampositive Bakterien typisch.",
      "Lipopolysaccharide": "Sie sitzen nur in der äußeren Membran gramnegativer Bakterien." },
    e: "Der Unterschied liegt in der Menge: viel Murein bei grampositiven, wenig bei gramnegativen.", s: 28, m: true },
  { q: "Wo liegt das Murein bei gramnegativen Bakterien?", richtig: "Zwischen innerer und äußerer Membran", falsch: {
      "Außen auf der äußeren Membran": "Dort ragen die Lipopolysaccharide nach außen.",
      "Innen unter der inneren Membran": "Dort beginnt schon das Zytoplasma." },
    e: "Gramnegative haben zwei Membranen, die dünne Mureinschicht liegt dazwischen. Grampositive haben nur eine Membran, das Murein liegt außen darauf.", s: 28, m: true },
];

FRAGEN["s1-bakterienbau"] = [
  { q: "Welche Aufgaben hat die Schleimkapsel von Bakterien?", richtig: ["Schutz im Biofilm", "Anheftung am Substrat"], falsch: {
      "Herstellung von Proteinen": "Das machen die Ribosomen im Zytoplasma.",
      "Speicherung der Erbinformation": "Die DNA liegt als Kernäquivalent und in Plasmiden im Zytoplasma." },
    e: "Die Kapsel besteht meist aus Polysacchariden, Polypeptiden oder Hyaluronsäure und hilft auch bei der Koloniebildung.", s: 30, m: true },
  { q: "Welche Moleküle verstärken bei Bakterien meist anstelle von Sterolen die Membran?", text: ["Hopanoide", "Hopanoid", "Hopane", "Hopan"],
    e: "Sie übernehmen die Rolle, die Cholesterol bei Tieren und Ergosterol bei Pilzen hat.", s: 31, m: true },
  { q: "Welches Lipid dominiert in der Membran vieler Bakterien?", richtig: "Phosphatidylethanolamin", falsch: {
      "Phosphatidylglycerin": "Es kommt zwar vor, aber in deutlich kleinerer Menge.",
      "Cholesterol": "Bakterien haben meist keine Sterole. Cholesterol ist typisch für tierische Membranen." },
    e: "Phosphatidylethanolamin (PE) macht oft 70 bis 80 % der Lipide aus.", s: 31, m: true },
  { q: "Woraus bestehen die Zuckerketten des Mureins?", richtig: "Abwechselnd aus N-Acetyl-Muraminsäure und N-Acetyl-Glukosamin", falsch: {
      "Durchgehend aus N-Acetyl-Glukosamin ohne einen zweiten Baustein": "Das ist Chitin, das in der Zellwand von Pilzen vorkommt.",
      "Durchgehend aus β-1,4-verknüpfter Glucose ohne Stickstoff": "Das ist Cellulose in der pflanzlichen Zellwand." },
    e: "Murein ist ein Heteropolymer. Peptide verbinden die Ketten zum Mureinsacculus, der dem Bakterium die Form gibt.", s: 32, m: true },
  { q: "Welches Enzym blockiert Penicillin irreversibel?", richtig: "D-Alanin-Transpeptidase", falsch: {
      "β-Lactamase": "Dieses Enzym zerstört Penicillin und macht Bakterien resistent.",
      "DNA-abhängige RNA-Polymerase": "Die bakterielle RNA-Polymerase wird von Rifampicin gehemmt, nicht von Penicillin." },
    e: "Ohne Transpeptidase fehlen die Peptidquerverbindungen im Murein, die Zellwand wird instabil.", s: 33 },
  { q: "Wie macht β-Lactamase ein Bakterium gegen Penicillin resistent?", richtig: "Sie wandelt Penicillin in eine unwirksame Form um", falsch: {
      "Sie pumpt Penicillin wieder aus der Zelle hinaus": "Das wäre eine Effluxpumpe. β-Lactamase ist ein spaltendes Enzym.",
      "Sie ersetzt das Murein durch einen anderen Baustoff": "Das Murein bleibt gleich. Verändert wird das Antibiotikum." },
    e: "Das Enzym öffnet den β-Lactam-Ring, es entsteht unwirksame Penicillinsäure.", s: 33, m: true },
  { q: "Plasmide verdoppeln sich nur gemeinsam mit dem Bakterienchromosom.", wahr: false,
    e: "Plasmide replizieren unabhängig vom Chromosom. Sie tragen oft Resistenzgene und können durch horizontalen Gentransfer weitergegeben werden.", s: 35, m: true },
  { q: "Aus welchen Untereinheiten besteht das bakterielle Ribosom?", richtig: "30S und 50S", falsch: {
      "40S und 60S": "Das sind die Untereinheiten des 80S-Ribosoms der Eukaryoten.",
      "20S und 50S": "Rechnerisch wären das 70, aber Svedberg-Einheiten darf man nicht einfach addieren." },
    e: "Zusammen ergeben sie 70S, weil S die Sedimentationsgeschwindigkeit und nicht die Masse angibt.", s: 36 },
  { q: "Ordne die Merkmale von Prokaryonten und Eukaryonten zu.", paare: { "DNA der Prokaryonten": "frei im Zytoplasma", "DNA der Eukaryonten": "vor allem im Zellkern", "Ribosomen der Prokaryonten": "70S", "Ribosomen der Eukaryonten": "80S im Zytoplasma" },
    e: "Prokaryonten haben auch keine Mitochondrien und kein ER und sind mit 0,2 bis 5 µm deutlich kleiner.", s: 37, m: true },
  { q: "Was ist das Kernäquivalent eines Bakteriums?", richtig: "Das Chromosom, frei im Zytoplasma", falsch: {
      "Ein Zellkern mit einfacher Membran": "Bakterien haben gar keine Kernmembran, auch keine einfache.",
      "Ein Plasmid mit Resistenzgenen": "Plasmide liegen zusätzlich vor. Den Großteil der DNA enthält das Chromosom." },
    e: "Äquivalent heißt gleichwertig: Es erfüllt die Aufgabe des Zellkerns, hat aber keine Hülle. Die DNA ist typischerweise ringförmig geschlossen.", s: 34, m: true },
  { q: "Welcher Stoff ist KEIN typischer Bestandteil der bakteriellen Schleimkapsel?", richtig: "Murein", falsch: {
      "Hyaluronsäure": "Aus ihr kann eine Schleimkapsel sehr wohl bestehen.",
      "Polysaccharide": "Sie sind sogar ein besonders häufiger Bestandteil der Kapsel.",
      "Polypeptide": "Auch sie kommen als Kapselmaterial vor." },
    e: "Murein bildet die Zellwand. Die Schleimkapsel liegt noch weiter außen.", s: 30, m: true },
  { q: "Welche Lipide findest du neben Phosphatidylethanolamin in Bakterienmembranen?", richtig: ["Phosphatidylglycerin", "Diphosphatidylglycerin"], falsch: {
      "Ergosterol": "Das ist das Sterol der Pilze. Bakterien nutzen meist Hopanoide statt Sterolen.",
      "Sitosterol": "Das ist ein Phytosterin der Pflanzen." },
    e: "Diphosphatidylglycerin heißt auch Cardiolipin.", s: 31, m: true },
  { q: "Welche Aussage über den Mureinsacculus ist FALSCH?", richtig: "Er ist ein Homopolymer", falsch: {
      "Er gibt dem Bakterium seine Form": "Das stimmt. Er ist die formgebende Hülle des Bakteriums.",
      "Er ist elastisch": "Das stimmt. Er ist eine elastische äußere Hülle.",
      "Er besteht aus einem Glykopeptid": "Das stimmt. Murein enthält Zuckerketten und Peptide." },
    e: "Zwei Bausteine wechseln sich ab, N-Acetyl-Muraminsäure und N-Acetyl-Glukosamin. Also ist es ein Heteropolymer.", s: 32, m: true },
  { q: "Ein Bakterium verliert alle seine Plasmide. Was ist in der Regel die Folge?", richtig: "Es überlebt, verliert aber z. B. Resistenzen", falsch: {
      "Es stirbt, weil lebenswichtige Gene fehlen": "Die lebensnotwendigen Gene liegen in der Regel auf dem Chromosom.",
      "Es kann sein Chromosom nicht mehr verdoppeln": "Plasmide und Chromosom replizieren unabhängig voneinander." },
    e: "Plasmide bringen einen Selektionsvorteil, z. B. Antibiotikaresistenzen oder besondere Stoffwechselwege. Lebensnotwendig sind sie meist nicht.", s: 35, m: true },
  { q: "Welche Aussage über Ribosomen ist FALSCH?", richtig: "Sie schreiben DNA in mRNA um", falsch: {
      "Sie bestehen aus rRNA und Proteinen": "Das stimmt. Diese Proteine heißen Riboproteine.",
      "Sie setzen mRNA in eine Polypeptidkette um": "Das stimmt. Dieser Vorgang heißt Translation." },
    e: "DNA in RNA umzuschreiben ist die Transkription, dafür ist die RNA-Polymerase zuständig.", s: 36, m: true },
  { q: "Welche Merkmale findest du bei Eukaryonten, aber nicht bei Prokaryonten?", richtig: ["Endoplasmatisches Retikulum", "Zellkern mit Kernmembran", "Geschlechtliche Vermehrung"], falsch: {
      "RNA": "RNA ist bei beiden immer vorhanden.",
      "Ribosomen": "Beide haben Ribosomen, nur in verschiedener Größe: 70S und 80S.",
      "Starre Zellwand": "Prokaryonten haben meist eine Zellwand, unter den Eukaryonten auch Pilze und Pflanzen." },
    e: "Prokaryonten vermehren sich ungeschlechtlich und haben weder Kernmembran noch ER noch Mitochondrien.", s: 37, m: true },
  { q: "Welche Zellen haben KEINE starre Zellwand?", richtig: "Tierische Zellen", falsch: {
      "Pilzzellen": "Sie haben eine Zellwand aus Mannoproteinen, Glukanen und Chitin.",
      "Pflanzenzellen": "Sie haben eine Zellwand mit Cellulose.",
      "Grampositive Bakterien": "Sie haben sogar eine besonders dicke Mureinschicht." },
    e: "Pilze und Pflanzen haben eine Wand, Tiere und Menschen nicht. Deshalb sind Wirkstoffe gegen Zellwände für uns oft gut verträglich.", s: 37, m: true },
  { q: "Wie groß sind Prokaryonten im Vergleich zu eukaryontischen Zellen?", richtig: "Meist kleiner, etwa 0,2 bis 5 µm", falsch: {
      "Meist größer, etwa 1 bis 150 µm": "Diese Spanne gehört zu den Eukaryonten.",
      "Meist kleiner, etwa 0,2 bis 5 nm": "Kleiner stimmt, die Einheit nicht. In Nanometern misst man Moleküle, Zellen misst man in Mikrometern." },
    e: "Eukaryontische Zellen messen etwa 1 bis 150 µm. Die Bereiche überlappen, meist sind Prokaryonten aber deutlich kleiner.", s: 37, m: true },
];

FRAGEN["s1-tier"] = [
  { q: "Pilze sind näher mit Pflanzen verwandt als mit Tieren.", wahr: false,
    e: "Pilze und Tiere gehören gemeinsam zu den Opisthokonta. Höhere Pflanzen stehen bei den Archaeplastida.", s: 40, m: true },
  { q: "Ordne das typische Membransterol zu.", paare: { "Tierzelle": "Cholesterol", "Pilzzelle": "Ergosterol", "Pflanzenzelle": "Phytosterine, z. B. Sitosterol" },
    e: "Dieser Unterschied ist pharmazeutisch wichtig: Viele Antimykotika zielen auf das Sterol der Pilze.", s: 41, m: true },
  { q: "Was bewirkt Cholesterol in der tierischen Zellmembran?", richtig: "Es beeinflusst die Fluidität", falsch: {
      "Es bildet Kanäle für Ionen": "Kanäle werden von integralen Membranproteinen gebildet.",
      "Es dient als Erkennungsmerkmal außen auf der Zelle": "Das übernehmen Kohlenhydrate an Glykoproteinen und Glykolipiden." },
    e: "Cholesterol sitzt zwischen den Fettsäureschwänzen der Phospholipide.", s: 41 },
  { q: "Welche Strukturen haben eine Doppelmembran?", richtig: ["Zellkern", "Mitochondrium", "Plastiden"], falsch: {
      "Golgi-Apparat": "Er hat nur eine einfache Membran und gehört zum Endomembransystem.",
      "Lysosom": "Es ist von einer einzigen Biomembran umgeben." },
    e: "Merkhilfe: Alles mit eigener DNA (Kern, Mitochondrien, Plastiden) hat zwei Membranen.", s: 42, m: true },
  { q: "Welche Struktur der Tierzelle hat gar keine Membran?", richtig: "Centriol", falsch: {
      "Peroxisom": "Es hat eine einfache Membran.",
      "Endoplasmatisches Reticulum": "Es besteht aus Membranschläuchen und Zisternen mit einfacher Membran." },
    e: "Auch Ribosomen und das Cytoskelett kommen ohne Membran aus.", s: 42, m: true },
  { q: "Bringe den Weg eines Proteins, das die Zelle verlassen soll, in die richtige Reihenfolge.", paare: { 1: "Synthese am rauen ER", 2: "Vesikel zur cis-Seite des Golgi-Apparats", 3: "Modifikation im Golgi-Apparat", 4: "Versand von der trans-Seite" },
    e: "Der Golgi-Apparat ist die Poststelle der Zelle: annehmen, bearbeiten, verschicken.", s: 43 },
  { q: "Von welchem Organell stammen primäre Lysosomen?", richtig: "Vom Golgi-Apparat", falsch: {
      "Vom Mitochondrium": "Mitochondrien liefern ATP und schnüren keine Lysosomen ab.",
      "Vom Peroxisom": "Das Peroxisom ist ein eigenes Organell mit einfacher Membran und bildet keine Lysosomen." },
    e: "Verschmilzt ein primäres Lysosom mit einem Phagosom, entsteht ein sekundäres Lysosom, in dem verdaut wird.", s: 44, m: true },
  { q: "Durch welchen Reaktionstyp zerlegen Lysosomen Makromoleküle in ihre Monomere?", text: ["Hydrolyse", "hydrolytische Spaltung", "hydrolytisch", "Hydrolysen", "Hydrolysereaktion", "Hydrolysis"],
    e: "Bindungen werden unter Einbau von Wasser gespalten. So werden Proteine, Polysaccharide, Nucleinsäuren und Lipide abgebaut.", s: 44, m: true },
  { q: "Welche Bindungen spaltet die α-Amylase aus Speichel und Bauchspeicheldrüse?", richtig: "α-1,4-glykosidische Bindungen", falsch: {
      "β-1,4-glykosidische Bindungen": "Solche Bindungen in Cellulose kann α-Amylase nicht spalten. In Lactose spaltet sie die Lactase.",
      "Esterbindungen in Triglyceriden": "Dafür sind Lipasen zuständig." },
    e: "Stärke ist α-verknüpft und damit verdaubar. Diese erste Stufe der Verdauung läuft extrazellulär ab.", s: 45, m: true },
  { q: "Welche Organellen gehören zum Endomembransystem?", richtig: ["Raues und glattes ER", "Golgi-Apparat", "Lysosomen"], falsch: {
      "Mitochondrien": "Sie haben eine Doppelmembran und eigene DNA und sind nicht über Vesikel an das System angebunden.",
      "Ribosomen": "Sie haben gar keine Membran, auch wenn viele außen am rauen ER sitzen." },
    e: "Alle drei haben eine einfache Membran und tauschen Material über Vesikel aus.", s: 43, m: true },
  { q: "Ordne den Großgruppen der Eukaryonten ihre Mitglieder zu.", paare: { "Archaeplastida": "höhere Pflanzen", "Amorphea": "Tiere und Pilze", "Sar": "Stramenopila, Alveolata, Rhizaria" },
    e: "Sar besteht aus den Anfangsbuchstaben seiner drei Gruppen.", s: 40, m: true },
  { q: "Was entsteht, wenn in der Zellmembran ein Kohlenhydrat an ein Lipid gebunden ist?", richtig: "Ein Glykolipid", falsch: {
      "Ein Glykoprotein": "Dafür müsste das Kohlenhydrat an ein Protein gebunden sein.",
      "Ein Lipoprotein": "Das ist eine Verbindung aus Lipid und Protein, ganz ohne „Glyko“.",
      "Ein Phospholipid": "Hier hängt Phosphat statt Zucker am Lipid." },
    e: "„Glyko“ steht für den Zucker, der zweite Wortteil für den Partner. Die Zuckerketten zeigen zum Außenmilieu.", s: 41, m: true },
  { q: "Welche Zellbestandteile sind von einer EINFACHEN Membran umgeben?", richtig: ["Peroxisom", "Golgi-Apparat", "Vakuole"], falsch: {
      "Plastid": "Plastiden haben wie Mitochondrien und Zellkern eine Doppelmembran.",
      "Ribosom": "Ribosomen haben gar keine Membran.",
      "Centriol": "Centriolen bestehen aus Proteinen und haben keine Membran." },
    e: "Dazu gehören auch ER, Lysosomen und Glyoxysomen.", s: 42, m: true },
  { q: "Welches Organell ist für Pilze UND Pflanzen typisch, für tierische Zellen aber nicht?", richtig: "Zellsaftvakuole", falsch: {
      "Plastid": "Plastiden haben nur Pflanzen, Pilze nicht.",
      "Peroxisom": "Peroxisomen haben auch tierische Zellen.",
      "Mitochondrium": "Mitochondrien gibt es bei allen dreien." },
    e: "Eine Vakuole beweist also noch keine Pflanzenzelle. Plastiden schon eher.", s: 42, m: true },
  { q: "Welche Aussage über die erste Stufe der Verdauung ist FALSCH?", richtig: "Sie findet in den Lysosomen statt", falsch: {
      "Sie wird von Enzymen katalysiert": "Das stimmt. Verdauungsenzyme wie Amylase oder Pepsin erledigen den Abbau.",
      "Sie macht aus Makromolekülen kleinere Einheiten": "Das stimmt. Genau das ist ihr Zweck." },
    e: "Die erste Stufe läuft extrazellulär im Verdauungstrakt ab. Lysosomen verdauen innerhalb der Zelle.", s: 45, m: true },
  { q: "Welches Verdauungsenzym spaltet β-glykosidische Bindungen?", richtig: "Lactase", falsch: {
      "α-Amylase": "Sie spaltet α-1,4-Bindungen in der Stärke.",
      "Maltase": "Maltose ist α-1,4-verknüpft, Maltasen sind α-Glykosidasen.",
      "Trehalase": "Sie spaltet eine α-1,1-Bindung." },
    e: "Lactase ist eine β-Galactosidase. Cellulose schafft sie trotz deren β-Bindung nicht.", s: 45, m: true },
];

FRAGEN["s1-pilze"] = [
  { q: "Was ist ein opportunistischer Pilzerreger?", richtig: "Er macht vor allem bei geschwächter Abwehr krank", falsch: {
      "Er macht jeden krank, der mit ihm in Kontakt kommt": "Das wäre kein Opportunist. Gesunde haben mit solchen Pilzen meist kein Problem.",
      "Er befällt nur Pflanzen und niemals Menschen": "Das sind Pflanzenparasiten. Opportunisten nutzen eine Schwäche des Menschen aus." },
    e: "Er ist oft in der Umgebung vorhanden und nutzt die Gelegenheit, z. B. bei starker Immunsuppression.", s: 47, m: true },
  { q: "Welche Pilze sind die Ascomycota?", richtig: "Schlauchpilze", falsch: {
      "Ständerpilze": "Das sind die Basidiomycota.",
      "Knäuelpilze": "Das sind die Glomeromycotina, die Mykorrhiza bilden." },
    e: "Benannt sind sie nach ihren Fortpflanzungsstrukturen: Die Sporen liegen im Schlauch (Ascus) oder sitzen auf einem Ständer (Basidie).", s: 48, m: true },
  { q: "Wie kommen saprophytische Pilze an ihre Nährstoffe?", richtig: "Sie geben Exoenzyme in das Substrat ab", falsch: {
      "Sie bauen Zucker mithilfe von Licht auf": "Pilze haben keine Chloroplasten und sind heterotroph.",
      "Sie verschlingen feste Partikel und verdauen sie innen": "Die Zellwand verhindert das. Verdaut wird außerhalb der Zelle." },
    e: "Pilze verdauen außerhalb und nehmen danach die gelösten Stoffe auf.", s: 50, m: true },
  { q: "Ordne die Lebensweisen von Pilzen zu.", paare: { "Saprophyt": "nutzt totes organisches Material", "Parasit": "lebt auf Kosten eines lebenden Wirts", "Mykorrhiza": "Symbiose mit Pflanzenwurzeln", "Flechte": "Symbiose mit Algen oder Cyanobakterien" },
    e: "Mykorrhiza und Flechten sind Symbiosen, beide Partner haben etwas davon.", s: 50, m: true },
  { q: "Welche Stoffe nutzen Pilze als Speicherstoffe?", richtig: ["Glykogen", "Fett", "Polyphosphat"], falsch: {
      "Stärke": "Sie ist der Speicherstoff der Pflanzen.",
      "Chitin": "Es ist ein Gerüststoff der Zellwand und kein Speicher." },
    e: "Glykogen speichern Pilze genauso wie Tiere.", s: 52, m: true },
  { q: "Bringe den Aufbau der Pilzhülle von außen nach innen in die richtige Reihenfolge.", paare: { 1: "Mannoproteine", 2: "β-Glukane", 3: "Chitin", 4: "Zellmembran mit Ergosterol" },
    e: "Die ersten drei Schichten bilden die Zellwand. Sie ist ein guter Angriffspunkt für Arzneistoffe, weil tierische Zellen keine haben.", s: 53, m: true },
  { q: "Wie heißt das Sterol, an dem viele Mittel gegen Pilze ansetzen?", text: ["Ergosterol", "Ergosterin"],
    e: "Menschliche Zellen haben stattdessen Cholesterol. Dadurch kann man den Pilz gezielt treffen.", s: 53, m: true },
  { q: "Warum wirkt Penicillin nicht gegen Pilze?", richtig: "Pilze haben kein Murein", falsch: {
      "Pilze haben keine Zellwand": "Pilze haben eine Zellwand, sie besteht aber aus Glukanen, Chitin und Mannoproteinen.",
      "Pilze haben keine Zellmembran": "Jede Zelle hat eine Zellmembran, und Penicillin greift dort auch gar nicht an." },
    e: "Penicillin stört den Aufbau von Murein, und das gibt es nur bei Bakterien.", s: 53, m: true },
  { q: "Worin unterscheiden sich die β-Glukane der Pilze von Cellulose?", richtig: "In der Verknüpfung: β-1,3 und β-1,6 statt β-1,4", falsch: {
      "Im Baustein: Galactose statt Glucose": "Beide bestehen aus Glucose.",
      "In der Form der Bindung: α-1,4 statt β-1,4": "α-1,4 ist die Verknüpfung der Stärke. β-Glukane sind β-verknüpft." },
    e: "Gleicher Baustein, andere Bindung und damit ein anderes Polymer.", s: 54, m: true },
  { q: "Wie viele Pilzarten sind ungefähr wissenschaftlich beschrieben?", richtig: "150 000", falsch: {
      "1 bis 1,5 Millionen": "So hoch wird die Gesamtzahl geschätzt. Die meisten Arten sind noch gar nicht beschrieben.",
      "300": "So viele Arten gelten ungefähr als opportunistische Erreger." },
    e: "Beschrieben ist nur ein kleiner Teil. Als Krankheitserreger spielen noch viel weniger Arten eine Rolle.", s: 47, m: true },
  { q: "Basidiomycota bilden ihre sexuellen Sporen in einem Schlauch.", wahr: false,
    e: "Basidiomycota sind Ständerpilze, ihre Sporen sitzen außen auf einem Ständer (Basidie). Im Schlauch (Ascus) bilden sie die Ascomycota. Die Sporenbildung steckt also schon im Namen.", s: 48, m: true },
  { q: "Welchen Speicherstoff nutzen Tiere, Pflanzen und Pilze gleichermaßen?", richtig: "Fett", falsch: {
      "Glykogen": "Das haben Tiere und Pilze gemeinsam. Pflanzen speichern stattdessen Stärke.",
      "Stärke": "Das ist der typische Speicherstoff der Pflanzen." },
    e: "Bei den Kohlenhydraten trennen sich die Wege, Fett als Energiespeicher kommt überall vor.", s: 52, m: true },
  { q: "Welche Bestandteile hat eine Pilzzelle?", richtig: ["Zellkern", "Mitochondrien", "Zellsaftvakuole"], falsch: {
      "Chloroplasten": "Pilze betreiben keine Photosynthese, sie sind heterotroph.",
      "Mureinsacculus": "Murein haben nur Bakterien. Die Pilzwand enthält Glukane, Chitin und Mannoproteine." },
    e: "Pilze sind Eukaryonten mit ER, Golgi-Apparat, Ribosomen und Cytoskelett, aber ohne Plastiden.", s: 52, m: true },
];

FRAGEN["s1-einfachzucker"] = [
  { q: "Zu welcher Zuckergruppe gehört Fructose?", richtig: "Ketohexosen", falsch: {
      "Aldohexosen": "Dazu gehört Glucose mit ihrer Aldehydgruppe an C1.",
      "Ketopentosen": "Fructose hat sechs C-Atome, nicht fünf." },
    e: "Fructose trägt die Ketogruppe an C2 und hat wie Glucose sechs C-Atome.", s: 57, m: true },
  { q: "Ordne die Begriffe zur Ringform der Zucker zu.", paare: { "Furan": "Fünfring mit Sauerstoff", "Pyran": "Sechsring mit Sauerstoff", "Halbacetal": "freie OH-Gruppe am C-Atom", "Acetal": "zwei OR-Gruppen, keine freie OH-Gruppe" },
    e: "Daher kommen die Namen Furanose und Pyranose.", s: 58, m: true },
  { q: "Wann ist ein C-Atom ein Chiralitätszentrum?", richtig: "Wenn es vier verschiedene Substituenten trägt", falsch: {
      "Wenn es an einer Doppelbindung beteiligt ist": "Dann hat es höchstens drei Bindungspartner. Doppelbindungen beschreibt man mit E und Z.",
      "Wenn es mindestens zwei gleiche Substituenten trägt": "Zwei gleiche Reste machen das Atom gerade nicht chiral." },
    e: "Bild und Spiegelbild lassen sich dann nicht zur Deckung bringen, wie linke und rechte Hand.", s: 60, m: true },
  { q: "Bringe die Bestimmung von R und S in die richtige Reihenfolge.", paare: { 1: "Prioritäten 1 bis 4 vergeben", 2: "Substituent 4 nach hinten drehen", 3: "Von 1 über 2 nach 3 zählen", 4: "Drehsinn ablesen" },
    e: "Diese Regeln heißen Cahn-Ingold-Prelog-Konvention.", s: 60 },
  { q: "Priorität 4 zeigt nach hinten: Verläuft die Zählrichtung von 1 nach 3 im Uhrzeigersinn, ist das Zentrum S-konfiguriert.", wahr: false,
    e: "Im Uhrzeigersinn ist R (rectus = rechts herum). S (sinister) steht für links herum.", s: 61, m: true },
  { q: "Wann liegt bei D-Glucopyranose das β-Anomer vor?", richtig: "Anomeres Zentrum und Referenzatom sind gleich konfiguriert", falsch: {
      "Anomeres Zentrum und Referenzatom sind verschieden konfiguriert": "R/S ergibt das α-Anomer.",
      "Das anomere Zentrum trägt die höchste Lokantenziffer": "Das anomere Zentrum hat bei Glucose die Ziffer 1. Die höchste Ziffer unter den chiralen Atomen hat das Referenzatom." },
    e: "β heißt „beide gleich“ (R/R oder S/S), bei α sind sie unterschiedlich.", s: 63, m: true },
  { q: "Wie heißt die Umwandlung zwischen α- und β-D-Glucose in wässriger Lösung?", text: ["Mutarotation", "Anomerisierung"],
    e: "Der Ring öffnet sich kurz zur offenen Form und schließt sich neu. Dabei ändert sich der Drehwinkel der Lösung.", s: 66 },
  { q: "Was gilt für β-D-Glucose in Wasser?", richtig: ["Die OH-Gruppe an C1 steht äquatorial", "Sie überwiegt gegenüber der α-Form"], falsch: {
      "Die OH-Gruppe an C1 steht axial": "Das ist bei der α-Form so.",
      "Sie liegt überwiegend offenkettig vor": "Offenkettig sind nur etwa 0,02 % der Glucosemoleküle." },
    e: "Im Gleichgewicht liegen etwa 64 % β- und 36 % α-Form vor, weil äquatorial mehr Platz ist.", s: 66, m: true },
  { q: "Wodurch unterscheidet sich D-Glucuronsäure von D-Glucose?", richtig: "C6 ist zur Carbonsäure oxidiert", falsch: {
      "C1 und C6 sind zu Carbonsäuren oxidiert": "Das ist die Glucarsäure, eine Arsäure.",
      "C1 ist zum Alkohol reduziert": "Das ist Sorbit, ein Zuckeralkohol." },
    e: "Bei Uronsäuren wird die CH₂OH-Gruppe am Ende oxidiert, die Aldehydfunktion bleibt erhalten.", s: 68, m: true },
  { q: "Zu welcher Zuckergruppe gehört Ribose?", richtig: "Aldopentosen", falsch: {
      "Aldohexosen": "Die Aldehydgruppe stimmt. Sechs C-Atome hat aber Glucose, Ribose hat fünf.",
      "Ketopentosen": "Fünf C-Atome stimmt. Ribose trägt aber eine Aldehydgruppe an C1 und keine Ketogruppe." },
    e: "Der Name nennt zwei Dinge: Aldo oder Keto für die Carbonylgruppe, Pent oder Hex für die Zahl der C-Atome.", s: 56, m: true },
  { q: "Ein axial stehender Substituent bedeutet immer, dass das C-Atom R-konfiguriert ist.", wahr: false,
    e: "Axial und äquatorial beschreiben nur die Lage am Sessel. R oder S hängt von den Prioritäten der Substituenten ab, das eine folgt nicht aus dem anderen.", s: 62, m: true },
  { q: "Welches C-Atom ist bei der D-Glucopyranose das Referenzatom für α und β?", richtig: "C5", falsch: {
      "C1": "Das ist das anomere Zentrum, das man mit dem Referenzatom vergleicht.",
      "C6": "Es hat zwar die höchste Ziffer, ist aber nicht chiral, weil es zwei H-Atome trägt." },
    e: "Gesucht ist das CHIRALE Atom mit der höchsten Lokantenziffer.", s: 63, m: true },
  { q: "Worin unterscheidet sich Glucarsäure von Glucuronsäure?", richtig: "Auch C1 ist zur Carbonsäure oxidiert", falsch: {
      "Nur C1 ist oxidiert, C6 bleibt ein Alkohol": "Bei der Glucarsäure sind beide Enden Carbonsäuren, also auch C6.",
      "C1 ist zum Alkohol reduziert": "Eine zum Alkohol reduzierte Aldehydgruppe haben Zuckeralkohole wie Sorbit." },
    e: "Uronsäure: nur C6 ist eine Carbonsäure. Arsäure: C1 und C6.", s: 69, m: true },
  { q: "Wie entsteht D-Sorbit aus D-Glucose?", richtig: "Durch Reduktion der Aldehydgruppe an C1", falsch: {
      "Durch Oxidation der Aldehydgruppe an C1": "Dabei entstünde eine Carbonsäure. Für einen Alkohol muss Wasserstoff dazukommen.",
      "Durch Oxidation der CH₂OH-Gruppe an C6": "Das führt zur Glucuronsäure." },
    e: "Aus CHO wird CH₂OH. Sorbit hat deshalb an jedem C-Atom eine OH-Gruppe und ist ein Zuckeralkohol.", s: 70, m: true },
];

FRAGEN["s1-mehrfachzucker"] = [
  { q: "Wie sind die Bausteine der Saccharose verknüpft?", richtig: "Glucose-α-(1→2)-Fructose", falsch: {
      "Galactose-β-(1→4)-Glucose": "Das ist Lactose, der Milchzucker.",
      "Glucose-α-(1→4)-Glucose": "Das ist Maltose, der Malzzucker." },
    e: "Saccharose ist Rohr- oder Rübenzucker. Beide anomeren Zentren sind an der Bindung beteiligt.", s: 71, m: true },
  { q: "Was gilt für Lactose?", richtig: ["Sie enthält Galactose und Glucose", "Sie ist β-1→4-verknüpft"], falsch: {
      "Sie heißt auch Rübenzucker": "Rübenzucker ist Saccharose. Lactose ist Milchzucker.",
      "Sie ist ein Polysaccharid": "Lactose besteht nur aus zwei Bausteinen und ist ein Disaccharid." },
    e: "Lac heißt Milch. Lactase, eine β-Galactosidase, spaltet diesen Zucker im Darm.", s: 71, m: true },
  { q: "Ordne die Begriffe zu Polysacchariden zu.", paare: { "Homoglykan": "nur eine Art Einfachzucker", "Heteroglykan": "mehrere verschiedene Bausteine", "Ballaststoff": "unverdaubares Polysaccharid" },
    e: "Stärke ist ein verdaubares Homoglykan, Cellulose ein unverdaubares und damit ein Ballaststoff.", s: 72, m: true },
  { q: "Was unterscheidet Amylopektin von Amylose?", richtig: "Es hat zusätzliche α-1,6-Verzweigungen", falsch: {
      "Es hat β-1,4- statt α-1,4-Bindungen": "β-1,4 kommt in Cellulose vor. Beide Stärkeanteile sind α-verknüpft.",
      "Es macht den kleineren Teil der Stärke aus": "Amylopektin stellt 70 bis 80 %, Amylose nur 20 bis 30 %." },
    e: "Amylose ist linear, Amylopektin stark verzweigt.", s: 73, m: true },
  { q: "Warum kannst du Cellulose nicht verdauen, Stärke aber schon?", richtig: "Cellulose ist β-1,4-verknüpft", falsch: {
      "Cellulose besteht aus Fructose": "Beide bestehen aus Glucose. Der Unterschied liegt in der Bindung.",
      "Cellulose ist stärker verzweigt": "Cellulose ist unverzweigt. Verzweigt ist das Amylopektin der Stärke." },
    e: "Unsere Amylasen spalten nur α-Bindungen. Für die β-Bindung der Cellulose fehlt uns das Enzym.", s: 74, m: true },
  { q: "Aus welchem Baustein ist Chitin aufgebaut?", text: ["N-Acetylglucosamin", "N-Acetyl-Glucosamin", "N-Acetylglukosamin", "N-Acetyl-Glukosamin", "N-Acetyl-D-Glucosamin", "N-Acetyl-D-Glukosamin", "Acetylglucosamin", "Acetylglukosamin", "GlcNAc"],
    e: "Chitin ist ein β-1,4-verknüpftes Homopolymer. Derselbe Baustein steckt auch im Murein der Bakterien.", s: 76, m: true },
  { q: "Ordne den Kohlenhydraten ihre glykosidischen Bindungen zu.", paare: { "Amylose": "nur α-1,4", "Amylopektin": "α-1,4 und α-1,6", "Cellulose": "nur β-1,4", "Saccharose": "α-1,2" },
    e: "Merkhilfe: A wie Amylose, A wie α. Die 1,6-Bindungen sind die Verzweigungsstellen.", s: 73, m: true },
  { q: "Worin unterscheidet sich Chitin von Cellulose?", richtig: "Seine Bausteine tragen eine N-Acetylgruppe", falsch: {
      "Seine Bausteine sind α- statt β-verknüpft": "Beide sind β-1,4-glykosidisch verknüpft.",
      "Seine Ketten enthalten verschiedene Bausteine": "Chitin ist wie Cellulose ein Homopolymer aus nur einem Baustein." },
    e: "Bei Chitin sitzt an C2 statt der OH-Gruppe eine NH-Gruppe mit Acetylrest. Es kommt in der Zellwand der Pilze vor.", s: 76, m: true },
  { q: "Welche dieser Zucker sind Disaccharide?", richtig: ["Saccharose", "Lactose"], falsch: {
      "Fructose": "Sie ist ein Einfachzucker und nur ein Baustein der Saccharose.",
      "Galactose": "Sie ist ein Einfachzucker und nur ein Baustein der Lactose.",
      "Amylose": "Sie klingt ähnlich, ist aber ein Polysaccharid aus vielen Glucosebausteinen." },
    e: "Die Endung „ose“ verrät nur, dass es ein Kohlenhydrat ist, aber nicht die Zahl der Bausteine.", s: 71, m: true },
  { q: "In welchen Zellwandstoffen steckt N-Acetylglucosamin?", richtig: ["Chitin der Pilze", "Murein der Bakterien"], falsch: {
      "Cellulose der Pflanzen": "Sie besteht aus Glucose ohne Stickstoff.",
      "β-Glukane der Pilze": "Auch sie bestehen nur aus Glucose, trotz der Nachbarschaft zum Chitin." },
    e: "Im Chitin ist es der einzige Baustein, im Murein wechselt es sich mit N-Acetyl-Muraminsäure ab.", s: 76, m: true },
];

FRAGEN["s1-pilzvermehrung"] = [
  { q: "Was ist das Mycel eines Pilzes?", richtig: "Die Gesamtheit aller Hyphen", falsch: {
      "Der oberirdische Hut mit Stiel": "Das ist der Fruchtkörper, ein Produkt der sexuellen Vermehrung.",
      "Die Querwand zwischen zwei Pilzzellen": "Das ist ein Septum. Es hat einen Porus für den Austausch." },
    e: "Hyphen sind die einzelnen Zellfäden, zusammen bilden sie den eigentlichen Pilzkörper.", s: 77, m: true },
  { q: "Hyphen wachsen nur an ihrer Spitze.", wahr: true,
    e: "Neues Zellmaterial wird an der Spitze eingebaut. So dringt der Pilz immer weiter in sein Substrat vor.", s: 77 },
  { q: "Bringe die sexuelle Vermehrung der Dikarya in die richtige Reihenfolge.", paare: { 1: "Plasmogamie", 2: "Heterokaryotisches Stadium", 3: "Karyogamie", 4: "Meiose", 5: "Keimung der Sporen" },
    e: "Besonders ist die lange Phase, in der zwei verschiedene Kerne nebeneinander in einer Zelle liegen.", s: 78, m: true },
  { q: "Wie heißt die Verschmelzung der Zellkerne?", text: ["Karyogamie", "Kariogamie", "Caryogamie", "Karyogamy"],
    e: "„karyon“ heißt Kern. Erst dadurch entsteht die diploide Zygote. Plasmogamie ist nur die Verschmelzung der Cytoplasmen.", s: 78 },
  { q: "Ordne die Sporenbegriffe der Pilze zu.", paare: { "Endosporen": "entstehen innen im Behälter", "Exosporen": "werden nach außen abgeschnürt", "Mitosporocysten": "vegetativer Weg", "Meiosporocysten": "sexueller Weg" },
    e: "Mitose liefert Klone, Meiose mischt das Erbgut neu.", s: 79, m: true },
  { q: "Welche Spore ist der wichtigste asexuelle Sporentyp der Pilze?", richtig: "Konidie", falsch: {
      "Ascospore": "Sie entsteht sexuell im Schlauch der Schlauchpilze.",
      "Basidiospore": "Sie entsteht sexuell am Ständer der Ständerpilze." },
    e: "Konidien entstehen durch Mitose und werden sehr weit verstreut.", s: 80, m: true },
  { q: "Wie können sich Pilze asexuell vermehren?", richtig: ["Durch Knospung", "Durch Zerbrechen von Hyphen", "Durch mitotisch gebildete Sporen"], falsch: {
      "Durch Meiosporen": "Sie entstehen nach Karyogamie durch Meiose, also sexuell." },
    e: "Asexuell heißt ohne Neumischung des Erbguts. Knospung ist typisch für Hefen.", s: 80, m: true },
  { q: "Was kennzeichnet das Paarkernstadium?", richtig: "Das Plasma ist verschmolzen, die Kerne bleiben getrennt", falsch: {
      "Die Kerne sind verschmolzen, das Plasma bleibt getrennt": "Umgekehrt: Zuerst kommt die Plasmogamie, die Kerne bleiben noch für sich.",
      "Plasma und Kerne sind verschmolzen, die Zelle ist diploid": "Das ist erst nach der Karyogamie der Fall." },
    e: "Beide Kerne teilen sich synchron durch Mitose, so hat jede neue Zelle wieder ein Kernpaar.", s: 82, m: true },
  { q: "Der Fruchtkörper eines Pilzes trägt Meiosporocysten.", wahr: true,
    e: "Was wir umgangssprachlich „Pilz“ nennen, dient der sexuellen Vermehrung. Der Großteil des Pilzes lebt als Mycel im Substrat.", s: 82, m: true },
  { q: "Was ist das Hymenium?", richtig: "Die Fruchtschicht mit den Meiosporocysten", falsch: {
      "Der Träger der Fruchtschicht, z. B. Lamellen oder Röhren": "Das ist der Hymenophor. Das Hymenium überzieht ihn.",
      "Das Geflecht aus Hyphen im Boden": "Das ist das Mycel." },
    e: "Bei Lamellenpilzen liegt das Hymenium außen auf den Lamellen und gibt dort die Sporen ab.", s: 83, m: true },
  { q: "Wie heißen die Sporenbehälter der Pilze ganz allgemein?", text: ["Sporocysten", "Sporocyste", "Sporozysten", "Sporozyste", "Sporangien", "Sporangium"],
    e: "Je nach Teilungsart unterscheidet man Mitosporocysten (vegetativ) und Meiosporocysten (sexuell).", s: 79, m: true },
  { q: "Wie teilen sich die beiden Kerne im Paarkernstadium?", richtig: "Gleichzeitig durch Mitose", falsch: {
      "Gleichzeitig durch Meiose": "Gleichzeitig stimmt. Die Meiose folgt aber erst nach der Karyogamie.",
      "Nacheinander durch Mitose": "Mitose stimmt. Die beiden Kerne teilen sich aber synchron." },
    e: "Nur so bekommt jede neue Zelle wieder ein vollständiges Kernpaar.", s: 82, m: true },
  { q: "Welche Aussage über den Fruchtkörper eines Pilzes stimmt?", richtig: "Er entsteht durch sexuelle Vermehrung", falsch: {
      "Er entsteht durch asexuelle Vermehrung": "Asexuell vermehren sich Pilze z. B. über Konidien, dafür brauchen sie keinen Fruchtkörper.",
      "Er ist die Gesamtheit aller Hyphen": "Das ist das Mycel, der eigentliche Pilzkörper." },
    e: "Im Alltag nennen wir nur den Fruchtkörper „Pilz“.", s: 77, m: true },
];

FRAGEN["s1-pilzinfektion"] = [
  { q: "Was trifft auf die Bäckerhefe Saccharomyces cerevisiae zu?", richtig: ["Sie vermehrt sich durch Sprossung", "Sie bildet keinen Fruchtkörper"], falsch: {
      "Sie gehört zu den Ständerpilzen": "Sie gehört zu den Schlauchpilzen (Ascomyceten) und bildet sexuell Ascosporen.",
      "Ihre Zellwand besteht aus Murein": "Murein haben Bakterien. Die Hefewand besteht aus Mannan-Glucan-Komplexen." },
    e: "Bier-, Wein- und Bäckerhefe sind Stämme derselben Art.", s: 84, m: true },
  { q: "Wann wird Candida albicans typischerweise zum Krankheitserreger?", richtig: "Wenn Bakterienflora oder Abwehr gestört sind", falsch: {
      "Sobald er das erste Mal in den Körper gelangt": "In kleiner Menge gehört er zur normalen Flora und stört nicht.",
      "Wenn er von einem Tier übertragen wird": "Das gilt für zoophile Dermatophyten. Candida ist meist schon da." },
    e: "Candida ist ein typischer Opportunist. Auch Diabetes und Hautschäden in feucht-warmen Bereichen fördern ihn.", s: 85, m: true },
  { q: "Wie heißen die leberschädigenden Mykotoxine von Aspergillus flavus?", text: ["Aflatoxine", "Aflatoxin", "Aflatoxin B1", "Aflatoxin B₁"],
    e: "Der Name kommt von A. flavus. Aflatoxin B1 schädigt die Leber und ist stark krebserregend.", s: 89, m: true },
  { q: "Bei schimmeligem Brot reicht es, die sichtbar befallene Stelle wegzuschneiden.", wahr: false,
    e: "Auch Stellen, die sauber aussehen, können schon von Pilzfäden durchzogen sein und Aflatoxine enthalten.", s: 89, m: true },
  { q: "Wie wird eine Mukormykose behandelt?", richtig: "Mit radikaler Operation und Antimykotika", falsch: {
      "Mit Penicillin": "Penicillin wirkt nur gegen Bakterien, weil Pilze kein Murein haben.",
      "Nur mit Trocknen der Haut und Abwarten": "Das ist viel zu wenig. Die Infektion ist invasiv und oft tödlich." },
    e: "Erreger sind Schimmelpilze wie Rhizopus und Mucor. Trotz Therapie ist die Sterblichkeit hoch, in der Vorlesung wird eine Überlebensrate von etwa 25 % genannt.", s: 92, m: true },
  { q: "Worin unterscheiden sich Dermatophyten von opportunistischen Pilzen?", richtig: "Sie infizieren auch Menschen mit gesunder Abwehr", falsch: {
      "Sie befallen vor allem innere Organe wie die Lunge": "Sie bleiben an Haut, Haaren und Nägeln. Die Lunge betrifft z. B. die Aspergillose.",
      "Sie kommen nur bei Tieren und nie beim Menschen vor": "Es gibt anthropophile, zoophile und geophile Arten." },
    e: "Sie gelten als „echte“ Pathogene. Gattungen sind Trichophyton, Epidermophyton und Microsporum.", s: 93, m: true },
  { q: "Wann fällt die Entzündung bei einer Dermatophyten-Infektion meist besonders stark aus?", richtig: "Wenn der Pilz schlecht an den Wirt angepasst ist", falsch: {
      "Wenn der Pilz sehr gut an den Menschen angepasst ist": "Gut angepasste Pilze lösen eher schwache Reaktionen aus und bleiben länger unbemerkt.",
      "Wenn der Pilz tief in den Muskel eindringt": "Dermatophyten breiten sich im Stratum corneum aus, also in der Hornschicht." },
    e: "Je fremder der Pilz für den Wirt, desto heftiger die Reaktion.", s: 94, m: true },
  { q: "Ordne den Antimykotika ihre Wirkung zu.", paare: { "Polyene": "lagern sich an Ergosterol an", "Azole": "unbrauchbares Zwischenprodukt statt Ergosterol", "Allylamine": "Squalen häuft sich an", "Echinocandine": "hemmen die β-1,3-Glukan-Synthese", "5-Flucytosin": "wird als falsche Base eingebaut" },
    e: "Polyene, Azole und Allylamine betreffen die Membran, Echinocandine die Zellwand.", s: 95, m: true },
  { q: "Wie werden Pilze gegen Antimykotika resistent?", richtig: ["Mit Effluxpumpen", "Mit einer verdickten Zellwand", "Mit einer veränderten Zielstruktur"], falsch: {
      "Mit plasmidkodierten Resistenzgenen": "Das ist typisch für Bakterien. Bei Pilzen spielt es keine Rolle.",
      "Mit Enzymen, die das Mittel abbauen": "So arbeitet z. B. die β-Lactamase der Bakterien. Pilze verändern das Antimykotikum nicht enzymatisch." },
    e: "Der Wirkstoff kommt schlechter hinein, wird hinausgepumpt oder bindet schlechter an sein Ziel.", s: 96, m: true },
  { q: "Was gilt für Schimmelpilze der Gattung Penicillium?", richtig: ["Manche Arten verfeinern Käse", "Manche Arten bilden das Mykotoxin Patulin"], falsch: {
      "Sie sind häufige Infektionserreger": "Sie verunreinigen zwar oft klinische Proben, lösen aber nur sehr selten Infektionen aus.",
      "Sie bilden Aflatoxine": "Aflatoxine stammen von Aspergillus flavus." },
    e: "P. camemberti und P. roqueforti kennst du vom Käse. Auch das Antibiotikum Penicillin stammt aus dieser Gattung.", s: 91, m: true },
  { q: "Welche Aussage über Saccharomyces cerevisiae ist FALSCH?", richtig: "Sie bildet sexuell Basidiosporen", falsch: {
      "Sie vermehrt sich vegetativ durch Mitose": "Das stimmt. Bei der Zellsprossung entstehen Tochterzellen durch Mitose.",
      "Sie hat Mannan und Glucan in der Zellwand": "Das stimmt. Die Wand besteht aus Mannan-Glucan-Komplexen.",
      "Sie bildet keine echten Hyphen": "Das stimmt. Sie wächst in einzelnen Zellen, die sprossen." },
    e: "Sie ist ein Schlauchpilz, also entstehen Ascosporen. Basidiosporen gehören zu den Ständerpilzen.", s: 84, m: true },
  { q: "Welche Umstände begünstigen eine Infektion mit Candida albicans?", richtig: ["Gestörte Bakterienflora nach Antibiotika", "Diabetes", "Windeldermatitis"], falsch: {
      "Intakte Bakterienflora": "Sie hält Candida in Schach. Erst ihre Störung ist ein Risiko.",
      "Trockene, unverletzte Haut": "Gefährdet ist geschädigte Haut in feucht-warmen Bereichen." },
    e: "Auch eine gestörte zelluläre Abwehr zählt dazu. Candida ist meist schon da und wartet auf die Gelegenheit.", s: 85, m: true },
  { q: "Welche Schimmelpilze zählen zu den häufigsten mit klinischer Bedeutung?", richtig: ["Aspergillus", "Mucorales", "Fusarium"], falsch: {
      "Candida": "Candida ist zwar klinisch wichtig, aber eine Hefe und kein Schimmelpilz.",
      "Trichophyton": "Das ist ein Dermatophyt, der Haut, Haare und Nägel befällt." },
    e: "Sie leben als Saprophyten auf Abfällen, Lebensmitteln oder Blumenerde und werden vor allem bei Vorbelasteten zum Problem.", s: 87, m: true },
  { q: "Welche Erkrankungen kann Aspergillus auslösen?", richtig: ["Allergien", "Oberflächliche Infektionen des Ohres", "Invasive Infektionen von Gewebe"], falsch: {
      "Tinea pedis": "Fußpilz wird von Dermatophyten verursacht.",
      "Mundsoor": "Das ist eine Candidose der Mundhöhle." },
    e: "Dazu kommen Aspergillome und Vergiftungen durch Aflatoxine. Die invasive Form trifft vor allem Immunsupprimierte.", s: 88, m: true },
  { q: "Welche Aussage über Aflatoxin B1 ist FALSCH?", richtig: "Es wird von Candida albicans gebildet", falsch: {
      "Es ist stark krebserregend": "Das stimmt. Es gilt als eines der stärksten bekannten Kanzerogene.",
      "Es schädigt vor allem die Leber": "Das stimmt. Aflatoxine sind hepatotoxisch.",
      "1 bis 10 mg pro kg oral können tödlich sein": "Das stimmt. In diesem Bereich liegt die letale Dosis für Erwachsene." },
    e: "Gebildet wird es von Aspergillus flavus, daher auch der Name: A-fla-toxin.", s: 89, m: true },
  { q: "Was ist ein Aspergillom?", richtig: "Ein Knäuel aus Schleim, Pilzhyphen und Zellresten", falsch: {
      "Ein Lebertumor, ausgelöst durch Aflatoxin B1": "Die Endung „om“ führt in die Irre. Ein Aspergillom ist kein Tumor aus Körperzellen.",
      "Ein Einwachsen des Pilzes tief in gesundes Gewebe": "Das ist die invasive Aspergillose. Das Aspergillom liegt meist in einer schon vorhandenen Höhle." },
    e: "Es ist kugelig und sitzt z. B. in einer alten tuberkulösen Kaverne der Lunge.", s: 90, m: true },
  { q: "Welche Gattung ist ein typischer Erreger der Mukormykose?", richtig: "Rhizopus", falsch: {
      "Microsporum": "Das ist ein Dermatophyt an Haut, Haaren und Nägeln.",
      "Aspergillus": "Er verursacht Aspergillosen.",
      "Penicillium": "Diese Schimmelpilze sind nur sehr selten Infektionserreger." },
    e: "Weitere Erreger sind Mucor, Rhizomucor und Absidia. Die Infektion ist invasiv und opportunistisch.", s: 92, m: true },
  { q: "Welche Gattung gehört NICHT zu den Dermatophyten?", richtig: "Rhizomucor", falsch: {
      "Trichophyton": "Diese Gattung ist ein Dermatophyt.",
      "Epidermophyton": "Diese Gattung ist ein Dermatophyt, das „Epidermo“ passt zur Haut.",
      "Microsporum": "Diese Gattung ist ein Dermatophyt, auch wenn der Name keinen Hinweis auf „phyton“ gibt." },
    e: "Rhizomucor ist ein Schimmelpilz und Erreger der Mukormykose.", s: 93, m: true },
  { q: "Ordne den Dermatophyten ihr Reservoir zu.", paare: { "anthropophil": "Mensch", "geophil": "Erdboden", "zoophil": "Tiere" },
    e: "Je schlechter ein Dermatophyt an den Menschen angepasst ist, desto stärker entzündet sich die Haut. Zoophile Arten fallen also oft mehr auf als anthropophile.", s: 93, m: true },
  { q: "In welcher Schicht breiten sich Dermatophyten aus?", richtig: "Im Stratum corneum", falsch: {
      "Im Stratum basale": "Das ist die unterste Schicht der Epidermis mit den teilungsfähigen Zellen.",
      "In der Dermis": "Die Lederhaut liegt tiefer. Dermatophyten bleiben oberflächlich." },
    e: "Das Stratum corneum ist die Hornschicht. Angesteckt wird man über Sporen.", s: 94, m: true },
  { q: "Polyene und Azole zielen beide auf Ergosterol. Worin liegt der Unterschied?", richtig: "Polyene binden Ergosterol, Azole hemmen seine Bildung", falsch: {
      "Polyene hemmen die Ergosterolbildung, Azole binden es": "Genau vertauscht. Amphotericin B lagert sich an, Fluconazol hemmt die Synthese.",
      "Polyene treffen die Zellwand, Azole die Zellmembran": "Beide betreffen die Membran. Die Zellwand treffen z. B. Echinocandine." },
    e: "Polyene wie Nystatin machen die Membran durchlässig, bei Azolen fehlt der Nachschub an Ergosterol.", s: 95, m: true },
  { q: "Welche Antimykotika schädigen die Zellwand und nicht die Zellmembran?", richtig: "Echinocandine", falsch: {
      "Azole": "Sie hemmen die Bildung von Ergosterol und treffen damit die Membran.",
      "Allylamine": "Auch sie stören die Bildung von Ergosterol. Dabei häuft sich die Vorstufe Squalen an.",
      "Polyene": "Sie lagern sich an Ergosterol an und machen die Membran durchlässig." },
    e: "Echinocandine hemmen die Synthese von β-1,3-Glukan, einem Baustoff der Pilzzellwand.", s: 95, m: true },
  { q: "Ein Pilz bildet viel mehr von dem Zielmolekül, an dem ein Antimykotikum angreift. Warum macht ihn das resistenter?", richtig: "Der Wirkstoff reicht nicht mehr für alle Ziele", falsch: {
      "Das Zielmolekül baut den Wirkstoff chemisch ab": "Eine enzymatische Veränderung des Antimykotikums spielt bei Pilzen keine Rolle.",
      "Der Wirkstoff bindet schwächer an jedes Ziel": "Das wäre eine verminderte Bindungsaffinität. Hier ist nur die Menge anders, nicht die Bindung." },
    e: "Das ist ein quantitativer Effekt: mehr Ziele bei gleich viel Wirkstoff.", s: 96, m: true },
];

FRAGEN["s1-pilzgifte"] = [
  { q: "Ordne die Arzneipilze ihren wissenschaftlichen Namen zu.", paare: { "Lackporling": "Ganoderma lucidum", "Maitake": "Grifola frondosa", "Shiitake": "Lentinula edodes" },
    e: "Alle drei werden in der Traditionellen Chinesischen Medizin verwendet, bei uns sind sie wenig verbreitet.", s: 97, m: true },
  { q: "Mit welchem Arzneistoff ist Monacolin K aus Rotschimmelreis identisch?", richtig: "Lovastatin", falsch: {
      "Ergotamin": "Das ist ein Alkaloid aus Mutterkorn.",
      "Muscimol": "Das ist ein Gift des Fliegenpilzes." },
    e: "Es senkt als Statin den Cholesterinspiegel. Deshalb hat die EU die freie Tagesdosis 2022 begrenzt und Monacoline in Lebensmitteln Ende 2026 ganz verboten.", s: 99, m: true },
  { q: "Welche Nebenwirkungen kann Lovastatin haben?", richtig: ["Rhabdomyolyse", "Fruchtschädigende Wirkung", "Erhöhtes Diabetesrisiko"], falsch: {
      "Massive Verengung der Blutgefäße": "Das ist typisch für Mutterkornalkaloide wie Ergotamin.",
      "Blockade der RNA-Polymerase": "So wirken die Amatoxine des Knollenblätterpilzes." },
    e: "Rhabdomyolyse ist die Zerstörung quergestreifter Muskulatur. Muskelschmerzen unter Statinen sind deshalb ein Warnzeichen.", s: 99, m: true },
  { q: "Welches gefäßverengende Mutterkornalkaloid mit Lysergsäure als Grundgerüst ist auch als Migränemittel bekannt?", text: ["Ergotamin", "Ergotamine"],
    e: "Mutterkorn heißt auf Französisch „ergot“. Gebildet wird es von Claviceps purpurea in Roggenähren.", s: 100 },
  { q: "Was steckt hinter dem „Antoniusfeuer“?", richtig: "Eine Vergiftung mit Mutterkorn", falsch: {
      "Eine Vergiftung mit Knollenblätterpilz": "Sie führt zum Leberversagen und nicht zum Antoniusfeuer.",
      "Eine Hautinfektion mit Dermatophyten": "Das ist eine Tinea, also eine Infektion und keine Vergiftung." },
    e: "Der Ergotismus war im Mittelalter durch verunreinigtes Getreide weit verbreitet. Die Gefäße verengen sich massiv.", s: 101, m: true },
  { q: "Wie entsteht Muscimol aus Ibotensäure?", richtig: "Durch Abspaltung von CO₂", falsch: {
      "Durch Abspaltung von Wasser": "Es verschwindet die Carboxygruppe, nicht Wasser.",
      "Durch Anlagerung von Sauerstoff": "Es kommt nichts dazu, das Molekül wird kleiner." },
    e: "Diese Decarboxylierung macht aus der Säure das Amin Muscimol. Beide Stoffe stammen aus dem Fliegenpilz.", s: 102 },
  { q: "Wie wirken die Amatoxine des Knollenblätterpilzes?", richtig: "Sie blockieren die RNA-Polymerase", falsch: {
      "Sie blockieren die Ribosomen": "Dann wäre direkt die Translation gestört. Amatoxine greifen schon bei der Transkription an.",
      "Sie verengen die Blutgefäße": "Das machen Mutterkornalkaloide." },
    e: "Ohne Transkription fehlen neue Proteine. Tödlich ist am Ende das Leberversagen.", s: 103, m: true },
  { q: "Amatoxine sind zyklische Oligopeptide aus acht Aminosäuren.", wahr: true,
    e: "Sie sind extrem giftig: Etwa 0,1 mg pro kg Körpergewicht sind tödlich, das steckt schon in einem einzigen Pilz.", s: 104, m: true },
  { q: "Womit behandelt man eine Vergiftung mit Knollenblätterpilz?", richtig: "Mit Stoffen aus der Mariendistel", falsch: {
      "Mit hochdosierten Antimykotika": "Sie töten Pilzzellen. Hier wirkt aber ein bereits aufgenommenes Gift.",
      "Mit Ergotamin aus Mutterkorn": "Das ist selbst ein Pilzgift und verengt die Gefäße." },
    e: "Die Leber soll geschützt werden. Reicht das nicht, bleibt eine Lebertransplantation.", s: 104 },
  { q: "Welcher Pilz fermentiert den Reis bei der Herstellung von Rotschimmelreis?", richtig: "Monascus purpureus", falsch: {
      "Claviceps purpurea": "Der Name klingt ähnlich, das ist aber der Mutterkornpilz auf Roggen.",
      "Aspergillus flavus": "Er bildet die leberschädigenden Aflatoxine.",
      "Penicillium roqueforti": "Er dient zur Verfeinerung von Käse." },
    e: "Merkhilfe: MONAscus liefert MONAcolin.", s: 98, m: true },
  { q: "Welche Grenze für Monacoline in frei verkäuflichen Nahrungsergänzungsmitteln führte die EU im Juni 2022 ein?", richtig: "Weniger als 3 mg pro Tag", falsch: {
      "Weniger als 10 mg pro Tag": "Das ist zu hoch angesetzt. Die Grenze von 2022 liegt deutlich darunter.",
      "Keine, da es ein Naturstoff ist": "Monacolin K ist mit dem Arzneistoff Lovastatin identisch und hat dieselben Nebenwirkungen." },
    e: "Die 3 mg sind der Stand der Vorlesung. Seit 29. Dezember 2026 verbietet die EU Monacoline aus Rotschimmelreis in Lebensmitteln ganz (Verordnung 2026/2677, mit Übergangsfrist).", s: 98, m: true },
  { q: "Was passiert bei Ergotismus mit den Blutgefäßen?", richtig: "Sie verengen sich massiv", falsch: {
      "Sie erweitern sich massiv": "Das Gegenteil passiert. Deshalb wird das Gewebe schlecht durchblutet.",
      "Sie werden durchlässig und bluten": "Das Problem ist nicht die Durchlässigkeit, sondern der zu enge Querschnitt." },
    e: "Mutterkornalkaloide wie Ergotamin verengen die Gefäße.", s: 101, m: true },
  { q: "Welche Gifte sind typisch für den Fliegenpilz Amanita muscaria?", richtig: ["Ibotensäure", "Muscimol"], falsch: {
      "Amatoxine": "Sie stammen aus dem Knollenblätterpilz, der auch zur Gattung Amanita gehört.",
      "Phallotoxine": "Der Name verrät es: Sie stammen aus Amanita phalloides, dem Knollenblätterpilz.",
      "Ergotamin": "Das ist ein Alkaloid aus dem Mutterkorn." },
    e: "Sie lösen das Pantherina-Syndrom aus: Rausch, Schock und im schlimmsten Fall Atemstillstand.", s: 102, m: true },
  { q: "Welche Toxine enthält der Knollenblätterpilz Amanita phalloides?", richtig: ["Amatoxine", "Phallotoxine"], falsch: {
      "Ibotensäure": "Sie stammt aus dem Fliegenpilz, der auch zur Gattung Amanita gehört.",
      "Aflatoxine": "Sie stammen vom Schimmelpilz Aspergillus flavus." },
    e: "Der wissenschaftliche Name verrät beide: AMAnita PHALLoides.", s: 103, m: true },
  { q: "Woran stirbt man bei einer Vergiftung mit Knollenblätterpilz typischerweise?", richtig: "An Leberversagen", falsch: {
      "An Atemstillstand": "Das droht beim Pantherina-Syndrom durch den Fliegenpilz.",
      "An einem Verschluss der Blutgefäße": "Massiv verengte Gefäße sind typisch für eine Vergiftung mit Mutterkorn." },
    e: "Amatoxine stoppen die Transkription. Das trifft die Leberzellen besonders hart.", s: 103, m: true },
];

FRAGEN["s1-pflanze"] = [
  { q: "Was haben Pflanzenzellen, tierische Zellen aber nicht?", richtig: ["Zellwand", "Plasmodesmen", "Chloroplasten"], falsch: {
      "Mitochondrien": "Beide Zelltypen haben Mitochondrien. Auch Pflanzen betreiben Zellatmung.",
      "Golgi-Apparat": "Ihn gibt es in beiden, bei Pflanzen heißen die einzelnen Stapel Dictyosomen." },
    e: "Dazu kommt die große Zellsaftvakuole.", s: 108, m: true },
  { q: "Wie heißt der ER-Schlauch, der durch einen Plasmodesmos zieht?", text: ["Desmotubulus", "Desmotubuli"],
    e: "Er verbindet das ER benachbarter Zellen. Außen ist der Plasmodesmos von einem Callosemantel umgeben.", s: 109, m: true },
  { q: "Wann bildet die Pflanzenzelle ihre sekundäre Zellwand?", richtig: "Nach dem Ende des Zellwachstums", falsch: {
      "Gleich nach der Zellteilung als erste Schicht": "Zuerst entstehen Mittellamelle und Primärwand.",
      "Laufend, solange die Zelle sich streckt": "Eine dicke, feste Wand würde die Streckung verhindern. Mitwachsen kann nur die dünne Primärwand." },
    e: "Sie besteht bis zu 95 % aus Cellulose und ist das eigentliche Stützskelett. Tüpfel lassen Verbindungen zu Nachbarzellen offen.", s: 112, m: true },
  { q: "Ordne den Veränderungen der Zellwand den passenden Stoff zu.", paare: { "Verholzung": "Einlagerung von Lignin", "Verkorkung": "Auflagerung von Suberin", "Schutzschicht außen auf der Pflanze": "Auflagerung von Kutin", "Härtung beim Schachtelhalm": "Einlagerung von Kieselsäure" },
    e: "Lignin macht fest, Suberin und Kutin machen dicht gegen Wasser und Gase.", s: 113, m: true },
  { q: "Woraus bestehen die Kristalle in Vakuolen, an denen man pflanzliche Drogen erkennen kann?", richtig: "Calciumoxalat", falsch: {
      "Calciumcarbonat": "Kalk wird eher in Zellwände eingelagert.",
      "Stärke": "Stärke bildet Körner in Amyloplasten und keine Kristalle in der Vakuole." },
    e: "Es gibt sie z. B. als nadelförmige Raphiden, als Drusen oder als Kristallsand.", s: 116, m: true },
  { q: "Wie entsteht der Turgordruck einer Pflanzenzelle?", richtig: "Wasser strömt osmotisch ein und drückt gegen die Wand", falsch: {
      "Die Zellwand zieht sich aktiv zusammen und presst Wasser aus": "Die Wand ist nicht lebend. Sie hält dem Druck nur dagegen.",
      "Gelöste Stoffe werden abgegeben, bis die Zelle innen fast leer ist": "Umgekehrt: Der Druck entsteht, weil innen mehr gelöste Stoffe sind als außen." },
    e: "Die Vakuole sammelt gelöste Stoffe, dadurch folgt Wasser. Der Protoplast drückt mit etwa 5 bis 10 bar gegen die Wand.", s: 117 },
  { q: "Wo lagert die Pflanzenzelle Stärke?", richtig: "In Amyloplasten", falsch: {
      "In der Vakuole": "Dort sind Zucker gelöst. Stärke liegt nie in der Vakuole.",
      "In Oleosomen": "Sie speichern Fett in Form von Triglyceriden." },
    e: "Amylum heißt Stärke. Amyloplasten sind farblose Plastiden, z. B. in der Kartoffel.", s: 118 },
  { q: "Oleosomen sind von einer Doppelmembran umgeben.", wahr: false,
    e: "Sie haben nur eine einfache Lipidschicht, also eine „halbe Membran“. Die hydrophile Seite zeigt nach außen, innen liegt das Fett.", s: 120, m: true },
  { q: "Ordne die Plastiden zu.", paare: { "Proplastid": "Vorstufe aller Plastiden", "Leukoplast": "farblos, speichert Stärke", "Chromoplast": "enthält Carotinoide", "Chloroplast": "grün, im Blatt bei Licht", "Etioplast": "entsteht im Dunkeln" },
    e: "Plastiden können sich ineinander umwandeln, z. B. bei der Fruchtreifung vom Chloroplasten zum Chromoplasten.", s: 121, m: true },
  { q: "Ordne die Speicherstoffe ihrem typischen Vorkommen zu.", paare: { "Inulin": "Topinambur und andere Korbblütler", "Glykogen": "Tiere, Pilze und Bakterien", "Reserveproteine": "Aleuronkörner im Getreidekorn", "Stärke": "Amyloplasten der Kartoffel" },
    e: "Inulin besteht aus Fructose, Stärke und Glykogen aus Glucose. Glykogen kommt in Pflanzen nicht vor.", s: 118 },
  { q: "Was ist die kleinste Einheit des Pflanzenkörpers, die alle Merkmale des Lebens zeigt?", richtig: "Die Zelle", falsch: {
      "Das Gewebe": "Ein Gewebe besteht schon aus vielen Zellen.",
      "Der Chloroplast": "Er hat zwar eigene DNA, kann aber nicht selbständig leben." },
    e: "Sie ist zugleich kleinste Struktur-, Funktions- und Vermehrungseinheit.", s: 106, m: true },
  { q: "Welche Aussage über Plasmodesmen ist FALSCH?", richtig: "Sie lassen Teilchen jeder Größe ungehindert durch", falsch: {
      "Sie verbinden Zellen zu einem symplastischen Kontinuum": "Das stimmt. Das Plasma benachbarter Zellen hängt durch sie zusammen.",
      "Sie sind von einem Callosemantel umgeben": "Das stimmt. Der Mantel liegt rund um den Kanal.",
      "Sie führen durch die Zellwände hindurch": "Das stimmt. Sie sind Kanäle durch die trennenden Wände." },
    e: "Angelagerte Strukturproteine engen die Pforte stark ein und beschränken die Durchlässigkeit.", s: 109, m: true },
  { q: "Wie sind die Glucosebausteine in der Callose verknüpft?", richtig: "β-1→3", falsch: {
      "β-1→4": "So ist Cellulose verknüpft.",
      "α-1→4": "So ist Amylose verknüpft." },
    e: "Callose und Cellulose sind beide Homopolymere aus D-Glucose und beide β-verknüpft. Den Unterschied macht nur die Position.", s: 109, m: true },
  { q: "Wie ist das Protopektin der Mittellamelle aufgebaut?", richtig: "Galakturonsäuren, vernetzt über Ca²⁺ und Mg²⁺", falsch: {
      "Galakturonsäuren, vernetzt über Na⁺ und K⁺": "Einfach geladene Ionen können keine zwei Säuregruppen verbrücken. Dafür braucht es zweifach geladene.",
      "Glucosebausteine, vernetzt über Ca²⁺ und Mg²⁺": "Glucose hat keine Säuregruppe, die Ca²⁺ binden könnte. Der Baustein ist Galakturonsäure." },
    e: "Die Mittellamelle ist der Kitt zwischen zwei Zellen.", s: 110, m: true },
  { q: "Bringe die Schichten der Pflanzenzelle von außen nach innen in die richtige Reihenfolge.", paare: { 1: "Mittellamelle", 2: "Primärwand", 3: "Sekundärwand", 4: "Plasmamembran" },
    e: "Neue Wandschichten kommen von innen dazu. Die jüngste Schicht liegt deshalb direkt an der Plasmamembran.", s: 110, m: true },
  { q: "Was trifft auf die primäre Zellwand zu?", richtig: ["Sie ist nicht lebend", "Sie enthält Pektine und Hemicellulose"], falsch: {
      "Sie ist das eigentliche Stützskelett": "Das ist die Sekundärwand. Die Primärwand ist dünn und stützt kaum.",
      "Sie besteht zu 95 % aus Cellulose": "So viel Cellulose erreicht nur die Sekundärwand." },
    e: "Der Protoplast bildet sie, sie selbst lebt aber nicht.", s: 111, m: true },
  { q: "Wie heißen die Aussparungen in der Sekundärwand, die eine Verbindung zwischen Zellen erlauben?", text: ["Tüpfel", "Tuepfel"],
    e: "Ohne sie wären Zellen durch die dicke Sekundärwand voneinander abgeschnitten.", s: 112, m: true },
  { q: "Was ist der Tonoplast?", richtig: "Die einfache Membran um die Vakuole", falsch: {
      "Die Doppelmembran um die Vakuole": "Die Vakuole hat nur eine einfache Biomembran. Doppelt ist sie bei Zellkern, Mitochondrien und Plastiden.",
      "Der Zellsaft im Inneren der Vakuole": "Der Zellsaft ist der Inhalt, der Tonoplast die Hülle.",
      "Ein farbloser Plastid mit Stärke": "Das ist ein Leukoplast. Die Endung „plast“ täuscht hier." },
    e: "Einfache Membran heißt: eine Phospholipiddoppelschicht. Doppelschicht und Doppelmembran sind nicht dasselbe.", s: 114, m: true },
  { q: "Welche Stoffe speichert die Vakuole?", richtig: ["Alkaloide", "Anthocyane", "Organische Säuren"], falsch: {
      "Stärke": "Sie liegt in fester Form in Amyloplasten und nie in der Vakuole.",
      "Chlorophyll": "Es sitzt in den Chloroplasten. Farbstoffe der Vakuole sind z. B. Anthocyane und Flavone." },
    e: "Auch Ionen, Aminosäuren, Zucker und Enzyme liegen dort. Alkaloide dienen als Fraßschutz.", s: 115, m: true },
  { q: "In welcher Form speichern ölreiche Samen ihr Fett meist?", richtig: "Als Triglyceride mit vielen ungesättigten Fettsäuren", falsch: {
      "Als Triglyceride mit fast nur gesättigten Fettsäuren": "Triglyceride stimmt. Viele gesättigte Fettsäuren würden das Fett aber fest machen.",
      "Als Phospholipide mit vielen ungesättigten Fettsäuren": "Phospholipide bauen Membranen auf. Speicherfett sind Triglyceride." },
    e: "Doppelbindungen halten das Fett flüssig. Darum presst man aus Lein oder Raps Öl.", s: 120, m: true },
];
