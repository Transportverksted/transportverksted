/* Kildebaserte faglige sammendrag og læringsspørsmål. */
window.PRESENTASJONER=[
  {
    "id": "3d",
    "title": "3D Mapping – digital modellering",
    "source": "3D Mapping.pdf",
    "kind": "Presentasjon · 87 sider",
    "summary": [
      "Fotogrammetri rekonstruerer 3D-geometri fra overlappende bilder. Kameraparametere, orientering og samsvarende bildepunkter brukes til å beregne punktposisjoner; strålebuntutjevning (bundle block adjustment) estimerer geometri ved samlet utjevning.",
      "Stereo: bildene orienteres og rektifiseres slik at korrespondanser kan søkes langs epipolarlinjer. Disparitet er omvendt proporsjonal med dybden ved fast basis og brennvidde (H = fB/p).",
      "Sparse reconstruction gir punkter ved identifiserte features; dense reconstruction gir en tettere punktsky. Structure from Motion estimerer kamerabevegelse og struktur fra flere bilder.",
      "Laserskanning (LiDAR) måler avstand og retninger direkte. Punktskyer er ustrukturerte prøver uten eksplisitt nabotopologi; klassifikasjon, klynging, segmentering og konturuttrekk gir grunnlag for modeller. Droneregelverket i 2020-presentasjonen er historisk, ikke en oppdatert regelveiledning."
    ],
    "cards": [
      {
        "id": "p-3d-1",
        "q": "Hva er grunnideen i fotogrammetri?",
        "a": "Beregne 3D-geometri fra samsvarende punkter i overlappende bilder",
        "opts": [
          "Beregne 3D-geometri fra samsvarende punkter i overlappende bilder",
          "Måle avstanden med ett enkelt nivellert sikte",
          "Beregne materialstyrke fra pikselfarger",
          "Lagre alle bilder som et flatt kart uten geometri"
        ],
        "pages": "13–35"
      },
      {
        "id": "p-3d-2",
        "q": "Hva skjer med dispariteten når dybden øker ved fast basis og brennvidde?",
        "a": "Den avtar",
        "opts": [
          "Den avtar",
          "Den øker lineært",
          "Den er konstant",
          "Den blir lik brennvidden"
        ],
        "pages": "37"
      },
      {
        "id": "p-3d-3",
        "q": "Hva er formålet med bilderektifisering ved stereo?",
        "a": "Forenkle søk etter korrespondanser langs epipolarlinjer",
        "opts": [
          "Forenkle søk etter korrespondanser langs epipolarlinjer",
          "Fjerne all perspektivinformasjon fra 3D-modellen",
          "Måle bitumenets stivhet",
          "Gjøre hvert bilde uavhengig av de andre"
        ],
        "pages": "45–57"
      },
      {
        "id": "p-3d-4",
        "q": "Hva skiller sparse fra dense 3D-rekonstruksjon?",
        "a": "Sparse bruker utvalgte features; dense gir flere punkter over flaten",
        "opts": [
          "Sparse bruker utvalgte features; dense gir flere punkter over flaten",
          "Sparse benytter alltid laser; dense benytter alltid GNSS",
          "Sparse gir kun høyder; dense gir kun grunnriss",
          "De skiller seg kun ved filnavnet"
        ],
        "pages": "49–60"
      },
      {
        "id": "p-3d-5",
        "q": "Hva måler laserskanning direkte?",
        "a": "Avstand og vinkler som gir 3D-punkter",
        "opts": [
          "Avstand og vinkler som gir 3D-punkter",
          "Bare farge og lysstyrke",
          "Bare satellittbaner",
          "Kun gjennomsnittlig terrenghøyde"
        ],
        "pages": "65–76"
      },
      {
        "id": "p-3d-6",
        "q": "Hva menes med segmentering av en punktsky?",
        "a": "Dele den i romlig sammenhengende grupper med like egenskaper",
        "opts": [
          "Dele den i romlig sammenhengende grupper med like egenskaper",
          "Fjerne alle punkter med høyde over null",
          "Endre koordinatsystemet uten å gruppere punkter",
          "Lagre hvert bilde i en egen mappe"
        ],
        "pages": "77–85"
      }
    ],
    "detail": [
      {
        "title": "Fra fotografi til digital 3D-modell",
        "pages": "2–14, 25–31",
        "body": "Målet er å lage en digital modell av et fysisk objekt eller et terrengområde. Fotogrammetri bygger på målinger i bilder. I et idealisert sentralperspektiv avbildes et terrengpunkt langs en rett linje gjennom kameraets projeksjonssentrum. Ved kjent dybde Z og brennvidde f kan man i det forenklede tilfellet beregne X = x·Z/f og Y = y·Z/f. Ett bilde gir normalt ikke dybden alene; ved monoplotting trengs en kjent høyde eller høydemodell."
      },
      {
        "title": "Indre og ytre orientering",
        "pages": "29–35",
        "body": "Indre orientering beskriver kameraets geometri, blant annet hovedpunkt og brennvidde. Ytre orientering beskriver kameraets posisjon (X₀, Y₀, Z₀) og rotasjon (ω, φ, κ). Kollinearitetslikningene knytter bildekoordinater til objektkoordinater. I bundle block adjustment utjevnes observasjoner fra flere bilder samtidig; ikke-lineære likninger lineariseres og løses med minste kvadraters metode."
      },
      {
        "title": "Stereo, parallakse og dybde",
        "pages": "36–48",
        "body": "To bilder tatt fra forskjellige posisjoner gjør romlig skjæring mulig. Basis B er avstanden mellom kameraposisjonene. For et forenklet, parallelt stereopar er dybden H = fB/p, der p er disparitetens størrelse. Med lik basis og brennvidde gir større avstand mindre disparitet. Relativ orientering og rektifisering ordner bildegeometrien slik at korrespondanser kan søkes langs epipolarlinjer. Merk at ved kjent epipolargeometri er søket allerede begrenset til en epipolarlinje; horisontal rektifisering gjør linjene radjusterte. Uten slik geometrisk informasjon må man normalt søke i et større bildeområde."
      },
      {
        "title": "Fra punktmatching til tett punktsky",
        "pages": "49–63",
        "body": "Sparse rekonstruksjon bruker særpregede punkter; dense matching søker samsvar for langt flere piksler. Å sammenligne enkeltpiksler gir mange falske treff, derfor brukes gjerne vinduer rundt piksler og kostnadsfunksjoner som SAD, SSD eller normalisert krysskorrelasjon. Små vinduer kan være støyfølsomme; store vinduer kan miste detaljer. Skjulte flater, repeterende mønstre og ensartede flater gjør matching vanskelig. SfM estimerer kamerastillinger og 3D-punkter trinnvis. Absolutt orientering overfører modellen til objektets koordinatsystem med målestokk, rotasjon og translasjon."
      },
      {
        "title": "LiDAR og direkte datainnsamling",
        "pages": "64–75",
        "body": "Laserskanning måler retninger, avstand og intensitet fra returnerte lyssignaler. For pulsbasert måling gjelder d = c·Δt/2 fordi lyset går tur-retur. Metoden kan brukes fra luft, bakken og mobile plattformer. Både bildebaserte metoder og laserskanning kan gi tette punktskyer."
      },
      {
        "title": "Punktsky er ikke det samme som ferdig modell",
        "pages": "77–85",
        "body": "En punktsky består av 3D-punkter uten eksplisitt informasjon om naboskap og sammenheng. Klassifikasjon gir hvert punkt en semantisk klasse. Klynging grupperer lignende punkter; segmentering tar også hensyn til romlig nærhet. Konturer kan trekkes ut og regulariseres til polygoner og 3D-objekter. En nyttig modell kan beskrive geometri, koordinater, egenskaper, topologi og objekttype. Kunne forklare hele kjeden fra datafangst til ferdig modell."
      }
    ]
  },
  {
    "id": "asfalt",
    "title": "Asfalt og bindemidler",
    "source": "BM 3  Asfalt og bindemidler.pdf",
    "kind": "Forelesningsnotat · 4 sider",
    "summary": [
      "Asfalt er i hovedsak steinmateriale (omtrent 95 prosent) bundet sammen av bitumen. Bitumenet som brukes til vegformål kommer normalt fra råolje.",
      "Materialresponsen avhenger av temperatur, belastningsfrekvens og belastningsstørrelse. Kulde gjør asfalt stivere og sprøere; varme gjør den mykere og mer utsatt for varige deformasjoner og redusert lastfordeling.",
      "Bindemiddel og steinmateriale velges med hensyn til trafikk, klima og funksjon. Utlegging og komprimering påvirker hulrom og levetid.",
      "Produksjon og utlegging krever varmeenergi. Lavere produksjonstemperatur og gjenbruk av frest asfalt kan redusere ressurs- og energibruk. Betong og belegningsstein omtales som alternativer under andre bruksforhold."
    ],
    "cards": [
      {
        "id": "p-asfalt-1",
        "q": "Hva består vanlig vegasfalt hovedsakelig av?",
        "a": "Steinmateriale og bitumen",
        "opts": [
          "Steinmateriale og bitumen",
          "Sement og vann",
          "Bitumen og stål",
          "Sand og kalkmørtel"
        ],
        "pages": "1"
      },
      {
        "id": "p-asfalt-2",
        "q": "Hva skjer med asfaltens stivhet når temperaturen faller kraftig?",
        "a": "Den øker, samtidig som materialet kan bli sprøtt",
        "opts": [
          "Den øker, samtidig som materialet kan bli sprøtt",
          "Den avtar, samtidig som asfalten flyter lettere",
          "Den er uavhengig av temperatur",
          "Den blir alltid lik stivheten til undergrunnen"
        ],
        "pages": "2"
      },
      {
        "id": "p-asfalt-3",
        "q": "Hva er særlig typisk for varm asfalt under tung trafikk?",
        "a": "Økt fare for permanente deformasjoner",
        "opts": [
          "Økt fare for permanente deformasjoner",
          "Økt fare for lavtemperatursprekker på grunn av varme",
          "Ingen deformasjoner fordi bitumen er stivere",
          "Økt lastfordeling fordi materialet blir hardere"
        ],
        "pages": "2"
      },
      {
        "id": "p-asfalt-4",
        "q": "Hvilke faktorer påvirker asfaltens mekaniske egenskaper?",
        "a": "Temperatur, belastningsfrekvens og belastningsstørrelse",
        "opts": [
          "Temperatur, belastningsfrekvens og belastningsstørrelse",
          "Bare steinens farge og vegens bredde",
          "Bare lufttemperatur, uavhengig av last",
          "Kun antall lag i overbygningen"
        ],
        "pages": "2"
      },
      {
        "id": "p-asfalt-5",
        "q": "Hvorfor arbeides det med lavtemperaturasfalt?",
        "a": "For å redusere energibehovet ved blanding og utlegging",
        "opts": [
          "For å redusere energibehovet ved blanding og utlegging",
          "For å gjøre bitumen til en fornybar råvare",
          "For å fjerne behovet for steinmaterialer",
          "For å sikre at all asfalt er helt stiv"
        ],
        "pages": "2–4"
      },
      {
        "id": "p-asfalt-6",
        "q": "Hva kan frest gammel asfalt brukes til?",
        "a": "Som gjenbruksmateriale i ny asfalt og vegbygging",
        "opts": [
          "Som gjenbruksmateriale i ny asfalt og vegbygging",
          "Bare til deponering",
          "Bare til snøsmelting",
          "Kun til sementproduksjon"
        ],
        "pages": "2"
      }
    ],
    "detail": [
      {
        "title": "Oppbygning og funksjon",
        "pages": "1–3",
        "body": "Vanlig vegasfalt består av omtrent 95 % steinmaterialer og en mindre andel bitumen. Stein danner materialets skjelett, mens bindemiddelet holder kornene sammen. Bitumen utvinnes normalt fra råolje og består av hydrokarboner. Selv om bitumen utgjør en liten andel, påvirker det asfaltens temperatur- og tidsavhengige egenskaper sterkt."
      },
      {
        "title": "Temperatur, belastningstid og stivhet",
        "pages": "2",
        "body": "Temperatur, belastningsfrekvens og belastningens størrelse er de viktigste påvirkningene. Kald asfalt er vesentlig stivere, men mer sprø; tverrgående lavtemperatursprekker kan oppstå. Varm asfalt er mykere, får lettere permanente deformasjoner og fordeler lasten dårligere til lagene under. Langvarig belastning ved kø, kryss og busslommer gir større risiko for spor enn rask trafikk."
      },
      {
        "title": "Steintilslag og kornfordeling",
        "pages": "3",
        "body": "Kornstyrke og fordelingen mellom store og små korn påvirker styrke, hulrom og mekanisk oppførsel. Kornfordelingen er en viktig forskjell mellom asfaltmassene. Valget må tilpasses trafikk, slitasje og forventede bevegelser i konstruksjonen."
      },
      {
        "title": "Asfalttyper og bruksområder",
        "pages": "3",
        "body": "Asfaltbetong (Ab) og skjelettasfalt (Ska) brukes på trafikkerte veger. Ska har en større andel grove korn og egner seg ofte mot piggdekkslitasje. Asfaltgrusbetong (Agb) og mykasfalt (Ma) er aktuelle på mindre trafikkerte veger der et mykere dekke kan ta opp bevegelser. Drensasfalt (Da) har åpne hulrom som reduserer støy og slipper gjennom vann, men krever avrenningsmulighet og kan miste effekten når porene tettes."
      },
      {
        "title": "Skadeutvikling og levetid",
        "pages": "3",
        "body": "Hovedtypene av skader er ujevnheter, som spor og humper, og oppsprekking. En veg dimensjoneres ikke nødvendigvis for å vare uendelig; en balanserer investerings- og vedlikeholdskostnader. Forsinket vedlikehold kan akselerere skadeutviklingen og gi dyrere rehabilitering."
      },
      {
        "title": "Utlegging, komprimering og miljø",
        "pages": "2, 4",
        "body": "Varm masse må transporteres, legges og komprimeres før temperaturen blir for lav. Lang transport, nedbør og manglende valsekapasitet kan gi for høyt hulrom og redusert bestandighet. Oppvarming krever energi, og lavtemperaturasfalt kan redusere energibruken. Gammel frest asfalt kan gjenbrukes. Notatet omtaler betong og naturstein som alternative dekker; betong stiller strengere krav til underlaget."
      }
    ]
  },
  {
    "id": "drift",
    "title": "Drift og vedlikehold",
    "source": "BM 3 Drift og vedlikehold.pdf",
    "kind": "Forelesningsnotat · 5 sider",
    "summary": [
      "Drift sikrer trafikkavvikling og daglig bruk, for eksempel brøyting, renhold, belysning og grøntskjøtsel. Vedlikehold bevarer funksjon over tid gjennom reparasjon og utskifting, grøfting og nytt dekke.",
      "Utsatt vedlikehold skaper forfall og etterslep. Når ordinært vedlikehold ikke lenger gjenoppretter standarden, kan rehabilitering eller nybygging bli nødvendig.",
      "Driftsarbeid foregår ofte mens vegen er i bruk. Framkommelighet, trafikksikkerhet og miljø må balanseres; salting kan forbedre de to første, men belaste miljøet.",
      "Funksjonskontrakter beskriver ønsket tilstand, slik at entreprenøren overvåker og velger tiltak. Tidlig planlegging med driftserfaring og lokalkunnskap kan redusere kostnader og gjøre vinterdrift og drenering lettere."
    ],
    "cards": [
      {
        "id": "p-drift-1",
        "q": "Hvilket tiltak er mest typisk drift?",
        "a": "Brøyting for å sikre daglig framkommelighet",
        "opts": [
          "Brøyting for å sikre daglig framkommelighet",
          "Full utskifting av en utslitt vegkonstruksjon",
          "Bygging av ny trasé",
          "Rehabilitering av hele overbygningen"
        ],
        "pages": "1"
      },
      {
        "id": "p-drift-2",
        "q": "Hvilket tiltak er mest typisk vedlikehold?",
        "a": "Reparasjon av skadde deler av vegkonstruksjonen",
        "opts": [
          "Reparasjon av skadde deler av vegkonstruksjonen",
          "Vakthold ved en midlertidig stenging",
          "Daglig renhold av vegbanen",
          "Trafikkvarsling om kø"
        ],
        "pages": "1"
      },
      {
        "id": "p-drift-3",
        "q": "Hva menes med vedlikeholdsetterslep?",
        "a": "Forfall som har oppstått fordi vedlikehold ikke er utført tilstrekkelig",
        "opts": [
          "Forfall som har oppstått fordi vedlikehold ikke er utført tilstrekkelig",
          "Et lager av reservedeler",
          "Tid mellom to trafikkregistreringer",
          "Overskudd i driftsbudsjettet"
        ],
        "pages": "1"
      },
      {
        "id": "p-drift-4",
        "q": "Hva innebærer funksjonsbestilling?",
        "a": "Byggherren bestiller ønsket tilstand, og entreprenøren velger tiltak",
        "opts": [
          "Byggherren bestiller ønsket tilstand, og entreprenøren velger tiltak",
          "Byggherren bestiller bare et bestemt antall brøytetimer",
          "Entreprenøren velger standard helt uten krav",
          "Alle tiltak utføres på et fast tidspunkt uavhengig av tilstand"
        ],
        "pages": "3"
      },
      {
        "id": "p-drift-5",
        "q": "Hvilket dilemma er knyttet til salting?",
        "a": "Bedre sikkerhet og framkommelighet kan gi større miljøbelastning",
        "opts": [
          "Bedre sikkerhet og framkommelighet kan gi større miljøbelastning",
          "Mindre snø gir alltid høyere utslipp fra vegdekket",
          "Salt eliminerer behovet for vinterdrift",
          "Salt gir alltid bedre miljø og dårligere trafikksikkerhet"
        ],
        "pages": "2–3"
      },
      {
        "id": "p-drift-6",
        "q": "Hvorfor bør driftspersonell involveres i planleggingen?",
        "a": "Valg i tidlig fase påvirker senere driftsbehov og funksjon",
        "opts": [
          "Valg i tidlig fase påvirker senere driftsbehov og funksjon",
          "Drift kan bare planlegges etter at vegen er bygget",
          "Driftspersonell erstatter alle prosjekterende",
          "Da trengs ikke vedlikehold"
        ],
        "pages": "4–5"
      }
    ],
    "detail": [
      {
        "title": "Skillet mellom drift og vedlikehold",
        "pages": "1",
        "body": "Drift gjelder tiltak som gjør infrastrukturen brukbar i den daglige trafikken, som brøyting, belysning, renhold, grøntskjøtsel og vakthold. Vedlikehold tar vare på funksjon og levetid, for eksempel reparasjon, grøfting, utskifting av slitt utstyr og reasfaltering. Rehabilitering er et større inngrep når vanlig vedlikehold ikke lenger kan gjenopprette tilfredsstillende standard."
      },
      {
        "title": "Forfall og samvirke mellom tiltak",
        "pages": "1",
        "body": "Valg i plan- og byggefasen påvirker driftsbehovet. Sporete dekker gjør effektiv snøfjerning vanskelig, mens mangelfull åpning av grøfter og rør kan gi utgraving ved vårflom. Vedlikeholdsetterslep oppstår når behovet overstiger utførte tiltak; omfattende forfall kan kreve rehabilitering."
      },
      {
        "title": "Brukerhensyn og trafikksikkerhet",
        "pages": "2",
        "body": "Drift utføres ofte mens vegen er i bruk. Trafikanter skal utsettes for minst mulig ulempe og fare. Trafikksikkerhet prioriteres, men vinterforhold og ressurser gjør at samme standard ikke alltid kan opprettholdes. Vegmeldinger og vegtrafikksentraler hjelper brukerne å planlegge reiser ved arbeid, føreproblemer og stengninger."
      },
      {
        "title": "Vinterdrift: snø, is og friksjon",
        "pages": "3–4",
        "body": "Brøyting og andre mekaniske tiltak fjerner snø og is, mens sand kan øke friksjonen. Tørr sand kan raskt forsvinne fra vegbanen. Fastsandmetoden bruker varmt vann slik at sand fryser fast i islaget; under stabile forhold kan effekten vare lengre. Salt benyttes for å motvirke tilfrysing og bedre føreforhold, men krever en avveining mot miljøbelastning."
      },
      {
        "title": "Kontrakter og styring av dekkevedlikehold",
        "pages": "3–4",
        "body": "Notatet skiller større mengdebaserte arbeider fra driftskontrakter som dekker et geografisk område. Funksjonskrav beskriver tilstanden som skal oppnås, slik at entreprenøren må vurdere når og hvordan tiltak gjennomføres. Pavement Management System (PMS) brukes til å planlegge og prioritere dekkevedlikehold ut fra registrert tilstand og tilgjengelige midler."
      },
      {
        "title": "God drift begynner før bygging",
        "pages": "5",
        "body": "Ta med driftspersonell tidlig. Lokalkunnskap om klima, snø og avrenning kan bidra til valg av løsninger som faktisk lar seg drifte. En tilsynelatende rimelig eller estetisk god løsning kan bli dyr dersom den er vanskelig å vedlikeholde. Vurder derfor hele vegens livsløp, ikke bare anleggskostnaden."
      }
    ]
  },
  {
    "id": "lab",
    "title": "Laboratorietesting av asfaltmasser",
    "source": "BM 3 Laboratorietesting av asfaltmasser.pdf",
    "kind": "Forelesningsnotat · 4 sider",
    "summary": [
      "Laboratorietester brukes til materialvalg, kvalitetskontroll og vurdering av egnethet. Standardiserte prosedyrer gjør resultater sammenlignbare.",
      "Bindemiddeltester omfatter penetrasjon (hardhet/konsistens), mykningspunkt, viskositet, Fraas bruddpunkt ved kulde og flammepunkt. Mer avanserte rheologiske tester undersøker temperaturavhengig oppførsel.",
      "Steinmaterialenes egenskaper må kontrolleres, men gode enkeltkomponenter garanterer ikke god ferdig masse. Prøver kan komme fra vegen, fabrikkmasse eller laboratorieblanding; fremstillingsmåten påvirker resultatene.",
      "Komprimering er avgjørende for representativt hulrom og mekanisk respons. Wheel-track-test belaster en asfaltprøve gjentatte ganger med hjul og registrerer utvikling av spor."
    ],
    "cards": [
      {
        "id": "p-lab-1",
        "q": "Hva er poenget med standardiserte laboratorietester?",
        "a": "Å få sammenlignbare resultater under definerte betingelser",
        "opts": [
          "Å få sammenlignbare resultater under definerte betingelser",
          "Å gjøre alle materialene identiske",
          "Å unngå dokumentasjon av prøvingen",
          "Å erstatte alle feltobservasjoner"
        ],
        "pages": "1"
      },
      {
        "id": "p-lab-2",
        "q": "Hva forteller penetrasjonstesten om bitumen?",
        "a": "Konsistens eller stivhet ut fra hvor langt en nål trenger inn",
        "opts": [
          "Konsistens eller stivhet ut fra hvor langt en nål trenger inn",
          "Motstand mot slag i steinkorn",
          "Mengden vann i vegens grøft",
          "Antall kjøretøy per døgn"
        ],
        "pages": "2"
      },
      {
        "id": "p-lab-3",
        "q": "Hva måles ved mykningspunktforsøket?",
        "a": "Temperaturen der en kule synker en bestemt distanse i bindemidlet",
        "opts": [
          "Temperaturen der en kule synker en bestemt distanse i bindemidlet",
          "Temperaturen der alt bitumen fordamper",
          "Trykket ved første steinbrudd",
          "Temperaturen der vann begynner å fryse"
        ],
        "pages": "2"
      },
      {
        "id": "p-lab-4",
        "q": "Hvilken test er knyttet til bindemidlets oppførsel ved lav temperatur?",
        "a": "Fraas bruddpunkt",
        "opts": [
          "Fraas bruddpunkt",
          "Wheel-track",
          "Sikting",
          "Los Angeles"
        ],
        "pages": "2"
      },
      {
        "id": "p-lab-5",
        "q": "Hva undersøker wheel-track-testen?",
        "a": "Motstand mot varige deformasjoner ved gjentatte hjulbelastninger",
        "opts": [
          "Motstand mot varige deformasjoner ved gjentatte hjulbelastninger",
          "Bitumenets flammepunkt",
          "Steinens kjemiske sammensetning",
          "Vegens årsdøgntrafikk"
        ],
        "pages": "3–4"
      },
      {
        "id": "p-lab-6",
        "q": "Hvorfor må asfaltprøver komprimeres på riktig måte?",
        "a": "Komprimeringen påvirker hulrom og prøvens representativitet",
        "opts": [
          "Komprimeringen påvirker hulrom og prøvens representativitet",
          "Komprimering bestemmer hvilket bindemiddel som kjemisk dannes",
          "Komprimering har ingen effekt på egenskapene",
          "Komprimering er bare viktig for prøvens farge"
        ],
        "pages": "4"
      }
    ],
    "detail": [
      {
        "title": "Hva laboratorieundersøkelsene brukes til",
        "pages": "1",
        "body": "Forsøk brukes til kontroll mot krav, rangering av alternativer og modellering. Standardisering sikrer at prøver sammenlignes under kjente forhold. Virkelig trafikk og klima er mer kompliserte enn laboratorieforholdene, så et resultat må tolkes ut fra hvordan prøven er fremstilt og belastet."
      },
      {
        "title": "Kontroll av tilslag",
        "pages": "1",
        "body": "Asfalt er et sammensatt materiale, og steintilslaget testes separat fra bindemiddelet og ferdig asfaltmasse. Steinmaterialet må ha egnet kornfordeling og mekaniske egenskaper. At enkeltkomponentene oppfyller kravene, er likevel ikke en garanti for at sammensatt asfalt oppfører seg tilfredsstillende."
      },
      {
        "title": "Bindemiddeltester",
        "pages": "2",
        "body": "Penetrasjon undersøker bitumenets konsistens ved nåleinntrenging. Mykningspunkt registrerer temperaturen ved en definert nedsynking av en kule; det er ikke et skarpt smeltepunkt. Viskositet beskriver motstand mot flyt. Fraas bruddpunkt er knyttet til lavtemperaturoppførsel, mens flammepunkt er et sikkerhetsmål. Bending Beam Rheometer, Direct Shear Rheometer og strekkforsøk gir mer detaljert informasjon om egenskapene i ulike temperaturområder."
      },
      {
        "title": "Wheel-track: varig deformasjon",
        "pages": "3",
        "body": "En belastet hjulbevegelse gjentas over en asfaltprøve, og spordybdeutviklingen måles. Forsøket brukes til å sammenligne motstand mot permanent deformasjon under standardiserte betingelser. Det er en massetest, ikke en direkte test av penetrasjon eller steinkornstyrke. Laboratorienotatet (PDF-side 3) beskriver 10 000 passeringer og temperatur 50 °C. Løsningsforslaget fra 2024 (3b) omtaler 20 000 ganger fram og tilbake og 700 kPa ved 50 °C. Hold testbetingelsene knyttet til kilden; ikke bruk disse tallene som universelle krav."
      },
      {
        "title": "Hvordan prøvene skaffes",
        "pages": "3",
        "body": "Tre muligheter er boreprøve fra ferdig veg, oppvarming og komprimering av fabrikkprodusert masse eller blanding og komprimering av bestanddelene i laboratoriet. Metodene kan gi ulike resultater, blant annet fordi prøvebehandlingen og komprimeringen avviker fra feltforhold."
      },
      {
        "title": "Komprimering",
        "pages": "4",
        "body": "Komprimering er kritisk både i felt og i laboratoriet. For liten eller for stor komprimering kan redusere styrken. Tradisjonell slagkomprimering etterligner i begrenset grad den knaende belastningen fra en vegvals; utstyr som etterligner valsing og eventuelt vibrasjon, kan gi en mer representativ prøve."
      }
    ]
  },
  {
    "id": "transport",
    "title": "Transport – betydning og utfordringer",
    "source": "BM 3 Transport - betydning og utfordringer.pdf",
    "kind": "Forelesningsnotat · 3 sider",
    "summary": [
      "Transport knytter mennesker og varer til aktiviteter og markeder. Historisk har sjøtransport, jernbane og vegtrafikk hatt stor betydning for samfunnsutviklingen.",
      "Transport medfører samtidig ulykker, forurensning, støy, partikler fra slitasje og klimabelastning. Det er derfor nødvendig å avveie nytte og negative konsekvenser.",
      "Tilgjengelighet for personer med ulike funksjonsevner er et mål; ledelinjer er et konkret eksempel. Vedlikeholdsetterslep kan oppstå når gamle anlegg ikke fornyes i takt med slitasjen.",
      "Kapasitetsproblemer i byer kan gi kø og lave hastigheter. Notatet bruker London og Oslo som eksempler på behov for styring av etterspørsel og trafikk. Statistikken er fra 2016-materialet og brukes som historisk illustrasjon."
    ],
    "cards": [
      {
        "id": "p-transport-1",
        "q": "Hva er en grunnleggende samfunnsfunksjon for transport?",
        "a": "Å muliggjøre forflytning av personer og varer",
        "opts": [
          "Å muliggjøre forflytning av personer og varer",
          "Å eliminere behovet for arealplanlegging",
          "Å gjøre alle reisemidler like raske",
          "Å fjerne alle kostnader ved vareproduksjon"
        ],
        "pages": "1"
      },
      {
        "id": "p-transport-2",
        "q": "Hva kan bidra til svevestøv fra vegtrafikk?",
        "a": "Slitasje av asfalt og bildekk",
        "opts": [
          "Slitasje av asfalt og bildekk",
          "Kun fordamping fra vegens grøfter",
          "Bare elektriske signaler fra trafikklys",
          "Kun oppvarming av jernbaneskinner"
        ],
        "pages": "2"
      },
      {
        "id": "p-transport-3",
        "q": "Hvilket tiltak nevnes for å hjelpe blinde og svaksynte?",
        "a": "Ledelinjer",
        "opts": [
          "Ledelinjer",
          "Høyere fartsgrense",
          "Bredere kjørefelt uten gangareal",
          "Færre informasjonspunkter"
        ],
        "pages": "3"
      },
      {
        "id": "p-transport-4",
        "q": "Hva kan skje dersom veger brukes lenge uten tilstrekkelig fornyelse?",
        "a": "Vedlikeholdsetterslepet øker",
        "opts": [
          "Vedlikeholdsetterslepet øker",
          "Alle vegmaterialer blir gradvis sterkere",
          "Reparasjoner blir unødvendige",
          "Trafikkbelastningen forsvinner automatisk"
        ],
        "pages": "3"
      },
      {
        "id": "p-transport-5",
        "q": "Hva kan for stor etterspørsel i forhold til kapasitet føre til?",
        "a": "Kø og redusert framkommelighet",
        "opts": [
          "Kø og redusert framkommelighet",
          "Automatisk lavere reisetid",
          "Større kapasitet uten tiltak",
          "Fravær av forsinkelser"
        ],
        "pages": "3"
      },
      {
        "id": "p-transport-6",
        "q": "Hvorfor vurderes trafikkregulering i store byer?",
        "a": "For å håndtere kapasitetsproblemer og påvirke etterspørsel",
        "opts": [
          "For å håndtere kapasitetsproblemer og påvirke etterspørsel",
          "For å øke køen mest mulig",
          "For å oppheve alle behov for kollektivtransport",
          "For å gjøre transportens miljøvirkninger irrelevante"
        ],
        "pages": "3"
      }
    ],
    "detail": [
      {
        "title": "Samfunnsrolle og historisk utvikling",
        "pages": "1",
        "body": "Transport gjør det mulig å flytte personer og varer mellom aktiviteter og markeder. Samferdsel er derfor tett knyttet til bosetting, næringsutvikling og samfunnets funksjon. Notatet bruker historiske transporteksempler til å vise at transportbehovet og konsekvensene av transport har endret seg."
      },
      {
        "title": "Lokal og global forurensning",
        "pages": "2",
        "body": "Lokal forurensning omfatter blant annet partikler fra motorsystemer, dekk og vegslitasje. Svevestøv kan gi helseplager. Globale klimavirkninger er knyttet til klimagassutslipp fra drivstoff og energiproduksjon. Tiltak som reduserer én type miljøbelastning, behøver ikke redusere alle andre."
      },
      {
        "title": "Trafikksikkerhet",
        "pages": "2",
        "body": "Ulykker fører til tap av liv, personskader og store samfunnskostnader. Notatet peker på strengere krav til biler, vegutforming og føreropplæring som forklaringer på historisk ulykkesreduksjon. Trafikksikkerhet innebærer også prioritering mellom individuelle valg, regulering og felles sikkerhet."
      },
      {
        "title": "Tilgjengelighet gjennom hele året",
        "pages": "3",
        "body": "Transportinfrastrukturen skal være tilgjengelig for personer med ulike funksjonsforutsetninger. Ledelinjer hjelper orientering for blinde og svaksynte, men snø og is kan hindre at de fungerer. Vinterdrift og eventuelt oppvarming må vurderes sammen med kostnadene."
      },
      {
        "title": "Kapasitet og regulering",
        "pages": "3",
        "body": "Transportetterspørsel som overstiger kapasiteten gir kø og forsinkelse. Tiltak kan påvirke etterspørselen, eksempelvis priser og kollektivtilbud, eller utnytte kapasiteten bedre gjennom kryssutforming, kjørefelt og aktiv trafikkstyring. Notatets byeksempler illustrerer at ny vegbygging ikke er den eneste løsningen."
      },
      {
        "title": "Materialer og vedlikehold",
        "pages": "3",
        "body": "Vegnettet slites over tid. Kostnadsbesparende bygging kan føre til større vedlikeholdsbehov. Utilstrekkelige vedlikeholdsbevilgninger gir etterslep og behov for rehabilitering. Drøft transportnytte, sikkerhet, miljø, tilgjengelighet, kapasitet og levetidskostnader samlet. Tall i notatet gjelder historisk situasjon."
      }
    ]
  },
  {
    "id": "deformasjon",
    "title": "Deformasjon av asfaltdekker",
    "source": "BM3 Notat Deformasjon av asfaltdekker.pdf",
    "kind": "Forelesningsnotat · 3 sider",
    "summary": [
      "Spor skyldes tre hovedmekanismer: piggdekkslitasje, permanent deformasjon i asfalten og deformasjon i underliggende lag. Mekanismene kan opptre samtidig.",
      "Piggdekk sliter bort materiale; permanent deformasjon flytter eller komprimerer materialet. Varme og gjentatte belastninger øker risiko for deformasjon i asfalt.",
      "Tynne asfaltdekker gir større påvirkning av bærelag og underliggende ubundne materialer. Lasten skaper både vertikale spenninger og skjærspenninger.",
      "Notatet viser empirisk modellering av permanent deformasjon med temperatur og belastningsantall. Ekvivalente 10-tonns aksler kan beregnes med fjerdepotensregelen: faktor = (aksellast/10 t)^4."
    ],
    "cards": [
      {
        "id": "p-deformasjon-1",
        "q": "Hva er de tre hovedårsakene til spor i asfaltdekker?",
        "a": "Piggdekkslitasje, deformasjon i asfalt og deformasjon i underliggende materialer",
        "opts": [
          "Piggdekkslitasje, deformasjon i asfalt og deformasjon i underliggende materialer",
          "Salt, vind og sollys alene",
          "Krymping, maling og vegoppmerking",
          "Kun slitasje på vegskilt"
        ],
        "pages": "1"
      },
      {
        "id": "p-deformasjon-2",
        "q": "Hva skiller piggdekkslitasje fra plastisk deformasjon?",
        "a": "Slitasje fjerner materiale, deformasjon endrer materialets form",
        "opts": [
          "Slitasje fjerner materiale, deformasjon endrer materialets form",
          "Begge beskriver bare fargeendring",
          "Deformasjon fjerner alltid materiale; slitasje flytter det bare",
          "De har ingen forskjell i mekanisme"
        ],
        "pages": "1"
      },
      {
        "id": "p-deformasjon-3",
        "q": "Når er permanent deformasjon i asfalt særlig aktuell?",
        "a": "Ved varme og gjentatt tung belastning",
        "opts": [
          "Ved varme og gjentatt tung belastning",
          "Bare ved frost uten trafikk",
          "Kun når det ikke er bitumen i asfalten",
          "Når temperaturen alltid er langt under frysepunktet"
        ],
        "pages": "1–2"
      },
      {
        "id": "p-deformasjon-4",
        "q": "Hvorfor er ubundne lag viktige ved tynne asfaltdekker?",
        "a": "De utsettes for større belastninger og kan bidra til spor",
        "opts": [
          "De utsettes for større belastninger og kan bidra til spor",
          "De påvirker bare vegens farge",
          "De er helt uavhengige av trafikk",
          "De fjerner alle skjærspenninger i asfalten"
        ],
        "pages": "1–2"
      },
      {
        "id": "p-deformasjon-5",
        "q": "Hva er ekvivalentfaktoren for en 10-tonns aksel?",
        "a": "1",
        "opts": [
          "1",
          "0,1",
          "4",
          "10"
        ],
        "pages": "3"
      },
      {
        "id": "p-deformasjon-6",
        "q": "Hvor mange ekvivalente 10-tonns aksler tilsvarer én 20-tonns aksel etter fjerdepotensregelen?",
        "a": "16",
        "opts": [
          "16",
          "2",
          "4",
          "8"
        ],
        "pages": "3"
      }
    ],
    "detail": [
      {
        "title": "Vegens lag fra bunn til topp",
        "pages": "1",
        "body": "Den naturlige undergrunnen avrettes til traubunn. Filterlag eller fiberduk kan skille finere undergrunn fra grovere forsterkningslag. Videre kommer forsterkningslag, bærelag og vegdekke, ofte med to asfaltlag. Øvre bærelag kan være bitumenstabilisert på trafikkerte veger."
      },
      {
        "title": "Tre mekanismer bak hjulspor",
        "pages": "1–2",
        "body": "Piggdekkslitasje fjerner asfaltmateriale, permanent deformasjon i asfalt endrer lagets form, og permanent deformasjon i underliggende materialer forplanter seg til vegoverflaten. De kan opptre samtidig, men krever forskjellige mottiltak. Under teleløsningen kan vannmettede ubundne lag miste styrke. Dype spor kan samle vann og gjøre vinterdrift vanskelig."
      },
      {
        "title": "Last, kontaktspenning og hastighet",
        "pages": "2",
        "body": "Notatet regner med et lastebilhjul på 50 kN og eksempeltrykk 900 kPa, som ved jevn trykkfordeling gir omtrent 556 cm² kontaktareal. Reelle spenninger er ikke nødvendigvis jevnt fordelt, særlig nær overflaten. Bremsing og akselerasjon gir også horisontale spenninger. Sakte trafikk gir lengre belastningstid og mykere asfaltrespons."
      },
      {
        "title": "Modell for spordybde",
        "pages": "2",
        "body": "Spordybde RD kan beregnes som summen av permanent tøyning i hvert lag multiplisert med lagets tykkelse: RD = Σ(εp,i · hi). For asfalt viser notatet modellen εp/εr = a₁·T^a₂·N^a₃. Her er εp permanent tøyning, εr elastisk tøyning, T temperatur, N ekvivalente akselbelastninger og a₁–a₃ empiriske koeffisienter. I kursregneoppgavene brukes T i kelvin (°C + 273). Summer ekvivalentfaktorer for hver aksel; multipliser deretter med antall tunge kjøretøy i det aktuelle kjørefeltet og belastningsperioden. Halver ÅDT kun når tallet gjelder begge retninger og lik fordeling forutsettes."
      },
      {
        "title": "Fjerdepotensregelen",
        "pages": "3",
        "body": "Ekvivalentfaktor = (aksellast / 10 tonn)^4. Eksempel fra notatet: 1000 aksler à 8 tonn gir 1000·0,8^4 = 409,6, omtrent 410 ekvivalente 10-tonns aksler. Tyngre aksler kan derfor gi langt større deformasjonsbelastning. Regelen gjelder ikke direkte for piggdekkslitasje."
      },
      {
        "title": "Modellens begrensninger",
        "pages": "2–3",
        "body": "Temperatur, hastighet, trafikk, bindemiddel, steinmateriale og resten av konstruksjonens stivhet påvirker utviklingen. En praktisk modell utelater eller forenkler flere av dem. Elastisk tøyning er knyttet til lastspenningene, selv om spenning ikke inngår direkte i den viste formelen. Laboratorieparametere kan trenge kalibrering mot virkelig veg."
      }
    ]
  },
  {
    "id": "uu",
    "title": "Universell utforming",
    "source": "BM3 Notat Universell utforming 2020.pdf",
    "kind": "Forelesningsnotat · 22 sider",
    "summary": [
      "Universell utforming innebærer å planlegge for variasjon i menneskers funksjonsevne og behov, både i prosess og løsning. Funksjonshemning oppstår i møtet mellom personens forutsetninger og omgivelsenes krav.",
      "De sju prinsippene er like muligheter, fleksibel bruk, enkel og intuitiv bruk, forståelig informasjon, toleranse for feil, lav fysisk anstrengelse og egnet størrelse/plass for tilgang og bruk.",
      "Bevegelsesbarrierer reduseres gjennom trinnfrihet, egnet stigning, plass, underlag og hvilemuligheter. Orienteringsbarrierer reduseres med logisk plan, ledelinjer, kontraster og informasjon i flere sansekanaler.",
      "Miljøbarrierer kan reduseres ved materialvalg og begrensning av irritanter. Medvirkning, kunnskap om ulike brukergrupper og tidlig helhetlig planlegging er avgjørende; tilgjengelighet må vurderes gjennom hele reisekjeden."
    ],
    "cards": [
      {
        "id": "p-uu-1",
        "q": "Hvor oppstår en funksjonshemning ifølge notatet?",
        "a": "I samspillet mellom individets funksjonsevne, situasjonen og miljøets krav",
        "opts": [
          "I samspillet mellom individets funksjonsevne, situasjonen og miljøets krav",
          "Bare som en fast egenskap ved en diagnose",
          "Kun i kjøretøyets tekniske system",
          "Uavhengig av hvordan omgivelsene er utformet"
        ],
        "pages": "7–8"
      },
      {
        "id": "p-uu-2",
        "q": "Hva innebærer like muligheter for bruk?",
        "a": "At løsningen skal kunne brukes av ulike grupper på likeverdige vilkår",
        "opts": [
          "At løsningen skal kunne brukes av ulike grupper på likeverdige vilkår",
          "At alle alltid må bruke ulike innganger",
          "At bare gjennomsnittsbrukeren prioriteres",
          "At det alltid skal kreves assistanse"
        ],
        "pages": "3"
      },
      {
        "id": "p-uu-3",
        "q": "Hva innebærer enkel og intuitiv bruk?",
        "a": "Løsningen er lett å forstå uavhengig av erfaring og språkferdighet",
        "opts": [
          "Løsningen er lett å forstå uavhengig av erfaring og språkferdighet",
          "Brukeren må lære avanserte symboler først",
          "Informasjon skal alltid gis på én komplisert måte",
          "Alle valgmuligheter fjernes uavhengig av behov"
        ],
        "pages": "4"
      },
      {
        "id": "p-uu-4",
        "q": "Hvilket tiltak hjelper særlig ved orienteringsbarrierer?",
        "a": "Logiske forflytningsveier, kontraster og ledelinjer",
        "opts": [
          "Logiske forflytningsveier, kontraster og ledelinjer",
          "Bratte, umerkede nivåforskjeller",
          "Utydelige kryss uten orienteringspunkter",
          "Kun bredere kjørefelt for biler"
        ],
        "pages": "12–13"
      },
      {
        "id": "p-uu-5",
        "q": "Hvilken løsning reduserer bevegelsesbarrierer?",
        "a": "Trinnfri adkomst og tilstrekkelig manøvreringsplass",
        "opts": [
          "Trinnfri adkomst og tilstrekkelig manøvreringsplass",
          "Kun trapp uten alternativ",
          "Smale passasjer med høye kanter",
          "Større informasjonsmengde uten endring i adkomst"
        ],
        "pages": "11"
      },
      {
        "id": "p-uu-6",
        "q": "Når bør universell utforming integreres i planprosessen?",
        "a": "Fra tidlige beslutninger og videre gjennom hele planleggingen",
        "opts": [
          "Fra tidlige beslutninger og videre gjennom hele planleggingen",
          "Kun etter ferdigstillelse",
          "Bare under bygging av skilt",
          "Bare når én bestemt bruker ber om en særordning"
        ],
        "pages": "15–20"
      }
    ],
    "detail": [
      {
        "title": "Universell utforming og barrierer",
        "pages": "2, 7–10",
        "body": "Planlegging for alle bygger på variasjon i alder, ferdigheter, funksjonsevne, språk og erfaring. Funksjonshemning beskrives som et misforhold mellom personens forutsetninger og kravene i situasjonen og omgivelsene, ikke bare som egenskap ved personen. En fysisk endring kan derfor redusere en barriere uten at funksjonsevnen endres."
      },
      {
        "title": "De sju prinsippene",
        "pages": "3–6",
        "body": "1. Like muligheter for bruk. 2. Fleksibilitet i bruk. 3. Enkel og intuitiv bruk. 4. Forståelig informasjon. 5. Toleranse for feil. 6. Lav fysisk anstrengelse. 7. Hensiktsmessig størrelse og plass for tilgang og bruk. Prinsippene omfatter både fysisk utforming, informasjonsformidling og sikkerhet."
      },
      {
        "title": "Bevegelsesbarrierer",
        "pages": "11",
        "body": "Planlegg korte avstander der det er mulig, trinnfri adkomst, tilstrekkelig bredde og plass til manøvrering, egnet stigning og underlag samt mulighet for hvile. Vurder hele forflytningen, inkludert tilkomst og bruk av holdeplasser. Et enkelt trinn eller en bratt del kan gjøre en ellers god reisekjede utilgjengelig."
      },
      {
        "title": "Orienteringsbarrierer",
        "pages": "12–13",
        "body": "Enkel og logisk planløsning, naturlige og etablerte ledelinjer, kontrast, lys og tydelige knutepunkter hjelper brukerne å finne fram. Viktig informasjon må formidles på en måte som også fungerer for mennesker med nedsatt syn eller hørsel. Visuell og muntlig informasjon utfyller hverandre, særlig ved avvik."
      },
      {
        "title": "Miljøbarrierer",
        "pages": "14",
        "body": "Materialer, luftkvalitet, fukt og irritanter kan skape barrierer for personer med allergi eller overfølsomhet. Notatet anbefaler blant annet sunne materialvalg og å forebygge fuktskader. Tilgjengelighet er derfor bredere enn bare trinnfri adkomst."
      },
      {
        "title": "Planprosessen – fra overordnet nivå til detalj",
        "pages": "15–18",
        "body": "Universell utforming skal avspeiles i planprosessen og løsningene. Medvirkning og kunnskap om brukerbehov må inngå tidlig. Lokalisering av boliger, næring, kollektivtransport og møteplasser påvirker tilgjengelighet før detaljprosjekteringen starter. Unngå å behandle universell utforming som en sen særtilpasning. Vurder hvordan et tiltak hjelper flere brukergrupper og hvor barrierer kan oppstå."
      }
    ]
  },
  {
    "id": "gnss",
    "title": "Geomatikk 1 – GNSS, høyder og laser",
    "source": "BM3_Notat_1-Geomatikk-GPS_H_Laser-2023.pdf",
    "kind": "Forelesningsnotat · 24 sider",
    "summary": [
      "GNSS er samlebetegnelsen for satellittnavigasjonssystemer som GPS, GLONASS, Galileo og BeiDou. Posisjon bestemmes fra satellittsignaler; kode- og fasemåling har ulike presisjonsnivåer.",
      "Relativ måling benytter koordinatdifferanser mellom mottakere. Fasebasert RTK gir korrigerte koordinater i sanntid på cm-nivå under gode forhold; CPOS bruker et nett av referansestasjoner. Fix og kontrollmålinger er viktige.",
      "Utsetting og innmåling i anlegg kan gjøres med GNSS, og maskinstyring bruker prosjekterte digitale modeller. Satellittgeometri, hindringer og signalrefleksjoner påvirker kvaliteten.",
      "Høydemåling med niveller bygger på avlesninger mot stang; høydedifferansen finnes fra baksikt og fremsikt. Roterende laser danner et referanseplan, og detektor avleser strålen. Kalibrering og målekontroll er nødvendig."
    ],
    "cards": [
      {
        "id": "p-gnss-1",
        "q": "Hva står GNSS for i praksis?",
        "a": "En samlebetegnelse for satellittbaserte navigasjonssystemer",
        "opts": [
          "En samlebetegnelse for satellittbaserte navigasjonssystemer",
          "Kun det amerikanske GPS-systemet",
          "Et referansesystem som bare beskriver havnivå",
          "En type roterende laser"
        ],
        "pages": "1–4"
      },
      {
        "id": "p-gnss-2",
        "q": "Hva kjennetegner relativ GNSS-posisjonsbestemmelse?",
        "a": "Koordinatdifferanser mellom minst to samtidig observerte punkter bestemmes",
        "opts": [
          "Koordinatdifferanser mellom minst to samtidig observerte punkter bestemmes",
          "Kun én ukorrigert høyde måles med niveller",
          "Det måles uten satellittsignaler",
          "Punktets farge erstatter koordinatene"
        ],
        "pages": "8–9"
      },
      {
        "id": "p-gnss-3",
        "q": "Hva er RTK?",
        "a": "Korrigert fasebasert satellittmåling i sanntid",
        "opts": [
          "Korrigert fasebasert satellittmåling i sanntid",
          "Statisk etterberegning uten sanntidsdata",
          "Mekanisk måling med stålbånd",
          "Et kartformat for vegskilt"
        ],
        "pages": "9–14"
      },
      {
        "id": "p-gnss-4",
        "q": "Hva brukes CPOS-referansestasjonene til?",
        "a": "Å gi korreksjonsdata for nøyaktig GNSS-posisjonering",
        "opts": [
          "Å gi korreksjonsdata for nøyaktig GNSS-posisjonering",
          "Å måle asfaltens mykningspunkt",
          "Å registrere kun trafikktellinger",
          "Å erstatte referansesystemer med lokale vilkårlige høyder"
        ],
        "pages": "11"
      },
      {
        "id": "p-gnss-5",
        "q": "Hvordan beregnes høydeforskjell ved vanlig geometrisk nivellering?",
        "a": "Baksikt minus fremsikt",
        "opts": [
          "Baksikt minus fremsikt",
          "Fremsikt pluss baksikt",
          "Horisontal avstand delt på to",
          "Kun ut fra stangens totale lengde"
        ],
        "pages": "16–18"
      },
      {
        "id": "p-gnss-6",
        "q": "Hva danner en korrekt innstilt roterende laser med horisontal stråle?",
        "a": "Et horisontalt referanseplan",
        "opts": [
          "Et horisontalt referanseplan",
          "En vertikal terrengmodell uten måling",
          "Et krummet plan som følger geoiden nøyaktig",
          "Et sett med satellittbaner"
        ],
        "pages": "20–21"
      }
    ],
    "detail": [
      {
        "title": "GNSS-system og måleprinsipp",
        "pages": "2–7",
        "body": "GNSS er en samlebetegnelse for satellittnavigasjon, blant annet GPS, GLONASS, Galileo og BeiDou. Satellittene sender tids- og baneinformasjon. Kodemåling bestemmer avstand fra signalets gangtid; fasemåling bruker bærebølgens fase og endringer i avstand, men må løse et ukjent antall hele bølgelengder. Fasebrudd kan kreve ny løsning."
      },
      {
        "title": "Absolutt og differensiell posisjonering",
        "pages": "7–10",
        "body": "Absoluttbestemmelse beregner koordinater for en mottaker fra satellittobservasjoner. Differensiell bestemmelse bruker samtidig observasjon i minst to punkter og finner koordinatdifferanser ΔX, ΔY, ΔZ. Korrigerte fasebaserte målinger kan gi cm-nøyaktighet under gode forhold. Statisk vektormåling etterberegnes, mens RTK gir koordinater i sanntid."
      },
      {
        "title": "RTK, CPOS og FIX",
        "pages": "10–14",
        "body": "RTK-mottakeren i felten bruker korreksjoner fra en eller flere basestasjoner. CPOS er Kartverkets nettbaserte tjeneste med mottakere i kjente punkter. For anleggsbruk må riktig datum, kartprojeksjon og høydereferansemodell være valgt. FIX betyr at heltallsukjente er løst, men kontrollmåling er fremdeles nødvendig for å oppdage feil i blant annet referansevalg."
      },
      {
        "title": "Innmåling, utsetting og maskinstyring",
        "pages": "13–15",
        "body": "Innmåling registrerer eksisterende eller nybygde objekters posisjon og høyde for kart og dokumentasjon. Utsetting overfører prosjekterte koordinater til terrenget. Ved maskinstyring bruker maskinen digitale prosjekteringsdata sammen med posisjonsmålinger for å styre graving og planering mot planlagt nivå. Dette reduserer behovet for tradisjonelle fysiske merker, men krever kontrollerte modeller."
      },
      {
        "title": "Geometrisk nivellering",
        "pages": "16–18",
        "body": "Høydeforskjell fra A til B er ΔH = baksikt − fremsikt. Med kjent HA blir HB = HA + ΔH. Notatets eksempel: bs = 1,608 m og fs = 1,786 m gir −0,178 m, altså ligger B 17,8 cm lavere enn A. Like sikteavstander kan redusere virkningen av en sikteaksefeil. En kontroll med ulike avstander kan avsløre slik instrumentfeil."
      },
      {
        "title": "Laser og kvalitetskontroll",
        "pages": "19–21",
        "body": "Laser sender ut en stråle, og en roterende laser kan etablere et referanseplan. Laserdetektor fanger opp signalet og viser om mottakeren står for høyt eller lavt. Riktig oppstilling, kontroll, kalibrering og forståelse av instrumentets måleprinsipp er sentrale deler av godt landmålingsarbeid."
      }
    ]
  },
  {
    "id": "grunnlag",
    "title": "Geomatikk 2 – grunnlaget og geodata",
    "source": "BM3_Notat_2-Geomatikk-Grunnlaget-2023.pdf",
    "kind": "Forelesningsnotat · 25 sider",
    "summary": [
      "Koordinat- og høydetall må knyttes til et referansesystem. Geoiden er en fysisk referanseflate knyttet til tyngdefeltet; ellipsoiden er en matematisk referanseflate.",
      "GNSS gir ellipsoidehøyde h; geoidehøyde N og fysisk høyde H henger sammen ved H = h − N. NN2000 er et høydedatum; eldre NN1954 kan gi andre tall blant annet på grunn av landheving.",
      "EUREF89 og WGS84 er geodetiske datum. UTM og NTM er kartprojeksjoner med ulike sonebredder og målestokksforhold. UTM bruker faktor 0,9996 ved midtmeridianen; NTM gir mindre lengdefortegning lokalt.",
      "Digitale geodata og formater som SOSI støtter prosjektering og innmåling. Koordinattransformasjon, kartprojeksjonskorreksjon og dokumentasjon av nøyaktighet er sentralt."
    ],
    "cards": [
      {
        "id": "p-grunnlag-1",
        "q": "Hva er en geoide?",
        "a": "En fysisk referanseflate knyttet til jordens tyngdefelt",
        "opts": [
          "En fysisk referanseflate knyttet til jordens tyngdefelt",
          "En matematisk ellipsoide definert uten tyngdefelt",
          "En kartprojeksjon med sonebredde 6 grader",
          "En digital strek på et vegkart"
        ],
        "pages": "3–5"
      },
      {
        "id": "p-grunnlag-2",
        "q": "Hvordan finner man fysisk høyde H fra ellipsoidehøyde h og geoidehøyde N?",
        "a": "H = h − N",
        "opts": [
          "H = h − N",
          "H = h + N",
          "H = N − h",
          "H = h · N"
        ],
        "pages": "5–11"
      },
      {
        "id": "p-grunnlag-3",
        "q": "Hva er NN2000?",
        "a": "Et høydereferansesystem",
        "opts": [
          "Et høydereferansesystem",
          "En horisontal kartprojeksjon",
          "En satellittkonstellasjon",
          "En type punktskyfil"
        ],
        "pages": "5–9"
      },
      {
        "id": "p-grunnlag-4",
        "q": "Hva er UTM og NTM?",
        "a": "Kartprojeksjoner for plane koordinater",
        "opts": [
          "Kartprojeksjoner for plane koordinater",
          "To typer bitumen",
          "To navn på samme satellitt",
          "To høydedatum uten grunnrisskoordinater"
        ],
        "pages": "14–17"
      },
      {
        "id": "p-grunnlag-5",
        "q": "Hva er en fordel med NTM ved lokale bygge- og anleggsprosjekter?",
        "a": "Smale soner gir mindre lokal målestokksfortegning",
        "opts": [
          "Smale soner gir mindre lokal målestokksfortegning",
          "Det eliminerer alltid behovet for høyder",
          "Det måler direkte tyngdekraft uten instrument",
          "Det er bare et globalt satellittdatum"
        ],
        "pages": "15–18"
      },
      {
        "id": "p-grunnlag-6",
        "q": "Hvorfor må referansesystemet oppgis sammen med koordinatene?",
        "a": "Samme fysiske punkt kan få ulike koordinat- og høydetall i ulike systemer",
        "opts": [
          "Samme fysiske punkt kan få ulike koordinat- og høydetall i ulike systemer",
          "Tallene er alltid identiske uavhengig av system",
          "Referansesystemet bestemmer bare kartets farge",
          "Opplysninger om datum er bare nødvendig ved asfaltprøving"
        ],
        "pages": "3–5"
      }
    ],
    "detail": [
      {
        "title": "Hvorfor referansesystemet må oppgis",
        "pages": "2–4, 12",
        "body": "Samme fysiske punkt kan beskrives med ulike koordinattall. Et koordinatsystem trenger definisjon av referanse, akser og plassering. Landmålerens oppgaver i planlegging, utsetting og innmåling forutsetter at prosjekterings- og måledata viser samme fysiske punkt i kompatible systemer."
      },
      {
        "title": "Geoide, ellipsoide og nivåflate",
        "pages": "4–5",
        "body": "Geoiden er en nivåflate i jordens tyngdefelt som svarer til verdenshavenes middelvannstand; loddlinjen står normalt på nivåflaten. Ellipsoiden er en matematisk modell av jordformen og brukes som geometrisk referanse for GNSS. Fysiske høyder og ellipsoidehøyder har derfor forskjellige referanseflater."
      },
      {
        "title": "Høydetransformasjon",
        "pages": "5, 8–11",
        "body": "Sammenhengen uttrykkes H = h − N, med h ellipsoidehøyde, N geoidehøyde eller høydekorreksjon i aktuell modell, og H fysisk høyde. HREF-modeller gir korreksjon til høydedatum som NN2000. Eksempel fra notatet: h = 110,338 m og H = 70,907 m gir N = 39,431 m. Korreksjonen er ikke den samme overalt."
      },
      {
        "title": "NN1954, NN2000 og landheving",
        "pages": "6–9",
        "body": "NN1954 ble etablert med utgangspunkt i middelvannstand ved Tregde. NN2000 bygger på nyere målinger og et felles europeisk høydesamarbeid. Landheving og havnivåendring gjør at eldre høydeverdier ikke uten videre stemmer med nyere. En må transformere med riktig høydereferansemodell, ikke anta ett fast tillegg for hele Norge."
      },
      {
        "title": "Geodetiske datum og kartprojeksjoner",
        "pages": "11–16",
        "body": "WGS84 og EUREF89 er geodetiske referanser; UTM og NTM beskriver projeksjon til plane koordinater. En krum jordflate kan ikke brettes ut i et plan uten fortegning. UTM har 6° soner og målestokk 0,9996 langs midtmeridianen. NTM har 1° soner og målestokk 1,0000 langs nordaksen, slik at lokale lengdefortegninger reduseres."
      },
      {
        "title": "Praktisk bruk i anlegg",
        "pages": "16–18",
        "body": "Kontroller hvilken sone og projeksjon som er brukt, samt høydegrunnlaget. Notatet viser et eksempel på samme punkt gitt i UTM og NTM med svært forskjellige tall. NTM er særlig egnet til lokal prosjektering og utsetting når små lengdefortegninger er viktige. Transformasjon må gjøres før data blandes. Oppgi alltid referansesystem og dokumenter målenøyaktigheten."
      }
    ]
  },
  {
    "id": "drone",
    "title": "Geomatikk 3 – geodata fra droner",
    "source": "BM3_Notat_3_Geomatikk_Geodata_fra_droner_2018.pdf",
    "kind": "Forelesningsnotat · 10 sider",
    "summary": [
      "Droner kan samle bilder eller laserskanningsdata. GNSS og orienteringssensorer knytter målinger til terrengets koordinatsystem; planlegging av flystriper og overlapp er viktig.",
      "Fotogrammetri benytter kontrollpunkter med kjente terrengkoordinater og sammenbindingspunkter i overlappende bilder med i utgangspunktet ukjente koordinater. Strålebuntmetoden beregner posisjoner og orientering.",
      "DSM (digital overflatemodell) omfatter terreng og objekter som vegetasjon og bygninger; DTM (digital terrengmodell) søker bakken. Laser kan gi flere ekko og er særlig nyttig for å nå bakken i vegetasjon.",
      "Punktsky kan omformes til TIN eller rutenett, og brukes til ortofoto, terrengmodell og masseberegning. Nøyaktigheten vurderes ved uavhengige kontrollpunkter; oppløsning er ikke det samme som nøyaktighet."
    ],
    "cards": [
      {
        "id": "p-drone-1",
        "q": "Hva er et sammenbindingspunkt (tie point)?",
        "a": "Et identifiserbart punkt i flere overlappende bilder med i utgangspunktet ukjente terrengkoordinater",
        "opts": [
          "Et identifiserbart punkt i flere overlappende bilder med i utgangspunktet ukjente terrengkoordinater",
          "Et punkt som alltid har kjente koordinater før flyvning",
          "Et punkt som bare vises i ett bilde",
          "Et fast punkt uten tilknytning til bilder"
        ],
        "pages": "4"
      },
      {
        "id": "p-drone-2",
        "q": "Hva er formålet med kjente bakkekontrollpunkter?",
        "a": "Å knytte bildemodellen til terrengets koordinatsystem",
        "opts": [
          "Å knytte bildemodellen til terrengets koordinatsystem",
          "Å gjøre det unødvendig med bildeoverlapp",
          "Å beregne ÅDT fra vegbilder",
          "Å fjerne all vegetasjon fysisk"
        ],
        "pages": "3–4"
      },
      {
        "id": "p-drone-3",
        "q": "Hva er forskjellen mellom DSM og DTM?",
        "a": "DSM inkluderer overflateobjekter; DTM representerer terrenget",
        "opts": [
          "DSM inkluderer overflateobjekter; DTM representerer terrenget",
          "DSM er alltid bakken, DTM er alltid tak og trær",
          "Begge er bare fargebilder",
          "DTM er et satellittsystem; DSM er et høydedatum"
        ],
        "pages": "5"
      },
      {
        "id": "p-drone-4",
        "q": "Hvorfor er laser nyttig for terrengmodell i vegetasjon?",
        "a": "Flere ekko kan registreres, også fra bakken gjennom åpninger",
        "opts": [
          "Flere ekko kan registreres, også fra bakken gjennom åpninger",
          "Laser måler kun trekronenes farge",
          "Laser krever ingen avstands- eller vinkelmåling",
          "Alle laserpulser stopper alltid i første blad"
        ],
        "pages": "5–6"
      },
      {
        "id": "p-drone-5",
        "q": "Hva er en TIN-modell?",
        "a": "En terrengmodell med sammenkoblede trekanter",
        "opts": [
          "En terrengmodell med sammenkoblede trekanter",
          "Et rutenett med bare like store kvadrater",
          "En type bindemiddel",
          "Et kart uten høydeinformasjon"
        ],
        "pages": "6–7"
      },
      {
        "id": "p-drone-6",
        "q": "Hva er en grunn til å resample punktsky til rutenett?",
        "a": "Mindre datalagringsbehov og raskere prosessering",
        "opts": [
          "Mindre datalagringsbehov og raskere prosessering",
          "Det gir alltid høyere målenøyaktighet enn rådata",
          "Det gjør alle objekter til satellitter",
          "Det fjerner nødvendigvis alle feil"
        ],
        "pages": "7"
      }
    ],
    "detail": [
      {
        "title": "Datafangst og navigasjon",
        "pages": "1–3",
        "body": "Droner kan hente geodata med fotogrammetri eller laserskanning. GNSS bestemmer dronens posisjon ved opptak, og IMU kan gi informasjon om rotasjon. Kombinasjonen av posisjon, orientering og sensormålinger gjør det mulig å knytte observasjoner til terrengets koordinatsystem."
      },
      {
        "title": "Flyplan og fotogrammetriske punkter",
        "pages": "3–5",
        "body": "Bildeoverlapp gjør det mulig å identifisere samme punkt fra flere posisjoner. Bakkekontrollpunkter har kjente koordinater og forankrer modellen til terrenget; sammenbindingspunkter (tie points) gjenkjennes i flere bilder, men har i utgangspunktet ukjente terrengkoordinater. Strålebuntutjevning beregner geometri og orientering. Bilder kan også gi farge til 3D-punktene."
      },
      {
        "title": "DSM og DTM",
        "pages": "5–6",
        "body": "En digital overflatemodell (DSM) beskriver den synlige overflaten, inkludert bygninger og vegetasjon. En digital terrengmodell (DTM) skal representere bakken. Ved masseberegning må en derfor være oppmerksom på om objekter over terreng er med. Laserskanning kan registrere ekko fra flere høyder, også fra bakken når strålen når fram gjennom vegetasjon."
      },
      {
        "title": "Lasermåling og koordinater",
        "pages": "6",
        "body": "En laserskanner måler retninger og skrå avstand fra utsendt og mottatt reflektert signal. Målingene kan konverteres fra kulekoordinater til kartesiske 3D-koordinater i skannerens lokale system. Med kjent posisjon og orientering kan punktene transformeres til terrengsystemet."
      },
      {
        "title": "Punktsky, TIN og rutenett",
        "pages": "6–7",
        "body": "En uregelmessig punktsky kan danne en TIN-modell av sammenkoblede trekanter. Ved interpolasjon kan den omformes til et regelmessig grid med fast punktavstand. Grid krever ofte mindre lagring og raskere operasjoner, men valg av oppløsning påvirker detaljene som beholdes. Høy oppløsning er ikke automatisk høy målenøyaktighet."
      },
      {
        "title": "Kontroll av målekvalitet",
        "pages": "8–9",
        "body": "Notatet viser testflyvninger og sammenligning av beregnede koordinater mot referanseverdier fra GNSS. Nøyaktigheten vurderes gjennom avvik i nord, øst og høyde. Bruk uavhengige kontrollpunkter og ikke bare punktene som inngikk i modelltilpasningen. Forklar hvorfor resultatene kan avvike mellom flyvninger, underlag og målemetoder."
      }
    ]
  },
  {
    "id": "formell",
    "title": "Formelle forhold ved planlegging og prosjekteringsgrunnlag",
    "source": "BYGT1102  Notat Formelle forhold ved planlegging prosjekteringsgrunnlag 2026.pdf",
    "kind": "Forelesningsnotat · 9 sider",
    "summary": [
      "Vegplanlegging skjer innenfor lov, forskrift og kravdokumenter. Vegnormalene er hjemlet i regelverket og gjelder offentlige veger og gater. N100 behandler veg- og gateutforming.",
      "Prosjekteringsgrunnlaget omfatter trafikkprognoser, kjøretøy, funksjon og fartsgrense. Trafikkgrunnlaget vurderer utviklingen i de 20 årene etter åpning. ÅDT er årlig antall kjøretøy gjennom et snitt dividert med 365.",
      "Dimensjonerende kjøretøy og sporingskurver må passe forventet tungtrafikk. Vegstandard bestemmes ikke bare av administrativ vegeier; vegtype, funksjon, trafikkmengde og fartsgrense er avgjørende.",
      "Dimensjoneringsklasser gir ensartet utforming og krav til geometri, tverrprofil og kryss. Gater har oftere bymessige funksjoner, kryss, fortau og hensyn til opphold enn veger i åpent landskap."
    ],
    "cards": [
      {
        "id": "p-formell-1",
        "q": "Hva er ÅDT?",
        "a": "Årlig antall kjøretøy gjennom et vegsnitt dividert med 365",
        "opts": [
          "Årlig antall kjøretøy gjennom et vegsnitt dividert med 365",
          "Antall tunge kjøretøy i største time",
          "Årlig antall ulykker per kilometer",
          "Maksimal hastighet i rushtiden"
        ],
        "pages": "3"
      },
      {
        "id": "p-formell-2",
        "q": "Hvor lang trafikkutvikling etter åpning legges normalt til grunn i notatet?",
        "a": "20 år",
        "opts": [
          "20 år",
          "2 år",
          "5 år",
          "100 år"
        ],
        "pages": "2"
      },
      {
        "id": "p-formell-3",
        "q": "Hva er funksjonen til vegnormalene?",
        "a": "Kravgrunnlag for planlegging, prosjektering og bygging av offentlige veger og gater",
        "opts": [
          "Kravgrunnlag for planlegging, prosjektering og bygging av offentlige veger og gater",
          "Bare frivillige råd for private parkeringsplasser",
          "Kun regler for asfaltproduksjon",
          "En oversikt over tidligere eksamensresultater"
        ],
        "pages": "4"
      },
      {
        "id": "p-formell-4",
        "q": "Hva er relevant ved valg av dimensjonerende kjøretøy?",
        "a": "Om vegen skal håndtere betydelig tungtrafikk",
        "opts": [
          "Om vegen skal håndtere betydelig tungtrafikk",
          "Kun hvilken kommune som eier vegen",
          "Bare vegskiltets størrelse",
          "Om vegdekket er nytt eller gammelt"
        ],
        "pages": "3–4"
      },
      {
        "id": "p-formell-5",
        "q": "Hva brukes dimensjoneringsklasser til?",
        "a": "Å gi hensiktsmessige og ensartede geometriske krav for vegens funksjon og trafikk",
        "opts": [
          "Å gi hensiktsmessige og ensartede geometriske krav for vegens funksjon og trafikk",
          "Å rangere entreprenører etter pris",
          "Å erstatte alle trafikkprognoser",
          "Å avgjøre asfaltens bindemiddelkjemi alene"
        ],
        "pages": "7–8"
      },
      {
        "id": "p-formell-6",
        "q": "Hvilken egenskap er typisk for en gate i bymessig miljø?",
        "a": "Fortau, flere kryss og større vekt på bymiljø og opphold",
        "opts": [
          "Fortau, flere kryss og større vekt på bymiljø og opphold",
          "Alltid planskilte kryss og ingen sideaktivitet",
          "Kun høyhastighetstransport uten gående",
          "Ingen avkjørsler eller bebyggelse i nærheten"
        ],
        "pages": "7"
      }
    ],
    "detail": [
      {
        "title": "Lovgrunnlag og formelle plannivåer",
        "pages": "1–2",
        "body": "Plan- og bygningsloven regulerer planbehandling, medvirkning, politiske vedtak og klagemuligheter. Kommunene har hovedansvar som planmyndighet. Notatet angir regional plan, kommuneplan og reguleringsplan som formelle plannivåer. Veglova og forskrift om anlegg av offentlig veg gir grunnlag for teknisk utforming og vegnormaler."
      },
      {
        "title": "Vegnormaler og krav",
        "pages": "2, 4–5",
        "body": "N100 gjelder veg- og gateutforming. Normalene er et felles rammeverk for effektiv og sikker transport og tilpasning til omgivelsene. Skillet mellom krav og anbefalinger uttrykkes blant annet med skal og bør. Dersom en avviker fra bindende krav, må fravik behandles av riktig myndighet. Notatet beskriver myndighetsfordeling; bruk 2026-notatet som pensum, ikke som garanti for dagens regelverk."
      },
      {
        "title": "Trafikkgrunnlag og ÅDT",
        "pages": "3",
        "body": "ÅDT er årsdøgntrafikk, gjennomsnittlig antall kjøretøy per døgn. Trafikkgrunnlaget skal normalt vurderes for 20 år etter åpning. Notatet gjør unntak for blant annet plankryss og avkjørsler, som dimensjoneres etter forventet trafikk 10 år etter åpning. Skill mellom trafikktall for dagens situasjon og dimensjonerende trafikk."
      },
      {
        "title": "Kjøretøy og sporing",
        "pages": "3–4",
        "body": "Dimensjonerende kjøretøy og kjøremåte påvirker arealbehov, svinggeometri, kryss og tverrprofil. Notatet viser dimensjoner for vogntog og modulvogntog, og bruker en ytre venderadius på 12,5 m og en sporingsbredde på 7,8 m ved 180° sving som grunnlag i omtalt eksempel. Hensikten er å sikre at relevante kjøretøy faktisk kan bruke anlegget."
      },
      {
        "title": "Nullvisjon, risiko og fart",
        "pages": "5–7",
        "body": "Nullvisjonen legger til grunn et transportsystem som forebygger alvorlige ulykker og begrenser konsekvensene dersom de skjer. Risiko må vurderes ut fra sannsynlighet og konsekvens. Trafikkmengde påvirker eksponering, mens fart har stor betydning for skadeomfang. Fartsgrense må avklares tidlig fordi den styrer geometriske krav. Gående og syklende må også ivaretas."
      },
      {
        "title": "Vegtyper, dimensjoneringsklasser og prosjekteringstabeller",
        "pages": "7–8",
        "body": "Notatet skiller nasjonale hovedveger (H), øvrige hovedveger (Hø) og lokale offentlige veger (L). Funksjon, ÅDT og fartsgrense brukes til å bestemme dimensjoneringsklasse, ikke bare hvem som eier vegen. N100-tabeller gir krav til blant annet tverrprofil, kurvatur, sikt, kjøretøy og fri høyde. Gater i bebygde områder må også ivareta opphold og sideaktiviteter."
      }
    ]
  },
  {
    "id": "linje",
    "title": "Linjeføring",
    "source": "BYGT1102 Notat Linjeføring 2026.pdf",
    "kind": "Forelesningsnotat · 7 sider",
    "summary": [
      "Horisontal- og vertikalkurvatur skal tilpasses dimensjonerende fart, kjøretøy, trafikksikkerhet, komfort og framkommelighet. Horisontale elementer omfatter rettlinjer, sirkelkurver og klotoider.",
      "Klotoiden har gradvis endret krumning. Minste horisontalradius beskrives ved Rmin = V²/[127(fk + emax)], der V er km/t og fk og e er dimensjonsløse. Nabolinjer bør gi jevn fartsprofil.",
      "Tverrfall sikrer avrenning; rettlinjer har normalt takfall, kurver overhøyde for å motvirke sidekrefter. Breddeutvidelse og overhøydeoppbygging må tilpasses kurvaturen.",
      "Stoppsikt, møtesikt og forbikjøringssikt er ulike krav. Høybrekk dimensjoneres særlig etter sikt, lavbrekk etter vertikalakselerasjon og komfort; lengdeprofil og tverrprofil må vurderes sammen."
    ],
    "cards": [
      {
        "id": "p-linje-1",
        "q": "Hvorfor benyttes klotoider i veglinjer?",
        "a": "For å oppnå gradvis overgang mellom ulike krumninger",
        "opts": [
          "For å oppnå gradvis overgang mellom ulike krumninger",
          "For å gjøre overhøyden konstant på alle veger",
          "For å erstatte krav til stoppsikt",
          "For å gi brå endringer i rattutslag"
        ],
        "pages": "2"
      },
      {
        "id": "p-linje-2",
        "q": "Hva skjer med nødvendig minste horisontalradius når farten dobles og øvrige faktorer er konstante?",
        "a": "Den firedobles",
        "opts": [
          "Den firedobles",
          "Den dobles",
          "Den halveres",
          "Den forblir uendret"
        ],
        "pages": "2"
      },
      {
        "id": "p-linje-3",
        "q": "Hvilke størrelser inngår i formelen for minste horisontalradius?",
        "a": "Fart, dimensjonerende sidefriksjon og maksimal overhøyde",
        "opts": [
          "Fart, dimensjonerende sidefriksjon og maksimal overhøyde",
          "ÅDT, veglengde og asfaltens tykkelse",
          "Kun vegbredde og nedbør",
          "Kun kjøretøyets aksellast"
        ],
        "pages": "2–3"
      },
      {
        "id": "p-linje-4",
        "q": "Hva er en hovedfunksjon for tverrfall?",
        "a": "Vannavrenning og i kurver motvirkning av sidekrefter",
        "opts": [
          "Vannavrenning og i kurver motvirkning av sidekrefter",
          "Øke den langsgående stigningen",
          "Fjerne behovet for horisontalkurver",
          "Gjøre vegdekket tykkere"
        ],
        "pages": "4"
      },
      {
        "id": "p-linje-5",
        "q": "Hva beskriver stoppsikt?",
        "a": "Siktlengden en fører trenger for å kunne stoppe foran et hinder",
        "opts": [
          "Siktlengden en fører trenger for å kunne stoppe foran et hinder",
          "Avstanden fra ett kjørefelt til det neste",
          "Den største tillatte vegbredden",
          "Avstanden som kreves for å parkere på en rasteplass"
        ],
        "pages": "5"
      },
      {
        "id": "p-linje-6",
        "q": "Hva er hovedhensynet ved dimensjonering av høybrekk og lavbrekk?",
        "a": "Høybrekk: sikt; lavbrekk: vertikalakselerasjon og komfort",
        "opts": [
          "Høybrekk: sikt; lavbrekk: vertikalakselerasjon og komfort",
          "Høybrekk: komfort alene; lavbrekk: bare sidefriksjon",
          "Begge: bare ÅDT",
          "Begge: bare vegens administrative eier"
        ],
        "pages": "6"
      }
    ],
    "detail": [
      {
        "title": "Vegen er en romkurve",
        "pages": "1–2",
        "body": "Veglinjen beskrives med horisontalkurvatur, vertikalkurvatur og tverrprofil. Valg av krav avhenger av vegtype, ÅDT, planlagt fart og om prosjektet gjelder nybygg eller utbedring. Linjeføringen må vurderes samlet: en god horisontalplan alene sikrer ikke god sikt eller kjøreopplevelse."
      },
      {
        "title": "Rettlinje, sirkel og klotoide",
        "pages": "2–3",
        "body": "Rettlinjen har null krumning; sirkelkurven har konstant krumning og radius. Klotoiden gir gradvis endring i krumning mellom rettlinjer og sirkler eller sirkler med ulike radier. Formelen er A² = R·L, der A er klotoideparameter, R radius og L klotoidelengde. Eksempel: R = 400 m og L = 100 m gir A = 200 m. En større A ved samme sluttradius gir lengre overgang."
      },
      {
        "title": "Fart, sidefriksjon og minste radius",
        "pages": "2–3",
        "body": "Ved kurvekjøring må sidekrefter motvirkes av overhøyde og tilgjengelig sidefriksjon. Den forenklede formelen i notatet er Rmin = V²/[127(fk + emax)], med fart i km/t, friksjon og overhøyde som dimensjonsløse tall. Ved uendret friksjon og overhøyde gir dobling av fart fire ganger nødvendig radius. Totalfriksjon må fordeles mellom sidefriksjon og bremsefriksjon."
      },
      {
        "title": "Tverrprofil og overhøyde",
        "pages": "4–5",
        "body": "Tverrfall er kjørebanens helning på tvers. På en rett tofeltsveg brukes normalt takfall for vannavrenning. I kurver brukes ensidig overhøyde (e) for å bidra til å motvirke sidekrefter. Endring mellom takfall og overhøyde må skje gradvis. Breddeutvidelse ved små radier gir plass til kjøretøyenes sporing; i notatet fordeles utvidelsen mellom kjørefeltene. I 2026-notatet er vanlig takfall på asfaltert rettstrekning 3 %, og overhøyde opp til 8 %. Bruk e_d = |e_slutt − e_start| ved beregning av nødvendig overgangslengde L₀ = 9,2·V·e_d, der tverrfallene har fortegn og oppgis som desimaltall."
      },
      {
        "title": "Stoppsikt, møtesikt og forbikjøringssikt",
        "pages": "5–6",
        "body": "Stoppsikt skal gi tid og avstand til å oppdage et hinder, reagere og stoppe. Møtesikt gjelder møtende kjøretøy, og forbikjøringssikt gjelder sikker forbikjøring. Stoppsikt må ivaretas langs hele strekningen. Siktkontroll må gjøres på den samlede geometrien, også der sideterreng eller kombinasjon av kurver kan begrense sikten."
      },
      {
        "title": "Vertikalkurvatur: høybrekk og lavbrekk",
        "pages": "5–6",
        "body": "Vertikallinjen består av stigninger og overgangskurver. Høybrekk kan skjule objekter bak toppen, så siktkravet påvirker minste radius. I lavbrekk påvirkes kravene blant annet av vertikalakselerasjon og kjørekomfort. Notatet viser sammenheng mellom høybrekkradius, siktlengde og øye-/objekthøyder. Kombiner vertikal- og horisontalkurvatur og kontroller den ferdige romkurven."
      }
    ]
  },
  {
    "id": "landskap",
    "title": "Vegen i landskapet",
    "source": "BYGT1102 Notat Vegen i landskapet 2026.pdf",
    "kind": "Forelesningsnotat · 9 sider",
    "summary": [
      "Vegen skal være sikker og effektiv, samtidig som lokalisering og utforming tilpasses landskap og arealbruk. Landskapshensyn bør være premiss fra tidlig planfase, ikke et tiltak etter bygging.",
      "Landskapets hovedgrupper er landformer, vegetasjon, vann og menneskeskapte elementer. Åpent, sammensatt og lukket landskap gir ulike visuelle rom og rammer for veglinjen.",
      "Vegen vurderes som visuell linje, skala, terrenginngrep og reiseopplevelse. Skjæringer, fyllinger og grøfter kan bli dominerende hvis de ikke tilpasses terreng.",
      "Kontinuitet, rytme, variasjon og harmoni kan styrke reiseopplevelsen. God optisk ledning hjelper føreren å tolke vegens videre forløp; utsyn og optisk ledning kan komme i konflikt."
    ],
    "cards": [
      {
        "id": "p-landskap-1",
        "q": "Når bør landskapstilpasning vektlegges?",
        "a": "Allerede i tidlig planlegging",
        "opts": [
          "Allerede i tidlig planlegging",
          "Først etter ferdig bygging",
          "Bare ved maling av vegutstyr",
          "Kun under asfaltproduksjon"
        ],
        "pages": "1"
      },
      {
        "id": "p-landskap-2",
        "q": "Hvilke fire hovedgrupper deles landskapselementene inn i?",
        "a": "Landformer, vegetasjon, vann og menneskeskapte elementer",
        "opts": [
          "Landformer, vegetasjon, vann og menneskeskapte elementer",
          "Asfalt, grus, betong og stål",
          "Fart, friksjon, trafikk og overhøyde",
          "Skjæring, kjørefelt, vegskilt og lys"
        ],
        "pages": "1"
      },
      {
        "id": "p-landskap-3",
        "q": "Hva kjennetegner et lukket landskap?",
        "a": "Tydelige romlige avgrensninger fra terreng eller vegetasjon",
        "opts": [
          "Tydelige romlige avgrensninger fra terreng eller vegetasjon",
          "Store flater uten visuelle avgrensninger",
          "Kun asfalt og ingen vegetasjon",
          "Ingen terrengformer"
        ],
        "pages": "2"
      },
      {
        "id": "p-landskap-4",
        "q": "Hvilke inngrep er ofte visuelt fremtredende langs en veg?",
        "a": "Skjæringer, fyllinger og grøfter",
        "opts": [
          "Skjæringer, fyllinger og grøfter",
          "Usynlige referansekoordinater",
          "Bitumenets penetrasjonsverdi",
          "Transportmodellens matriser"
        ],
        "pages": "2"
      },
      {
        "id": "p-landskap-5",
        "q": "Hva er formålet med god optisk ledning?",
        "a": "Hjelpe trafikanten å forstå og følge vegens videre forløp visuelt",
        "opts": [
          "Hjelpe trafikanten å forstå og følge vegens videre forløp visuelt",
          "Hindre all utsikt langs vegen",
          "Øke variasjonen i hastighet ukontrollert",
          "Erstatte geometriske sikkerhetskrav"
        ],
        "pages": "2–6"
      },
      {
        "id": "p-landskap-6",
        "q": "Hvorfor må vegens skala tilpasses landskapet?",
        "a": "Dimensjonene og kurvaturen påvirker hvordan vegen oppleves i omgivelsene",
        "opts": [
          "Dimensjonene og kurvaturen påvirker hvordan vegen oppleves i omgivelsene",
          "Vegens skala avgjør bare filstørrelsen på kartet",
          "Alle veger må ha identisk bredde uansett landskap",
          "For å unngå å vurdere terrenginngrep"
        ],
        "pages": "2"
      }
    ],
    "detail": [
      {
        "title": "Transportfunksjon og landskapshensyn",
        "pages": "1–2",
        "body": "Vegen skal fungere som en sikker og effektiv transportåre, men også inngå i omgivelsene. Estetikk vurderes både fra utsiden og som reiseopplevelse. Vegens lineære form, skala og sideinngrep påvirker landskapet; kryss kan være spesielt arealkrevende."
      },
      {
        "title": "Landskapets bestanddeler og rom",
        "pages": "2–3",
        "body": "Landformer, vegetasjon, vann og menneskeskapte elementer skaper forskjellige landskapskarakterer. Åpent, sammensatt og lukket landskap har ulike romlige avgrensninger. Landskapsrom kan forstås med gulv, vegger og tak; terreng og vegetasjon kan danne vegger, mens flater kan fungere som gulv."
      },
      {
        "title": "Lokalisering i randsoner og terrengformer",
        "pages": "3–5",
        "body": "Overganger mellom bratt og flatt terreng, vegetert og åpent område eller vann og land er randsoner. Notatet viser eksempler på gunstig og ugunstig plassering i slike overganger. Følg hovedretningene i terrenget og tilpass dimensjonene til landskapets skala: store, stive veger må i større grad følge overordnede former, mens små veger kan tilpasses mer lokalt."
      },
      {
        "title": "Landskapsanalyse og samlet romkurve",
        "pages": "5–6",
        "body": "Naturtyper, topografi, kulturhistorie, dyreliv og øvrige landskapsegenskaper bør kartlegges. Horisontalplan, lengdeprofil og tverrprofil er projeksjoner av samme romkurve. Å optimalisere dem hver for seg kan gi en dårlig helhet selv om minimumskrav er oppfylt. Bruk prosjekteringsverktøy til å vurdere den synlige veglinjen."
      },
      {
        "title": "Optisk ledning og synsforhold",
        "pages": "6–7",
        "body": "God optisk ledning gir trafikanten en intuitiv forståelse av hvor vegen fortsetter, også inn i neste landskapsrom. Terreng, vegetasjon og andre elementer kan støtte ledningen. Utsyn kan komme i konflikt med optisk ledning. Fart påvirker synsvinkelen; sikt, orientering og oppmerksomhet må vurderes sammen."
      },
      {
        "title": "Kontinuitet, harmonisk geometri og terrenginngrep",
        "pages": "8–9",
        "body": "Brå visuelle knekkvirkninger kan oppstå ved kombinasjon av rette og krumme linjer eller for liten vertikalradius ved store stigningsendringer. Overgangskurver gir glattere forløp. Skjæringer og fyllinger bør vurderes ut fra sikkerhet, stabilitet og estetikk. Variasjon og landemerker kan motvirke monotoni og støtte reiseopplevelsen."
      }
    ]
  },
  {
    "id": "its",
    "title": "Evolution in ITS",
    "source": "Evolution_in_ITS.pdf",
    "kind": "Fagartikkel · 6 sider",
    "summary": [
      "ITS (Intelligent Transport Systems) er bruk av informasjons- og kommunikasjonsteknologi i transport. Tidlige systemer var dominert av myndighetenes styring, telling og betalingsinnkreving.",
      "Digital kommunikasjon, lagring og databehandling har utvidet ITS fra enkeltstående systemer til nettverk, åpne data og tjenester. Variable meldingsskilt, ruteinformasjon og datainnsamling er eksempler.",
      "C-ITS bygger på samvirke og kommunikasjon mellom transportaktører, kjøretøy og infrastruktur. Automatisering og kommunikasjon kan kombineres for sikkerhet og effektivitet.",
      "Artikkelen beskriver tre utviklingsretninger: myndighetsstyrte kontrollsystemer, kommersielle innovative tjenester og datadrevet gjenbruk/analyse for ny kunnskap. Historiske teknologidetaljer i artikkelen er ikke dagens krav."
    ],
    "cards": [
      {
        "id": "p-its-1",
        "q": "Hva betyr ITS?",
        "a": "Intelligente transportsystemer som bruker informasjons- og kommunikasjonsteknologi",
        "opts": [
          "Intelligente transportsystemer som bruker informasjons- og kommunikasjonsteknologi",
          "Et system for å teste asfaltens stivhet",
          "En kartprojeksjon for tunnelmåling",
          "Kun mekaniske sporveksler"
        ],
        "pages": "1"
      },
      {
        "id": "p-its-2",
        "q": "Hva var et viktig tidlig bruksområde for ITS?",
        "a": "Trafikkstyring, telling og betalingsinnkreving",
        "opts": [
          "Trafikkstyring, telling og betalingsinnkreving",
          "Fremstilling av bitumen",
          "Laboratorieforsøk på frost",
          "Manuell geometrisk nivellering"
        ],
        "pages": "1–2"
      },
      {
        "id": "p-its-3",
        "q": "Hva kjennetegner C-ITS?",
        "a": "Samvirke gjennom kommunikasjon mellom transportaktører og systemer",
        "opts": [
          "Samvirke gjennom kommunikasjon mellom transportaktører og systemer",
          "Et system som aldri utveksler informasjon",
          "Kun analog betaling ved bomstasjoner",
          "En metode for komprimering av vegmaterialer"
        ],
        "pages": "3–4"
      },
      {
        "id": "p-its-4",
        "q": "Hva er et eksempel på et ITS-tiltak for trafikantinformasjon?",
        "a": "Variable meldingsskilt",
        "opts": [
          "Variable meldingsskilt",
          "Fast asfaltprøve i et laboratorium",
          "En jordprøve uten sensor",
          "En ordinær grøft uten kommunikasjon"
        ],
        "pages": "1–3"
      },
      {
        "id": "p-its-5",
        "q": "Hva innebærer den datadrevne utviklingsretningen?",
        "a": "Gjenbruke og analysere data fra ITS for ny kunnskap om transportsystemet",
        "opts": [
          "Gjenbruke og analysere data fra ITS for ny kunnskap om transportsystemet",
          "Slette alle trafikkmålinger etter registrering",
          "Kun bygge nye fysiske veger",
          "Erstatte målinger med tilfeldige tall"
        ],
        "pages": "5–6"
      },
      {
        "id": "p-its-6",
        "q": "Hvilke utviklingsretninger omtales i artikkelens oppsummering?",
        "a": "Kontroll/styring, kommersielle innovasjoner og dataanalyse",
        "opts": [
          "Kontroll/styring, kommersielle innovasjoner og dataanalyse",
          "Kun sporveksler, ballast og sviller",
          "Kun asfalt, salt og grus",
          "Kun bompenger uten annen teknologi"
        ],
        "pages": "6"
      }
    ],
    "detail": [
      {
        "title": "Begrepet ITS og tidlig utvikling",
        "pages": "1–2",
        "body": "Intelligent Transport Systems bruker informasjons- og kommunikasjonsteknologi i transport, inklusive kjøretøy, infrastruktur og trafikantinformasjon. Artikkelen beskriver tidlige, ofte myndighetsstyrte systemer for bompengeinnkreving, trafikktelling og trafikkstyring. Kommunikasjon, datalagring og behandlingskapasitet begrenset opprinnelig mulighetene."
      },
      {
        "title": "Fra enkeltstående systemer til tjenester",
        "pages": "2–3",
        "body": "Skilt, radio og variable meldingsskilt var sentrale kanaler. Billigere lagring og bedre kommunikasjon har gjort større datamengder og tjenester fra kommersielle aktører mulig. Slike aktører kan operere på tvers av landegrenser, mens myndighetssystemer ofte er knyttet til et nasjonalt vegnett. Offentlige data kan brukes som grunnlag for andre tjenester."
      },
      {
        "title": "Crowdsourcing og sikkerhet",
        "pages": "3",
        "body": "Kjøretøy og brukere kan levere observasjoner som gir informasjon om trafikkforhold. Artikkelen fremhever muligheten for å dele data med vegmyndigheter, men også utfordringer knyttet til informasjonssikkerhet. Et kjøretøy som kobles til omverdenen, må kunne håndtere nye digitale risikoer."
      },
      {
        "title": "C-ITS og samvirke",
        "pages": "3–4",
        "body": "Kooperative ITS-systemer utveksler informasjon mellom aktører i transportsystemet. Artikkelen beskriver ulike kommunikasjonsløsninger, blant annet mobilbasert kommunikasjon i NordicWay. Standardisering er viktig for at tjenester skal fungere på tvers av systemer. Teknologivalg og prosjekter omtalt i artikkelen er fra 2017."
      },
      {
        "title": "Fra sensordata til kunnskap",
        "pages": "4–6",
        "body": "Tradisjonelle stasjonære sensorer observerer trafikken ved et punkt; mobile sensorer følger forflytninger. Økende datamengde og datatyper krever mer avanserte verktøy. Eksemplet med hastighetsdata i Strindheimtunnelen viser hvordan et spørsmål undersøkes gjennom rensing, strukturering og aggregering av data. En trenger også transportfaglig kompetanse for å tolke resultatene."
      },
      {
        "title": "Tre utviklingsretninger",
        "pages": "6",
        "body": "Artikkelen fremhever myndighetenes kontroll- og styringssystemer, kommersielle tjenester og datadrevet gjenbruk av informasjon. En ITS-løsning bør vurderes ut fra hva den faktisk bidrar med, for eksempel sikkerhet, framkommelighet eller bedre kunnskapsgrunnlag, ikke bare om den bruker ny teknologi."
      }
    ]
  },
  {
    "id": "frost",
    "title": "Frostsikring av veger",
    "source": "Lecture note - Frost protection of roads.pdf",
    "kind": "Forelesningsnotat · 12 sider",
    "summary": [
      "Telehiv skyldes vekst av islinser i telefarlige jordarter. Tre vilkår må være til stede: tilstrekkelig kulde over tid, tilgang på vann og telefarlige materialer. Islinser kan trekke til seg vann; silt er ofte særlig utsatt.",
      "Frostmengde summerer kulde over tid i timegrader (h°C). Vintre varierer, og returperioder brukes til å beskrive dimensjonerende frostbelastning.",
      "Telehiv kan gi ujevnheter og skader; under tining kan smeltevann bli stående over frosne lag, redusere bæreevnen og øke faren for deformasjon.",
      "Frostsikring innebærer ikke-telefarlige materialer, egnede lagtykkelser, drenering og eventuelt isolasjon. Materialer klassifiseres T1–T4 fra lite/ikke telefarlig til svært telefarlig. Pukk, lette masser og XPS omtales som mulige tiltak."
    ],
    "cards": [
      {
        "id": "p-frost-1",
        "q": "Hvilke tre vilkår må være oppfylt for telehiv?",
        "a": "Kulde over tilstrekkelig tid, vanntilgang og telefarlig materiale",
        "opts": [
          "Kulde over tilstrekkelig tid, vanntilgang og telefarlig materiale",
          "Salt, asfalt og tung trafikk",
          "Kun lav temperatur, uten vann eller jord",
          "Høy lufttemperatur, tørt materiale og lys"
        ],
        "pages": "3–6"
      },
      {
        "id": "p-frost-2",
        "q": "Hva gir vekst i telehiv?",
        "a": "Islinser som får tilført vann",
        "opts": [
          "Islinser som får tilført vann",
          "Kun luftbobler i tørr pukk",
          "Smelting av asfalt i sommerperioden",
          "Økt vegbredde"
        ],
        "pages": "3–6"
      },
      {
        "id": "p-frost-3",
        "q": "Hva beskriver frostmengden?",
        "a": "Integrert kuldebelastning over tid, typisk i timegrader",
        "opts": [
          "Integrert kuldebelastning over tid, typisk i timegrader",
          "Kun vinterens laveste temperatur",
          "Årlig antall regndager",
          "Mengden salt per kjøretøykilometer"
        ],
        "pages": "4–5"
      },
      {
        "id": "p-frost-4",
        "q": "Hvorfor blir bæreevnen ofte dårligere under teleløsningen?",
        "a": "Smeltevann kan hope seg opp fordi dypere lag fortsatt er frosne",
        "opts": [
          "Smeltevann kan hope seg opp fordi dypere lag fortsatt er frosne",
          "Alt vann fordamper momentant",
          "Undergrunnen blir alltid tørrere enn normalt",
          "Islinsene øker stivheten etter smelting"
        ],
        "pages": "6–7"
      },
      {
        "id": "p-frost-5",
        "q": "Hvilken klasse er mest telefarlig i T1–T4-systemet?",
        "a": "T4",
        "opts": [
          "T4",
          "T1",
          "T2",
          "T3"
        ],
        "pages": "8"
      },
      {
        "id": "p-frost-6",
        "q": "Hva kan brukes til å redusere risikoen for telehiv?",
        "a": "Ikke-telefarlige materialer, drenering og egnet isolasjon",
        "opts": [
          "Ikke-telefarlige materialer, drenering og egnet isolasjon",
          "Tilførsel av finstoff og vann til frysefronten",
          "Redusere alle frostsikringslag uten vurdering",
          "Kun ny vegoppmerking"
        ],
        "pages": "8–11"
      }
    ],
    "detail": [
      {
        "title": "Telehiv og islinser",
        "pages": "3–6",
        "body": "Telehiv krever frost som trenger ned i konstruksjonen, vanntilførsel og telefarlige materialer. Når islinser vokser ved frysefronten, kan vann transporteres mot dem og gi betydelig løft. Ujevne forhold langs og på tvers av vegen gir differensielle løft, som ofte er mer problematiske enn et jevnt løft."
      },
      {
        "title": "Frostmengde og returperiode",
        "pages": "3–5",
        "body": "Frostindeks beskriver samlet kuldepåkjenning i tid og temperatur, ofte timegrader (h°C). Den skiller en kort kald periode fra langvarig frost. Dimensjonerende frostmengder knyttes til returperioder: F100 har i notatet 1 % sannsynlighet for å bli overskredet i et enkelt år. Topografi, vind og nærhet til åpent vann påvirker lokale forhold."
      },
      {
        "title": "Vanntransport og kornstørrelse",
        "pages": "6",
        "body": "Grove materialer har store porer og lavt kapillært sug, selv om vann kan strømme forholdsvis lett gjennom dem. Leire har stort kapillært potensial, men lav hydraulisk permeabilitet. Silt har ofte en ugunstig kombinasjon av god vanntilgang og porer som muliggjør vanntransport til frysefronten. Finstoffinnhold påvirker derfor telefarligheten."
      },
      {
        "title": "Teleløsning om våren",
        "pages": "7–8",
        "body": "Når øvre lag tiner mens dypere lag er frosne, kan vannet få problemer med å drenere ut. Vannfølsomme materialer får redusert resilient stivhet og motstand mot permanent deformasjon. Dermed kan spordannelse, oppsprekking og større spenninger i undergrunnen oppstå. Grusveger kan bli svært vanskelige å trafikkere."
      },
      {
        "title": "Materialvalg og frostisolasjon",
        "pages": "8–10",
        "body": "Det viktigste tiltaket er å unngå telefarlige materialer i frostsonen. Notatet omtaler T1–T4-klassifisering og laboratorietest av telehiv. Dersom utskifting ikke er praktisk eller økonomisk, kan tykkere lag av pukk eller isolerende materialer som lette masser og XPS vurderes. Isolasjon kan endre overflatetemperaturen og risikoen for rim; svake lettmaterialer må beskyttes mot for store spenninger."
      },
      {
        "title": "Drenering og rehabilitering",
        "pages": "11–12",
        "body": "God drenering har flere positive virkninger, men skal ikke være eneste tiltak mot telehiv. Ved rehabilitering må årsaken undersøkes, ikke bare sprekker eller ujevnheter dekkes. Erfaring med armering er blandet. Ved oppbløtte grusveger kan det være nødvendig å vente på drenering og vurdere alternativ transport, før tilførsel av nytt materiale og avretting."
      }
    ]
  },
  {
    "id": "salt",
    "title": "Vegsalting",
    "source": "Lecture notes Road Salting.pdf",
    "kind": "Forelesningsnotat · 8 sider",
    "summary": [
      "Salt brukes forebyggende mot tilfrysing/rim (anti-icing), mot binding mellom snø/is og dekke og ved fjerning av eksisterende is (deicing). Kjemisk salting senker vannets frysepunkt.",
      "Fasediagrammet viser sammenheng mellom konsentrasjon og frysepunkt ned til eutektisk punkt. Etter metning gir mer salt uoppløste krystaller; frysepunktet øker ikke automatisk igjen ved mer salt.",
      "Når saltvann fryser over eutektisk temperatur, blir saltet konsentrert i gjenværende væske. Brine pockets mellom krystaller svekker isens struktur og adhesjon; snø blir lettere å fjerne.",
      "Salting avhenger av vannmengde, temperatur og riktig tidspunkt. Smelting krever varme, og fortynning av saltlake kan øke frysepunktet og stoppe smelting. Fast salt kan gi et lager som løses opp etter hvert."
    ],
    "cards": [
      {
        "id": "p-salt-1",
        "q": "Hva betyr anti-icing?",
        "a": "Forebyggende tiltak for å hindre at våt veg fryser eller rim dannes",
        "opts": [
          "Forebyggende tiltak for å hindre at våt veg fryser eller rim dannes",
          "Å fjerne allerede dannet is med mekanisk sliping alene",
          "Å øke vannets frysepunkt",
          "Å måle vegens ÅDT"
        ],
        "pages": "1"
      },
      {
        "id": "p-salt-2",
        "q": "Hvordan påvirker oppløst salt vannets frysepunkt?",
        "a": "Det senker frysepunktet fram mot eutektisk punkt",
        "opts": [
          "Det senker frysepunktet fram mot eutektisk punkt",
          "Det hever alltid frysepunktet",
          "Det endrer bare vannets farge",
          "Det har ingen effekt på faseovergang"
        ],
        "pages": "1–2"
      },
      {
        "id": "p-salt-3",
        "q": "Hva beskriver eutektisk punkt i fasediagrammet?",
        "a": "Laveste temperatur der væskefasen kan eksistere i systemet ved den aktuelle sammensetningen",
        "opts": [
          "Laveste temperatur der væskefasen kan eksistere i systemet ved den aktuelle sammensetningen",
          "Vannets kokepunkt",
          "Den maksimale temperaturen for asfaltproduksjon",
          "Temperaturen der all tørr snø smelter uten varme"
        ],
        "pages": "2"
      },
      {
        "id": "p-salt-4",
        "q": "Hva skjer med saltet når en del av saltløsningen fryser?",
        "a": "Saltet blir konsentrert i den gjenværende væsken",
        "opts": [
          "Saltet blir konsentrert i den gjenværende væsken",
          "Det fordamper umiddelbart",
          "Det blir alltid jevnt fordelt i ren is",
          "Det omdannes til bitumen"
        ],
        "pages": "3"
      },
      {
        "id": "p-salt-5",
        "q": "Hvorfor kan salt gjøre islaget lettere å fjerne?",
        "a": "Saltlake i små lommer svekker bindingene i isen",
        "opts": [
          "Saltlake i små lommer svekker bindingene i isen",
          "Saltet gjør alltid alle iskrystaller sterkere",
          "Det fjerner behovet for mekanisk snørydding",
          "Det gjør vannets frysepunkt lik 100 °C"
        ],
        "pages": "4"
      },
      {
        "id": "p-salt-6",
        "q": "Hva kan skje når saltlake fortynnes av smeltet snø og is?",
        "a": "Frysepunktet stiger, og smeltingen kan stoppe",
        "opts": [
          "Frysepunktet stiger, og smeltingen kan stoppe",
          "Frysepunktet synker uten grense",
          "Saltet blir automatisk mer konsentrert",
          "Alt vann blir umiddelbart gass"
        ],
        "pages": "5–6"
      }
    ],
    "detail": [
      {
        "title": "Tre formål med salting",
        "pages": "1",
        "body": "Anti-icing er å forebygge at våt veg fryser eller rim oppstår. Anti-compaction reduserer bindinger i snø og mellom snø og veg, slik at mekanisk fjerning blir lettere. De-icing brukes for å smelte eksisterende tynne islag. Tiltakene har ulike mål; riktig dosering og tidspunkt må vurderes deretter."
      },
      {
        "title": "Fasediagram og frysepunkt",
        "pages": "2",
        "body": "Når salt løses i vann, senkes frysepunktet. Fasediagrammet beskriver sammenhengen mellom temperatur, saltkonsentrasjon og hvilke faser som er til stede. Eutektisk punkt er den laveste temperaturen der løsningen kan være flytende i det aktuelle salt-vann-systemet. Mer salt gir ikke ubegrenset senking av frysepunktet. Venstre gren er isdannelseskurven, høyre gren er saltets løselighetskurve. På høyre gren kan fast salt felles ut uten at vannet fryser. I pensum er eutektisk punkt omtrent −21 °C ved 23 masseprosent NaCl; dette er en teoretisk grense, ikke en praktisk garanti for effektiv salting ved denne temperaturen."
      },
      {
        "title": "Vannmengde og nødvendig salt",
        "pages": "2–3",
        "body": "En dose må vurderes ut fra hvor mye vann som finnes på vegoverflaten, ikke bare lufttemperaturen. Notatet skiller mellom litt fuktig, fuktig, våt, svært våt og rennende vann. Ved mer vann kreves mer oppløst salt for å nå samme konsentrasjon. Fordampning og nedbør kan endre tilstanden etter utlegging. For massefraksjon c gjelder c = m_s/(m_s + m_v). Eksempel: 20 g salt i 200 g vann gir 9,09 masseprosent. Hvis ønsket konsentrasjon er kjent, blir m_s = c·m_v/(1−c), med c som desimaltall."
      },
      {
        "title": "Saltkonsentrering under frysing",
        "pages": "3–4",
        "body": "Når noe av vannet fryser, blir saltet konsentrert i den gjenværende væskefasen. Frysepunktet for denne væsken blir da lavere. Salting kan derfor gjøre at frysing skjer gradvis over et temperaturområde. Saltlake mellom iskrystaller påvirker isens struktur og kan redusere sammenbindingen."
      },
      {
        "title": "Snø, sintring og adhesjon",
        "pages": "4–5",
        "body": "Sintring er dannelse av bindinger mellom snøkorn. Adhesjon beskriver binding mellom snø og vegdekke. Flytende vann kan gjøre bindinger raske. Salting ved snøfall kan svekke bindingene slik at snøen lettere fjernes mekanisk. Notatet understreker at teorigrunnlaget for nøyaktig anti-compaction-dosering er begrenset."
      },
      {
        "title": "Smelting, varme og fortynning",
        "pages": "5–6",
        "body": "Smelting krever energi. Salt gjør det mulig for is å smelte ved lavere temperatur, men tilfører ikke automatisk all nødvendig smeltevarme. Når isen smelter, fortynnes saltlaken; frysepunktet kan stige, og smeltingen kan stoppe. Forklar derfor både frysepunktsenkning, energitilgang og endret konsentrasjon når du drøfter de-icing."
      }
    ]
  },
  {
    "id": "ugm",
    "title": "Ubundne granulære materialer",
    "source": "Properties of unbound granular materials.pdf",
    "kind": "Forelesningsnotat · 18 sider",
    "summary": [
      "Ubundne materialer i bære- og forsterkningslag fordeler hjullaster og beskytter svak undergrunn. Materialoppførsel påvirkes av kornfordeling, form, overflatetekstur, mineralogi, vanninnhold og komprimering.",
      "For mye finstoff og vann kan redusere friksjon og bæreevne og øke telefarlighet. Komprimering øker kontakt mellom korn, men fuktighet og kornfordeling bestemmer responsen.",
      "Rutinetester: sikting gir kornfordeling, flisighetsindeks og shape index beskriver kornform, Micro-Deval motstand mot slitasje, Los Angeles motstand mot slag; Proctor undersøker komprimering og vanninnhold.",
      "Avanserte treaksialforsøk viser spenningsavhengig resilient stivhet. Gjentatte laster gir små permanente tøyninger per syklus som kan akkumuleres til spor. Shakedown-teori skiller stabilisering fra fortsatt deformasjon."
    ],
    "cards": [
      {
        "id": "p-ugm-1",
        "q": "Hva er hovedoppgaven til ubundne bære- og forsterkningslag?",
        "a": "Fordele last og beskytte svak undergrunn mot høye spenninger",
        "opts": [
          "Fordele last og beskytte svak undergrunn mot høye spenninger",
          "Kun gi vegdekket riktig farge",
          "Hindre all vanngjennomgang uansett gradering",
          "Erstatte all asfalt på alle veger"
        ],
        "pages": "3"
      },
      {
        "id": "p-ugm-2",
        "q": "Hvorfor kan mye finstoff og vann være ugunstig?",
        "a": "Det kan øke vannfølsomheten og redusere materialets mekaniske ytelse",
        "opts": [
          "Det kan øke vannfølsomheten og redusere materialets mekaniske ytelse",
          "Det gjør alltid alle korn sterkere",
          "Det reduserer alltid telefarligheten",
          "Det fjerner behov for komprimering"
        ],
        "pages": "4–5"
      },
      {
        "id": "p-ugm-3",
        "q": "Hva måler sikteanalysen?",
        "a": "Kornstørrelsesfordeling og finstoffinnhold",
        "opts": [
          "Kornstørrelsesfordeling og finstoffinnhold",
          "Bitumenets mykningspunkt",
          "Trafikkens gjennomsnittsfart",
          "Sporvekselens stilling"
        ],
        "pages": "7"
      },
      {
        "id": "p-ugm-4",
        "q": "Hva er hovedforskjellen mellom Micro-Deval og Los Angeles-test?",
        "a": "Micro-Deval vektlegger slitasje; Los Angeles vektlegger slagpåkjenning",
        "opts": [
          "Micro-Deval vektlegger slitasje; Los Angeles vektlegger slagpåkjenning",
          "Begge måler kun saltinnhold",
          "Los Angeles er en vanninnholdstest; Micro-Deval er en kartprojeksjon",
          "Micro-Deval måler bare asfaltens temperatur"
        ],
        "pages": "8"
      },
      {
        "id": "p-ugm-5",
        "q": "Hva brukes Proctor-forsøk til?",
        "a": "Undersøke komprimeringsegenskaper ved ulike vanninnhold",
        "opts": [
          "Undersøke komprimeringsegenskaper ved ulike vanninnhold",
          "Finne en vegs årsdøgntrafikk",
          "Måle sidefriksjon mellom bil og asfalt direkte",
          "Bestemme GNSS-posisjon"
        ],
        "pages": "9"
      },
      {
        "id": "p-ugm-6",
        "q": "Hvorfor er permanent deformasjon viktig selv om deformasjonen per lastsyklus er liten?",
        "a": "Den kan akkumuleres over mange belastninger og gi spor",
        "opts": [
          "Den kan akkumuleres over mange belastninger og gi spor",
          "Den forsvinner alltid fullstendig etter hver last",
          "Den gjør bare materialet tyngre uten geometrisk endring",
          "Den oppstår bare når vegen ikke belastes"
        ],
        "pages": "12–14"
      }
    ],
    "detail": [
      {
        "title": "Oppgave i vegkonstruksjonen",
        "pages": "2–4",
        "body": "Ubundne granulære materialer brukes særlig i bære- og forsterkningslag. De fordeler kjøretøylast, beskytter svak undergrunn og gir en fast plattform for asfaltlagene. Høy elastisk eller resilient stivhet reduserer deformasjon og bidrar til god lastfordeling. Lagene kan også bidra til frostsikring."
      },
      {
        "title": "Kornfordeling, form og mineralogi",
        "pages": "4–5",
        "body": "Kornfordeling, kornform, overflatetekstur, materialstyrke, finstoff, vanninnhold og komprimering påvirker oppførselen. Materialet bør ha et stabilt kornskjelett. For mye finstoff kan gjøre materialet særlig vannfølsomt; vann reduserer friksjon og kan redusere motstanden mot slitasje."
      },
      {
        "title": "Fukt og komprimering",
        "pages": "5–6, 9",
        "body": "Vanninnhold påvirker muligheten for å komprimere en godt gradert masse. Proctorforsøk brukes til å finne optimalt vanninnhold og maksimal tørrdensitet for gitt komprimeringsarbeid. Feltkomprimering kan sammenlignes med laboratoriets referansedensitet. Resultatet påvirkes også av komprimeringsmetoden, ikke bare densiteten."
      },
      {
        "title": "Rutinetester av kornmaterialer",
        "pages": "7–9",
        "body": "Sikteanalyse gir kornfordelingskurven. Flisighetsindeks og shape index beskriver kornform. Micro-Deval undersøker slitestyrke ved påvirkning av blant annet vann og stålkuler. Los Angeles-forsøk undersøker motstand mot nedbrytning ved mekanisk påkjenning. Testresultatene karakteriserer materialet, men gir begrenset direkte informasjon om hele vegens oppførsel."
      },
      {
        "title": "Avansert treaksialtesting og resilient respons",
        "pages": "10–12",
        "body": "Treaksialforsøk gir mer realistisk kontroll over spenningsnivå og gjentatte belastninger. Resilient modulus beskriver den gjenvinnbare, elastiske responsen. Materialet er ikke-lineært og spenningsavhengig; notatets eksempel viser langt høyere modulus ved 300 kPa middelspenning enn ved 50 kPa. En konstant lineær modulus kan derfor være en grov forenkling."
      },
      {
        "title": "Permanent tøyning og shakedown",
        "pages": "13–15",
        "body": "En lastsyklus kan gi liten permanent tøyning, men summen over mange lastsykluser kan bli stor og skape spor. Shakedown-inndelingen skiller responser der materialet stabiliseres fra responser der permanent deformasjon fortsetter eller akselererer. Tidligere belastningshistorie påvirker forsøksresultater. Vurder både elastisk lastfordeling og langtidsmotstand mot permanente deformasjoner."
      }
    ]
  },
  {
    "id": "rtm",
    "title": "Transportanalyser og transportmodeller",
    "source": "Transportmodeller H24.pdf",
    "kind": "Pensumhefte · 28 sider",
    "summary": [
      "Transportanalyser vurderer hvordan tiltak endrer reisemønster og transportsystem, for eksempel trafikk, rutevalg, reisetid og transportmiddelfordeling. Modellens egnethet bestemmes av analyseformålet, skalaen og datagrunnlaget.",
      "Tradisjonell firetrinnsmetodikk: turfrekvens (hvor mange turer), turfordeling (hvor turene går), reisemiddelfordeling (hvordan), nettfordeling (hvilke ruter). Resultatet i et trinn inngår i neste.",
      "RTM bruker soner, transportnett, reisehensikter og reisevaneundersøkelser. Generaliserte reisekostnader kombinerer relevante kostnads- og tidskomponenter. Strategiske modeller brukes for overordnede valg; mer detaljerte modeller for lokal analyse.",
      "Nettfordeling kan itereres mot Wardrop-likevekt: ingen trafikant kan alene endre rute og få lavere generalisert kostnad. Beregninger sammenligner dagens situasjon, alternativ 0 og tiltaksscenarier; usikkerhet og forutsetninger må dokumenteres."
    ],
    "cards": [
      {
        "id": "p-rtm-1",
        "q": "Hva er riktig rekkefølge i firetrinnsmetodikken?",
        "a": "Turfrekvens, turfordeling, reisemiddelfordeling, nettfordeling",
        "opts": [
          "Turfrekvens, turfordeling, reisemiddelfordeling, nettfordeling",
          "Nettfordeling, turfrekvens, reisemiddel, turfordeling",
          "Turfordeling, nettfordeling, turfrekvens, reisemiddel",
          "Reisemiddel, nettfordeling, turfordeling, turfrekvens"
        ],
        "pages": "23–24"
      },
      {
        "id": "p-rtm-2",
        "q": "Hva beregnes i turfrekvenstrinnet?",
        "a": "Antall turer som genereres i soner for ulike reisehensikter",
        "opts": [
          "Antall turer som genereres i soner for ulike reisehensikter",
          "Hvilket kjørefelt alle biler velger",
          "Hvilke asfaltmaterialer som skal brukes",
          "Kun avstanden mellom vegkryss"
        ],
        "pages": "23"
      },
      {
        "id": "p-rtm-3",
        "q": "Hva beregnes i turfordelingstrinnet?",
        "a": "Hvordan turene fordeles mellom soner",
        "opts": [
          "Hvordan turene fordeles mellom soner",
          "Hvor mye bitumen hver sone produserer",
          "Hvilken sidefriksjon vegen har",
          "Hvor mange vegskilt som skal settes opp"
        ],
        "pages": "23"
      },
      {
        "id": "p-rtm-4",
        "q": "Hva er formålet med reisemiddelfordeling?",
        "a": "Bestemme hvordan turer fordeles mellom transportmidler",
        "opts": [
          "Bestemme hvordan turer fordeles mellom transportmidler",
          "Fordele grus mellom bærelag",
          "Finne antall vegkryss alene",
          "Beregne frostindeks"
        ],
        "pages": "23"
      },
      {
        "id": "p-rtm-5",
        "q": "Hva betyr Wardrops likevektskriterium?",
        "a": "Ingen trafikant kan alene bytte valg og få lavere generalisert kostnad",
        "opts": [
          "Ingen trafikant kan alene bytte valg og få lavere generalisert kostnad",
          "Alle trafikanter må alltid velge den fysisk korteste ruten",
          "Alle ruter skal ha samme lengde i kilometer",
          "Ingen trafikanter får endre rute uansett kostnad"
        ],
        "pages": "21"
      },
      {
        "id": "p-rtm-6",
        "q": "Hva brukes alternativ 0 til?",
        "a": "Referansesituasjon for sammenligning med tiltaksscenarier",
        "opts": [
          "Referansesituasjon for sammenligning med tiltaksscenarier",
          "En situasjon med null trafikk uansett prognose",
          "En modell uten soner eller nett",
          "Et tilfeldig alternativ uten forutsetninger"
        ],
        "pages": "24"
      }
    ],
    "detail": [
      {
        "title": "Hva en transportanalyse skal svare på",
        "pages": "6–9",
        "body": "Transportanalyser bryter en sammensatt problemstilling ned i delspørsmål og undersøker konsekvensene av tiltak. Tiltak kan endre tilbud, reisetid eller pris, mens eksterne forhold som befolkningsvekst, inntekt og arealbruk påvirker etterspørselen. En analyse bør være objektiv, åpen, etterprøvbar og sammenlignbar."
      },
      {
        "title": "Trafikk og transport – ulike mål",
        "pages": "9–12",
        "body": "Trafikkarbeid måles i kjøretøykilometer. Transportarbeid måles i personkilometer eller tonnkilometer. Forskjellen er viktig fordi endret belegg per kjøretøy kan gi ulik utvikling i transportarbeid og trafikkarbeid. Resultater bør presenteres med forutsetninger og usikkerhet, uten en misvisende grad av tallpresisjon."
      },
      {
        "title": "Velg modell etter problemstillingen",
        "pages": "12–17",
        "body": "En modell er en forenklet beskrivelse av virkeligheten, og en god modell passer til analyseformålet. Strategiske modeller brukes for overordnede transport- og arealvalg, taktiske modeller for mer konkrete nettverksløsninger, og operasjonelle modeller for detaljerte trafikkforhold. Enkle elastisitetsberegninger kan passe for avgrensede tiltak med få relevante variabler."
      },
      {
        "title": "Enheter, soner, nett og kostnader",
        "pages": "18–22",
        "body": "En tur går mellom to turender og har en reisehensikt; flere turer kan danne en turkjede. Modellen deler området i soner representert med sentroider. Transportnettet består av lenker og noder, og turmatriser beskriver reiser mellom soner. Sonedata beskriver blant annet befolkning, aktiviteter og parkering. Generaliserte kostnader uttrykker relevante tids- og kostnadsbelastninger ved reisen."
      },
      {
        "title": "Firetrinnsmetodikken",
        "pages": "18, 23–24",
        "body": "1. Turfrekvens: hvor mange turer, gjerne fordelt på reisehensikt. 2. Turfordeling: mellom hvilke soner, resultatet er turmatriser. 3. Reisemiddelfordeling: fordeling på transportmidler, resultatet er reisemiddelspesifikke matriser. 4. Nettfordeling: turene fordeles på ruter i respektive nett. Tradisjonell metodikk er sekvensiell, slik at utdata fra ett trinn brukes i neste."
      },
      {
        "title": "Konvergens og scenarioer",
        "pages": "21, 24",
        "body": "I kapasitetsavhengig nettfordeling kan økende trafikk gi økt reisetid, som igjen påvirker rutevalg. Iterasjoner søker konvergens. Wardrops likevektskriterium betyr at ingen trafikant alene kan endre valg og få lavere generalisert kostnad. Dagens situasjon brukes til kalibrering og kontroll. Alternativ 0 beskriver utviklingen uten foreslått tiltak, og sammenlignes med tiltaksscenarioer. Det betyr ikke null trafikk."
      }
    ]
  },
  {
    "id": "jernbane",
    "title": "Slik fungerer jernbanen",
    "source": "slikfungererjernbanen_2012_web_oppsl.pdf",
    "kind": "Støttelitteratur · 23 PDF-sider (oppslag)",
    "summary": [
      "Jernbanesystemet omfatter trasé, spor, energiforsyning, signal- og teleanlegg. Underbygningen er fundamentet og håndterer grunnforhold, drenering og stabilitet; overbygningen omfatter ballast, sviller, skinner og sporveksler.",
      "Tog følger sporet og kan ikke styre fritt. Sporveksler og sikrede togveier muliggjør rutevalg. Kurvatur, overhøyde, stigning og hastighet må ses sammen med materiellet.",
      "Kapasitet påvirkes av enkelt-/dobbeltspor, kryssingsspor, hastighetsforskjeller, signalavstand og vedlikeholdsluker. På enkeltspor må tog møtes på egnede kryssingssteder.",
      "Kontaktledningsanlegg forsyner elektriske tog, mens signalanlegg, linjeblokk, togdeteksjon og automatisk togkontroll bidrar til sikker togframføring. Boken beskriver ERTMS og teleinfrastruktur med historisk 2012-kontekst."
    ],
    "cards": [
      {
        "id": "p-jernbane-1",
        "q": "Hva inngår i jernbanens overbygning?",
        "a": "Ballast, sviller, skinner og sporveksler",
        "opts": [
          "Ballast, sviller, skinner og sporveksler",
          "Bare undergrunn og dreneringsrør",
          "Kun signalmaster og kontaktledning",
          "Kun lokomotiver og vogner"
        ],
        "pages": "8, 22"
      },
      {
        "id": "p-jernbane-2",
        "q": "Hva er underbygningens oppgave?",
        "a": "Å være et stabilt fundament for jernbanesporet",
        "opts": [
          "Å være et stabilt fundament for jernbanesporet",
          "Å styre togets kjørecomputer",
          "Å levere strøm direkte til motoren",
          "Å bestemme tognummeret"
        ],
        "pages": "8"
      },
      {
        "id": "p-jernbane-3",
        "q": "Hvorfor trengs kryssingsspor på enkeltsporede baner?",
        "a": "For at tog kan møte eller passere hverandre på bestemte steder",
        "opts": [
          "For at tog kan møte eller passere hverandre på bestemte steder",
          "For å gi alle tog fri styring uten skinner",
          "For å hindre enhver møtende togtrafikk",
          "For å erstatte alle signalanlegg"
        ],
        "pages": "8–9"
      },
      {
        "id": "p-jernbane-4",
        "q": "Hva gjør en sporveksel?",
        "a": "Leder toget fra ett spor til et annet",
        "opts": [
          "Leder toget fra ett spor til et annet",
          "Måler spenningen i kontaktledningen",
          "Skifter automatisk alle tog til dieseldrift",
          "Øker ballastens kornstørrelse"
        ],
        "pages": "11, 17"
      },
      {
        "id": "p-jernbane-5",
        "q": "Hva er hensikten med linjeblokk og sikrede togveier?",
        "a": "Å hindre motstridende togbevegelser og bidra til sikker avstand",
        "opts": [
          "Å hindre motstridende togbevegelser og bidra til sikker avstand",
          "Å la tog kjøre inn på opptatt spor uten kontroll",
          "Å fjerne behovet for togdeteksjon",
          "Å øke temperaturen i skinnene"
        ],
        "pages": "16–18"
      },
      {
        "id": "p-jernbane-6",
        "q": "Hva kan begrense jernbanens kapasitet?",
        "a": "Enkeltspor, kryssingsmuligheter, ulike hastigheter og vedlikeholdsluker",
        "opts": [
          "Enkeltspor, kryssingsmuligheter, ulike hastigheter og vedlikeholdsluker",
          "Bare lokomotivets farge",
          "Bare lengden på kontaktledningsmastene",
          "Kun antall seter per vogn"
        ],
        "pages": "8–11"
      }
    ],
    "detail": [
      {
        "title": "Samspillet mellom infrastruktur og tog",
        "pages": "3, 8–9",
        "body": "Togframføring krever samvirke mellom kjøreveg, tog, energiforsyning, signalanlegg og teleanlegg. Underbygningen er fundamentet som bærer sporet og må ivareta stabilitet. Overbygningen består av skinner, sporveksler, sviller og ballast. Systemet må være dimensjonert slik at komponentene fungerer sammen."
      },
      {
        "title": "Kapasitet, kryssing og vedlikehold",
        "pages": "8–9, 11",
        "body": "På enkeltspor trenger tog kryssingsspor for å møte eller passere hverandre. Dobbeltspor gir større mulighet for samtidige togbevegelser. Kapasitet påvirkes også av togenes hastighetsforskjeller, signalering, kryssingsmuligheter og vedlikeholdsluker. Praktisk kapasitet er lavere enn en idealisert beregning med helt like tog og ingen forstyrrelser."
      },
      {
        "title": "Trasé, kurver og sporveksler",
        "pages": "10–11",
        "body": "Tog følger skinnene og kan ikke styre som en bil. Kurvekjøring gir sidekrefter som må håndteres ved valg av radius, fart og overhøyde. Overhøyderamper og overgangskurver gir gradvis endring. Stigninger påvirker fremføring og materiellets krav. Sporveksler leder toget fra ett spor til et annet, og togveien må sikres før passering."
      },
      {
        "title": "Strømforsyning",
        "pages": "12–15",
        "body": "Brosjyren beskriver omforming av strøm fra det ordinære nettet til jernbanens frekvens på 16⅔ Hz. Kontaktledningsanlegget omfatter ledninger, master, brytere og utstyr for å lede returstrømmen. Strømavtakeren overfører energi til toget. Kontaktledningsgeometri og mekanisk stabilitet blir særlig viktig ved høy hastighet."
      },
      {
        "title": "Signalanlegg og togdeteksjon",
        "pages": "16–18",
        "body": "Signalanlegg skal sikre togbevegelser og bidra til god utnyttelse av kapasiteten. Sporet deles inn i avsnitt; sporfelt eller akseltellere detekterer om et avsnitt er belagt. Linjeblokk og sikrede togveier hindrer motstridende bevegelser, og sporveksler i togveien låses. ATC overvåker togframføringen; brosjyren skiller mellom delvis og full utrustning og omtaler ERTMS som europeisk standard."
      },
      {
        "title": "Teleanlegg og trafikkstyring",
        "pages": "18–20",
        "body": "CTC og tognummersystem gir informasjon om togbevegelser og støtter fjernstyring. Teleanlegg omfatter kommunikasjonsnett, togradio og informasjonssystemer; brosjyren omtaler GSM-R og fiberbaserte transmisjonsnett. Husk at kilden er fra 2012: organisering, status og teknologitall er historiske, selv om grunnprinsippene er relevante."
      }
    ]
  },
  {
    "id": "sikkerhet",
    "title": "Trafikksikkerhet – ulykker, risiko og metaanalyse",
    "source": "tshdel1-hoyeelvik-2019.pdf – TØI rapport 1692/2019, Høye og Elvik",
    "kind": "Støttelitteratur · 96 PDF-sider",
    "summary": [
      "Trafikksikkerhetshåndboken bygger på empiriske studier av virkningen av trafikksikkerhetstiltak. Ulykkes- og skadetall, eksponering og risiko må skilles. Risiko kan uttrykkes per kjøretøy- eller personkilometer.",
      "En årsakssammenheng kan ikke fastslås fra enkel korrelasjon. Studier må håndtere alternative forklaringer, endringer i trafikkmengde, kontrollgrupper, seleksjon og regresjon mot gjennomsnittet.",
      "Metaanalyse kombinerer resultater fra flere studier, gjerne vektet etter statistisk presisjon. Heterogenitet, moderatorvariabler, publiseringsskjevhet og datakvalitet påvirker tolkningen. Usikkerhet bør rapporteres, ikke bare punktestimat.",
      "Nyttekostnadsanalyse vurderer tiltakets nytte og kostnader; ulykkeskostnader inngår når data finnes. Ikke alle trafikksikkerhets- eller fordelingsvirkninger fanges opp av beregningene. Rapporten er fra 2019."
    ],
    "cards": [
      {
        "id": "p-sikkerhet-1",
        "q": "Hvordan defineres ulykkesrisiko i rapporten?",
        "a": "Antall ulykker eller skadde per eksponeringsenhet",
        "opts": [
          "Antall ulykker eller skadde per eksponeringsenhet",
          "Antall biler registrert i landet alene",
          "Kun antall ulykker uten hensyn til eksponering",
          "Antall personer som eier førerkort"
        ],
        "pages": "12"
      },
      {
        "id": "p-sikkerhet-2",
        "q": "Hva er et eksempel på eksponeringsmål?",
        "a": "Million kjøretøykilometer",
        "opts": [
          "Million kjøretøykilometer",
          "Vegens farge",
          "Asfaltens penetrasjon",
          "Antall vegnavn"
        ],
        "pages": "12"
      },
      {
        "id": "p-sikkerhet-3",
        "q": "Hva innebærer regresjon mot gjennomsnittet ved ulykkestiltak?",
        "a": "Uvanlig høye ulykkestall kan falle også uten tiltak",
        "opts": [
          "Uvanlig høye ulykkestall kan falle også uten tiltak",
          "Alle tiltak fører nødvendigvis til flere ulykker",
          "Alle kontrollgrupper har null risiko",
          "Ulykkestall kan aldri variere tilfeldig"
        ],
        "pages": "12–15"
      },
      {
        "id": "p-sikkerhet-4",
        "q": "Hva er formålet med metaanalyse?",
        "a": "Kombinere resultatene fra flere studier systematisk",
        "opts": [
          "Kombinere resultatene fra flere studier systematisk",
          "Velge én studie med størst ønsket effekt",
          "Slette studier som viser uønsket resultat",
          "Måle bitumenets hardhet"
        ],
        "pages": "10, 53–65"
      },
      {
        "id": "p-sikkerhet-5",
        "q": "Hva menes med publikasjonsskjevhet?",
        "a": "Studier med bestemte eller signifikante resultater publiseres oftere enn andre",
        "opts": [
          "Studier med bestemte eller signifikante resultater publiseres oftere enn andre",
          "Alle studier publiseres med identisk sannsynlighet",
          "Bare tidspunktet for datainnsamling varierer",
          "Studier kan aldri ha systematiske skjevheter"
        ],
        "pages": "15, 69"
      },
      {
        "id": "p-sikkerhet-6",
        "q": "Hvorfor brukes nyttekostnadsanalyse av trafikksikkerhetstiltak?",
        "a": "Vurdere kostnadseffektivitet eller samfunnsøkonomisk lønnsomhet",
        "opts": [
          "Vurdere kostnadseffektivitet eller samfunnsøkonomisk lønnsomhet",
          "Erstatte all vurdering av virkninger på ulykker",
          "Velge tiltak bare ut fra høyest kostnad",
          "Gjøre alle ikke-prissatte virkninger ubetydelige"
        ],
        "pages": "16, 81–85"
      }
    ],
    "detail": [
      {
        "title": "Formål og kildegrunnlag",
        "pages": "9–10",
        "body": "Transportøkonomisk institutt (TØI), rapport 1692/2019, av Høye og Elvik, gjennomgår bakgrunn for Trafikksikkerhetshåndboken. Den vurderer empirisk kunnskap om tiltakenes virkning på ulykkestall og skadegrad. Effektene oppsummeres når mulig med tall og usikkerhetsintervall; svakt datagrunnlag må komme tydelig fram."
      },
      {
        "title": "Ulykkesregistrering og underrapportering",
        "pages": "11",
        "body": "Politirapporterte personskadeulykker er en viktig kilde i Norge. Definisjonen omfatter minst ett involvert kjøretøy og minst én skadet person. Fotgjengeres fallulykker uten kjøretøy omfattes derfor ikke av denne ulykkesdefinisjonen. Rapporterte tall er ikke nødvendigvis alle faktiske skader, og registreringsgrad påvirker sammenligninger."
      },
      {
        "title": "Eksponering, ulykkesrisiko og skaderisiko",
        "pages": "11–12",
        "body": "Et ulykkestall må ses i forhold til hvor mye transport som utføres. I pensumnotatet kan ulykkesrisiko/systemrisiko uttrykkes som antall ulykker eller skadde per eksponeringsenhet, eksempelvis kjøretøykilometer. Skaderisiko i en ulykke er sannsynlighet for å bli skadet gitt at man er involvert. Fart, kjøretøy, alder og beskyttelsesutstyr påvirker skadegraden. Ikke bruk ulykkestall og risiko som om de betyr det samme."
      },
      {
        "title": "Årsakssammenheng og undersøkelseskvalitet",
        "pages": "13–14",
        "body": "Målet er å anslå hva som ville skjedd uten tiltaket. En observert endring før og etter tiltak kan skyldes andre forhold, som trafikkendring, generell trend eller regresjon mot gjennomsnittet. Særlig steder valgt fordi de hadde uvanlig høye ulykkestall kan få en nedgang også uten tiltak. Sammenligningsgrunnlag, metodekvalitet og kontroll av alternative forklaringer er avgjørende."
      },
      {
        "title": "Metaanalyse og usikkerhet",
        "pages": "14–15",
        "body": "En metaanalyse sammenfatter flere undersøkelser. Metodisk kvalitet, variasjon i resultater og statistisk presisjon må vurderes. Konfidensintervaller viser statistisk usikkerhet; et bredt intervall betyr mindre presist anslag. Publiseringsskjevhet kan påvirke hvilke undersøkelser som blir tilgjengelige. Et gjennomsnittlig effektanslag er ikke en garanti for lik effekt i alle situasjoner."
      },
      {
        "title": "Nyttekostnadsanalyse",
        "pages": "16",
        "body": "Formålet er å vurdere kostnadseffektivitet eller samfunnsøkonomisk lønnsomhet. Når datagrunnlaget er tilstrekkelig, kan endringer i ulykker og andre virkninger, som reisetid, sammenholdes med tiltakets kostnader. Manglende informasjon kan begrense analysen. Kunne skille effekt på ulykkesfrekvens, skadegrad og økonomisk vurdering."
      }
    ]
  }
];
