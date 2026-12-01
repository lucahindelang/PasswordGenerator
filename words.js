/* Wortliste für Passphrasen: deutsche Wörter ohne Umlaute/ß (überall tippbar).
   Doppelte werden in app.js entfernt; die Entropie wird aus der echten Listengröße berechnet. */
const WORDS = `
abend achse acker adler affe agent akku alarm album alpen ameise amsel anker antenne apfel april arena atlas atom
auge august auto avocado bach backe bagger bahn balkon ball banane band bank bar baron batterie bauch baum becher
beere berg besen beton biene bier bild birne blatt blech blitz blume boden bogen bohne boje boot bote brief brille
brot bruder brunnen buch burg busch butter chaos chef chip chor code computer dach dackel damm dampf daten daumen
decke degen delfin diamant dino dirigent docht donner dorf draht drache dreieck drohne duft dune eber echo ecke
efeu eiche eimer eis eisen elch elefant engel ente erbse erde esel eule fabrik fackel faden fahne falke farbe
faser feder fee feld fels fenster ferien fest feuer filter fisch flagge flamme flasche fliege flosse floh flur
flut fohlen folie forelle form forst frosch frucht funke gabel galaxie gans garten gast gecko geige geist gelb
geld gerste gewicht gips giraffe gitarre glas glocke gold golf gorilla grab gras grill gruppe gurke gurt hafen
hafer hagel hahn haken halle hammer hand hase haus haut hebel hecht hecke heft held helm hemd herbst herz heu
hexe himmel hirsch hitze hobel hof hose hotel huhn hummel hund hut hydrant igel indigo insel jacke jaguar januar
joghurt juli juni kabel kaffee kaktus kamel kamera kamm kanal kanne kante kappe karte kasse katze kegel keller
kerze kette kino kirsche kissen kiste kiwi klavier klee knopf koala koch koffer kohle komet kompass koralle korb
korken kran krebs kreis krone kugel kuh kunst kupfer kurve lachs lager lampe land laser laterne laub lava leder
leiter lerche leuchte licht lied linie linse lippe loch lotse lowe luchs luft lupe made magnet mais mammut mango
mantel marder marmor maske mast matrose mauer maus meer mehl meise melone mensch messer metall milch minze mond
moor moos motor mowe muschel museum mutter nabel nadel nagel nase nebel nest netz nudel nuss oase ofen ohr oktopus
oliv onkel opal orange orbit orgel otter ozean paddel paket palme panda papier park pass pedal pegel perle pfad
pfanne pfau pfeffer pferd pflanze pilot pilz pinguin pinsel pirat pixel planet platte pol ponton post prisma puma
punkt puppe quader qualle quarz quelle rabe radar rahmen rakete rasen rauch raupe regal regen reh reifen reis
rettich riegel riese ring robbe roboter rock rolle rose rotor rucksack ruder ruine saal sack saft salat salz samen
sand sattel satz schaf schal schiff schild schnee schrank schuh schule schwan see segel seife seil sensor sieb
signal silber sirup skizze socke sofa sonne spaten spiegel spinne spitze sport stadt stahl stamm stern stiefel
stift stock strand strom stuhl sturm sumpf suppe tafel tal tanne tante tasche tasse tau taube teich teller tempel
tiger tinte tisch toast tomate topf tor turm tusche uhr ufo ufer umhang urlaub vase vektor ventil vogel vulkan
waage wabe wagen wal wald walze wand wanne wasser watte welle welt wespe wetter wiese wind winter wolf wolke
wurm wurst wurzel wuste zahl zahn zange zebra zelt zettel ziege ziel zimmer zirkel zitrone zucker zug zweig zwerg
`.trim().split(/\s+/);
