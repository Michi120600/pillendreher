// S. 4 Bio- und Gentechnologie
FRAGEN["s4-vermehrung"] = [
  { q: "Ordne den Farben der Biotechnologie ihr Gebiet zu.", paare: { "Rot": "Medizin und Pharmazie", "Grün": "Landwirtschaft und Pflanzenzucht", "Weiß": "industrielle Fertigung", "Grau": "Umwelttechnik und Abfall", "Blau": "Nutzung von Meeresorganismen" },
    e: "Gelb fehlt hier noch, das ist die Lebensmittelproduktion wie Bierbrauen oder Käseherstellung.", s: 2 },
  { q: "Aus welcher Pflanze stammt das Zytostatikum Paclitaxel?", richtig: "Taxus brevifolia (Eibe)", falsch: {
      "Catharanthus roseus (Immergrün)": "Daraus gewinnt man Vincristin, ebenfalls ein Zytostatikum.",
      "Fragaria vesca (Walderdbeere)": "Sie ist ein Beispiel für Vermehrung durch Ausläufer und liefert kein Zytostatikum." },
    e: "So komplexe Moleküle vollständig zu synthetisieren ist sehr aufwendig und teuer, daher nutzt man Pflanzen.", s: 4 },
  { q: "Nach welchen Kriterien wählt man Arzneipflanzen für den Anbau aus?", richtig: ["Wirkstoffgehalt", "Wuchshöhe", "Resistenz gegen Krankheiten"], falsch: {
      "Möglichst unterschiedliche Nachkommen": "Im Anbau will man das Gegenteil: gleichmäßige Pflanzen mit den gewünschten Eigenschaften." },
    e: "Auch Biomasse und Anpassung an Trockenheit, Hitze oder Kälte zählen. Die Wuchshöhe ist für Erntemaschinen wichtig.", s: 5 },
  { q: "Die klassische Selektion von Pflanzen durch den Menschen ist bereits Gentechnik.", wahr: false,
    e: "Hier werden Pflanzen mit natürlichen Mutationen ausgewählt, gekreuzt und vermehrt. Das Erbgut wird nicht gezielt im Labor verändert.", s: 5 },
  { q: "Warum ist die sexuelle Vermehrung für den Anbau von Arzneipflanzen oft ungünstig?", richtig: "Die Nachkommen variieren durch Rekombination", falsch: {
      "Die Nachkommen sind genaue Klone der Mutterpflanze": "Klone entstehen bei der vegetativen Vermehrung.",
      "Die Nachkommen brauchen immer eine Unterlage": "Eine Unterlage braucht man nur beim Veredeln." },
    e: "Man will einen gleichbleibenden Wirkstoffgehalt. Den sichert die vegetative Vermehrung.", s: 7 },
  { q: "Wie nennt man Zellen, aus denen wieder eine ganze Pflanze entstehen kann?", text: ["totipotent", "totipotente Zellen", "totipotente", "totipotente Zelle", "totipotente Pflanzenzellen", "Totipotenz", "omnipotent", "omnipotente Zellen"],
    e: "„totus“ heißt ganz. Diese Fähigkeit ist die Voraussetzung für die vegetative Vermehrung.", s: 7 },
  { q: "Welches Beispiel gehört zur autovegetativen Vermehrung?", richtig: "Ausläufer bei der Erdbeere", falsch: {
      "Veredelung beim Apfelbaum": "Das ist xenovegetativ, weil ein zweiter Pflanzenpartner nötig ist.",
      "Samenbildung nach der Bestäubung": "Das ist sexuelle Vermehrung mit Rekombination." },
    e: "„auto“ heißt selbst: Die Pflanze klont sich ohne fremden Partner, z. B. auch über Knollen oder Brutzwiebeln.", s: 8 },
  { q: "Was ist beim Veredeln die Unterlage?", richtig: "Der Wurzelstock der einen Pflanze", falsch: {
      "Die Krone der anderen Pflanze": "Der obere Teil heißt Edelreis.",
      "Das Substrat, in das gepflanzt wird": "Gemeint ist ein Pflanzenteil und nicht die Erde." },
    e: "Die Unterlage liegt unten, das Edelreis bringt oben die gewünschten Früchte oder Blüten.", s: 13 },
  { q: "Warum wachsen beim Veredeln zwei verschiedene Pflanzen zusammen?", richtig: "Pflanzen haben keine klassische Immunabstoßung", falsch: {
      "Ihre Zellkerne verschmelzen an der Schnittstelle": "Beide Teile behalten ihr eigenes Erbgut. Kerne verschmelzen bei der Befruchtung.",
      "Ihr Erbgut wurde vorher aneinander angepasst": "Veredeln kommt ganz ohne Gentechnik aus." },
    e: "Beim Menschen würde fremdes Gewebe ohne Medikamente abgestoßen, Pflanzen reagieren nicht auf diese Weise.", s: 13 },
  { q: "Ein Steckling muss immer ein Teil des Sprosses sein.", wahr: false,
    e: "Auch Blätter und Wurzelstücke können im geeigneten Medium eine neue Pflanze bilden. Man spricht dann von Blatt- und Wurzelstecklingen.", s: 11 },
];

