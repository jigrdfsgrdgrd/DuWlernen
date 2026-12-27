/* ==========================================================================
   DuW Lernen — 116 interaktive Fragen (MC, Matrix-Tap, Code-Lücke, Blitz-Swipe)
   + 8 animierte Erklärvideos + 18 persönliche Spickzettel-Karten
   ========================================================================== */

window.DUW_TOPICS = [
  {
    id: 'prob',
    title: 'Wahrscheinlichkeit',
    shortTitle: 'Wahrscheinlichkeit',
    image: './assets/coins.jpg',
    caption: 'Münzen, Würfel, Murmeln & Grundregeln',
    accent: '#27533E'
  },
  {
    id: 'cond',
    title: 'Bedingte Wahrsch.',
    shortTitle: 'Bedingt & Bayes',
    image: './assets/rain-window.jpg',
    caption: 'Kontingenztabellen, Unabhängigkeit & Bayes',
    accent: '#35506B'
  },
  {
    id: 'stats',
    title: 'Statistik & Boxplots',
    shortTitle: 'Statistik',
    image: './assets/atlas-globe.jpg',
    caption: 'Skalen, Lagemaße, Ausreißer & ECDF',
    accent: '#A97D36'
  },
  {
    id: 'pandas',
    title: 'Pandas & Plots',
    shortTitle: 'Pandas & Plots',
    image: './assets/cafe.jpg',
    caption: 'DataFrames, loc/iloc, groupby & Diagramme',
    accent: '#9E4B37'
  },
  {
    id: 'numpy',
    title: 'NumPy & Slicing',
    shortTitle: 'NumPy',
    image: './assets/grid-tiles.jpg',
    caption: 'Vektorisierung & 2D-Matrizen zum Antippen',
    accent: '#2F5D50'
  },
  {
    id: 'python',
    title: 'Python-Grundlagen',
    shortTitle: 'Python-Basics',
    image: './assets/study-books.jpg',
    caption: 'Typen, Listen, Schleifen & Klausurfallen',
    accent: '#5B4B6B'
  },
  {
    id: 'dist',
    title: 'Verteilungen',
    shortTitle: 'Verteilungen',
    image: './assets/marbles.jpg',
    caption: 'PMF, CDF, Binomial, Poisson & Stetige PDF',
    accent: '#2D6A62'
  },
  {
    id: 'conv',
    title: 'LLN, CLT & Clustering',
    shortTitle: 'Konvergenz & Cluster',
    image: './assets/atlas-globe.jpg',
    caption: 'Lorenz/Gini, Grenzwertsatz, Korrelation & Dendrogramm',
    accent: '#7A5438'
  }
];

window.DUW_VIDEOS = [
  {
    id: 'vid-coins',
    topic: 'prob',
    title: 'Drei Münzen & der Gegenereignis-Trick',
    subtitle: 'Warum 3× Kopf genau 1/8 ist – und „mindestens 1× Kopf“ in 2 Sekunden gelöst wird.',
    duration: '0:51',
    poster: './assets/coins.jpg',
    src: './assets/videos/01_drei_muenzen.mp4',
    takeaway: 'Unabhängige Würfe multiplizieren (½ × ½ × ½ = ⅛) – und bei „mindestens einmal“ immer über 1 − P(keinmal) rechnen.'
  },
  {
    id: 'vid-bayes',
    topic: 'cond',
    title: 'Bedingte Wahrscheinlichkeit & Bayes',
    subtitle: 'Am Café-Beispiel: Warum P(Kuchen | Kaffee) etwas völlig anderes ist als P(Kaffee | Kuchen).',
    duration: '0:50',
    poster: './assets/handwriting.jpg',
    src: './assets/videos/02_bedingt_bayes.mp4',
    takeaway: 'Die Bedingung „| B“ schrumpft deinen Nenner auf die Gruppe B. Bayes dreht genau diese Richtung wieder um.'
  },
  {
    id: 'vid-boxplot',
    topic: 'stats',
    title: 'Mean vs. Median & Boxplot-Ausreißer',
    subtitle: 'Live-Animation: Was passiert, wenn ein einziger 25-Minuten-Ausreißer dazukommt?',
    duration: '0:55',
    poster: './assets/atlas-globe.jpg',
    src: './assets/videos/03_mean_median_boxplot.mp4',
    takeaway: 'Der Mean springt dem Ausreißer hinterher, der Median bleibt ruhig. Ausreißer liegen außerhalb Q1 − 1,5·IQR und Q3 + 1,5·IQR.'
  },
  {
    id: 'vid-slicing',
    topic: 'numpy',
    title: 'NumPy 2D-Slicing & Pandas loc vs. iloc',
    subtitle: 'Nie wieder Zeilen und Spalten verwechseln – visuell an der 3×3-Kachelmatrix erklärt.',
    duration: '0:52',
    poster: './assets/grid-tiles.jpg',
    src: './assets/videos/04_numpy_pandas.mp4',
    takeaway: 'Immer erst Zeile, dann Spalte (arr[:, 1] = Spalte 1). Und in Pandas: iloc = Positionsnummer, loc = Label.'
  },
  {
    id: 'vid-scales',
    topic: 'stats',
    title: 'Skalenniveaus & Stichproben-Fallen',
    subtitle: 'Nominal bis Verhältnis leicht unterschieden – und warum selbst riesige Stichproben täuschen können.',
    duration: '0:59',
    poster: './assets/study-books.jpg',
    src: './assets/videos/05_skalen_stichproben.mp4',
    takeaway: 'Nominal (Modus) → Ordinal (Median) → Intervall (+/−, °C) → Verhältnis (×/÷, echter 0-Punkt). Fair wählen schlägt pure Größe!'
  },
  {
    id: 'vid-ecdf',
    topic: 'stats',
    title: 'ECDF & Schiefe in 50 Sekunden',
    subtitle: 'Woran du rechtsschiefe Daten sofort erkennst – und was die Treppenfunktion F(t) verrät.',
    duration: '0:53',
    poster: './assets/atlas-globe.jpg',
    src: './assets/videos/06_ecdf_schiefe.mp4',
    takeaway: 'Schiefe folgt immer dem langen Schwanz (rechtsschief: Mean > Median). Die ECDF F(t) fällt nie ab und zeigt den Anteil ≤ t.'
  },
  {
    id: 'vid-plots',
    topic: 'pandas',
    title: 'Pandas groupby & welcher Plot wofür',
    subtitle: 'Tabellen pro Kategorie zusammenfassen – und die 4 wichtigsten Diagramme sicher zuordnen.',
    duration: '0:50',
    poster: './assets/cafe.jpg',
    src: './assets/videos/07_pandas_plots.mp4',
    takeaway: "df.groupby('day')['total_bill'].agg(['count','mean']). Scatter (2 Zahlen), Hist (1 Zahl), Boxplot (Ausreißer), Countplot (Kategorien)."
  },
  {
    id: 'vid-pytraps',
    topic: 'python',
    title: 'Die 5 fiesesten Python-Klausurfallen',
    subtitle: 'int(9.9), Division als float, and vor or, fehlendes return und append vs. extend.',
    duration: '0:52',
    poster: './assets/dice.jpg',
    src: './assets/videos/08_python_fallen.mp4',
    takeaway: 'int() schneidet ab, „/“ liefert float, and bindet vor or, ohne return kommt None zurück, append (+1) vs. extend (einzeln).'
  },
  {
    id: 'vid-dist',
    topic: 'dist',
    title: 'Diskrete & Stetige Verteilungen',
    subtitle: 'Bernoulli bis Poisson, Overdispersion bei Arztbesuchen & warum P(X = 5) stetig gleich 0 ist.',
    duration: '0:59',
    poster: './assets/marbles.jpg',
    src: './assets/videos/09_diskrete_stetige_verteilungen.mp4',
    takeaway: 'Poisson fordert Mean = Varianz (sonst Overdispersion). Bei stetigen Dichten ist die Wahrscheinlichkeit eine Fläche – ein einzelner Punkt hat P = 0.'
  },
  {
    id: 'vid-clt',
    topic: 'conv',
    title: 'Gini, LLN & Zentraler Grenzwertsatz',
    subtitle: 'Lorenz-Kurve, laufender Mittelwert vs. Glockenkurve der Mittelwerte und Standardfehler σ/√n.',
    duration: '0:59',
    poster: './assets/atlas-globe.jpg',
    src: './assets/videos/10_lln_clt_gini.mp4',
    takeaway: 'LLN = laufender Mittelwert nähert sich μ. CLT = viele Stichproben-Mittelwerte werden normalverteilt (SE = σ/√n) – die Originaldaten bleiben aber schief!'
  },
  {
    id: 'vid-cluster',
    topic: 'conv',
    title: 'Korrelation & Hierarchisches Clustering',
    subtitle: 'Einheitenloses r ∈ [−1, +1], Standardisieren, Single Linkage und Dendrogramm-Schnitt.',
    duration: '1:04',
    poster: './assets/grid-tiles.jpg',
    src: './assets/videos/11_korrelation_clustering.mp4',
    takeaway: 'Korrelation r ist einheitenlos und beweist keine Kausalität. Vor Distanzen standardisieren; ein horizontaler Schnitt im Dendrogramm zählt die Cluster.'
  }
];

window.DUW_CHEATSHEET = [
  {
    id: 'cs-prob-1',
    topic: 'prob',
    videoId: 'vid-coins',
    title: 'Unabhängige Ereignisse (3 Münzen)',
    formula: 'P(A und B) = P(A) × P(B)\nBsp. 3× Kopf: ½ × ½ × ½ = ⅛ = 12,5 %',
    note: 'Wenn das erste Ergebnis das zweite nicht beeinflusst (Münzen, Würfel, Ziehen mit Zurücklegen), darfst du einfach multiplizieren.'
  },
  {
    id: 'cs-prob-2',
    topic: 'prob',
    videoId: 'vid-coins',
    title: 'Gegenereignis-Trick („mindestens 1×“)',
    formula: 'P(nicht A) = 1 − P(A)\nP(mind. 1× Kopf) = 1 − P(3× Zahl) = 1 − ⅛ = ⅞',
    note: 'Sobald in einer Aufgabe „mindestens einmal“ steht, rechne fast immer über das Gegenteil „kein einziges Mal“.'
  },
  {
    id: 'cs-prob-3',
    topic: 'prob',
    videoId: 'vid-coins',
    title: 'Additionsregel (ODER ohne Doppelzählung)',
    formula: 'P(A oder B) = P(A) + P(B) − P(A und B)',
    note: 'Die Schnittmenge wird einmal abgezogen, damit gemeinsame Fälle nicht doppelt gezählt werden. Bei disjunkten Ereignissen ist P(A und B) = 0.'
  },
  {
    id: 'cs-cond-1',
    topic: 'cond',
    videoId: 'vid-bayes',
    title: 'Bedingte Wahrscheinlichkeit P(A | B)',
    formula: 'P(A | B) = P(A und B) / P(B)',
    note: 'Der Strich „| B“ verkleinert deine Bezugsgruppe auf B (steht im Nenner!). Wichtig: P(A | B) und P(B | A) sind meistens verschieden.'
  },
  {
    id: 'cs-cond-2',
    topic: 'cond',
    videoId: 'vid-bayes',
    title: 'Satz der totalen Wahrscheinlichkeit',
    formula: 'P(B) = P(B | A)·P(A) + P(B | nicht A)·P(nicht A)',
    note: 'Addiert alle getrennten Pfade (z. B. „Ziffer 8“ und „nicht 8“), die insgesamt zum Ereignis B führen.'
  },
  {
    id: 'cs-cond-3',
    topic: 'cond',
    videoId: 'vid-bayes',
    title: 'Satz von Bayes (Bedingung umdrehen)',
    formula: 'P(A | B) = P(B | A) · P(A) / P(B)',
    note: 'Dreht P(B | A) in P(A | B) um und berücksichtigt die Grundhäufigkeit P(A) – deshalb gibt es bei seltenen Krankheiten oft viele Fehlalarme.'
  },
  {
    id: 'cs-stats-1',
    topic: 'stats',
    videoId: 'vid-boxplot',
    title: 'Lagemaße: Mean vs. Median vs. Modus',
    formula: 'Mean x̄ = (Σ xᵢ) / n  ·  Median = Mitte  ·  Modus = häufigster Wert',
    note: 'Mean ist empfindlich gegen Ausreißer, Median bleibt robust. Der Modus funktioniert als einziger auch für Kategorien (z. B. Wochentag).'
  },
  {
    id: 'cs-stats-2',
    topic: 'stats',
    videoId: 'vid-scales',
    title: 'Die 4 Skalenniveaus',
    formula: 'Nominal (=, Modus) → Ordinal (<, Median)\nIntervall (+/−, °C) → Ratio (×/÷, echter 0-Punkt)',
    note: 'Abstände (+/−) gehen erst ab Intervall, Verhältnisse („doppelt so lang“) erst ab Ratio (z. B. Antwortzeit in Minuten).'
  },
  {
    id: 'cs-stats-3',
    topic: 'stats',
    videoId: 'vid-boxplot',
    title: 'Quartile, IQR & Boxplot-Ausreißer',
    formula: 'IQR = Q3 − Q1   (Box = mittlere 50 %)\nAusreißer: < Q1 − 1,5·IQR  oder  > Q3 + 1,5·IQR',
    note: 'Q1 = 25 %, Q2 = 50 % (Median), Q3 = 75 %. Ein möglicher Ausreißer ist ein Grund zum Prüfen – kein automatischer Datenfehler!'
  },
  {
    id: 'cs-stats-4',
    topic: 'stats',
    videoId: 'vid-ecdf',
    title: 'Schiefe & ECDF F(t)',
    formula: 'F(t) = (Anzahl Werte ≤ t) / n',
    note: 'Schiefe immer nach dem langen Schwanz benennen (rechtsschief → Mean > Median). Die ECDF startet bei 0, fällt nie ab und endet bei 1.'
  },
  {
    id: 'cs-stats-5',
    topic: 'stats',
    videoId: 'vid-scales',
    title: 'Varianz (n − 1) & Standardabweichung',
    formula: 's² = Σ(xᵢ − x̄)² / (n − 1)   ·   SD = √s²',
    note: 'Stichprobenvarianz teilt durch n − 1 für eine erwartungstreue Schätzung. SD liegt wieder in der Original-Einheit (z. B. Minuten statt min²).'
  },
  {
    id: 'cs-pandas-1',
    topic: 'pandas',
    videoId: 'vid-slicing',
    title: 'Spalten auswählen, anlegen & löschen',
    formula: "df['tip']  |  df[['total_bill', 'tip']]\ndf = df.drop('tip', axis=1)",
    note: 'Mehrere Spalten brauchen doppelte Klammern [[ ]]. Bei drop() steht axis=1 für Spalten, axis=0 für Zeilen – und neu zuweisen nicht vergessen!'
  },
  {
    id: 'cs-pandas-2',
    topic: 'pandas',
    videoId: 'vid-slicing',
    title: 'Zeilen: iloc vs. loc & read_html',
    formula: "df.iloc[0:4]   # Position (Ende exklusiv)\ndf.loc['NY']   # Index-Label",
    note: 'iloc = integer location (Zahl), loc = label location (Name). Und pd.read_html(url) liefert immer eine LISTE von DataFrames (tables[0], tables[1]…).'
  },
  {
    id: 'cs-pandas-3',
    topic: 'pandas',
    videoId: 'vid-plots',
    title: 'groupby(), agg() & die 4 Plots',
    formula: "df.groupby('day')['total_bill'].agg(['count','mean'])",
    note: 'Scatterplot = 2 Zahlen · Histogramm = 1 Zahl in Bins · Boxplot = Streuung/Ausreißer nach Gruppe · Countplot = Kategorien zählen.'
  },
  {
    id: 'cs-numpy-1',
    topic: 'numpy',
    videoId: 'vid-slicing',
    title: 'NumPy Vektorisierung & .shape',
    formula: 'arr = np.array([2, 3, 4]) → arr ** 2 == [4, 9, 16]\narr.shape → (Zeilen, Spalten) = (axis 0, axis 1)',
    note: 'NumPy rechnet elementweise ohne Schleife und ist viel schneller als Python-Listen, weil alle Elemente denselben Typ haben.'
  },
  {
    id: 'cs-numpy-2',
    topic: 'numpy',
    videoId: 'vid-slicing',
    title: '2D-Slicing: arr[Zeile, Spalte]',
    formula: 'arr[:, 1] → ganze Spalte 1\narr[1:, -1] → ab Zeile 1, letzte Spalte',
    note: 'Python zählt ab 0. Erst Zeile, dann Spalte. Ein Doppelpunkt „:“ allein bedeutet schlicht „alle“.'
  },
  {
    id: 'cs-python-1',
    topic: 'python',
    videoId: 'vid-pytraps',
    title: 'Casting, Division & Operator-Rangfolge',
    formula: 'int(9.9) == 9  ·  4 / 2 == 2.0 (float)\n() → ** → * / // % → + - → Vergl. → not → and → or',
    note: 'int() schneidet ab und rundet nie. Normale Division „/“ erzeugt immer float. Und in der Logik bindet „and“ stärker als „or“.'
  },
  {
    id: 'cs-python-2',
    topic: 'python',
    videoId: 'vid-pytraps',
    title: 'Funktionen (return) & Datenstrukturen',
    formula: 'Ohne return → Rückgabe ist None!\nlist [] · tuple () immut. · set {} eindeutig · dict {k:v}',
    note: 'print() gibt nur Text aus, liefert aber nichts zurück. append() fügt 1 Element an, extend() alle einzeln. Sets erlauben kein s[0].'
  },
  {
    id: 'cs-dist-1',
    topic: 'dist',
    videoId: 'vid-dist',
    title: 'PMF, CDF & Erwartungswert diskret',
    formula: 'Σ P(X = k) = 1   ·   P(X > k) = 1 − F(k)\nE[X] = Σ xₖ · P(X = xₖ)',
    note: 'Die PMF gibt Einzelwahrscheinlichkeiten, die CDF F(k) summiert alle Werte ≤ k. Über 1 − F(k) bekommst du sofort „größer als k“.'
  },
  {
    id: 'cs-dist-2',
    topic: 'dist',
    videoId: 'vid-dist',
    title: 'Bernoulli, Binomial, Hypergeom. & Geometrisch',
    formula: 'Bernoulli: 1 Versuch · Binomial: n mit Z. (p fest)\nHypergeom.: ohne Z. · Geometrisch: bis 1. Treffer (qᵏ⁻¹·p)',
    note: 'Bei sehr großer Grundgesamtheit (z. B. 20.190 Zeilen) liegen mit/ohne Zurücklegen extrem nah beieinander – bei kleinen Urnen nicht!'
  },
  {
    id: 'cs-dist-3',
    topic: 'dist',
    videoId: 'vid-dist',
    title: 'Poisson, Overdispersion & Stetige PDF',
    formula: 'Poisson: Mean = Varianz = λ (Var ≫ Mean = Overdispersion)\nStetig: P(a < X ≤ b) = Fläche = F(b) − F(a) · P(X = c) = 0',
    note: 'Stimmt nur der Mittelwert, passt das Poisson-Modell trotzdem nicht bei Overdispersion. Bei stetigen Dichten hat jeder einzelne exakte Punkt Wahrscheinlichkeit 0.'
  },
  {
    id: 'cs-conv-1',
    topic: 'conv',
    videoId: 'vid-clt',
    title: 'Variationskoeffizient (CV), Lorenz-Kurve & Gini',
    formula: 'CV = SD / Mean   ·   Gini = 1 − 2 × Fläche unter Lorenz',
    note: 'Gini = 0 bedeutet Gleichverteilung (Diagonale), Gini = 1 maximale Konzentration. Je weiter die Lorenz-Kurve durchhängt, desto höher die Konzentration.'
  },
  {
    id: 'cs-conv-2',
    topic: 'conv',
    videoId: 'vid-clt',
    title: 'LLN vs. CLT & Standardfehler (SE)',
    formula: 'SE = σ / √n   (4× größeres n → halbe Streuung!)',
    note: 'LLN: laufender Mittelwert nähert sich μ. CLT: Verteilung vieler Stichproben-Mittelwerte wird glockenförmig – die Originaldaten bleiben aber schief!'
  },
  {
    id: 'cs-conv-3',
    topic: 'conv',
    videoId: 'vid-cluster',
    title: 'Korrelation r & Hierarchisches Clustering',
    formula: 'r = Cov(X,Y) / (SD_x · SD_y) ∈ [−1, +1]   (einheitenlos)\nStandardisieren: z = (x − Mean) / SD · Single Linkage = min. Abstand',
    note: 'Korrelation ≠ Kausalität! Vor dem Clustering Spalten standardisieren; ein horizontaler Schnitt im Dendrogramm zählt die verbleibenden Cluster.'
  }
];

