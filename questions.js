/* ==========================================================================
   DuW Lernen — 54 motivierende, alltagsnahe Fragen zu allen 12 Notebooks + PDF
   ========================================================================== */

window.DUW_TOPICS = [
  {
    id: 'prob',
    title: 'Wahrscheinlichkeit',
    shortTitle: 'Wahrscheinlichkeit',
    image: './assets/coins.jpg',
    caption: 'Münzen, Würfel & Grundregeln'
  },
  {
    id: 'cond',
    title: 'Bedingte Wahrsch.',
    shortTitle: 'Bedingt & Bayes',
    image: './assets/handwriting.jpg',
    caption: 'Kontingenztabellen, Unabhängigkeit & Bayes'
  },
  {
    id: 'stats',
    title: 'Statistik & Boxplots',
    shortTitle: 'Statistik',
    image: './assets/atlas-globe.jpg',
    caption: 'Lagemaße, Streuung, Ausreißer & ECDF'
  },
  {
    id: 'pandas',
    title: 'Pandas & Tabellen',
    shortTitle: 'Pandas',
    image: './assets/cafe.jpg',
    caption: 'DataFrames, loc/iloc & groupby'
  },
  {
    id: 'numpy',
    title: 'NumPy & Slicing',
    shortTitle: 'NumPy',
    image: './assets/grid-tiles.jpg',
    caption: 'Vektorisierung & 2D-Matrizen'
  },
  {
    id: 'python',
    title: 'Python-Grundlagen',
    shortTitle: 'Python-Basics',
    image: './assets/dice.jpg',
    caption: 'Typen, Listen, Schleifen & Funktionen'
  }
];

window.DUW_QUESTIONS = [
  /* ==================== 1. WAHRSCHEINLICHKEIT (10) ==================== */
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
    image: './assets/coins.jpg',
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
    image: './assets/dice.jpg',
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

  /* ==================== 2. BEDINGTE WAHRSCHEINLICHKEIT & BAYES (9) ==================== */
  {
    id: 'cond-1',
    topic: 'cond',
    easy: true,
    image: './assets/handwriting.jpg',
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
    image: './assets/handwriting.jpg',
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
    options: [
      'P(A und B) = P(A) × P(B)',
      'P(A und B) = P(A) + P(B)',
      'P(A und B) = 0',
      'P(A) = P(B)'
    ],
    correct: 0,
    explanation: 'Bei Unabhängigkeit multipliziert man die Einzelwahrscheinlichkeiten: P(A und B) = P(A) × P(B). (Z. B. 1/6 × 1/6 = 1/36 für zwei Sechsen.)'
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

  /* ==================== 3. STATISTIK, BOXPLOTS & ECDF (11) ==================== */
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
    image: './assets/atlas-globe.jpg',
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

  /* ==================== 4. PANDAS & TABELLEN (9) ==================== */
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
    options: [
      "df[['total_bill', 'tip']]",
      "df['total_bill', 'tip']",
      "df('total_bill', 'tip')",
      "df.cols('total_bill', 'tip')"
    ],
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
    options: [
      "df.groupby('day')['total_bill'].mean()",
      "df.mean('day', 'total_bill')",
      "df.sort('day')['total_bill']",
      "df.describe('day')"
    ],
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
    options: [
      ".agg(['count', 'mean', 'median'])",
      ".all(['count', 'mean', 'median'])",
      ".multi(['count', 'mean', 'median'])",
      ".calc(['count', 'mean', 'median'])"
    ],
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
    options: [
      'Eine Liste von DataFrames (z. B. Zugriff mit tables[1])',
      'Immer genau einen einzelnen DataFrame',
      'Einen langen Text-String',
      'Ein Dictionary mit Spaltennamen'
    ],
    correct: 0,
    explanation: 'Weil Webseiten oft viele <table>-Blöcke enthalten, liefert pd.read_html() immer eine Liste von DataFrames zurück.'
  },

  /* ==================== 5. NUMPY & 2D-SLICING (7) ==================== */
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
    options: [
      'Alle Elemente haben denselben Typ und dieselbe Größe → deutlich schneller.',
      'NumPy-Arrays können Text, Listen und Zahlen beliebig mischen.',
      'Python-Listen können keine Zahlen speichern.',
      'NumPy braucht keinen import-Befehl.'
    ],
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
    visual: {
      type: 'matrix',
      values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      highlight: []
    },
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
    visual: {
      type: 'matrix',
      values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      highlight: [1, 4, 7]
    },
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
    visual: {
      type: 'matrix',
      values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      highlight: [6, 7, 8]
    },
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
    visual: {
      type: 'matrix',
      values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      highlight: [5, 8]
    },
    options: ['[6, 9]', '[4, 5, 6]', '[7, 8, 9]', '[3, 6, 9]'],
    correct: 0,
    explanation: '1: heißt „ab Zeile 1 bis zum Ende“ (Zeile 1 und 2), und -1 steht für die letzte Spalte → 6 und 9.'
  },

  /* ==================== 6. PYTHON-BASICS & FALLEN (8) ==================== */
  {
    id: 'py-1',
    topic: 'python',
    easy: true,
    image: './assets/dice.jpg',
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
    visual: {
      type: 'code',
      code: 'def doppelt(n):\n    print(n * 2)\n\nx = doppelt(4)'
    },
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
    options: [
      'Es enthält {1, 2, 3} ohne Duplikate, aber s[0] funktioniert nicht.',
      'Es enthält {1, 2, 3} und s[0] ergibt 1.',
      'Es behält alle vier Elemente.',
      'Es ist unveränderlich wie ein Tupel.'
    ],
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
    image: './assets/cafe.jpg',
    scenario: 'Du startest eine while-Schleife: x = 1, while x < 5: print(x) — vergisst aber x = x + 1.',
    question: 'Was passiert beim Ausführen?',
    options: [
      'Eine Endlosschleife (Infinite Loop), weil x < 5 immer True bleibt.',
      'Die Schleife zählt automatisch bis 4 hoch.',
      'Python bricht nach 1 Durchlauf ab.',
      'Es wird nichts ausgegeben.'
    ],
    correct: 0,
    explanation: 'Anders als bei for-Schleifen musst du bei while die Bedingung im Schleifenkörper selbst aktualisieren.'
  }
];