FRAGEN["s4-pflanzenkultur"] = [
  { q: "Was ist ein Kallus?", richtig: "Undifferenzierte, totipotente Zellen an Wundstellen", falsch: {
      "Ausdifferenziertes Speichergewebe in der Wurzel": "Kalluszellen sind gerade nicht differenziert.",
      "Einzelne Zellen, deren Wand verdaut wurde": "Das sind Protoplasten." },
    e: "Pflanzen bilden an Schnitt- und Bruchstellen dieses Wundgewebe. Im Labor lässt es sich weiterziehen.", s: 15 },
  { q: "Welche Vorteile haben Kalluskulturen?", richtig: ["Virusfreie Zelllinien lassen sich erhalten", "Sekundäre Pflanzenstoffe lassen sich gewinnen"], falsch: {
      "Jede Kultur liefert stark gemischtes Erbgut": "Die Vermehrung ist vegetativ, das Erbgut wird nicht wie bei der Kreuzung gemischt.",
      "Aus ihnen können keine Pflanzen mehr entstehen": "Die Zellen sind totipotent und dienen sogar als Ausgangsmaterial für neue Pflanzen." },
    e: "Außerdem dienen sie als Stammmaterial für Hochleistungssorten.", s: 16 },
  { q: "Warum schüttelt man Zellsuspensionskulturen von Pflanzen?", richtig: "Damit Luft in die Nährlösung gelangt", falsch: {
      "Damit sich die Zellwände ablösen": "Dafür braucht man Enzyme wie Cellulase.",
      "Damit die Zellen am Boden festwachsen": "Das Schütteln verhindert genau das. Die Zellen sollen schweben." },
    e: "Es sorgt für Gasaustausch. Zusätzlich können die Zellen die Richtung der Schwerkraft nicht erkennen und bleiben undifferenziert.", s: 17 },
  { q: "Wie heißt eine Pflanzenzelle, deren Zellwand entfernt wurde?", text: ["Protoplast", "Protoplasten"],
    e: "Sie ist nur noch von der Zellmembran umgeben und deshalb kugelig.", s: 19 },
  { q: "Bringe den Weg von Pflanzengewebe zu Zellen ohne Wand und zurück zur Pflanze in die richtige Reihenfolge.", paare: { 1: "Pektinasen lösen die Mittellamelle", 2: "Cellulase verdaut die Zellwand", 3: "Ganze Pflanzen regenerieren" },
    e: "Zuerst werden die Zellen voneinander getrennt, dann wird die Wand abgebaut.", s: 19 },
  { q: "Was versteht man unter somatischer Bastardierung?", richtig: "Die Fusion zweier Protoplasten", falsch: {
      "Die Kreuzung durch Bestäubung": "Dabei verschmelzen Geschlechtszellen. Somatisch heißt Körperzellen.",
      "Das Aufpfropfen eines Edelreises": "Beim Veredeln bleiben die Zellen beider Partner getrennt." },
    e: "So lassen sich auch Körperzellen unterschiedlicher Herkunft zu einer Zelle vereinen.", s: 19 },
  { q: "Wie erzeugt man eine Haarwurzelkultur?", richtig: "Durch Infektion mit Rhizobium rhizogenes", falsch: {
      "Durch Behandlung der Wurzeln mit Pektinase": "Damit trennt man Zellen, um Protoplasten zu gewinnen.",
      "Durch Anzucht in Blähton": "Das ist semi-hydroponische Kultur mit normalen Wurzeln." },
    e: "Das Bodenbakterium transformiert die Pflanzenzellen, danach bilden sie nur noch Haarwurzeln.", s: 20 },
  { q: "Haarwurzelkulturen eignen sich vor allem, um Inhaltsstoffe der Blüten zu gewinnen.", wahr: false,
    e: "Sie liefern Wurzelinhaltsstoffe. Wirkstoffe sind in einer Pflanze nicht gleichmäßig verteilt, daher zählt das richtige Gewebe.", s: 20 },
  { q: "Was kennzeichnet eine reine hydroponische Kultur?", richtig: "Die Wurzeln werden ohne Substrat mit Nährlösung versorgt", falsch: {
      "Die Wurzeln stecken in Blähton, der die Nährlösung hält": "Das ist die semi-hydroponische Kultur, die umgangssprachlich Hydrokultur heißt.",
      "Die Pflanzen wachsen in Erde und werden täglich gegossen": "Das ist normaler Anbau und keine Hydroponik." },
    e: "Sie wird z. B. im Gemüseanbau genutzt, eine Pumpe bringt die Nährlösung zu den Wurzeln.", s: 22 },
];