window.DUW_QUESTIONS = [
  /* ==================== 1. WAHRSCHEINLICHKEIT (MC) ==================== */
  {
    id: 'prob-1',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Du wirfst drei faire Münzen gleichzeitig auf den Tisch.',
    question: 'Wie groß ist die Wahrscheinlichkeit, dass alle drei Münzen „Kopf“ zeigen?',
    options: ['1/8 (12,5 %)', '1/3 (33,3 %)', '1/6 (16,7 %)', '3/8 (37,5 %)'],
    correct: 0,
    explanation: 'Jede Münze hat die Chance 1/2 auf Kopf. Da die Würfe unabhängig sind, rechnest du 1/2 × 1/2 × 1/2 = 1/8 (also 1 von 8 möglichen Kombinationen).'
  },
  {
    id: 'prob-2',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Du wirfst zwei faire Münzen nacheinander.',
    question: 'Wie groß ist die Wahrscheinlichkeit für zweimal „Zahl“?',
    options: ['1/4 (25 %)', '1/2 (50 %)', '1/3 (33 %)', '3/4 (75 %)'],
    correct: 0,
    explanation: 'Es gibt vier gleich wahrscheinliche Ausgänge: KK, KZ, ZK und ZZ. Genau einer davon ist zweimal Zahl → 1/4 = 25 %.'
  },
  {
    id: 'prob-3',
    topic: 'prob',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du würfelst einmal mit einem fairen sechsseitigen Würfel.',
    question: 'Wie groß ist die Wahrscheinlichkeit für eine gerade Zahl (2, 4 oder 6)?',
    options: ['1/2 (50 %)', '1/3 (33 %)', '1/6 (17 %)', '2/3 (67 %)'],
    correct: 0,
    explanation: '3 der 6 Seiten sind gerade (2, 4, 6). Damit ist P(gerade) = 3/6 = 1/2.'
  },
  {
    id: 'prob-4',
    topic: 'prob',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Beim Würfeln mit einem normalen Würfel notierst du alle möglichen Ausgänge: Ω = {1, 2, 3, 4, 5, 6}.',
    question: 'Wie nennt man diese Menge Ω aller möglichen Ergebnisse?',
    options: ['Ergebnismenge (Sample Space)', 'Ereignis (Event)', 'Stichprobe (Sample)', 'Varianz'],
    correct: 0,
    explanation: 'Ω (Omega) ist die Ergebnismenge (Sample Space). Eine Teilmenge davon – wie A = {2, 4, 6} – heißt Ereignis (Event).'
  },
  {
    id: 'prob-5',
    topic: 'prob',
    easy: true,
    image: './assets/rain-window.jpg',
    scenario: 'Laut Wetterbericht regnet es morgen mit 30 % Wahrscheinlichkeit.',
    question: 'Wie groß ist die Wahrscheinlichkeit für das Gegenereignis „Es regnet nicht“?',
    options: ['70 % (1 − 0,30)', '30 %', '15 %', 'Kann man nicht berechnen'],
    correct: 0,
    explanation: 'Gegenereignis-Regel (Complement Rule): P(nicht A) = 1 − P(A) = 1 − 0,30 = 0,70.'
  },
  {
    id: 'prob-6',
    topic: 'prob',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du würfelst einmal mit einem fairen Würfel.',
    question: 'Wie groß ist die Wahrscheinlichkeit, KEINE 6 zu würfeln?',
    options: ['5/6', '1/6', '4/6', '1/2'],
    correct: 0,
    explanation: 'Die Chance auf eine 6 ist 1/6. Mit der Gegenregel ergibt sich 1 − 1/6 = 5/6.'
  },
  {
    id: 'prob-7',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Du wirfst drei faire Münzen. Die Chance für 3× Zahl ist 1/8.',
    question: 'Wie groß ist die Chance auf MINDESTENS einmal Kopf?',
    options: ['7/8 (87,5 %)', '3/8 (37,5 %)', '1/2 (50 %)', '1/8 (12,5 %)'],
    correct: 0,
    explanation: 'Trick mit dem Gegenereignis: Das Gegenteil von „mindestens 1× Kopf“ ist „gar kein Kopf“ (= 3× Zahl = 1/8). Also 1 − 1/8 = 7/8!'
  },
  {
    id: 'prob-8',
    topic: 'prob',
    easy: false,
    image: './assets/cafe.jpg',
    scenario: 'In einer Gruppe von 100 Gästen trinken 60 Kaffee (A), 40 essen Kuchen (B) und 20 machen beides (A und B).',
    question: 'Wie viele Gäste trinken Kaffee ODER essen Kuchen (oder beides)?',
    options: ['80 Gäste (60 + 40 − 20)', '100 Gäste (60 + 40)', '60 Gäste', '20 Gäste'],
    correct: 0,
    explanation: 'Additionsregel: P(A oder B) = P(A) + P(B) − P(A und B). Die 20 Doppel-Genießer darf man nicht doppelt zählen!'
  },
  {
    id: 'prob-9',
    topic: 'prob',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Bei einem fairen Würfel betrachtest du A = „gerade“ {2, 4, 6} und B = „größer als 4“ {5, 6}.',
    question: 'Welche Zahl liegt in der Schnittmenge „A und B“?',
    options: ['Nur die 6', '4, 5 und 6', '2, 4, 5 und 6', 'Keine Zahl'],
    correct: 0,
    explanation: 'Die Schnittmenge (A ∩ B) enthält nur Ergebnisse, die BEIDE Bedingungen erfüllen: gerade UND größer als 4 ist allein die 6.'
  },
  {
    id: 'prob-10',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'In einem Test kamen 7 von 12 Helpdesk-Antworten innerhalb von 5 Minuten.',
    question: 'Was gilt für die beobachtete relative Häufigkeit (7/12 ≈ 58 %)?',
    options: [
      'Sie beschreibt die bisherigen Daten, garantiert aber nicht die Zukunft.',
      'Jedes zukünftige Ticket wird garantiert zu 58 % beantwortet.',
      'Sie ist immer exakt gleich der wahren Wahrscheinlichkeit.',
      'Sie muss immer zwischen 0 und 100 liegen, nicht zwischen 0 und 1.'
    ],
    correct: 0,
    explanation: 'Relative Häufigkeiten nähern sich erst bei sehr vielen unabhängigen Wiederholungen der Wahrscheinlichkeit an – eine kleine Stichprobe ist keine Garantie.'
  },
  {
    id: 'prob-11',
    topic: 'prob',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du wirfst zwei unterscheidbare faire Würfel gleichzeitig.',
    question: 'Wie viele verschiedene geordnete Würfel-Paare sind insgesamt möglich?',
    options: ['36 (6 × 6)', '12 (6 + 6)', '6', '18'],
    correct: 0,
    explanation: 'Für den ersten Würfel gibt es 6 Möglichkeiten, für den zweiten ebenfalls 6 → insgesamt 6 × 6 = 36 gleich wahrscheinliche Paare.'
  },
  {
    id: 'prob-12',
    topic: 'prob',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'In einer Schale liegen 3 grüne und 7 rote Murmeln. Du ziehst blind eine heraus.',
    question: 'Wie groß ist die Wahrscheinlichkeit, eine grüne Murmel zu ziehen?',
    options: ['3/10 (30 %)', '3/7 (43 %)', '7/10 (70 %)', '1/3 (33 %)'],
    correct: 0,
    explanation: 'Es liegen 3 + 7 = 10 Murmeln insgesamt in der Schale. 3 davon sind günstig → 3/10 = 30 %.'
  },
  {
    id: 'prob-13',
    topic: 'prob',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du würfelst einmal. Ereignis A ist „gerade Zahl“ {2, 4, 6}, Ereignis B ist „ungerade Zahl“ {1, 3, 5}.',
    question: 'Wie groß ist P(A und B) bei diesen disjunkten (sich ausschließenden) Ereignissen?',
    options: ['0 (beides gleichzeitig ist unmöglich)', '1/2', '1', '1/6'],
    correct: 0,
    explanation: 'Eine Zahl kann nicht gleichzeitig gerade und ungerade sein. Disjunkte Ereignisse haben keine Schnittmenge → P(A und B) = 0.'
  },
  {
    id: 'prob-14',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Jemand rechnet eine Aufgabe und erhält als Ergebnis P(A) = 1,25.',
    question: 'Woran erkennst du sofort, dass hier ein Rechenfehler steckt?',
    options: [
      'Jede Wahrscheinlichkeit liegt immer zwischen 0 und 1 (0 % bis 100 %).',
      'Wahrscheinlichkeiten müssen immer ganze Zahlen sein.',
      'Wahrscheinlichkeiten dürfen höchstens 0,5 sein.',
      '1,25 ist erlaubt, wenn es mehrere Ereignisse gibt.'
    ],
    correct: 0,
    explanation: 'Nach den Wahrscheinlichkeitsaxiomen gilt immer 0 ≤ P(A) ≤ 1 und P(Ω) = 1. Werte unter 0 oder über 1 sind unmöglich.'
  },

  /* ==================== 2. BEDINGTE WAHRSCHEINLICHKEIT & BAYES (MC) ==================== */
  {
    id: 'cond-1',
    topic: 'cond',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Ein Café hat 100 Bestellungen gezählt (Kaffee und Kuchen):',
    question: 'Wenn du schon weißt, dass ein Gast Kaffee bestellt hat: Wie hoch ist die Chance, dass er auch Kuchen nimmt — also P(Kuchen | Kaffee)?',
    visual: {
      type: 'table',
      headers: ['', 'Kaffee', 'Kein Kaffee', 'Summe'],
      rows: [
        ['Kuchen', '30', '10', '40'],
        ['Kein Kuchen', '30', '30', '60'],
        ['Summe', '60', '40', '100']
      ]
    },
    options: ['30 / 60 = 50 %', '30 / 100 = 30 %', '30 / 40 = 75 %', '40 / 100 = 40 %'],
    correct: 0,
    explanation: 'Die Bedingung „gegeben Kaffee“ schränkt deine Welt auf die 60 Kaffee-Gäste ein. Davon nehmen 30 Kuchen → 30/60 = 50 %.'
  },
  {
    id: 'cond-2',
    topic: 'cond',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Nochmal dieselbe Café-Tabelle mit 100 Bestellungen:',
    question: 'Wie groß ist diesmal P(Kaffee | Kuchen) — also unter allen Kuchen-Gästen?',
    visual: {
      type: 'table',
      headers: ['', 'Kaffee', 'Kein Kaffee', 'Summe'],
      rows: [
        ['Kuchen', '30', '10', '40'],
        ['Kein Kuchen', '30', '30', '60'],
        ['Summe', '60', '40', '100']
      ]
    },
    options: ['30 / 40 = 75 %', '30 / 60 = 50 %', '30 / 100 = 30 %', '60 / 100 = 60 %'],
    correct: 0,
    explanation: 'Es gibt 40 Kuchen-Gäste (neuer Nenner!). 30 davon trinken Kaffee → 30/40 = 75 %. Merke: P(A | B) und P(B | A) sind meistens verschieden!'
  },
  {
    id: 'cond-3',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'In der Schreibweise P(A | B) („Wahrscheinlichkeit von A gegeben B“):',
    question: 'Welche Gruppe steht im Nenner (unten im Bruch)?',
    options: ['Alle Fälle, in denen B eintritt', 'Alle Fälle, in denen A eintritt', 'Immer alle Fälle insgesamt (n)', 'Nur Fälle mit A und B'],
    correct: 0,
    explanation: 'Der Strich „| B“ bedeutet: B ist deine neue Bezugsgruppe. Deshalb gilt P(A | B) = P(A und B) / P(B).'
  },
  {
    id: 'cond-4',
    topic: 'cond',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Du wirfst eine faire Münze zweimal. Der erste Wurf war „Kopf“.',
    question: 'Wie groß ist die Wahrscheinlichkeit, dass der zweite Wurf ebenfalls „Kopf“ ist?',
    options: ['Weiterhin 1/2 (50 %)', 'Nur noch 1/4 (25 %)', 'Jetzt 3/4 (75 %)', '0 %, weil Kopf schon dran war'],
    correct: 0,
    explanation: 'Die Münze hat kein Gedächtnis! Die Würfe sind unabhängig: P(2. Kopf | 1. Kopf) = P(2. Kopf) = 1/2.'
  },
  {
    id: 'cond-5',
    topic: 'cond',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du wirfst einen roten und einen blauen Würfel. Beide sind unabhängig.',
    question: 'Wie prüfst du rechnerisch, ob zwei Ereignisse A und B unabhängig sind?',
    options: ['P(A und B) = P(A) × P(B)', 'P(A und B) = P(A) + P(B)', 'P(A und B) = 0', 'P(A) = P(B)'],
    correct: 0,
    explanation: 'Bei Unabhängigkeit multipliziert man die Einzelwahrscheinlichkeiten: P(A und B) = P(A) × P(B).'
  },
  {
    id: 'cond-6',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Bei handgeschriebenen Ziffern zeigt sich: Ziffer „8“ hat öfter viel Tinte als andere Ziffern.',
    question: 'Sind „Ziffer ist 8“ und „hoher Tintenverbrauch“ damit unabhängig?',
    options: [
      'Nein – sie sind abhängig, weil das Wissen über viel Tinte die Chance auf eine 8 verändert.',
      'Ja – weil jede Ziffer einzeln geschrieben wurde.',
      'Ja – weil beide Wahrscheinlichkeiten unter 1 liegen.',
      'Das heißt automatisch, dass viel Tinte eine 8 verursacht.'
    ],
    correct: 0,
    explanation: 'Sobald P(A | B) ≠ P(A) ist, sind A und B abhängig. Wichtig: Abhängigkeit bedeutet aber nicht automatisch Kausalität!'
  },
  {
    id: 'cond-7',
    topic: 'cond',
    easy: false,
    image: './assets/handwriting.jpg',
    scenario: 'In der Vorlesung zu handgeschriebenen Ziffern (Notebook 11) willst du P(B) über die zwei disjunkten Wege „Ziffer 8“ und „nicht Ziffer 8“ berechnen.',
    question: 'Wie heißt diese Regel: P(B) = P(B | A)·P(A) + P(B | nicht A)·P(nicht A)?',
    options: ['Satz der totalen Wahrscheinlichkeit', 'Gegenereignis-Regel', 'Interquartilsabstand', 'Additionsregel für Würfel'],
    correct: 0,
    explanation: 'Der Satz der totalen Wahrscheinlichkeit (Law of Total Probability) addiert alle getrennten Pfade, die zu Ereignis B führen.'
  },
  {
    id: 'cond-8',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Du kennst P(viel Tinte | Ziffer 8), möchtest aber umgekehrt wissen: P(Ziffer 8 | viel Tinte).',
    question: 'Welcher berühmte Satz dreht eine bedingte Wahrscheinlichkeit genau so um?',
    options: ['Satz von Bayes', 'Satz des Pythagoras', 'Standardabweichung', 'Feature Engineering'],
    correct: 0,
    explanation: 'Der Satz von Bayes dreht die Bedingung um: P(A | B) = P(B | A) · P(A) / P(B) – indem er berücksichtigt, wie häufig A und B insgesamt sind.'
  },
  {
    id: 'cond-9',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'In einer Kontingenztabelle stehen ganz rechts und ganz unten die Summen jeder Zeile und Spalte.',
    question: 'Wie nennt man diese Randsummen in der Statistik?',
    options: ['Randhäufigkeiten (Marginal Counts)', 'Ausreißer (Outliers)', 'Schnittmengen (Intersections)', 'Quartile'],
    correct: 0,
    explanation: 'Die Zellen innen sind die gemeinsamen Häufigkeiten (Schnittmengen), die Summen am Rand heißen Randhäufigkeiten (Marginal Counts).'
  },
  {
    id: 'cond-10',
    topic: 'cond',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'In einer Schale liegen 3 grüne und 2 rote Murmeln. Du ziehst eine grüne Murmel und legst sie NICHT zurück.',
    question: 'Wie groß ist die Wahrscheinlichkeit, dass auch die zweite Murmel grün ist?',
    options: ['2/4 = 50 % (abhängig vom 1. Zug)', '3/5 = 60 %', '2/5 = 40 %', '3/4 = 75 %'],
    correct: 0,
    explanation: 'Ohne Zurücklegen verändert der erste Zug den Inhalt der Schale: Es sind nur noch 4 Murmeln da, davon 2 grüne → 2/4 = 50 %.'
  },
  {
    id: 'cond-11',
    topic: 'cond',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Dieselbe Schale (3 grüne, 2 rote Murmeln) — diesmal legst du die gezogene Murmel wieder ZURÜCK.',
    question: 'Ändert sich die Wahrscheinlichkeit für Grün beim zweiten Zug?',
    options: ['Nein, sie bleibt 3/5 = 60 % (unabhängige Züge)', 'Ja, sie sinkt auf 2/4', 'Ja, sie steigt auf 4/5', 'Sie wird genau 50 %'],
    correct: 0,
    explanation: 'Mit Zurücklegen bleibt die Ausgangslage identisch – beide Züge sind unabhängig, P(Grün) bleibt jedes Mal 3/5.'
  },
  {
    id: 'cond-12',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Unter 100 handgeschriebenen Ziffern sind genau 10 Bilder eine „8“. Sechs dieser 10 Achten haben viel Tinte.',
    question: 'Wie groß ist P(viel Tinte | Ziffer 8)?',
    options: ['6 / 10 = 60 %', '6 / 100 = 6 %', '10 / 100 = 10 %', '4 / 10 = 40 %'],
    correct: 0,
    explanation: 'Gegeben „Ziffer 8“ betrachten wir nur die 10 Achten. 6 davon haben viel Tinte → 6/10 = 60 %.'
  },
  {
    id: 'cond-13',
    topic: 'cond',
    easy: false,
    image: './assets/rain-window.jpg',
    scenario: 'Ein Schnelltest für eine sehr seltene Krankheit (nur 1 von 1.000 Personen hat sie) ist zwar sehr genau, hat aber 5 % Fehlalarme.',
    question: 'Was zeigt der Satz von Bayes bei einem positiven Testergebnis?',
    options: [
      'Wegen der vielen Gesunden ist ein großer Teil der positiven Tests trotzdem ein Fehlalarm.',
      'Man ist automatisch zu 95 % sicher krank.',
      'Die Grundhäufigkeit (1 von 1.000) spielt gar keine Rolle.',
      'Der Test ist komplett unbrauchbar.'
    ],
    correct: 0,
    explanation: 'Bayes berücksichtigt die Grundhäufigkeit P(A): 5 % Fehlalarme bei 999 Gesunden sind ~50 falsche Alarme gegenüber nur ~1 echten Fall!'
  },
  {
    id: 'cond-14',
    topic: 'cond',
    easy: false,
    image: './assets/rain-window.jpg',
    scenario: 'Für zwei beliebige Ereignisse A und B (auch wenn sie NICHT unabhängig sind):',
    question: 'Welche allgemeine Multiplikationsregel gilt IMMER?',
    options: ['P(A und B) = P(B | A) × P(A)', 'P(A und B) = P(A) × P(B)', 'P(A und B) = P(A) + P(B)', 'P(A und B) = P(A) / P(B)'],
    correct: 0,
    explanation: 'Die allgemeine Multiplikationsregel P(A und B) = P(B | A) × P(A) gilt immer – nur bei Unabhängigkeit vereinfacht sie sich zu P(A) × P(B).'
  },

  /* ==================== 3. STATISTIK, BOXPLOTS & ECDF (MC) ==================== */
  {
    id: 'stats-1',
    topic: 'stats',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Am IT-Helpdesk dauern 5 Antworten: 2, 4, 5, 6 und 25 Minuten.',
    question: 'Was ist der Median dieser fünf Zeiten?',
    options: ['5 Minuten', '8,4 Minuten', '4 Minuten', '25 Minuten'],
    correct: 0,
    explanation: 'Die Werte sind schon sortiert: 2, 4, [5], 6, 25. Der Median ist genau der Wert in der Mitte (5 min) – der Ausreißer 25 stört ihn nicht.'
  },
  {
    id: 'stats-2',
    topic: 'stats',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'In einem kleinen Café sitzen 5 Gäste mit normalem Gehalt – plötzlich kommt ein Milliardär herein.',
    question: 'Welches Lagemaß bleibt für das „typische“ Gehalt im Raum am aussagekräftigsten?',
    options: ['Der Median (robust gegen Ausreißer)', 'Der Mittelwert / Mean', 'Die Spannweite (Range)', 'Die Varianz'],
    correct: 0,
    explanation: 'Ein einzelner extremer Ausreißer zieht den Mittelwert (Mean) stark nach oben, während der Median davon kaum beeinflusst wird.'
  },
  {
    id: 'stats-3',
    topic: 'stats',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du willst wissen, an welchem Wochentag (Donnerstag, Freitag, Samstag, Sonntag) am meisten Gäste kommen.',
    question: 'Welches Lagemaß funktioniert überhaupt für solche Kategorien?',
    options: ['Modus (Mode)', 'Mittelwert (Mean)', 'Median', 'Standardabweichung'],
    correct: 0,
    explanation: 'Der Modus ist einfach der häufigste Wert – als einziges der drei Lagemaße funktioniert er auch für nominale Kategorien wie Wochentage.'
  },
  {
    id: 'stats-4',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Du untersuchst die Spalte „Kontinent“ (Europa, Afrika, Asien …) im Gapminder-Datensatz.',
    question: 'Welches Skalenniveau hat dieses Merkmal?',
    options: ['Nominal (nur Kategorien, keine Reihenfolge)', 'Ordinal (mit Rangfolge)', 'Intervall', 'Verhältnis (Ratio)'],
    correct: 0,
    explanation: 'Kontinente kann man nur unterscheiden und zählen, aber nicht sinnvoll in „größer/kleiner“ ordnen → Nominalskala.'
  },
  {
    id: 'stats-5',
    topic: 'stats',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Eine Umfrage fragt die Zufriedenheit ab: „niedrig“, „mittel“, „hoch“.',
    question: 'Welches Skalenniveau liegt hier vor?',
    options: ['Ordinal (klare Rangfolge, aber keine exakten Abstände)', 'Nominal', 'Verhältnis (Ratio)', 'Intervall'],
    correct: 0,
    explanation: 'Bei ordinalskalierten Daten gibt es eine sinnvolle Reihenfolge (niedrig < mittel < hoch), aber man kann nicht sinnvoll „hoch − mittel“ rechnen.'
  },
  {
    id: 'stats-6',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Alle 10.000 Studierenden einer Uni bilden eine Gruppe. Du befragst 200 zufällig ausgewählte Personen daraus.',
    question: 'Wie heißen die 10.000 bzw. die 200 Personen in der Statistik?',
    options: [
      '10.000 = Grundgesamtheit (Population), 200 = Stichprobe (Sample)',
      '10.000 = Stichprobe, 200 = Grundgesamtheit',
      'Beides sind Parameter',
      '10.000 = Median, 200 = Modus'
    ],
    correct: 0,
    explanation: 'Die Grundgesamtheit (Population) ist die gesamte Zielgruppe; die untersuchte Teilmenge ist die Stichprobe (Sample).'
  },
  {
    id: 'stats-7',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Ein Histogramm hat links einen hohen Berg und zieht sich weit nach rechts mit wenigen sehr großen Werten (wie das BIP pro Kopf).',
    question: 'Wie nennt man diese Verteilungsform?',
    options: ['Rechtsschief (Right-skewed)', 'Linksschief (Left-skewed)', 'Symmetrisch', 'Gleichverteilt'],
    correct: 0,
    explanation: 'Merksatz aus Lecture 07: Schiefe wird immer nach der Richtung des LANGEN SCHWANZES benannt – langer Schwanz rechts = rechtsschief (Mean > Median).'
  },
  {
    id: 'stats-8',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'In einem Boxplot liegt Q1 bei 10 und Q3 bei 20.',
    question: 'Wie groß ist der Interquartilsabstand (IQR) — also die Breite der Box?',
    visual: { type: 'boxplot', q1: 'Q1 = 10', med: 'Median', q3: 'Q3 = 20' },
    options: ['10 (Q3 − Q1)', '30 (Q3 + Q1)', '15', '5'],
    correct: 0,
    explanation: 'IQR = Q3 − Q1 = 20 − 10 = 10. Die Box umfasst genau die mittleren 50 % aller sortierten Daten.'
  },
  {
    id: 'stats-9',
    topic: 'stats',
    easy: false,
    image: './assets/atlas-globe.jpg',
    scenario: 'Nochmal der Datensatz mit Q1 = 10, Q3 = 20 und IQR = 10.',
    question: 'Ab welchem Wert gilt eine Beobachtung nach der 1,5·IQR-Regel als oberer Ausreißer?',
    visual: { type: 'boxplot', q1: 'Q1 = 10', med: 'IQR = 10', q3: 'Q3 = 20' },
    options: ['Über 35 (20 + 1,5 × 10)', 'Über 30 (20 + 10)', 'Über 25', 'Über 40'],
    correct: 0,
    explanation: 'Obere Grenze = Q3 + 1,5 × IQR = 20 + 15 = 35. Wichtig: Ein Ausreißer sollte untersucht, aber nicht blind gelöscht werden!'
  },
  {
    id: 'stats-10',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Die empirische Verteilungsfunktion (ECDF) an der Stelle t = 5 Minuten ist F(5) = 0,58.',
    question: 'Was bedeutet dieser Wert in Alltagssprache?',
    options: [
      '58 % der Beobachtungen liegen bei höchstens 5 Minuten (≤ 5).',
      'Genau 58 % dauern exakt 5 Minuten.',
      'Der Durchschnitt liegt bei 5,8 Minuten.',
      '58 % dauern länger als 5 Minuten.'
    ],
    correct: 0,
    explanation: 'Die ECDF beantwortet genau eine Frage: Welcher Anteil der Daten ist kleiner oder gleich dem Schwellenwert t?'
  },
  {
    id: 'stats-11',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Die Antwortzeiten werden in Minuten gemessen. Du berechnest Varianz und Standardabweichung.',
    question: 'Warum schaut man für die Interpretation meistens auf die Standardabweichung (SD) statt auf die Varianz?',
    options: [
      'Die SD hat wieder die ursprüngliche Einheit (Minuten), die Varianz Quadrat-Minuten.',
      'Die Varianz ist immer negativ.',
      'Die SD ignoriert alle Ausreißer komplett.',
      'Die Varianz kann man nur für Kategorien berechnen.'
    ],
    correct: 0,
    explanation: 'Die Standardabweichung ist die Wurzel der Varianz (s = √s²) und liegt damit wieder direkt in der vertrauten Original-Einheit.'
  },
  {
    id: 'stats-12',
    topic: 'stats',
    easy: true,
    image: './assets/rain-window.jpg',
    scenario: 'Temperatur in °C: 20 °C ist zwar 10 Grad wärmer als 10 °C, aber 0 °C bedeutet nicht „keine Temperatur“.',
    question: 'Welches Skalenniveau hat Temperatur in °C?',
    options: ['Intervallskala (Abstände sinnvoll, aber kein echter Nullpunkt)', 'Verhältnisskala (Ratio)', 'Ordinalskala', 'Nominalskala'],
    correct: 0,
    explanation: 'Bei der Intervallskala sind Differenzen (+/−) sinnvoll, Verhältnisse („doppelt so warm“) wegen des willkürlichen Nullpunkts aber nicht.'
  },
  {
    id: 'stats-13',
    topic: 'stats',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Antwortzeit in Minuten: 0 Minuten bedeutet wirklich „sofort“, und 10 Minuten ist doppelt so lang wie 5 Minuten.',
    question: 'Welches Skalenniveau liegt hier vor?',
    options: ['Verhältnisskala (Ratio — alle 4 Operationen sinnvoll)', 'Intervallskala', 'Ordinalskala', 'Nominalskala'],
    correct: 0,
    explanation: 'Die Verhältnisskala (Ratio) hat einen echten Nullpunkt – hier sind Gleichheit, Reihenfolge, Differenzen UND Verhältnisse (× / ÷) sinnvoll.'
  },
  {
    id: 'stats-14',
    topic: 'stats',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Eine App fragt für eine Studie nur 5.000 Personen, die zufällig gerade online waren (Convenience Sampling).',
    question: 'Macht die hohe Zahl von 5.000 Antworten diese Stichprobe automatisch repräsentativ?',
    options: [
      'Nein – auch eine riesige verzerrte Stichprobe kann zu falschen Schlüssen führen.',
      'Ja – ab 1.000 Personen verschwindet jede Verzerrung.',
      'Ja – Convenience Sampling ist immer besser als Zufallsauswahl.',
      'Nur wenn der Median berechnet wird.'
    ],
    correct: 0,
    explanation: 'Merksatz aus Lecture 07: „A large biased sample can still produce misleading conclusions.“ Wichtiger als schiere Größe ist eine faire Auswahl.'
  },
  {
    id: 'stats-15',
    topic: 'stats',
    easy: false,
    image: './assets/atlas-globe.jpg',
    scenario: 'Bei der korrigierten Stichprobenvarianz s² teilt man die Summe der quadrierten Abweichungen durch (n − 1) statt durch n.',
    question: 'Warum macht Pandas (und die Statistik) das bei Stichproben?',
    options: [
      'Für eine erwartungstreue (unbiased) Schätzung der Populationsvarianz.',
      'Damit die Varianz immer kleiner wird.',
      'Weil man sonst durch 0 teilen würde.',
      'Nur um Nachkommastellen zu vermeiden.'
    ],
    correct: 0,
    explanation: 'Mit n − 1 (Bessel-Korrektur) unterschätzt man die wahre Streuung in der Grundgesamtheit nicht systematisch.'
  },
  {
    id: 'stats-16',
    topic: 'stats',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du möchtest visuell prüfen, ob höhere Restaurant-Rechnungen (total_bill) auch zu höherem Trinkgeld (tip) führen.',
    question: 'Welcher Diagrammtyp passt für den Zusammenhang zweier numerischer Variablen am besten?',
    options: ['Scatterplot (Streudiagramm)', 'Countplot', 'Kreisdiagramm', 'Einzelner Modus'],
    correct: 0,
    explanation: 'Ein Scatterplot (plt.scatter) zeigt jedes Paar aus zwei Zahlen als Punkt – perfekt, um Trends und Zusammenhänge sofort zu sehen.'
  },

  /* ==================== 4. PANDAS & PLOTS (MC) ==================== */
  {
    id: 'pandas-1',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du lädst im Café-Beispiel die Datei tips.csv in Pandas.',
    question: 'Was ist der Unterschied zwischen einer Pandas Series und einem DataFrame?',
    options: [
      'Eine Series ist 1 Spalte (1D mit Index); ein DataFrame ist die ganze Tabelle aus mehreren Series.',
      'Eine Series kann nur Zahlen speichern, ein DataFrame nur Text.',
      'Beides ist exakt dasselbe.',
      'Ein DataFrame hat keinen Index.'
    ],
    correct: 0,
    explanation: 'Eine Series ist ein 1D-Array mit Achsen-Labels. Ein DataFrame besteht aus mehreren Series, die sich denselben Zeilen-Index teilen.'
  },
  {
    id: 'pandas-2',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du hast eine Tabelle df geladen und möchtest schnell die ersten 5 Zeilen sehen.',
    question: 'Welchen kurzen Befehl nutzt du dafür?',
    options: ['df.head()', 'df.top()', 'df.first()', 'df.start()'],
    correct: 0,
    explanation: 'df.head() zeigt standardmäßig die ersten 5 Zeilen (df.head(10) die ersten 10), df.tail() die letzten 5.'
  },
  {
    id: 'pandas-3',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du willst aus dem Café-DataFrame df die ZWEI Spalten „total_bill“ und „tip“ gleichzeitig herausholen.',
    question: 'Welche Schreibweise ist in Pandas richtig?',
    options: ["df[['total_bill', 'tip']]", "df['total_bill', 'tip']", "df('total_bill', 'tip')", "df.cols('total_bill', 'tip')"],
    correct: 0,
    explanation: 'Für mehrere Spalten übergibst du eine Liste in den eckigen Klammern → doppelte eckige Klammern: df[[...]].'
  },
  {
    id: 'pandas-4',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Aus „tip“ und „total_bill“ berechnest du eine neue Spalte „tip_percentage“ = 100 * tip / total_bill.',
    question: 'Wie nennt man das Erstellen neuer, aussagekräftiger Variablen aus vorhandenen Spalten?',
    options: ['Feature Engineering', 'Duck Typing', 'Slicing', 'Compilation'],
    correct: 0,
    explanation: 'Feature Engineering bedeutet, aus bestehenden Rohdaten sinnvollere Merkmale abzuleiten (z. B. Trinkgeld in Prozent statt nur in Euro).'
  },
  {
    id: 'pandas-5',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du möchtest die Spalte „tip_percentage“ wieder aus df entfernen.',
    question: 'Welche Zeile löscht die SPALTE dauerhaft aus df?',
    options: [
      "df = df.drop('tip_percentage', axis=1)",
      "df.drop('tip_percentage', axis=0)",
      "df.remove('tip_percentage')",
      "df = df.drop('tip_percentage', axis=0)"
    ],
    correct: 0,
    explanation: 'Merke zwei Dinge bei drop(): axis=1 steht für Spalten (axis=0 für Zeilen), und du musst das Ergebnis wieder df = ... zuweisen!'
  },
  {
    id: 'pandas-6',
    topic: 'pandas',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Dein DataFrame df hat als Zeilen-Index die Städtenamen „CA“, „NY“, „AZ“, „TX“.',
    question: 'Wofür steht df.iloc[0] im Vergleich zu df.loc[\'NY\']?',
    options: [
      'iloc nutzt die Positionsnummer (0 = erste Zeile), loc nutzt das Zeilen-Label („NY“).',
      'loc nutzt die Positionsnummer, iloc das Label.',
      'iloc ist für Spalten, loc ist für Zeilen.',
      'Beide funktionieren nur mit Zahlen.'
    ],
    correct: 0,
    explanation: 'Eselsbrücke: iloc = „integer location“ (Position 0, 1, 2…), loc = „label location“ (Name im Index).'
  },
  {
    id: 'pandas-7',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du willst wissen, wie hoch die durchschnittliche Rechnung pro Wochentag ist.',
    question: 'Welcher Pandas-Befehl liefert genau das?',
    options: ["df.groupby('day')['total_bill'].mean()", "df.mean('day', 'total_bill')", "df.sort('day')['total_bill']", "df.describe('day')"],
    correct: 0,
    explanation: 'groupby("day") teilt die Zeilen nach Wochentag auf, ["total_bill"] wählt die Zielspalte, und .mean() berechnet den Schnitt pro Gruppe.'
  },
  {
    id: 'pandas-8',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du möchtest für jeden Wochentag gleich mehrere Kennzahlen (count, mean, median) in einer Übersicht.',
    question: 'Welche Methode hängst du an df.groupby("day")["total_bill"] an?',
    options: [".agg(['count', 'mean', 'median'])", ".all(['count', 'mean', 'median'])", ".multi(['count', 'mean', 'median'])", ".calc(['count', 'mean', 'median'])"],
    correct: 0,
    explanation: 'Mit .agg([...]) (kurz für aggregate) kannst du mehrere statistische Funktionen gleichzeitig auf jede Gruppe anwenden.'
  },
  {
    id: 'pandas-9',
    topic: 'pandas',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du liest Tabellen von einer Wikipedia-Seite mit tables = pd.read_html(url) ein.',
    question: 'Was genau gibt pd.read_html(...) zurück?',
    options: ['Eine Liste von DataFrames (z. B. Zugriff mit tables[1])', 'Immer genau einen einzelnen DataFrame', 'Einen langen Text-String', 'Ein Dictionary mit Spaltennamen'],
    correct: 0,
    explanation: 'Weil Webseiten oft viele <table>-Blöcke enthalten, liefert pd.read_html() immer eine Liste von DataFrames zurück.'
  },
  {
    id: 'pandas-10',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du führst df.describe() auf deinem Restaurant-DataFrame aus.',
    question: 'Was zeigt dir df.describe() auf einen Blick?',
    options: [
      'Statistische Kennzahlen (count, mean, std, min, 25 %, 50 %, 75 %, max) der Zahlenspalten.',
      'Nur die ersten 5 Zeilen der Tabelle.',
      'Eine Liste aller fehlenden Dateien auf dem PC.',
      'Einen fertigen Boxplot als Bild.'
    ],
    correct: 0,
    explanation: 'df.describe() ist der schnellste Statistik-Überblick in Pandas – inkl. Q1 (25 %), Median (50 %) und Q3 (75 %).'
  },
  {
    id: 'pandas-11',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Direkt nach pd.read_csv() rufst du df.info() auf.',
    question: 'Welche Information liefert dir df.info()?',
    options: ['Spaltennamen, Anzahl nicht-leerer Einträge (Non-Null) und Datentypen.', 'Nur den Mittelwert jeder Spalte.', 'Die Sortierreihenfolge der Zeilen.', 'Die Wikipedia-Quelle der Datei.'],
    correct: 0,
    explanation: 'Mit df.info() prüfst du sofort, wie viele Zeilen es gibt, ob Werte fehlen und welche Datentypen (int, float, object) vorliegen.'
  },
  {
    id: 'pandas-12',
    topic: 'pandas',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du willst die Spalte „Payment ID“ zum Zeilen-Index machen — und später wieder zurücksetzen.',
    question: 'Welche beiden Pandas-Methoden erledigen das?',
    options: ["df.set_index('Payment ID') und df.reset_index()", "df.make_index('Payment ID') und df.clear_index()", "df.index('Payment ID') und df.unindex()", "df.loc('Payment ID') und df.iloc()"],
    correct: 0,
    explanation: 'set_index() setzt eine Spalte als neuen Index; reset_index() macht daraus wieder eine normale Spalte mit Zahlenindex 0, 1, 2…'
  },
  {
    id: 'pandas-13',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du willst in Seaborn einen Boxplot vergleichen: Trinkgeld-Prozent (y) aufgeteilt nach Raucher-Status (x).',
    question: 'Welcher Befehl zeichnet genau diesen Boxplot?',
    options: ["sns.boxplot(data=df, x='smoker', y='tip_percentage')", "plt.hist(data=df, x='smoker', y='tip_percentage')", "sns.countplot(data=df, x='smoker', y='tip_percentage')", "df.box('smoker', 'tip_percentage')"],
    correct: 0,
    explanation: 'In Seaborn übergibst du data=df, die Kategorie an x und die numerische Messgröße an y: sns.boxplot(data=df, x=..., y=...).'
  },
  {
    id: 'pandas-14',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du überlegst zwischen plt.hist(df.total_bill, bins=10) und sns.countplot(data=df, x="day").',
    question: 'Was ist der Unterschied zwischen Histogramm und Countplot?',
    options: [
      'Histogramm teilt numerische Werte in Intervalle (Bins); Countplot zählt Kategorien (z. B. Tage).',
      'Beide funktionieren nur für Texte.',
      'Countplot zeigt immer den Mittelwert, Histogramm den Median.',
      'Histogramme gibt es nur in Seaborn.'
    ],
    correct: 0,
    explanation: 'Für Zahlenverteilungen (z. B. Rechnungshöhe) nimmst du ein Histogramm mit bins; für kategoriale Häufigkeiten (z. B. Wochentag) einen Countplot.'
  },

  /* ==================== 5. NUMPY & 2D-SLICING (MC) ==================== */
  {
    id: 'numpy-1',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du hast ein NumPy-Array arr = np.array([2, 3, 4]) und schreibst arr ** 2.',
    question: 'Was kommt dabei heraus?',
    options: ['array([4, 9, 16]) — jedes Element wird quadriert', 'Ein TypeError', 'array([2, 3, 4, 2, 3, 4])', 'array([9])'],
    correct: 0,
    explanation: 'Das ist Vektorisierung: NumPy rechnet elementweise auf dem ganzen Array – ohne for-Schleife! (Bei einer normalen Python-Liste gibt ** 2 dagegen einen Fehler.)'
  },
  {
    id: 'numpy-2',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Warum nutzt man in Data Science für Rechenoperationen lieber NumPy-Arrays statt normaler Python-Listen?',
    question: 'Was ist der Hauptgrund?',
    options: ['Alle Elemente haben denselben Typ und dieselbe Größe → deutlich schneller.', 'NumPy-Arrays können Text, Listen und Zahlen beliebig mischen.', 'Python-Listen können keine Zahlen speichern.', 'NumPy braucht keinen import-Befehl.'],
    correct: 0,
    explanation: 'Ein ndarray speichert homogene Elemente (gleicher Typ & Größe) kompakt im Speicher und rechnet dadurch extrem schnell.'
  },
  {
    id: 'numpy-3',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Ein 2D-NumPy-Array arr hat 4 Zeilen und 3 Spalten.',
    question: 'Was liefert arr.shape?',
    options: ['(4, 3) — erst Zeilen, dann Spalten', '(3, 4) — erst Spalten, dann Zeilen', '12', '[4, 3]'],
    correct: 0,
    explanation: 'Merksatz: Immer erst Zeile (axis 0), dann Spalte (axis 1)! Deshalb hat eine 4×3-Matrix die shape (4, 3).'
  },
  {
    id: 'numpy-4',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Schau dir diese 3×3-Kachelmatrix arr an (Zählung startet bei 0!):',
    question: 'Welche Zahl steht an der Stelle arr[0, 2]?',
    visual: { type: 'matrix', values: [1, 2, 3, 4, 5, 6, 7, 8, 9], highlight: [] },
    options: ['3 (Zeile 0, Spalte 2)', '7 (Spalte 0, Zeile 2)', '2', '6'],
    correct: 0,
    explanation: 'Erste Zahl = Zeile 0 (oberste Reihe: 1, 2, 3), zweite Zahl = Spalte 2 (ganz rechts) → 3!'
  },
  {
    id: 'numpy-5',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Wieder unsere 3×3-Matrix arr (Zeilen 0–2, Spalten 0–2):',
    question: 'Was holt der Slice arr[:, 1] heraus?',
    visual: { type: 'matrix', values: [1, 2, 3, 4, 5, 6, 7, 8, 9], highlight: [1, 4, 7] },
    options: ['[2, 5, 8] — die mittlere Spalte', '[4, 5, 6] — die mittlere Zeile', '[1, 4, 7] — die erste Spalte', '[2, 3]'],
    correct: 0,
    explanation: 'Der Doppelpunkt „:“ allein bedeutet „alle“. Also: alle Zeilen, aber nur Spalte 1 → [2, 5, 8].'
  },
  {
    id: 'numpy-6',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Nochmal dieselbe 3×3-Matrix arr:',
    question: 'Was bekommst du mit arr[2, :] (oder kurz arr[2])?',
    visual: { type: 'matrix', values: [1, 2, 3, 4, 5, 6, 7, 8, 9], highlight: [6, 7, 8] },
    options: ['[7, 8, 9] — die unterste Zeile', '[3, 6, 9] — die rechte Spalte', '[4, 5, 6] — die mittlere Zeile', 'Nur die 9'],
    correct: 0,
    explanation: 'Zeile 2 (die dritte Zeile, da ab 0 gezählt wird) und alle Spalten („:“) → [7, 8, 9].'
  },
  {
    id: 'numpy-7',
    topic: 'numpy',
    easy: false,
    image: './assets/grid-tiles.jpg',
    scenario: 'Wieder die 3×3-Matrix arr:',
    question: 'Welche Werte liefert arr[1:, -1]?',
    visual: { type: 'matrix', values: [1, 2, 3, 4, 5, 6, 7, 8, 9], highlight: [5, 8] },
    options: ['[6, 9]', '[4, 5, 6]', '[7, 8, 9]', '[3, 6, 9]'],
    correct: 0,
    explanation: '1: heißt „ab Zeile 1 bis zum Ende“ (Zeile 1 und 2), und -1 steht für die letzte Spalte → 6 und 9.'
  },
  {
    id: 'numpy-8',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du hast drei Preise als NumPy-Array: preise = np.array([10, 20, 30]) und rechnest preise + 5.',
    question: 'Was ist das Ergebnis?',
    options: ['array([15, 25, 35])', 'array([10, 20, 30, 5])', '65', 'Ein Fehler'],
    correct: 0,
    explanation: 'Durch Vektorisierung wird + 5 automatisch zu jedem einzelnen Element addiert → [15, 25, 35].'
  },
  {
    id: 'numpy-9',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Bei einem 2D-NumPy-Array arr siehst du einmal arr[1][2] und einmal arr[1, 2].',
    question: 'Welche Aussage stimmt zu diesen beiden Schreibweisen?',
    options: [
      'Beide holen dasselbe Element (Zeile 1, Spalte 2); Komma-Notation erlaubt zudem 2D-Slicing.',
      'arr[1, 2] funktioniert nur bei Python-Listen.',
      'arr[1][2] greift erst auf die Spalte, dann auf die Zeile zu.',
      'arr[1, 2] liefert zwei Zahlen gleichzeitig.'
    ],
    correct: 0,
    explanation: 'Bei NumPy funktionieren beide Varianten für einzelne Elemente – aber die Komma-Schreibweise arr[zeile, spalte] ist kürzer und erlaubt Slicing wie arr[:, 1].'
  },
  {
    id: 'numpy-10',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du prüfst arr.shape und bekommst das Tupel (5, 2).',
    question: 'Wie viele Achsen (Dimensionen) und wie viele Elemente hat arr?',
    options: ['2 Achsen (5 Zeilen, 2 Spalten) und 10 Elemente', '5 Achsen und 2 Elemente', '7 Elemente', '1 Achse mit 52 Elementen'],
    correct: 0,
    explanation: 'Die Länge von arr.shape ist die Anzahl der Achsen (hier 2), und 5 × 2 = 10 Elemente insgesamt.'
  },
  {
    id: 'numpy-11',
    topic: 'numpy',
    easy: false,
    image: './assets/grid-tiles.jpg',
    scenario: 'Schau nochmal auf unsere 3×3-Matrix arr:',
    question: 'Welchen Ausschnitt wählt arr[:2, :2] aus?',
    visual: { type: 'matrix', values: [1, 2, 3, 4, 5, 6, 7, 8, 9], highlight: [0, 1, 3, 4] },
    options: ['[[1, 2], [4, 5]] — die 2×2-Ecke oben links', '[[5, 6], [8, 9]] — die Ecke unten rechts', '[[1, 2, 3], [4, 5, 6]]', 'Nur die 5'],
    correct: 0,
    explanation: ':2 heißt „Index 0 und 1 (2 ist exklusiv)“. Für Zeilen UND Spalten ergibt das genau die 2×2-Ecke oben links.'
  },
  {
    id: 'numpy-12',
    topic: 'numpy',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Du nutzt max(), import random und import numpy as np.',
    question: 'Welches davon gehört zur 3. Ebene (Drittanbieter-Paket, das man extra installieren muss)?',
    options: ['numpy (und pandas)', 'max() — Built-in', 'random — Standard-Library', 'print() — Built-in'],
    correct: 0,
    explanation: 'Ebene 1: Built-ins (max, print) ohne Import. Ebene 2: Standard-Library (random, os) mit Import. Ebene 3: 3rd-Party (numpy, pandas) erst installieren, dann importieren.'
  },

  /* ==================== 6. PYTHON-BASICS & FALLEN (MC) ==================== */
  {
    id: 'py-1',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Du wandelst in Python eine Kommazahl mit int() um:',
    question: 'Welchen Wert hat int(9.9)?',
    options: ['9 (schneidet Nachkommastellen ab)', '10 (rundet auf)', '9.0', 'Ein Fehler'],
    correct: 0,
    explanation: 'Klassische Falle: int() rundet NICHT, sondern schneidet alles hinter dem Punkt einfach ab → int(9.9) == 9.'
  },
  {
    id: 'py-2',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du teilst zwei ganze Zahlen mit dem normalen Divisions-Operator:',
    question: 'Welchen Datentyp hat x = 4 / 2 in Python?',
    options: ['float (2.0)', 'int (2)', 'str ("2")', 'bool'],
    correct: 0,
    explanation: 'Implizites Casting: Eine normale Division mit „/“ ergibt in Python immer einen float (also 2.0).'
  },
  {
    id: 'py-3',
    topic: 'python',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du verbindest zwei Texte mit dem Plus-Zeichen:',
    question: 'Was ergibt "5" + "10" in Python?',
    options: ['"510" (Strings werden aneinandergehängt)', '15', '"15"', 'Ein TypeError'],
    correct: 0,
    explanation: 'Bei Strings bedeutet „+“ Zusammenkleben (Concatenation). Erst mit int("5") + int("10") bekommst du 15.'
  },
  {
    id: 'py-4',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Schau dir diesen kurzen Booleschen Ausdruck an:',
    question: 'Was ergibt True and False or True?',
    options: ['True', 'False', 'None', 'SyntaxError'],
    correct: 0,
    explanation: '„and“ bindet stärker als „or“! Also erst (True and False) = False, und danach False or True = True.'
  },
  {
    id: 'py-5',
    topic: 'python',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Eine Funktion berechnet etwas und gibt es nur mit print() aus:',
    question: 'Was steckt danach in der Variable x?',
    visual: { type: 'code', code: 'def doppelt(n):\n    print(n * 2)\n\nx = doppelt(4)' },
    options: ['None (weil return fehlt)', '8', '4', '"8"'],
    correct: 0,
    explanation: 'print() zeigt nur Text auf dem Bildschirm an. Ohne return gibt jede Python-Funktion automatisch None zurück!'
  },
  {
    id: 'py-6',
    topic: 'python',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du hast eine Liste mit doppelten Einträgen: x = [1, 2, 2, 3] und machst daraus s = set(x).',
    question: 'Was gilt für dieses Set s?',
    options: ['Es enthält {1, 2, 3} ohne Duplikate, aber s[0] funktioniert nicht.', 'Es enthält {1, 2, 3} und s[0] ergibt 1.', 'Es behält alle vier Elemente.', 'Es ist unveränderlich wie ein Tupel.'],
    correct: 0,
    explanation: 'Ein Set ist wie ein Beutel: keine Duplikate, keine Reihenfolge – deshalb kann man es nicht mit s[0] indizieren.'
  },
  {
    id: 'py-7',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du willst Zahlen mit range() in einer Schleife durchlaufen:',
    question: 'Welche Zahlen erzeugt range(2, 8, 2)?',
    options: ['2, 4, 6', '2, 4, 6, 8', '2, 3, 4, 5, 6, 7', '0, 2, 4, 6'],
    correct: 0,
    explanation: 'range(start, stop, step): Start (2) ist dabei, Schrittweite ist 2, aber Stop (8) ist immer exklusiv → 2, 4, 6.'
  },
  {
    id: 'py-8',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Du startest eine while-Schleife: x = 1, while x < 5: print(x) — vergisst aber x = x + 1.',
    question: 'Was passiert beim Ausführen?',
    options: ['Eine Endlosschleife (Infinite Loop), weil x < 5 immer True bleibt.', 'Die Schleife zählt automatisch bis 4 hoch.', 'Python bricht nach 1 Durchlauf ab.', 'Es wird nichts ausgegeben.'],
    correct: 0,
    explanation: 'Anders als bei for-Schleifen musst du bei while die Bedingung im Schleifenkörper selbst aktualisieren.'
  },
  {
    id: 'py-9',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Du hast x = [1, 2, 3] und rufst einmal x.append([4, 5]) vs. x.extend([4, 5]) auf.',
    question: 'Wie lang ist die Liste danach jeweils?',
    options: ['append → Länge 4 (fügt die Liste als 1 Element an); extend → Länge 5 (fügt 4 und 5 einzeln an).', 'Beide ergeben Länge 5.', 'Beide ergeben Länge 4.', 'extend funktioniert nur mit Strings.'],
    correct: 0,
    explanation: 'append() hängt sein Argument immer als EIN einzelnes Element an; extend() packt alle Elemente einzeln aus und hängt sie an.'
  },
  {
    id: 'py-10',
    topic: 'python',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Du speicherst Noten in einem Dictionary: noten = {"Lisa": 1.7, "Tom": 2.3} und schreibst noten["Lisa"] = 1.3.',
    question: 'Was passiert mit dem Dictionary?',
    options: ['Der Wert für „Lisa“ wird auf 1.3 aktualisiert (Keys bleiben eindeutig).', 'Es gibt danach zwei Einträge für „Lisa“.', 'Python wirft einen KeyError.', '„Tom“ wird gelöscht.'],
    correct: 0,
    explanation: 'In einem Dictionary ist jeder Schlüssel (Key) eindeutig: Eine Zuweisung an einen bestehenden Key überschreibt einfach dessen Wert.'
  },
  {
    id: 'py-11',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Du definierst konstante Daten mit runden Klammern: koordinaten = (51.96, 7.62).',
    question: 'Warum wählt man dafür oft ein Tupel statt einer Liste?',
    options: ['Tupel sind unveränderlich (immutable) und schneller — ideal für feste Werte.', 'Tupel können beliebig erweitert werden.', 'Listen können keine Kommazahlen speichern.', 'Tupel entfernen automatisch Duplikate.'],
    correct: 0,
    explanation: 'Ein Tupel schützt deine Daten vor versehentlichem Ändern („write-protected“) und ist schneller als eine Liste.'
  },
  {
    id: 'py-12',
    topic: 'python',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du definierst eine Funktion mit Default-Argument:',
    question: 'Was gibt begruessung("Mia") zurück?',
    visual: { type: 'code', code: 'def begruessung(name, text="Hallo"):\n    return text + " " + name' },
    options: ['"Hallo Mia"', 'TypeError (zweites Argument fehlt)', '"Mia"', 'None'],
    correct: 0,
    explanation: 'Wird ein Default-Argument beim Aufruf weggelassen, nutzt Python automatisch den Standardwert aus der Funktionszeile („Hallo“).'
  },
  {
    id: 'py-13',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Der Modulo-Operator % berechnet den Rest einer Ganzzahldivision.',
    question: 'Was ergibt 10 % 3?',
    options: ['1 (3 passt dreimal in 10, Rest 1)', '3', '0', '3.33'],
    correct: 0,
    explanation: '10 geteilt durch 3 ist 3 Rest 1 → 10 % 3 == 1. Sehr praktisch, um z. B. gerade Zahlen (n % 2 == 0) zu prüfen!'
  },
  {
    id: 'py-14',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'In der Vorlesung wird Python als „dynamically typed“ bezeichnet (anders als Java oder C++).',
    question: 'Was bedeutet „dynamically typed“?',
    options: [
      'Du musst den Datentyp einer Variable beim Erstellen nicht angeben — Python erkennt ihn automatisch.',
      'Variablen dürfen ihren Wert niemals ändern.',
      'Python muss vor dem Ausführen erst kompiliert werden.',
      'Alle Zahlen sind automatisch Strings.'
    ],
    correct: 0,
    explanation: 'Bei dynamischer Typisierung schreibst du einfach x = 5 statt int x = 5 – und darfst x später sogar mit einem Text neu belegen.'
  },

  /* ==================== 7. INTERAKTIV: 3×3 MATRIX ANTIPPEN (8) ==================== */
  {
    id: 'mt-1',
    type: 'matrix_tap',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Tippe direkt die passenden Kacheln in der 3×3-Matrix arr an:',
    question: 'Welche Kacheln wählt arr[:, 1] aus?',
    values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    targetIndices: [1, 4, 7],
    explanation: 'Der Doppelpunkt „:“ nimmt alle Zeilen, die 1 wählt die mittlere Spalte → 2, 5 und 8!'
  },
  {
    id: 'mt-2',
    type: 'matrix_tap',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Tippe genau das eine Element an (Zählung startet bei 0):',
    question: 'Wo liegt arr[2, 0]?',
    values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    targetIndices: [6],
    explanation: 'Erst Zeile 2 (ganz unten), dann Spalte 0 (ganz links) → die 7!'
  },
  {
    id: 'mt-3',
    type: 'matrix_tap',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Markiere alle Kacheln dieses Slices:',
    question: 'Was liefert arr[0, :] ?',
    values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    targetIndices: [0, 1, 2],
    explanation: 'Zeile 0 (ganz oben) und alle Spalten („:“) → 1, 2 und 3!'
  },
  {
    id: 'mt-4',
    type: 'matrix_tap',
    topic: 'numpy',
    easy: false,
    image: './assets/grid-tiles.jpg',
    scenario: 'Markiere den 2×2-Ausschnitt durch Antippen:',
    question: 'Welche 4 Kacheln gehören zu arr[1:, 1:] ?',
    values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    targetIndices: [4, 5, 7, 8],
    explanation: 'Ab Zeile 1 (Zeile 1 & 2) und ab Spalte 1 (Spalte 1 & 2) → 5, 6, 8, 9!'
  },
  {
    id: 'mt-5',
    type: 'matrix_tap',
    topic: 'numpy',
    easy: false,
    image: './assets/grid-tiles.jpg',
    scenario: 'Denk an negative Indizes (-1 = ganz hinten):',
    question: 'Markiere alle Kacheln von arr[1:, -1]',
    values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    targetIndices: [5, 8],
    explanation: 'Ab Zeile 1 bis zum Ende und dort jeweils die letzte Spalte (-1) → 6 und 9.'
  },
  {
    id: 'mt-6',
    type: 'matrix_tap',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Markiere den oberen rechten Ausschnitt:',
    question: 'Welche Kacheln wählt arr[:2, 2] aus?',
    values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    targetIndices: [2, 5],
    explanation: ':2 nimmt Zeile 0 und 1 (2 ist exklusiv!), und Spalte 2 ist ganz rechts → 3 und 6.'
  },
  {
    id: 'mt-7',
    type: 'matrix_tap',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Markiere genau die eine Kachel:',
    question: 'Wo sitzt arr[1, 1] ?',
    values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    targetIndices: [4],
    explanation: 'Zeile 1, Spalte 1 ist genau die Mitte der 3×3-Matrix → 5!'
  },
  {
    id: 'mt-8',
    type: 'matrix_tap',
    topic: 'numpy',
    easy: false,
    image: './assets/grid-tiles.jpg',
    scenario: 'Markiere die ersten zwei Spalten komplett:',
    question: 'Welche Kacheln gehören zu arr[:, :2] ?',
    values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    targetIndices: [0, 1, 3, 4, 6, 7],
    explanation: 'Alle Zeilen („:“) und Spalten 0 und 1 (:2 schließt 2 aus) → 1, 2, 4, 5, 7, 8.'
  },

  /* ==================== 8. INTERAKTIV: CODE- & FORMEL-LÜCKE (10) ==================== */
  {
    id: 'cf-1',
    type: 'code_fill',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Vervollständige den Pandas-Befehl, um eine SPALTE zu löschen:',
    question: 'Welcher Wert gehört in die Lücke?',
    codeBefore: "df = df.drop('tip', axis=",
    codeAfter: ')',
    options: ['1', '0', "'col'", 'True'],
    correct: 0,
    explanation: 'In Pandas steht axis=1 für Spalten und axis=0 für Zeilen!'
  },
  {
    id: 'cf-2',
    type: 'code_fill',
    topic: 'pandas',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du möchtest die Zeile mit dem Index-Label „NY“ abrufen:',
    question: 'Welche Methode füllt die Lücke richtig?',
    codeBefore: 'df.',
    codeAfter: "['NY']",
    options: ['loc', 'iloc', 'row', 'find'],
    correct: 0,
    explanation: 'loc sucht nach dem Index-Label (Namen); iloc hingegen erwartet eine Positionsnummer.'
  },
  {
    id: 'cf-3',
    type: 'code_fill',
    topic: 'pandas',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du möchtest die ersten 4 Zeilen nach ihrer Positionsnummer 0 bis 3 holen:',
    question: 'Welche Methode gehört in die Lücke?',
    codeBefore: 'df.',
    codeAfter: '[0:4]',
    options: ['iloc', 'loc', 'pos', 'head'],
    correct: 0,
    explanation: 'iloc = integer location (Positionsnummern; genau wie beim Listen-Slicing ist die 4 exklusiv).'
  },
  {
    id: 'cf-4',
    type: 'code_fill',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du möchtest für jeden Tag gleich mehrere Kennzahlen (count und mean) berechnen:',
    question: 'Welche Methode fehlt hier?',
    codeBefore: "df.groupby('day')['total_bill'].",
    codeAfter: "(['count', 'mean'])",
    options: ['agg', 'all', 'multi', 'stats'],
    correct: 0,
    explanation: 'Mit .agg([...]) wendest du mehrere Aggregationsfunktionen gleichzeitig auf jede Gruppe an.'
  },
  {
    id: 'cf-5',
    type: 'code_fill',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du möchtest zählen, wie oft jeder Wochentag im Datensatz vorkommt:',
    question: 'Welcher Seaborn-Plot passt in die Lücke?',
    codeBefore: 'sns.',
    codeAfter: "(data=df, x='day')",
    options: ['countplot', 'boxplot', 'scatter', 'hist'],
    correct: 0,
    explanation: 'sns.countplot zählt automatisch die Häufigkeit jeder Kategorie (z. B. der Wochentage).'
  },
  {
    id: 'cf-6',
    type: 'code_fill',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Die Liste x = [1, 2] soll danach [1, 2, 3, 4] (Länge 4) sein:',
    question: 'Welche Listen-Methode gehört in die Lücke?',
    codeBefore: 'x = [1, 2]\nx.',
    codeAfter: '([3, 4])',
    options: ['extend', 'append', 'push', 'join'],
    correct: 0,
    explanation: 'extend() fügt die Elemente 3 und 4 einzeln an (Länge 4). append() würde [3, 4] als verschachtelte Liste anhängen (Länge 3).'
  },
  {
    id: 'cf-7',
    type: 'code_fill',
    topic: 'python',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Die Funktion soll das Ergebnis wirklich an den Aufrufer zurückgeben (nicht None!):',
    question: 'Welches Schlüsselwort fehlt?',
    codeBefore: 'def summe(a, b):\n    ',
    codeAfter: ' a + b',
    options: ['return', 'print', 'output', 'give'],
    correct: 0,
    explanation: 'Nur mit return liefert eine Funktion einen Wert zurück, den man in einer Variable speichern kann.'
  },
  {
    id: 'cf-8',
    type: 'code_fill',
    topic: 'cond',
    easy: true,
    image: './assets/rain-window.jpg',
    scenario: 'Vervollständige die Grundformel für bedingte Wahrscheinlichkeit:',
    question: 'Was steht im Nenner?',
    codeBefore: 'P(A | B) = P(A und B) / ',
    codeAfter: '',
    options: ['P(B)', 'P(A)', 'P(A oder B)', '1'],
    correct: 0,
    explanation: 'Hinter dem Strich steht die Bedingung B – genau sie bildet die neue Bezugsgruppe im Nenner!'
  },
  {
    id: 'cf-9',
    type: 'code_fill',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Vervollständige die Formel für den Interquartilsabstand (Breite der Box):',
    question: 'Welches Zeichen gehört in die Lücke?',
    codeBefore: 'IQR = Q3 ',
    codeAfter: ' Q1',
    options: ['−', '+', '×', '÷'],
    correct: 0,
    explanation: 'Der Interquartilsabstand ist die Differenz zwischen dem oberen und unteren Quartil: IQR = Q3 − Q1.'
  },
  {
    id: 'cf-10',
    type: 'code_fill',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Vervollständige die Standard-Boxplot-Regel für obere Ausreißer:',
    question: 'Welcher Faktor gehört in die Lücke?',
    codeBefore: 'Obere Grenze = Q3 + ',
    codeAfter: ' × IQR',
    options: ['1,5', '2,0', '0,5', '3,0'],
    correct: 0,
    explanation: 'Die Standard-Regel nutzt immer den Faktor 1,5: Q1 − 1,5·IQR (unten) und Q3 + 1,5·IQR (oben).'
  },

  /* ==================== 9. BLITZ-SWIPE: RICHTIG ODER FALSCH (14) ==================== */
  {
    id: 'tf-1',
    type: 'tf',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Blitz-Check · Python Casting',
    question: 'int(9.9) rundet in Python automatisch auf 10 auf.',
    correctBool: false,
    explanation: 'Falsch! int() schneidet Nachkommastellen gnadenlos ab → int(9.9) ergibt 9.'
  },
  {
    id: 'tf-2',
    type: 'tf',
    topic: 'stats',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Blitz-Check · Lagemaße',
    question: 'Der Median ist robuster gegenüber extremen Ausreißern als der Mittelwert (Mean).',
    correctBool: true,
    explanation: 'Richtig! Ein Ausreißer zieht den Mean stark mit, während der mittlere Wert (Median) kaum reagiert.'
  },
  {
    id: 'tf-3',
    type: 'tf',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Blitz-Check · Bedingte Wahrscheinlichkeit',
    question: 'P(A | B) und P(B | A) sind immer genau gleich groß.',
    correctBool: false,
    explanation: 'Falsch! Sie haben verschiedene Nenner: P(Kuchen | Kaffee) = 50 %, aber P(Kaffee | Kuchen) = 75 %.'
  },
  {
    id: 'tf-4',
    type: 'tf',
    topic: 'stats',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Blitz-Check · Stichproben',
    question: 'Wenn eine Convenience-Stichprobe sehr groß ist (z. B. 10.000 Personen), ist sie automatisch unverzerrt.',
    correctBool: false,
    explanation: 'Falsch! Auch eine riesige verzerrte Stichprobe kann systematisch ganze Gruppen übersehen und täuschen.'
  },
  {
    id: 'tf-5',
    type: 'tf',
    topic: 'python',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Blitz-Check · Datenstrukturen',
    question: 'Auf das erste Element eines Python-Sets kann man einfach mit s[0] zugreifen.',
    correctBool: false,
    explanation: 'Falsch! Sets sind ungeordnet – s[0] wirft einen TypeError.'
  },
  {
    id: 'tf-6',
    type: 'tf',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Blitz-Check · ECDF',
    question: 'Die empirische Verteilungsfunktion (ECDF) fällt niemals ab — sie steigt nur von 0 auf 1.',
    correctBool: true,
    explanation: 'Richtig! Da sie kumulierte Anteile ≤ t zählt, kann sie nach rechts niemals kleiner werden.'
  },
  {
    id: 'tf-7',
    type: 'tf',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Blitz-Check · Pandas Web-Import',
    question: 'pd.read_html(url) liefert eine Liste von DataFrames zurück.',
    correctBool: true,
    explanation: 'Richtig! Webseiten haben oft mehrere Tabellen – deshalb greift man mit tables[0], tables[1] usw. zu.'
  },
  {
    id: 'tf-8',
    type: 'tf',
    topic: 'cond',
    easy: true,
    image: './assets/rain-window.jpg',
    scenario: 'Blitz-Check · Kausalität',
    question: 'Wenn zwei Ereignisse statistisch abhängig sind, beweist das automatisch Ursache und Wirkung (Kausalität).',
    correctBool: false,
    explanation: 'Falsch! Abhängigkeit heißt nur, dass sie gemeinsam auftreten – nicht, dass das eine das andere verursacht.'
  },
  {
    id: 'tf-9',
    type: 'tf',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Blitz-Check · Münzwurf',
    question: 'Wenn eine faire Münze viermal hintereinander Kopf gezeigt hat, ist beim 5. Wurf Zahl wahrscheinlicher.',
    correctBool: false,
    explanation: 'Falsch! Eine faire Münze hat kein Gedächtnis – die Chance bleibt bei jedem einzelnen Wurf genau 50 %.'
  },
  {
    id: 'tf-10',
    type: 'tf',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Blitz-Check · Ausreißer',
    question: 'Ein potenzieller Ausreißer im Boxplot ist immer ein Messfehler und sollte sofort gelöscht werden.',
    correctBool: false,
    explanation: 'Falsch! Ein Ausreißer ist ein Anlass zum Nachschauen, kann aber ein völlig echter, wichtiger Wert sein.'
  },
  {
    id: 'tf-11',
    type: 'tf',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Blitz-Check · NumPy',
    question: 'Bei einem 2D-NumPy-Array nennt .shape immer zuerst die Anzahl der Zeilen und dann die Spalten.',
    correctBool: true,
    explanation: 'Richtig! Immer erst axis 0 (Zeilen), dann axis 1 (Spalten).'
  },
  {
    id: 'tf-12',
    type: 'tf',
    topic: 'python',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Blitz-Check · Funktionen',
    question: 'Eine Python-Funktion ohne return-Anweisung gibt automatisch None zurück.',
    correctBool: true,
    explanation: 'Richtig! Selbst wenn sie etwas mit print() ausgibt, ist der Rückgabewert ohne return immer None.'
  },
  {
    id: 'tf-13',
    type: 'tf',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Blitz-Check · Pandas drop()',
    question: "Der Aufruf df.drop('tip', axis=1) ohne Neuzuweisung verändert df dauerhaft.",
    correctBool: false,
    explanation: "Falsch! Standardmäßig gibt drop() eine Kopie zurück – für eine dauerhafte Änderung brauchst du df = df.drop('tip', axis=1)."
  },
  {
    id: 'tf-14',
    type: 'tf',
    topic: 'prob',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Blitz-Check · Murmeln ziehen',
    question: 'Beim Ziehen OHNE Zurücklegen sind der erste und der zweite Zug voneinander abhängig.',
    correctBool: true,
    explanation: 'Richtig! Weil eine Murmel fehlt, ändern sich die Wahrscheinlichkeiten für den zweiten Zug.'
  },

  /* ==================== 10. LÜCKEN-ABDECKUNG AUS ALLEN 12 NOTEBOOKS + LECTURE 07 (12 MC) ==================== */
  {
    id: 'stats-17',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'In der Statistik unterscheidet man zwischen griechischen Symbolen wie μ (für alle) und lateinischen wie x̄ (für deine Stichprobe).',
    question: 'Wie heißen diese beiden Größen in Lecture 07?',
    options: [
      'μ = Parameter (Grundgesamtheit), x̄ = Statistik (Stichprobe)',
      'μ = Statistik (Stichprobe), x̄ = Parameter (Grundgesamtheit)',
      'Beides sind Ausreißer',
      'μ ist der Modus, x̄ ist der Median'
    ],
    correct: 0,
    explanation: 'Merkhilfe am Anfangsbuchstaben: Population → Parameter (μ, σ²); Sample → Statistik (x̄, s²).'
  },
  {
    id: 'stats-18',
    topic: 'stats',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Du fasst erst deine beobachteten 142 Länder zusammen, und ziehst danach Schlüsse auf eine größere Grundgesamtheit.',
    question: 'Was unterscheidet deskriptive von induktiver (inferential) Statistik?',
    options: [
      'Deskriptiv beschreibt vorliegende Daten; Inferential schließt von einer Stichprobe auf die Grundgesamtheit.',
      'Deskriptiv nutzt nur Diagramme, Inferential nur Python.',
      'Inferential berechnet nur den Modus.',
      'Beide Begriffe bedeuten dasselbe.'
    ],
    correct: 0,
    explanation: 'Descriptive statistics = Daten organisieren & zusammenfassen; Inferential statistics = von der Stichprobe auf die größere Population schließen.'
  },
  {
    id: 'stats-19',
    topic: 'stats',
    easy: true,
    image: './assets/rain-window.jpg',
    scenario: 'Beim IT-Helpdesk möchtest du sicherstellen, dass sowohl Web-Tickets als auch E-Mail-Tickets fair in deiner Stichprobe vertreten sind.',
    question: 'Welches Stichprobenverfahren zieht zufällig innerhalb jeder einzelnen Gruppe (Schicht)?',
    options: [
      'Geschichtete Stichprobe (Stratified Sampling)',
      'Gelegenheitsstichprobe (Convenience Sampling)',
      'Vollerhebung',
      'Feature Engineering'
    ],
    correct: 0,
    explanation: 'Beim Stratified Sampling teilst du erst in relevante Gruppen (z. B. Kanäle oder Schichten) und ziehst dann innerhalb jeder Gruppe zufällig.'
  },
  {
    id: 'stats-20',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'In einer Prüfung erreichst du das 90. Perzentil (P90).',
    question: 'Was bedeutet das 90. Perzentil laut Lecture 07 wirklich?',
    options: [
      'Mindestens 90 % der Teilnehmenden liegen auf oder unter deinem Wert (es heißt NICHT automatisch 90 % richtige Punkte!).',
      'Du hast garantiert genau 90 von 100 Punkten erreicht.',
      'Nur 10 % der Aufgaben waren schwer.',
      'Dein Wert ist genau der Durchschnitt.'
    ],
    correct: 0,
    explanation: 'Ein Perzentil gibt deine Position in den sortierten Daten an – P90 bedeutet „besser/gleich als 90 % der Gruppe“, nicht „90 % Punktzahl“!'
  },
  {
    id: 'stats-21',
    topic: 'stats',
    easy: false,
    image: './assets/study-books.jpg',
    scenario: 'In Lecture 07 taucht bei der Stichprobenvarianz die Abkürzung „i.i.d.“ auf.',
    question: 'Wofür steht i.i.d. bei Beobachtungen?',
    options: [
      'Unabhängig und identisch verteilt (Independent and Identically Distributed)',
      'Immer in Datenframes (In Internal DataFrames)',
      'Intervall- und Index-Daten',
      'Identische interne Duplikate'
    ],
    correct: 0,
    explanation: 'i.i.d. heißt: Jede Beobachtung ist unabhängig von den anderen und stammt aus derselben zugrunde liegenden Verteilung.'
  },
  {
    id: 'stats-22',
    topic: 'stats',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Die 12 Helpdesk-Antwortzeiten reichen von mindestens 2 Minuten bis maximal 25 Minuten.',
    question: 'Wie groß ist die Spannweite (Range) — und was ist ihr Nachteil?',
    options: [
      '23 Minuten (25 − 2); sie hängt ausschließlich von den zwei Extremwerten ab.',
      '27 Minuten (25 + 2); sie ignoriert alle Ausreißer.',
      '5 Minuten; sie zeigt immer die Mitte.',
      '12 Minuten; sie entspricht der Anzahl der Tickets.'
    ],
    correct: 0,
    explanation: 'Range = max − min = 23 min. Weil sie nur Minimum und Maximum nutzt, reagiert sie extrem stark auf einzelne Ausreißer.'
  },
  {
    id: 'py-15',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Du hast my_list = [7, 12, 5, 12] und rufst Methoden darauf auf.',
    question: 'Welche dieser Listen-Methoden ist NICHT-verändernd (non-mutating)?',
    options: ['my_list.count(12) — zählt nur, ändert die Liste nicht', 'my_list.sort()', 'my_list.reverse()', 'my_list.remove(12)'],
    correct: 0,
    explanation: 'count() und index() lesen nur aus (non-mutating). sort(), reverse(), remove(), append() und extend() verändern die Liste direkt (mutating).'
  },
  {
    id: 'py-16',
    topic: 'python',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Du willst prüfen, ob „Navid“ und „navid“ derselbe Name sind (Groß-/Kleinschreibung ignorieren).',
    question: 'Welcher Ausdruck aus Notebook 02 ergibt True?',
    options: ['name1.upper() == name2.upper()', 'name1 = name2', 'name1 + name2', 'int(name1) == int(name2)'],
    correct: 0,
    explanation: 'Mit .upper() (oder .lower()) bringst du beide Strings zuerst auf dieselbe Schreibweise und vergleichst dann mit ==.'
  },
  {
    id: 'py-17',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du willst zählen, wie viele Wörter in einem Text vorkommen, und nutzt word_count += 1.',
    question: 'Wofür ist word_count += 1 die Kurzschreibweise?',
    options: ['word_count = word_count + 1', 'word_count == 1', 'word_count = 1', 'word_count = word_count * 1'],
    correct: 0,
    explanation: '+= ist ein Shorthand-Operator (ebenso -=, *=, /=): Er addiert 1 zum aktuellen Wert und speichert das Ergebnis wieder in der Variable.'
  },
  {
    id: 'py-18',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du hast eine verschachtelte Schleife (Nested Loop):',
    question: 'Wie viele Sterne (*) werden insgesamt gedruckt?',
    visual: { type: 'code', code: 'for i in range(3):\n    for j in range(2):\n        print("*", end=" ")' },
    options: ['6 Sterne (3 × 2)', '5 Sterne (3 + 2)', '3 Sterne', '2 Sterne'],
    correct: 0,
    explanation: 'Die äußere Schleife läuft 3×, und bei JEDEM Durchlauf läuft die innere Schleife 2× → 3 × 2 = 6 Sterne!'
  },
  {
    id: 'pandas-15',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du hast die durchschnittliche Rechnung pro Gruppengröße (size = 1, 2, 3, 4, 5, 6) berechnet und willst den Verlauf als Linie zeigen.',
    question: 'Welcher Pandas-Plot-Befehl zeichnet ein Liniendiagramm?',
    options: ["avg_bill_by_size.plot(kind='line', marker='o')", "avg_bill_by_size.plot(kind='bar')", 'plt.hist(avg_bill_by_size)', 'sns.countplot(avg_bill_by_size)'],
    correct: 0,
    explanation: "Mit .plot(kind='line') zeichnest du eine Verlaufslinie (z. B. über Gruppengröße oder Zeit), mit kind='bar' ein Balkendiagramm."
  },
  {
    id: 'pandas-16',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du hast eine neue Spalte berechnet und willst deinen fertigen DataFrame df als CSV-Datei speichern.',
    question: 'Welche Methode speichert df als Datei auf der Festplatte?',
    options: ["df.to_csv('tips_updated.csv')", "pd.read_csv('tips_updated.csv')", "df.save('tips_updated.csv')", "df.export('tips_updated.csv')"],
    correct: 0,
    explanation: 'Merksatz: read_csv() liest ein, to_csv() speichert aus (genauso wie read_html() und to_html()).'
  },

  /* ==================== 11. NEUER FRAGENTYP: ZAHLEN-REGLER / SCHÄTZEN (10 SLIDER) ==================== */
  {
    id: 'sl-1',
    type: 'slider',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Du wirfst drei faire Münzen gleichzeitig. Alle 8 Kombinationen sind gleich wahrscheinlich.',
    question: 'Zieh den Regler auf die Wahrscheinlichkeit (in %) für 3× Kopf:',
    min: 0,
    max: 50,
    step: 0.5,
    start: 25,
    answer: 12.5,
    tolerance: 0.5,
    unit: ' %',
    explanation: '1/2 × 1/2 × 1/2 = 1/8 = genau 12,5 %!'
  },
  {
    id: 'sl-2',
    type: 'slider',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Du wirfst drei faire Münzen. Die Chance auf gar keinen Kopf (3× Zahl) ist 12,5 %.',
    question: 'Stell die Wahrscheinlichkeit (in %) für MINDESTENS einmal Kopf ein:',
    min: 50,
    max: 100,
    step: 0.5,
    start: 70,
    answer: 87.5,
    tolerance: 0.5,
    unit: ' %',
    explanation: 'Gegenereignis: 100 % − 12,5 % = 87,5 % (= 7/8).'
  },
  {
    id: 'sl-3',
    type: 'slider',
    topic: 'prob',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du wirfst zwei unterscheidbare faire sechsseitige Würfel gleichzeitig.',
    question: 'Wie viele verschiedene geordnete Würfel-Paare gibt es insgesamt?',
    min: 6,
    max: 60,
    step: 1,
    start: 20,
    answer: 36,
    tolerance: 0,
    unit: ' Paare',
    explanation: '6 Möglichkeiten für Würfel 1 × 6 Möglichkeiten für Würfel 2 = 36 Paare.'
  },
  {
    id: 'sl-4',
    type: 'slider',
    topic: 'cond',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Im Café trinken 60 Gäste Kaffee; genau 30 davon essen zusätzlich Kuchen.',
    question: 'Stell P(Kuchen | Kaffee) in Prozent ein:',
    min: 0,
    max: 100,
    step: 5,
    start: 30,
    answer: 50,
    tolerance: 0,
    unit: ' %',
    explanation: '30 von den 60 Kaffee-Gästen nehmen Kuchen → 30 / 60 = 50 %.'
  },
  {
    id: 'sl-5',
    type: 'slider',
    topic: 'stats',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Fünf sortierte Antwortzeiten am Helpdesk: 2, 4, 5, 6 und 25 Minuten.',
    question: 'Zieh den Regler genau auf den Median:',
    min: 1,
    max: 25,
    step: 1,
    start: 10,
    answer: 5,
    tolerance: 0,
    unit: ' Min.',
    explanation: 'Bei fünf sortierten Werten ist exakt der 3. Wert der Median → 5 Minuten (der Ausreißer 25 ändert nichts).'
  },
  {
    id: 'sl-6',
    type: 'slider',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'In einem Boxplot reicht die Box von Q1 bis Q3.',
    question: 'Wie viel Prozent aller sortierten Daten liegen innerhalb dieser Box?',
    min: 10,
    max: 90,
    step: 5,
    start: 30,
    answer: 50,
    tolerance: 0,
    unit: ' %',
    explanation: 'Q1 = 25 % und Q3 = 75 % → dazwischen liegen immer genau 75 % − 25 % = 50 % der Daten.'
  },
  {
    id: 'sl-7',
    type: 'slider',
    topic: 'stats',
    easy: false,
    image: './assets/atlas-globe.jpg',
    scenario: 'Ein Datensatz hat Q1 = 10, Q3 = 20 (also IQR = 10).',
    question: 'Stell die obere Boxplot-Ausreißergrenze (Q3 + 1,5 × IQR) ein:',
    min: 20,
    max: 50,
    step: 1,
    start: 28,
    answer: 35,
    tolerance: 0,
    unit: '',
    explanation: '20 + 1,5 × 10 = 20 + 15 = 35!'
  },
  {
    id: 'sl-8',
    type: 'slider',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Von 12 Helpdesk-Tickets wurden 7 innerhalb von höchstens 5 Minuten beantwortet.',
    question: 'Schätze die ECDF F(5) = 7/12 in Prozent (±2 % Toleranz):',
    min: 10,
    max: 100,
    step: 1,
    start: 40,
    answer: 58,
    tolerance: 2,
    unit: ' %',
    explanation: '7 geteilt durch 12 sind 0,5833 → rund 58 % der Tickets dauerten ≤ 5 Minuten.'
  },
  {
    id: 'sl-9',
    type: 'slider',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'In Python wandelst du eine Kommazahl explizit per int(9.9) um.',
    question: 'Welchen exakten Zahlenwert liefert int(9.9)?',
    min: 5,
    max: 12,
    step: 1,
    start: 10,
    answer: 9,
    tolerance: 0,
    unit: '',
    explanation: 'int() rundet nicht, sondern schneidet alles hinter dem Dezimalpunkt einfach ab → 9!'
  },
  {
    id: 'sl-10',
    type: 'slider',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Der Modulo-Operator % gibt den Divisionsrest zurück.',
    question: 'Stell das Ergebnis von 14 % 4 ein:',
    min: 0,
    max: 6,
    step: 1,
    start: 3,
    answer: 2,
    tolerance: 0,
    unit: '',
    explanation: '4 passt dreimal in 14 (= 12), übrig bleibt Rest 2 → 14 % 4 == 2.'
  },

  /* ==================== 12. NEUER FRAGENTYP: PAARE ZUORDNEN (8 MATCH) ==================== */
  {
    id: 'ma-1',
    type: 'match',
    topic: 'stats',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Tippe erst links einen Begriff an, dann rechts das passende Beispiel:',
    question: 'Ordne die 4 Skalenniveaus richtig zu',
    pairs: [
      ['Nominal', 'Kontinent (Europa, Asien)'],
      ['Ordinal', 'Zufriedenheit (niedrig / hoch)'],
      ['Intervall', 'Temperatur in °C'],
      ['Verhältnis (Ratio)', 'Antwortzeit in Minuten']
    ],
    explanation: 'Nominal = nur Kategorien, Ordinal = Rangfolge, Intervall = Abstände ohne 0-Punkt, Ratio = echter Nullpunkt.'
  },
  {
    id: 'ma-2',
    type: 'match',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Verbinde jeden Diagrammtyp mit seinem besten Einsatzzweck:',
    question: 'Welcher Plot gehört wozu?',
    pairs: [
      ['Scatterplot', 'Zusammenhang 2 Zahlen'],
      ['Histogramm', 'Verteilung 1 Zahl (Bins)'],
      ['Boxplot', 'Streuung & Ausreißer'],
      ['Countplot', 'Kategorien zählen']
    ],
    explanation: 'Scatter (2 Zahlen), Histogramm (1 Zahl in Bins), Boxplot (Quartile & Ausreißer), Countplot (Häufigkeit je Kategorie).'
  },
  {
    id: 'ma-3',
    type: 'match',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Verbinde jede Python-Datenstruktur mit ihrer Kern-Eigenschaft:',
    question: 'Datenstrukturen richtig zuordnen',
    pairs: [
      ['list [1, 2]', 'geordnet & veränderbar'],
      ['tuple (1, 2)', 'unveränderlich (immutable)'],
      ['set {1, 2}', 'keine Duplikate, kein s[0]'],
      ['dict {"a": 1}', 'Key → Value Zuordnung']
    ],
    explanation: 'Listen sind flexibel, Tupel schreibgeschützt, Sets entfernen Duplikate, Dictionaries verknüpfen eindeutige Keys mit Values.'
  },
  {
    id: 'ma-4',
    type: 'match',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Verbinde jeden Pandas-Befehl mit dem, was er anzeigt oder tut:',
    question: 'Pandas-Befehle im Schnellcheck',
    pairs: [
      ['df.head()', 'Erste 5 Zeilen'],
      ['df.info()', 'Typen & Non-Nulls'],
      ['df.describe()', 'Mean, Std & Quartile'],
      ['df.loc["NY"]', 'Zeile per Index-Label']
    ],
    explanation: 'Diese vier Befehle gehören zu jedem ersten Blick in einen neuen DataFrame!'
  },
  {
    id: 'ma-5',
    type: 'match',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Ordne jedem Wahrscheinlichkeits-Begriff die richtige Formel oder das Symbol zu:',
    question: 'Grundregeln verbinden',
    pairs: [
      ['Ergebnismenge', 'Ω = {1, 2, 3, 4, 5, 6}'],
      ['Gegenereignis', '1 − P(A)'],
      ['Unabhängig', 'P(A) × P(B)'],
      ['Bedingt P(A|B)', 'P(A und B) / P(B)']
    ],
    explanation: 'Das sind die vier Grundbausteine fast jeder DuW-Wahrscheinlichkeitsaufgabe.'
  },
  {
    id: 'ma-6',
    type: 'match',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Verbinde jedes statistische Maß mit seiner wichtigsten Eigenschaft:',
    question: 'Lagemaße & Streuung zuordnen',
    pairs: [
      ['Mean (x̄)', 'Empfindlich bei Ausreißern'],
      ['Median', 'Robust in der Mitte'],
      ['Modus', 'Auch für Kategorien'],
      ['IQR', 'Q3 − Q1 (mittlere 50 %)']
    ],
    explanation: 'Mean zieht bei Ausreißern mit, Median bleibt stabil, Modus klappt auch bei Wochentagen, IQR misst die Box-Breite.'
  },
  {
    id: 'ma-7',
    type: 'match',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Verbinde jeden Python-Operator mit seiner genauen Bedeutung:',
    question: 'Python-Operatoren zuordnen',
    pairs: [
      ['**', 'Potenz (z. B. 2**3 = 8)'],
      ['%', 'Rest (Modulo)'],
      ['!=', 'ungleich'],
      ['+=', 'hochzählen & speichern']
    ],
    explanation: '** potenziert, % liefert den Rest, != prüft auf Ungleichheit, += ist die Kurzform für x = x + ...'
  },
  {
    id: 'ma-8',
    type: 'match',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Für eine 3×3-NumPy-Matrix arr: Verbinde Code und Bedeutung:',
    question: 'NumPy-Ausdrücke zuordnen',
    pairs: [
      ['arr.shape', '(3, 3) — Zeilen & Spalten'],
      ['arr[:, 1]', 'Ganze mittlere Spalte'],
      ['arr[0, :]', 'Ganze oberste Zeile'],
      ['arr ** 2', 'Jedes Element quadrieren']
    ],
    explanation: 'Immer erst Zeile, dann Spalte – und Rechenoperationen laufen bei NumPy automatisch elementweise.'
  },

  /* ==================== 13. NEUER FRAGENTYP: REIHENFOLGE SORTIEREN (8 ORDER) ==================== */
  {
    id: 'or-1',
    type: 'order',
    topic: 'stats',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Tippe die 4 Skalenniveaus in der richtigen Reihenfolge an (von einfach → reichhaltig):',
    question: 'Bringe die Skalenniveaus in die richtige Reihenfolge',
    items: ['Nominal (nur Kategorien)', 'Ordinal (Rangfolge)', 'Intervall (Abstände, °C)', 'Verhältnis / Ratio (echter 0-Punkt)'],
    explanation: 'Jede Stufe baut auf der vorigen auf: Nominal → Ordinal → Intervall → Verhältnis (Ratio).'
  },
  {
    id: 'or-2',
    type: 'order',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Tippe die Operatoren von HÖCHSTER Priorität (1) zu NIEDRIGSTER Priorität (4) an:',
    question: 'Operator-Rangfolge beim Rechnen',
    items: ['Klammern ()', 'Potenz **', 'Multiplikation / Division * /', 'Addition / Subtraktion + −'],
    explanation: 'Genau wie in Mathe: erst Klammern, dann Potenzen, dann Punkt- vor Strichrechnung.'
  },
  {
    id: 'or-3',
    type: 'order',
    topic: 'python',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Tippe die Booleschen Operatoren von HÖCHSTER (1) zu NIEDRIGSTER (4) Priorität an:',
    question: 'Reihenfolge in der Booleschen Logik',
    items: ['Vergleiche (==, <, in)', 'not', 'and', 'or'],
    explanation: 'Vergleiche zuerst, dann not, dann and, ganz am Schluss or – deshalb gilt: True and False or True == True!'
  },
  {
    id: 'or-4',
    type: 'order',
    topic: 'numpy',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Tippe die 3 Python-Modul-Ebenen von Stufe 1 (sofort da) bis Stufe 3 (erst installieren) an:',
    question: 'Die 3 Ebenen von Python-Paketen',
    items: ['Built-in ohne Import (print, max)', 'Standard-Library mit Import (random, os)', '3rd-Party installieren & importieren (numpy, pandas)'],
    explanation: 'Built-ins sind immer da, Standard-Module liegen bei Python bei, Drittanbieter-Pakete wie NumPy/Pandas installiert man extra.'
  },
  {
    id: 'or-5',
    type: 'order',
    topic: 'python',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Bringe die 4 Zeilen zum Finden des Maximums einer Liste x in die richtige Reihenfolge:',
    question: 'Maximum-Algorithmus zusammensetzen',
    items: ['max_val = 0', 'for element in x:', '    if max_val < element:', '        max_val = element'],
    explanation: 'Erst Startwert setzen, dann über die Liste loopen, vergleichen und bei größerem Wert aktualisieren.'
  },
  {
    id: 'or-6',
    type: 'order',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Tippe die Schritte zum Bestimmen von Ausreißern per Boxplot in der richtigen Reihenfolge an:',
    question: 'So findest du potenzielle Ausreißer',
    items: ['Q1 (25 %) und Q3 (75 %) ablesen', 'IQR = Q3 − Q1 berechnen', 'Grenzen Q1 − 1,5·IQR und Q3 + 1,5·IQR bilden', 'Werte außerhalb zuerst inhaltlich prüfen'],
    explanation: 'Erst Quartile → dann IQR → dann die 1,5·IQR-Grenzen → und auffällige Werte immer erst untersuchen, nicht blind löschen!'
  },
  {
    id: 'or-7',
    type: 'order',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Tippe die 3 Schritte an, um eine CSV-Datei in Pandas pro Tag auszuwerten:',
    question: 'Typischer Pandas-Workflow',
    items: ['import pandas as pd', "df = pd.read_csv('tips.csv')", "df.groupby('day')['total_bill'].mean()"],
    explanation: 'Erst Pandas importieren, dann CSV in einen DataFrame laden, dann mit groupby() auswerten.'
  },
  {
    id: 'or-8',
    type: 'order',
    topic: 'cond',
    easy: false,
    image: './assets/rain-window.jpg',
    scenario: 'Tippe die Schritte an, um P(A | B) aus einer Kontingenztabelle abzulesen:',
    question: 'Bedingte Wahrscheinlichkeit aus einer Tabelle',
    items: ['Bedingung B nach dem Strich „|“ identifizieren', 'Randsumme der Gruppe B als Nenner ablesen', 'Schnittmenge „A und B“ als Zähler ablesen', 'Zähler durch Nenner teilen'],
    explanation: 'Immer zuerst prüfen, was nach dem Strich steht – das bestimmt deinen Nenner!'
  },

  /* ==================== 14. NEUER FRAGENTYP: KONTINGENZTABELLE ANTIPPEN (6 TABLE_TAP) ==================== */
  {
    id: 'tt-1',
    type: 'table_tap',
    topic: 'cond',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Tippe direkt die passende Zahl in der Café-Kontingenztabelle an:',
    question: 'Welche Zelle ist die Schnittmenge „Kaffee UND Kuchen“?',
    headers: ['', 'Kaffee', 'Kein Kaffee', 'Summe'],
    rows: [
      ['Kuchen', '30', '10', '40'],
      ['Kein Kuchen', '30', '30', '60'],
      ['Summe', '60', '40', '100']
    ],
    targetCells: ['0-1'],
    explanation: 'Zeile „Kuchen“ und Spalte „Kaffee“ treffen sich oben links bei 30!'
  },
  {
    id: 'tt-2',
    type: 'table_tap',
    topic: 'cond',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du möchtest P(Kuchen | Kaffee) berechnen.',
    question: 'Tippe die Zelle an, die im NENNER (unten im Bruch) steht:',
    headers: ['', 'Kaffee', 'Kein Kaffee', 'Summe'],
    rows: [
      ['Kuchen', '30', '10', '40'],
      ['Kein Kuchen', '30', '30', '60'],
      ['Summe', '60', '40', '100']
    ],
    targetCells: ['2-1'],
    explanation: 'Die Bedingung „gegeben Kaffee“ schränkt auf alle 60 Kaffee-Gäste ein → Spaltensumme 60!'
  },
  {
    id: 'tt-3',
    type: 'table_tap',
    topic: 'cond',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Jetzt drehen wir es um: Du möchtest P(Kaffee | Kuchen) berechnen.',
    question: 'Tippe die Zelle an, die jetzt im NENNER steht:',
    headers: ['', 'Kaffee', 'Kein Kaffee', 'Summe'],
    rows: [
      ['Kuchen', '30', '10', '40'],
      ['Kein Kuchen', '30', '30', '60'],
      ['Summe', '60', '40', '100']
    ],
    targetCells: ['0-3'],
    explanation: 'Gegeben „Kuchen“ zählen nur die 40 Kuchen-Gäste → Zeilensumme 40!'
  },
  {
    id: 'tt-4',
    type: 'table_tap',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: '100 handgeschriebene Ziffern (Notebook 11 vereinfacht):',
    question: 'Tippe die Anzahl der Bilder an, die KEINE 8 sind UND KEINE hohe Tinte haben:',
    headers: ['', 'Hohe Tinte', 'Wenig Tinte', 'Summe'],
    rows: [
      ['Ziffer 8', '6', '4', '10'],
      ['Nicht 8', '36', '54', '90'],
      ['Summe', '42', '58', '100']
    ],
    targetCells: ['1-2'],
    explanation: 'Zeile „Nicht 8“ und Spalte „Wenig Tinte“ treffen sich bei 54.'
  },
  {
    id: 'tt-5',
    type: 'table_tap',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
    scenario: 'Nochmal unsere 100 handgeschriebenen Ziffern:',
    question: 'Tippe die Zelle an, die den Nenner für P(Ziffer 8 | Hohe Tinte) bildet:',
    headers: ['', 'Hohe Tinte', 'Wenig Tinte', 'Summe'],
    rows: [
      ['Ziffer 8', '6', '4', '10'],
      ['Nicht 8', '36', '54', '90'],
      ['Summe', '42', '58', '100']
    ],
    targetCells: ['2-1'],
    explanation: 'Gegeben „Hohe Tinte“ schauen wir nur auf die 42 Bilder mit hoher Tinte (P = 6/42 ≈ 14,3 %)!'
  },
  {
    id: 'tt-6',
    type: 'table_tap',
    topic: 'cond',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'In einer Kontingenztabelle stehen die Gesamtzahlen am Rand.',
    question: 'Tippe BEIDE Zeilen-Randhäufigkeiten (für Kuchen und Kein Kuchen) an:',
    headers: ['', 'Kaffee', 'Kein Kaffee', 'Summe'],
    rows: [
      ['Kuchen', '30', '10', '40'],
      ['Kein Kuchen', '30', '30', '60'],
      ['Summe', '60', '40', '100']
    ],
    targetCells: ['0-3', '1-3'],
    explanation: '40 (Kuchen gesamt) und 60 (Kein Kuchen gesamt) sind die Randhäufigkeiten der beiden Zeilen (zusammen 100).'
  },

  /* ==================== 15. NOCH 6 CODE- & FORMEL-LÜCKEN (CODE_FILL) ==================== */
  {
    id: 'cf-11',
    type: 'code_fill',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
    scenario: 'Du möchtest prüfen, ob 13 NICHT in deiner Liste list_of_numbers vorkommt:',
    question: 'Welche zwei Wörter gehören in die Lücke?',
    codeBefore: 'if 13 ',
    codeAfter: ' list_of_numbers:',
    options: ['not in', 'no in', '!= in', 'outside'],
    correct: 0,
    explanation: 'In Python prüft man Mitgliedschaft super lesbar mit „in“ oder „not in“.'
  },
  {
    id: 'cf-12',
    type: 'code_fill',
    topic: 'python',
    easy: true,
    image: './assets/study-books.jpg',
    scenario: 'Du willst 2 hoch 3 (also 8) in Python berechnen:',
    question: 'Welcher Operator gehört in die Lücke?',
    codeBefore: 'ergebnis = 2 ',
    codeAfter: ' 3  # ergibt 8',
    options: ['**', '^', '*', '//'],
    correct: 0,
    explanation: 'In Python ist der Potenz-Operator ein doppelter Stern „**“ (nicht „^“!).'
  },
  {
    id: 'cf-13',
    type: 'code_fill',
    topic: 'numpy',
    easy: true,
    image: './assets/grid-tiles.jpg',
    scenario: 'Du willst aus einer 2D-NumPy-Matrix arr die GESAMTE zweite Spalte (Index 1) holen:',
    question: 'Was steht vor dem Komma?',
    codeBefore: 'spalte = arr[',
    codeAfter: ', 1]',
    options: [':', '0', 'all', '*'],
    correct: 0,
    explanation: 'Ein Doppelpunkt „:“ allein bedeutet in NumPy „alle Elemente entlang dieser Achse“.'
  },
  {
    id: 'cf-14',
    type: 'code_fill',
    topic: 'pandas',
    easy: true,
    image: './assets/cafe.jpg',
    scenario: 'Du möchtest eine CSV-Datei in einen DataFrame einlesen:',
    question: 'Welche Funktion von pd fehlt hier?',
    codeBefore: 'df = pd.',
    codeAfter: "('tips.csv')",
    options: ['read_csv', 'open_csv', 'load_csv', 'to_csv'],
    correct: 0,
    explanation: 'pd.read_csv() liest eine CSV-Datei als DataFrame ein (to_csv() speichert sie dagegen ab).'
  },
  {
    id: 'cf-15',
    type: 'code_fill',
    topic: 'stats',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Du willst den häufigsten Wochentag (Modus) in Pandas auslesen:',
    question: 'Welche Methode gehört in die Lücke?',
    codeBefore: "df['day'].",
    codeAfter: '()[0]',
    options: ['mode', 'mean', 'median', 'top'],
    correct: 0,
    explanation: "df['day'].mode()[0] liefert den häufigsten Wert (Modus) – auch für Text-Kategorien!"
  },
  {
    id: 'cf-16',
    type: 'code_fill',
    topic: 'prob',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Vervollständige die Additionsregel, damit die Schnittmenge nicht doppelt gezählt wird:',
    question: 'Welches Rechenzeichen steht vor P(A und B)?',
    codeBefore: 'P(A oder B) = P(A) + P(B) ',
    codeAfter: ' P(A und B)',
    options: ['−', '+', '×', '÷'],
    correct: 0,
    explanation: 'Die gemeinsamen Fälle (A und B) werden einmal abgezogen, sonst wären sie doppelt gezählt.'
  },

  /* ==================== 16. NOTEBOOK 12: DISKRETE & STETIGE VERTEILUNGEN (18 KARTEN) ==================== */
  {
    id: 'dist-1',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Bei den Arztbesuchen (Notebook 12) gilt P(X = 0) = 0,31 und die kumulative Verteilung F(2) = 0,64.',
    question: 'Warum ist F(2) immer mindestens so groß wie P(X = 0)?',
    options: [
      'Weil F(2) = P(X = 0) + P(X = 1) + P(X = 2) alle Wahrscheinlichkeiten bis 2 aufsummiert.',
      'Weil F(2) immer gleich 2 × P(X = 0) ist.',
      'Weil P(X = 0) immer kleiner als 0,5 sein muss.',
      'Weil F(2) nur die Ausreißer zählt.'
    ],
    correct: 0,
    explanation: 'Die CDF F(k) akkumuliert alle Wahrscheinlichkeiten von 0 bis k – deshalb gilt immer F(2) ≥ F(0) = P(X = 0).'
  },
  {
    id: 'dist-2',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Die Summe aller Balken einer diskreten Wahrscheinlichkeitsfunktion (PMF) über alle möglichen Werte k:',
    question: 'Welchen Wert muss die Summe aller PMF-Werte immer ergeben?',
    options: ['Genau 1,0 (100 %)', 'Den Erwartungswert E[X]', 'Die Anzahl n der Zeilen', '0'],
    correct: 0,
    explanation: 'Da genau ein möglicher Ausgang eintreten muss, summieren sich alle Einzelwahrscheinlichkeiten einer PMF immer auf 1,0.'
  },
  {
    id: 'dist-3',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Bei den Arztbesuchen haben 64 % der Einträge höchstens 2 Besuche, also F(2) = 0,64.',
    question: 'Wie groß ist dann P(X > 2) — also MEHR als 2 Arztbesuche?',
    options: ['0,36 (1 − 0,64 = 36 %)', '0,64 (64 %)', '0,32 (32 %)', 'Kann man aus F(2) nicht berechnen'],
    correct: 0,
    explanation: 'Gegenereignis über die CDF: P(X > 2) = 1 − F(2) = 1 − 0,64 = 0,36.'
  },
  {
    id: 'dist-4',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Ein einzelner Eintrag wird geprüft: „mindestens 1 Arztbesuch“ (Erfolg, p = 0,69) oder „0 Besuche“ (Misserfolg, q = 0,31).',
    question: 'Welche Verteilung beschreibt GENAU EINEN solchen Ja/Nein-Versuch?',
    options: ['Bernoulli-Verteilung', 'Poisson-Verteilung', 'Normalverteilung', 'Stetige Gleichverteilung'],
    correct: 0,
    explanation: 'Ein einzelner Versuch mit genau zwei Ausgängen (Erfolg p / Misserfolg 1−p) heißt Bernoulli-Versuch.'
  },
  {
    id: 'dist-5',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Du ziehst 3 Einträge unabhängig MIT Zurücklegen (p bleibt jedes Mal konstant) und zählst die Erfolge.',
    question: 'Welches Modell passt zu „Anzahl Erfolge in n unabhängigen Versuchen mit konstantem p“?',
    options: ['Binomialverteilung', 'Geometrische Verteilung', 'Hypergeometrische Verteilung', 'Lorenz-Kurve'],
    correct: 0,
    explanation: 'Binomial(n, p) zählt die Erfolge bei fester Versuchsanzahl n und gleichbleibender Erfolgswahrscheinlichkeit p (mit Zurücklegen).'
  },
  {
    id: 'dist-6',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Du ziehst aus einer kleinen Urne mit 10 Kugeln 3 Kugeln OHNE Zurücklegen und zählst die grünen.',
    question: 'Warum passt hier die hypergeometrische statt der Binomialverteilung?',
    options: [
      'Weil sich die Wahrscheinlichkeit p nach jedem Zug ohne Zurücklegen verändert.',
      'Weil man nur 1 Kugel zieht.',
      'Weil die Kugeln stetig verteilt sind.',
      'Weil die Varianz gleich λ ist.'
    ],
    correct: 0,
    explanation: 'Ohne Zurücklegen ändern sich die Anteile nach jedem Zug – genau das modelliert die hypergeometrische Verteilung! (Bei n = 20.190 ist der Unterschied dagegen winzig.)'
  },
  {
    id: 'dist-7',
    topic: 'dist',
    easy: true,
    image: './assets/coins.jpg',
    scenario: 'Du wirfst so lange, bis der ALLERERSTE Erfolg eintritt (z. B. zwei Misserfolge, dann beim 3. Versuch Erfolg: q² · p).',
    question: 'Welche Verteilung zählt die Anzahl Versuche bis zum ERSTEN Erfolg?',
    options: ['Geometrische Verteilung', 'Binomialverteilung', 'Poisson-Verteilung', 'Gleichverteilung'],
    correct: 0,
    explanation: 'Die geometrische Verteilung fragt immer: „Auf welchem Versuch klappt es zum ersten Mal?“ → P(erster Erfolg bei Zug k) = q^(k−1) · p.'
  },
  {
    id: 'dist-8',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Im Notebook 12 werden echte Arztbesuche (Mean = 2,86, Varianz = 20,29) mit einem Poisson-Modell verglichen.',
    question: 'Woran siehst du sofort, dass hier „Overdispersion“ vorliegt und Poisson schlecht passt?',
    options: [
      'Die beobachtete Varianz (20,29) ist viel größer als der Mittelwert (2,86) — Poisson fordert Mean = Varianz.',
      'Der Mittelwert ist positiv.',
      'Es gibt überhaupt Einträge mit 0 Besuchen.',
      'Die Stichprobe hat über 1.000 Zeilen.'
    ],
    correct: 0,
    explanation: 'Bei Poisson sind Mittelwert und Varianz beide gleich λ. Ist die echte Varianz viel größer (hier 7× größer!), spricht man von Overdispersion.'
  },
  {
    id: 'dist-9',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Eine theoretische Wartezeit X ist stetig gleichverteilt zwischen 0 und 10 Minuten (Dichte-Höhe = 0,1).',
    question: 'Wie berechnest du die Wahrscheinlichkeit P(2 < X ≤ 7) bei dieser stetigen Verteilung?',
    options: [
      'Als Fläche unter der PDF: (7 − 2) × 0,1 = 0,50 (also F(7) − F(2)).',
      'Einfach 7 − 2 = 5.',
      'Als einzelnen Punkt P(X = 5).',
      'Als Modus der Wartezeit.'
    ],
    correct: 0,
    explanation: 'Bei stetigen Verteilungen ist jede Intervall-Wahrscheinlichkeit die Fläche unter der Dichtefunktion (PDF) — gleichwertig zu F(b) − F(a).'
  },
  {
    id: 'dist-10',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Dieselbe stetige Wartezeit X zwischen 0 und 10 Minuten:',
    question: 'Wie groß ist die Wahrscheinlichkeit für einen EINZELNEN exakten Wert wie P(X = 5,00000…)?',
    options: ['Immer exakt 0 (ein einzelner Punkt hat keine Breite/Fläche)', '0,1 (die Höhe der Dichte)', '0,5', '1/10'],
    correct: 0,
    explanation: 'Merksatz für alle stetigen Verteilungen: Eine Linie an einem einzigen Punkt hat Breite 0 → Fläche 0 → P(X = exakt c) = 0!'
  },
  {
    id: 'dist-sl-1',
    type: 'slider',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Wartezeit X gleichverteilt auf [0, 10] Minuten (Höhe der Dichte = 0,1).',
    question: 'Zieh den Regler auf P(2 < X ≤ 7) in Prozent:',
    min: 0,
    max: 100,
    step: 5,
    start: 20,
    answer: 50,
    tolerance: 0,
    unit: ' %',
    explanation: 'Breite (7 − 2 = 5) × Höhe (0,1) = 0,50 = genau 50 %!'
  },
  {
    id: 'dist-sl-2',
    type: 'slider',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Bei den Arztbesuchen aus Notebook 12 gilt F(2) = 0,64 (64 % haben höchstens 2 Besuche).',
    question: 'Stell P(X > 2) in Prozent ein:',
    min: 0,
    max: 100,
    step: 2,
    start: 50,
    answer: 36,
    tolerance: 0,
    unit: ' %',
    explanation: 'P(X > 2) = 100 % − F(2) = 100 % − 64 % = 36 %.'
  },
  {
    id: 'dist-ma-1',
    type: 'match',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Verbinde jede diskrete Verteilung mit dem, was sie beschreibt:',
    question: 'Die 4 diskreten Verteilungen zuordnen',
    pairs: [
      ['Bernoulli', 'Genau 1 Ja/Nein-Versuch'],
      ['Binomial', 'Treffer in n Zügen mit Zurücklegen'],
      ['Hypergeometrisch', 'Treffer ohne Zurücklegen'],
      ['Geometrisch', 'Züge bis zum 1. Treffer']
    ],
    explanation: 'Frage dich immer: 1 Versuch oder n? Mit oder ohne Zurücklegen? Oder warten bis zum ersten Treffer?'
  },
  {
    id: 'dist-or-1',
    type: 'order',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Bringe die Schritte von einer diskreten PMF bis zur Standardabweichung in die richtige Reihenfolge:',
    question: 'Von der PMF zur Streuung',
    items: [
      'PMF P(X = k) für alle Werte bestimmen',
      'Erwartungswert E[X] = Σ xₖ·P(X = xₖ) berechnen',
      'Abweichungen (xₖ − E[X])² mit PMF gewichten → Varianz',
      'Wurzel aus Varianz ziehen → Standardabweichung'
    ],
    explanation: 'Erst brauchst du den kompletten Erwartungswert E[X], bevor du die Abweichungen zur Varianz und SD berechnen kannst.'
  },
  {
    id: 'dist-or-2',
    type: 'order',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Wie bestimmst du bei einer stetigen Verteilung die Wahrscheinlichkeit eines Intervalls?',
    question: 'Stetige Wahrscheinlichkeit Schritt für Schritt',
    items: [
      'Dichtefunktion (PDF) des Modells kennen',
      'Intervall [a, b] statt Einzelpunkt wählen',
      'Fläche unter der PDF zwischen a und b bestimmen',
      'Alternativ direkt F(b) − F(a) über die CDF ablesen'
    ],
    explanation: 'Bei stetigen Modellen geben nur Intervalle (Flächen = F(b) − F(a)) positive Wahrscheinlichkeiten.'
  },
  {
    id: 'dist-cf-1',
    type: 'code_fill',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Du kennst die kumulative Wahrscheinlichkeit F(2) = P(X ≤ 2) und suchst P(X > 2):',
    question: 'Welche Zahl gehört in die Lücke?',
    codeBefore: 'P(X > 2) = ',
    codeAfter: ' - F(2)',
    options: ['1', '0', '2', 'n'],
    correct: 0,
    explanation: 'Da X ≤ 2 und X > 2 zusammen 100 % (= 1) ergeben, gilt immer P(X > k) = 1 − F(k).'
  },
  {
    id: 'dist-tf-1',
    type: 'tf',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Blitz-Check · Stetige Verteilungen',
    question: 'Bei einer stetigen Verteilung mit Dichtefunktion hat ein einzelner exakter Wert wie P(X = 5) immer die Wahrscheinlichkeit 0.',
    correctBool: true,
    explanation: 'Richtig! Nur Intervalle haben eine Fläche > 0; ein einzelner Punkt hat Breite 0.'
  },
  {
    id: 'dist-tf-2',
    type: 'tf',
    topic: 'dist',
    easy: true,
    image: './assets/marbles.jpg',
    scenario: 'Blitz-Check · Poisson-Verteilung',
    question: 'Bei einem Poisson-Modell sind Erwartungswert und Varianz beide gleich λ.',
    correctBool: true,
    explanation: 'Richtig! Genau deshalb erkennt man Overdispersion sofort daran, dass die echte Varianz deutlich größer als der Mittelwert ist.'
  },

  /* ==================== 17. NOTEBOOK 13: KONVERGENZ, GINI, KORRELATION & CLUSTERING (20 KARTEN) ==================== */
  {
    id: 'conv-1',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Beim Diamanten-Datensatz (53.940 Zeilen) berechnest du CV = SD / Mean = 1,01.',
    question: 'Was ist der Vorteil des Variationskoeffizienten (CV) gegenüber der normalen Standardabweichung?',
    options: [
      'CV ist einheitenlos und misst die relative Streuung im Verhältnis zum Mittelwert.',
      'CV ist immer kleiner als 0.',
      'CV funktioniert nur für nominale Kategorien.',
      'CV ignoriert den Mittelwert komplett.'
    ],
    correct: 0,
    explanation: 'Weil du SD durch Mean teilst, kürzt sich die Einheit (z. B. USD) weg – so kannst du Streuungen verschiedener Skalen direkt vergleichen.'
  },
  {
    id: 'conv-2',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Die Lorenz-Kurve der Diamantenpreise hängt deutlich unterhalb der 45°-Diagonale durch (Gini = 0,51).',
    question: 'Was bedeutet ein Gini-Koeffizient von 0 bzw. von 1?',
    options: [
      '0 = alle Werte sind völlig gleich; 1 = maximale Konzentration auf einen einzelnen Fall.',
      '0 = maximale Ungleichheit; 1 = alle Werte gleich.',
      'Gini zeigt immer nur Einkommensungleichheit.',
      'Gini ist dasselbe wie der Median.'
    ],
    correct: 0,
    explanation: 'Liegt die Lorenz-Kurve exakt auf der Diagonale, ist Gini = 0 (völlig gleich). Je tiefer sie durchhängt, desto näher rückt Gini an 1.'
  },
  {
    id: 'conv-3',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Du ziehst 250.000-mal mit Zurücklegen aus den Diamantenpreisen und verfolgst den laufenden Mittelwert.',
    question: 'Welcher Satz erklärt, warum der laufende Mittelwert sich immer enger an den wahren Erwartungswert μ annähert?',
    options: [
      'Gesetz der großen Zahlen (Law of Large Numbers, LLN)',
      'Satz von Bayes',
      'Single Linkage',
      'Overdispersion'
    ],
    correct: 0,
    explanation: 'Das Gesetz der großen Zahlen (LLN) sagt: Mit wachsender Ziehungszahl konvergiert der laufende Durchschnitt gegen den echten Erwartungswert.'
  },
  {
    id: 'conv-4',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Die Diamantenpreise selbst sind stark rechtsschief. Du bildest 5.000 Stichproben der Größe n = 50 und plottest ihre 5.000 Mittelwerte.',
    question: 'Was sagt der Zentrale Grenzwertsatz (CLT) über dieses Histogramm der 5.000 Mittelwerte?',
    options: [
      'Die Verteilung der Stichproben-Mittelwerte wird glockenförmig (näherungsweise normalverteilt) um μ.',
      'Die ursprünglichen Diamantenpreise werden plötzlich symmetrisch.',
      'Alle 5.000 Mittelwerte sind exakt gleich 0.',
      'Die Streuung der Mittelwerte wird mit größerem n immer breiter.'
    ],
    correct: 0,
    explanation: 'Der CLT betrifft die Verteilung vieler Stichproben-Mittelwerte: Sie wird bei größerem n glockenförmig und schmaler – die Rohdaten bleiben aber schief!'
  },
  {
    id: 'conv-5',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Der theoretische Standardfehler des Mittelwerts lautet SE = σ / √n.',
    question: 'Was passiert mit dem Standardfehler SE, wenn du die Stichprobengröße n vervierfachst (z. B. von 10 auf 40)?',
    options: [
      'Er halbiert sich (weil √4 = 2 im Nenner steht).',
      'Er wird viermal so groß.',
      'Er sinkt auf ein Viertel.',
      'Er bleibt unverändert.'
    ],
    correct: 0,
    explanation: 'Wegen der Wurzel √n im Nenner musst du n vervierfachen, um die Streuung der Stichproben-Mittelwerte zu halbieren!'
  },
  {
    id: 'conv-6',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Zwischen Karat (carat) und Preis (price) beträgt die Kovarianz 1742,73 und die Pearson-Korrelation r = +0,92.',
    question: 'Warum nutzt man zum Vergleichen meistens die Korrelation r statt der Kovarianz?',
    options: [
      'r ist einheitenlos und liegt immer zwischen −1 und +1 (Kovarianz hängt von den Einheiten ab).',
      'Kovarianz ist immer positiv.',
      'r beweist automatisch Kausalität.',
      'Kovarianz kann man in Python nicht berechnen.'
    ],
    correct: 0,
    explanation: 'Rechnet man USD in Cent um, verzehnfacht bzw. verhundertfacht sich die Kovarianz – die Korrelation r bleibt exakt +0,92!'
  },
  {
    id: 'conv-7',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Vor dem Hierarchischen Clustering der 5 Diamanten-Schliffe (Good, Very Good, Premium, Ideal, Fair) werden carat, depth und table standardisiert.',
    question: 'Warum standardisiert man die Spalten mit (x − Mean) / SD vor der Abstandsberechnung?',
    options: [
      'Damit Merkmale mit großen Zahlen (z. B. table ≈ 58) nicht kleine Skalen (carat ≈ 0,8) dominieren.',
      'Damit alle Werte negativ werden.',
      'Um Zeilen zufällig zu löschen.',
      'Weil Euklidische Abstände nur für ganze Zahlen funktionieren.'
    ],
    correct: 0,
    explanation: 'Ohne Standardisierung würden große Zahlenwerte den Euklidischen Abstand allein bestimmen – z-Standardisierung macht alle Features vergleichbar.'
  },
  {
    id: 'conv-8',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Beim Hierarchischen Clustering in Notebook 13 wird „Single Linkage“ verwendet.',
    question: 'Wie definiert Single Linkage den Abstand zwischen zwei Clustern?',
    options: [
      'Als kleinsten paarweisen Abstand zwischen je einem Mitglied aus beiden Clustern.',
      'Als größten Abstand zwischen den äußersten Punkten.',
      'Als Differenz der Cluster-Größen.',
      'Als Median der Preise.'
    ],
    correct: 0,
    explanation: 'Single Linkage = „nächster Nachbar“ (minimaler Abstand zwischen zwei Clustern); Complete Linkage wäre umgekehrt der maximale Abstand.'
  },
  {
    id: 'conv-9',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Im Diamanten-Dendrogramm verschmelzen Good+Very Good bei 0,95, +Premium bei 1,18, +Ideal bei 2,01 und +Fair bei 2,48.',
    question: 'Wie viele Cluster bleiben übrig, wenn du das Dendrogramm waagerecht bei Abstand 2,0 schneidest?',
    options: [
      '3 Cluster: {Good, Very Good, Premium}, {Ideal} und {Fair}',
      '1 einziger Cluster',
      '5 einzelne Cluster',
      '2 Cluster'
    ],
    correct: 0,
    explanation: 'Bei Höhe 2,0 sind nur die Verschmelzungen unter 2,0 bereits passiert (0,95 und 1,18). Ideal (2,01) und Fair (2,48) sind noch getrennt → 3 Cluster!'
  },
  {
    id: 'conv-sl-1',
    type: 'slider',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Eine Verteilung hat σ = 100. Du ziehst Stichproben der Größe n = 4 (Standardfehler SE = σ / √n).',
    question: 'Zieh den Regler auf den theoretischen Standardfehler SE:',
    min: 10,
    max: 100,
    step: 5,
    start: 75,
    answer: 50,
    tolerance: 0,
    unit: '',
    explanation: 'SE = 100 / √4 = 100 / 2 = 50!'
  },
  {
    id: 'conv-sl-2',
    type: 'slider',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Im Diamanten-Dendrogramm (5 Kategorien) liegen zwei Verschmelzungen unterhalb von 2,0 (0,95 und 1,18) und zwei darüber (2,01 und 2,48).',
    question: 'Wie viele Cluster erhältst du beim horizontalen Schnitt bei 2,0?',
    min: 1,
    max: 5,
    step: 1,
    start: 2,
    answer: 3,
    tolerance: 0,
    unit: ' Cluster',
    explanation: 'Start: 5 Kategorien − 2 Verschmelzungen unterhalb von 2,0 = genau 3 Cluster!'
  },
  {
    id: 'conv-ma-1',
    type: 'match',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Verbinde die Begriffe aus Notebook 12 & 13 mit ihrer Kernaussage:',
    question: 'Verteilungen & Konvergenz zuordnen',
    pairs: [
      ['Poisson (λ)', 'Mean und Varianz sind beide λ'],
      ['Overdispersion', 'Echte Varianz viel größer als Mean'],
      ['LLN', 'Laufender Mittelwert → μ'],
      ['CLT', 'Mittelwerte werden glockenförmig']
    ],
    explanation: 'LLN betrifft den laufenden Durchschnitt, CLT die Form vieler Stichproben-Mittelwerte.'
  },
  {
    id: 'conv-ma-2',
    type: 'match',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Verbinde jedes Maß aus Notebook 13 mit seiner richtigen Eigenschaft:',
    question: 'Konzentration & Zusammenhang',
    pairs: [
      ['Lorenz-Kurve', 'Kumulierter Anteil Wert vs. Objekte'],
      ['Gini = 0', 'Alle Werte vollkommen gleich'],
      ['Kovarianz', 'Hängt von den Einheiten ab'],
      ['Korrelation r', 'Einheitenlos zwischen −1 und +1']
    ],
    explanation: 'Lorenz & Gini messen Konzentration; Kovarianz hat Einheiten, Pearson-r ist auf [−1, +1] normiert.'
  },
  {
    id: 'conv-ma-3',
    type: 'match',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Verbinde die 4 Bausteine des Hierarchischen Clusterings:',
    question: 'Clustering-Begriffe zuordnen',
    pairs: [
      ['Standardisieren', '(x − Mean) / SD für faire Skalen'],
      ['Euklidischer Abstand', 'Luftlinie √Σ(a − b)²'],
      ['Single Linkage', 'Kleinster Abstand zw. Clustern'],
      ['Dendrogramm', 'Baum aller Verschmelzungen']
    ],
    explanation: 'Erst standardisieren, dann Euklidische Distanzen messen, per Single Linkage verschmelzen und im Dendrogramm schneiden.'
  },
  {
    id: 'conv-or-1',
    type: 'order',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Tippe die 4 Schritte des Hierarchischen Clusterings (Notebook 13) in der richtigen Reihenfolge an:',
    question: 'Workflow: Hierarchisches Clustering',
    items: [
      'Features pro Gruppe standardisieren (z-Score)',
      'Paarweise Euklidische Distanzmatrix berechnen',
      'Nächstgelegene Cluster wiederholt verschmelzen',
      'Dendrogramm bei gewünschter Höhe schneiden'
    ],
    explanation: 'Ohne Schritt 1 (Standardisieren) verzerren unterschiedliche Maßeinheiten die Distanzmatrix.'
  },
  {
    id: 'conv-or-2',
    type: 'order',
    topic: 'conv',
    easy: false,
    image: './assets/atlas-globe.jpg',
    scenario: 'In welcher Reihenfolge verschmelzen die Diamanten-Schliffe im Dendrogramm von Notebook 13 (von kleinster zu größter Distanz)?',
    question: 'Merge-Reihenfolge im Dendrogramm',
    items: [
      'Good + Very Good (Distanz 0,95)',
      '+ Premium (Distanz 1,18)',
      '+ Ideal (Distanz 2,01)',
      '+ Fair als Letztes (Distanz 2,48)'
    ],
    explanation: 'Good und Very Good liegen am engsten beieinander (0,95), Fair weicht am stärksten ab und schließt sich erst bei 2,48 an.'
  },
  {
    id: 'conv-cf-1',
    type: 'code_fill',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Vervollständige den theoretischen Standardfehler des Mittelwerts in NumPy:',
    question: 'Welche NumPy-Funktion fehlt im Nenner?',
    codeBefore: 'se = sd_price / np.',
    codeAfter: '(n)',
    options: ['sqrt', 'square', 'log', 'abs'],
    correct: 0,
    explanation: 'SE = σ / √n → in NumPy schreibst du np.sqrt(n)!'
  },
  {
    id: 'conv-cf-2',
    type: 'code_fill',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Du willst aus zwei binären Spalten A und B eine gemeinsame Wahrscheinlichkeitstabelle bauen:',
    question: 'Welche Pandas-Funktion erzeugt die Kreuztabelle?',
    codeBefore: 'joint = pd.',
    codeAfter: "(A, B, normalize='all')",
    options: ['crosstab', 'groupby', 'describe', 'read_csv'],
    correct: 0,
    explanation: "pd.crosstab(A, B, normalize='all') erstellt sofort die gemeinsame Wahrscheinlichkeitstabelle (Joint Distribution)."
  },
  {
    id: 'conv-cf-3',
    type: 'code_fill',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Du möchtest die komplette Korrelationsmatrix für carat, price, depth und table anzeigen:',
    question: 'Welche Pandas-Methode gehört in die Lücke?',
    codeBefore: "df[['carat', 'price', 'depth', 'table']].",
    codeAfter: '()',
    options: ['corr', 'cov_r', 'pearson', 'link'],
    correct: 0,
    explanation: 'df[features].corr() berechnet automatisch alle paarweisen Pearson-Korrelationen zwischen den gewählten Spalten.'
  },
  {
    id: 'conv-tf-1',
    type: 'tf',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Blitz-Check · Zentraler Grenzwertsatz (CLT)',
    question: 'Durch eine größere Stichprobe n wird die ursprüngliche Diamantenpreis-Verteilung selbst normalverteilt.',
    correctBool: false,
    explanation: 'Falsch! Die Originalverteilung der Preise bleibt rechtsschief – nur die Verteilung vieler Stichproben-MITTELWERTE wird glockenförmig!'
  },
  {
    id: 'conv-tf-2',
    type: 'tf',
    topic: 'conv',
    easy: true,
    image: './assets/atlas-globe.jpg',
    scenario: 'Blitz-Check · Korrelation vs. Kausalität',
    question: 'Eine sehr hohe Korrelation von r = +0,92 zwischen Karat und Preis beweist für sich allein schon Kausalität.',
    correctBool: false,
    explanation: 'Falsch! Auch ein starker linearer Zusammenhang (r = +0,92) beweist rein statistisch niemals allein eine Ursache-Wirkungs-Beziehung.'
  }
];