FRAGEN["s4-tierkultur"] = [
  { q: "Was gilt für adhärente Zellkulturen?", richtig: ["Sie wachsen als Monolayer am Gefäß", "Sie sind einfach zu mikroskopieren"], falsch: {
      "Sie schweben frei im Medium": "Das sind Suspensionskulturen.",
      "Typische Beispiele sind Blutzellen": "Blutzellen wachsen in Suspension. Adhärent wachsen z. B. Fibroblasten und Endothelzellen." },
    e: "Adhärent heißt anhaftend. Suspensionszellen sind dafür leichter zu ernten.", s: 23 },
  { q: "In der Sterilbank sollen möglichst viele Geräte griffbereit stehen.", wahr: false,
    e: "So wenig wie möglich, denn Gegenstände stören die sterile Luftströmung. Greife auch nie über offene Gefäße und pipettiere schräg.", s: 24 },
  { q: "Wozu wird der Brutschrank für Zellkulturen mit CO₂ begast?", richtig: "Zur Pufferung des Mediums", falsch: {
      "Zur Ernährung der Zellen": "Tierische Zellen können CO₂ nicht als Nahrung nutzen. Nährstoffe liefert das Medium.",
      "Zum Abtöten von Keimen": "CO₂ sterilisiert nicht. Dafür sorgen sauberes Arbeiten und Desinfektion." },
    e: "CO₂ hält zusammen mit dem Puffer im Medium den pH-Wert stabil. Dazu kommen 37 °C und konstante Luftfeuchte.", s: 26 },
  { q: "Ordne den Zusätzen im Zellkulturmedium ihre Aufgabe zu.", paare: { "Glutamin": "Stickstoffquelle", "Fetales Kälberserum": "Wachstumsfaktoren und Hormone", "Ca²⁺ und Mg²⁺": "Haftung und Zell-Zell-Kontakte", "Antibiotika": "Schutz vor Kontamination" },
    e: "Antibiotika haben einen Haken: Sie fördern Resistenzen und verleiten zu unsauberem Arbeiten.", s: 27 },
  { q: "Woran erkennst du eine Kontamination schon mit freiem Auge?", richtig: "An einer Trübung des Mediums", falsch: {
      "An beweglichen Einzelbakterien": "Einzelne Bakterien siehst du nur im Mikroskop.",
      "An kleinen Hefezellen zwischen den Zellen": "Auch dafür brauchst du das Mikroskop." },
    e: "Auch Farbänderung und Geruch sind Hinweise. Sicherer sind Mikroskop und eine extra angelegte Kultur.", s: 28 },
  { q: "Was sind HaCaT-Zellen?", richtig: "Spontan immortalisierte menschliche Keratinozyten", falsch: {
      "Mit Viren immortalisierte menschliche Blutzellen": "HaCaT-Zellen stammen aus der Haut und wurden spontan unsterblich, nicht durch Viren.",
      "Frisch entnommene primäre Hautzellen von Mäusen": "Es ist eine dauerhafte Zelllinie aus der Haut eines erwachsenen Menschen." },
    e: "Sie wachsen adhärent und sind ein beliebtes Modell für die Haut.", s: 29 },
  { q: "Welches Enzym verlängert die Chromosomenenden und kann Zellen so immortalisieren?", text: ["Telomerase", "Telomerasen", "hTERT", "TERT", "die Telomerase"],
    e: "Ohne Telomerase werden die Telomere bei jeder Teilung kürzer, bis die Zelle in Seneszenz geht.", s: 30 },
  { q: "Welches Modelltier darf nur als wenige Tage alte Larve ohne Tierversuchsantrag verwendet werden?", richtig: "Danio rerio (Zebrafisch)", falsch: {
      "Drosophila melanogaster": "Die Fliege ist ein Insekt und damit in jedem Alter wirbellos.",
      "Caenorhabditis elegans": "Der Fadenwurm ist wirbellos und braucht in keinem Alter einen Antrag.",
      "Galleria mellonella": "Die Wachsmotte ist ein Insekt und damit wirbellos." },
    e: "Der Zebrafisch ist ein Wirbeltier. Die Grenze liegt bei etwa 5 Tagen, danach frisst die Larve selbst.", s: 31 },
  { q: "Was sind Organoide?", richtig: "Dreidimensionale Gewebemodelle aus dem Labor", falsch: {
      "Einschichtige Zellrasen auf dem Boden einer Kulturflasche": "Das ist ein Monolayer aus einem Zelltyp und nicht dreidimensional.",
      "Kleine Organellen im Inneren einer Zelle": "Organellen sind Zellbestandteile. Organoide bestehen aus vielen Zellen." },
    e: "Sie sind meist nur wenige Millimeter groß, enthalten mehrere Zelltypen und bilden Aufbau und Funktion echter Organe nach.", s: 32 },
];

FRAGEN["s4-crispr"] = [
  { q: "Was ist typisch für einen transgenen Organismus?", richtig: "Er enthält Erbgut aus einer nicht kreuzbaren Art", falsch: {
      "Er ist ein genauer Klon seiner Mutterpflanze": "Klone entstehen durch vegetative Vermehrung ganz ohne Gentechnik.",
      "Er ist durch natürliche Mutation und Auslese entstanden": "Das ist klassische Züchtung durch Selektion." },
    e: "„trans“ heißt hinüber: Das Gen kommt über die Artgrenze. Stammt es aus derselben Art, spricht man von „cis“.", s: 33 },
  { q: "Was machen Restriktionsenzyme?", richtig: "Sie schneiden DNA an bestimmten Sequenzen", falsch: {
      "Sie verbinden zwei DNA-Stücke miteinander": "Das ist die Aufgabe der Ligase.",
      "Sie vervielfältigen eine DNA-Sequenz": "Das macht eine DNA-Polymerase, z. B. bei der PCR." },
    e: "Sie stammen aus Bakterien. EcoRI aus Escherichia coli erkennt z. B. GAATTC.", s: 34 },
  { q: "Welches Enzym verknüpft DNA-Fragmente dauerhaft miteinander?", text: ["Ligase", "DNA-Ligase", "Ligasen", "DNA-Ligasen", "die Ligase"],
    e: "„ligare“ heißt verbinden. Das Ergebnis ist ein rekombinantes DNA-Molekül.", s: 34 },
  { q: "Warum passen zwei DNA-Fragmente zusammen, die EcoRI geschnitten hat?", richtig: "Ihre überstehenden Enden sind komplementär", falsch: {
      "Ihre Enden sind glatt und ohne Überhang": "EcoRI schneidet versetzt, dabei entstehen klebrige Enden.",
      "Sie stammen immer aus demselben Organismus": "Gerade DNA verschiedener Herkunft lässt sich so verbinden." },
    e: "Klebrige Enden lagern sich durch Basenpaarung aneinander, danach verknüpft die Ligase die Stränge fest.", s: 34 },
  { q: "Bringe die CRISPR/Cas9-Abwehr eines Bakteriums in die richtige Reihenfolge.", paare: { 1: "Virale DNA wird als Spacer eingebaut", 2: "Eine pre-crRNA wird gebildet", 3: "Die crRNA reift", 4: "Cas9 schneidet die virale DNA" },
    e: "Die Phasen heißen Akquisition, Bearbeitung und Interferenz.", s: 38 },
  { q: "Welche Aufgabe hat die crRNA bei CRISPR/Cas9?", richtig: "Sie führt Cas9 zur passenden Sequenz", falsch: {
      "Sie schneidet den DNA-Doppelstrang": "Das macht das Protein Cas9, eine Endonuklease.",
      "Sie ist der Bauplan für das Protein Cas9": "Dafür gibt es eine eigene mRNA. Die crRNA wird nicht übersetzt." },
    e: "Die crRNA paart sich mit der Zielsequenz. Tauscht man sie aus, schneidet Cas9 an einer anderen Stelle.", s: 38 },
  { q: "Die Spacer in der CRISPR-DNA stammen aus eingedrungenen Viren.", wahr: true,
    e: "Sie sind das Gedächtnis des Bakteriums. Kommt dasselbe Virus wieder, wird es erkannt.", s: 38 },
  { q: "Welche Bestandteile lagern sich bei CRISPR/Cas9 mit der Ziel-DNA zusammen?", richtig: ["Cas9-Protein", "crRNA", "tracrRNA"], falsch: {
      "DNA-Ligase": "Sie verbindet DNA-Stücke und gehört nicht zum Schneidekomplex.",
      "Taq-Polymerase": "Sie vervielfältigt DNA in der PCR." },
    e: "Die crRNA erkennt das Ziel, die tracrRNA verbindet sie mit Cas9.", s: 37 },
  { q: "Wofür erhielten Emmanuelle Charpentier und Jennifer Doudna 2020 den Chemie-Nobelpreis?", richtig: "Für die Genschere CRISPR/Cas9", falsch: {
      "Für die Restriktionsenzyme": "Dafür gab es 1978 den Medizin-Nobelpreis an Arber, Nathans und Smith.",
      "Für die Polymerase-Kettenreaktion": "Die PCR wurde schon in den 1980er-Jahren von Kary Mullis entwickelt." },
    e: "Sie machten aus der Bakterienabwehr ein Werkzeug, mit dem sich DNA gezielt schneiden lässt.", s: 36 },
];

FRAGEN["s4-vektoren"] = [
  { q: "Wozu trägt ein Klonierungsplasmid ein Gen für Antibiotikaresistenz?", richtig: "Nur Zellen mit Plasmid wachsen im Selektionsmedium", falsch: {
      "Das Bakterium soll das Antibiotikum als Produkt herstellen": "Das Gen schützt vor dem Antibiotikum und stellt keines her.",
      "Das Fremdgen lässt sich nur damit aus der DNA schneiden": "Zum Schneiden braucht man Restriktionsenzyme." },
    e: "Alle Bakterien ohne Plasmid sterben ab. Darum heißt es Selektionsgen.", s: 41 },
  { q: "Warum bleibt bei Kolonien mit eingebautem Fremdgen die Farbreaktion aus?", richtig: "Das lacZ-Gen ist unterbrochen", falsch: {
      "Das Resistenzgen ist unterbrochen": "Dann würden die Bakterien am Medium mit Antibiotikum gar nicht wachsen.",
      "Die Bakterien haben kein Plasmid aufgenommen": "Ohne Plasmid fehlt die Resistenz, es gäbe keine Kolonie." },
    e: "Ohne funktionierende β-Galactosidase wird X-Gal nicht umgesetzt. Weiße Kolonien sind also die gesuchten.", s: 41 },
  { q: "Wie nennt man Viren (Bakteriophagen), die eine Wirtszelle infizieren, ohne sie gleich zu töten?", text: ["temperent", "temperente Viren", "temperente", "temperente Phagen", "temperente Bakteriophagen", "temperat", "temperate", "temperate Viren", "temperate Phagen", "temperate Bakteriophagen", "lysogen", "lysogene", "lysogene Viren", "lysogene Phagen"],
    e: "Nur solche Viren eignen sich als Vektor, weil die Zelle danach das gewünschte Produkt herstellen soll.", s: 42 },
  { q: "Welche Grenze setzt das Kapsid einem Virus als Vektor?", richtig: "Das eingebaute Genom darf nicht zu groß sein", falsch: {
      "Das eingebaute Genom muss aus Bakterien stammen": "Die Herkunft der Fremd-DNA ist egal, entscheidend ist der Platz.",
      "Das eingebaute Genom darf keine Gene enthalten": "Ein Vektor soll ja gerade ein Gen übertragen." },
    e: "Ist die DNA zu lang, wird sie nicht mehr in das Kapsid verpackt.", s: 42 },
  { q: "Ordne den Virenvektoren ihre Besonderheit zu.", paare: { "Adeno-assoziierte Viren": "ssDNA, nur etwa 5 kbp Platz", "Retroviren": "nur in sich teilenden Zellen", "Lentiviren": "auch in ruhenden Zellen", "Adenoviren": "dsDNA, bleibt episomal", "Herpes-simplex-Virus": "Vorliebe für Nervenzellen" },
    e: "Retro- und Lentiviren bauen ihr Erbgut ins Wirtsgenom ein, bei Adenoviren bleibt es getrennt davon.", s: 43 },
  { q: "Bringe die Schritte eines PCR-Zyklus in die richtige Reihenfolge.", paare: { 1: "Erhitzen trennt die Stränge", 2: "Beim Abkühlen binden die Primer", 3: "Die Polymerase verlängert die Primer" },
    e: "Mit jedem Zyklus verdoppelt sich die Zahl der DNA-Moleküle.", s: 44 },
  { q: "Welche Zutaten brauchst du neben der Ausgangs-DNA für eine PCR?", richtig: ["Primer", "Nukleotide", "Hitzebeständige DNA-Polymerase"], falsch: {
      "Ligase": "Sie verbindet DNA-Stücke beim Klonieren, wird für die PCR aber nicht gebraucht.",
      "Lebende Bakterien": "Die PCR läuft in vitro ab, also ganz ohne Zellen." },
    e: "Deshalb ist die PCR schnell und klappt auch mit sehr wenig DNA.", s: 44 },
  { q: "Was legen die Primer bei der PCR fest?", richtig: "Welcher DNA-Abschnitt vermehrt wird", falsch: {
      "Wie oft der Zyklus wiederholt wird": "Das stellt man am Gerät ein.",
      "Wie heiß die Stränge getrennt werden": "Die Temperatur gibt das Programm vor." },
    e: "Primer sind kurze synthetische DNA-Stücke, die zu den Enden der Zielsequenz komplementär sind.", s: 44 },
  { q: "Warum verwendet man für die PCR die Taq-Polymerase?", richtig: "Sie übersteht das Erhitzen", falsch: {
      "Sie schneidet DNA an festen Stellen": "Das machen Restriktionsenzyme.",
      "Sie kommt ganz ohne Primer aus": "Auch die Taq-Polymerase braucht ein Startstück, das sie verlängern kann." },
    e: "Sie stammt aus Thermus aquaticus, einem Bakterium aus heißen Quellen. Man muss sie nicht nach jedem Zyklus nachfüllen.", s: 44 },
];

FRAGEN["s4-therapie"] = [
  { q: "Wie viele Gene hat der Mensch laut Human-Genom-Projekt ungefähr?", richtig: "20.000 bis 25.000", falsch: {
      "2.000 bis 2.500": "Das ist zehnmal zu wenig und eher die Größenordnung kleiner Bakterien.",
      "200.000 bis 250.000": "Das ist zehnmal zu viel. Die Zahl der verschiedenen Proteine ist aber deutlich höher als die der Gene." },
    e: "Das Projekt wurde 2003 abgeschlossen.", s: 45 },
  { q: "Welche Produkte stellt man mit transgenen Bakterien oder Hefen her?", richtig: ["Insulin", "Wachstumshormone", "Waschmittelenzyme"], falsch: {
      "Golden Rice": "Das ist eine transgene Pflanze und kein Produkt von Mikroorganismen." },
    e: "Man baut das passende Gen ein und lässt die Mikroorganismen das Protein in großen Mengen bilden. Auch Blutgerinnungsfaktoren und Impfstoffe werden gentechnisch hergestellt.", s: 46 },
  { q: "Was bildet der transgene „Golden Rice“ im Reiskorn?", richtig: "Provitamin A", falsch: {
      "Insulin": "Das stellt man mit transgenen Bakterien oder Hefen her.",
      "Vitamin C": "Verändert wurde der Weg zum Provitamin A, daher die gelbe Farbe." },
    e: "Provitamin A (β-Carotin) färbt das Korn gelb und soll Vitamin-A-Mangel vorbeugen.", s: 47 },
  { q: "Was ist das Ziel einer Gentherapie?", richtig: "Ein krankes Gen durch eine gesunde Version zu ersetzen", falsch: {
      "Ein fehlendes Protein regelmäßig als Spritze zu geben": "Das behandelt nur die Folge, wie bei Insulin. Das Gen bleibt defekt.",
      "Ein krankes Gen nur nachzuweisen, um früh zu warnen": "Das ist Gendiagnostik und noch keine Therapie." },
    e: "Behandelt werden z. B. Stammzellen des Knochenmarks oder langlebige Zellen wie Nervenzellen.", s: 48 },
  { q: "Bringe die Wirkung einer therapeutischen siRNA in die richtige Reihenfolge.", paare: { 1: "Doppelsträngige RNA gelangt in die Zelle", 2: "Sie wird zu siRNA gespalten", 3: "Die siRNA bindet im Komplex an die mRNA", 4: "Die mRNA wird zerschnitten" },
    e: "Ohne mRNA wird das krank machende Protein nicht mehr gebildet.", s: 49 },
  { q: "Wie lautet die Abkürzung des Proteinkomplexes, in dem siRNA die mRNA ausschaltet?", text: ["RISC", "RISC-Komplex", "RNA-induced silencing complex"],
    e: "RISC steht für RNA-induced silencing complex.", s: 49 },
  { q: "Eine siRNA-Therapie verändert das Erbgut dauerhaft.", wahr: false,
    e: "siRNA greift an der mRNA an und lässt die DNA unverändert. Sie wirkt nur vorübergehend und muss wiederholt gegeben werden.", s: 49 },
  { q: "Wie soll die Gentherapie mit rAd-p53 gegen Tumoren wirken?", richtig: "Ein Adenovirus bringt das p53-Gen in Zellen", falsch: {
      "Ein Antikörper blockiert das p53-Protein": "p53 bremst Tumoren. Man will es ergänzen, nicht blockieren.",
      "Eine siRNA schaltet das p53-Gen stumm": "Damit fiele ein Tumorsuppressor weg, das würde Tumoren eher fördern." },
    e: "„rAd“ steht für rekombinantes Adenovirus. p53 ist ein Tumorsuppressor, der in vielen Tumoren ausfällt.", s: 51 },
];
