// Spielregeln ohne Oberfläche, damit sie sich einzeln testen lassen.
// a ist die Grundfähigkeit (as: verstärkt), b die zweite aus dem Altarritual. eig ist die Eigenart ab 5 Sternen, eig6 in der Meisterklasse.
const FROSCH = {
  teich:   {n:'Teichfrosch', h:'w', l:25, k:5, t:6, sel:'häufig', a:'Quakchor', at:'Team +2 Kraft bis Ende der nächsten Runde', as:'Team +3 Kraft bis Ende der nächsten Runde', b:'Schlaflied', bt:'Ein Gegner setzt einmal aus, Bosse sind immun', kontrolle:1,
    mut:'Auf seinem Rücken blüht eine leuchtende Knospe.', art:'neugierig', eig:'Findet nach jedem vierten Sieg 6 Magiestaub extra', eig6:'Findet nach jedem zweiten Sieg 6 Magiestaub extra', txt:'In der Natur eine Kreuzung aus Seefrosch und Kleinem Wasserfrosch.', txt2:'Er mag sonnige Plätze und viele Pflanzen am Ufer.', spur:'Seine Knospe öffnet sich nur, wenn der Wind aus dem Nebel kommt.', wo:'Dein erster Frosch, gefunden beim Kräutersammeln.'},
  laub:    {n:'Laubfrosch', h:'f', l:20, k:6, t:9, sel:'häufig', a:'Blattsprung', at:'Greift an und weicht dem nächsten Angriff aus', as:'Greift mit +3 Schaden an und weicht dem nächsten Angriff aus', b:'Blätterwirbel', bt:'Trifft alle Gegner mit 1 Schaden weniger',
    mut:'Ihm wächst ein Blatt aus dem Kopf, das im Dunkeln schimmert.', art:'zappelig', eig:'Weicht mit 15 % Chance von selbst aus', eig6:'Weicht mit 30 % Chance von selbst aus', txt:'Klettert dank Haftscheiben an Fingern und Zehen sogar an Glas.', txt2:'Er ist klein, hat aber eine der lautesten Stimmen unter den heimischen Fröschen.', spur:'Sein Blatt zeigt nachts immer in dieselbe Richtung. Du hast sie auf der Karte markiert.', wo:'Zieht gern ein, sobald irgendwo Waldboden liegt.'},
  unke:    {n:'Rotbauchunke', h:'w', l:30, k:4, t:4, sel:'häufig', a:'Warnbauch', at:'Halbiert den Gegnerschaden bis zu ihrem nächsten Zug', as:'Halbiert den Gegnerschaden, Angreifer verletzen sich um 2', b:'Giftspur', bt:'2 Schaden, dann 3 Runden lang je 4 Giftschaden',
    mut:'Die Flecken auf ihrem Bauch glimmen wie Glut.', art:'mürrisch', eig:'Schlägt mit 25 % Chance zurück (3 Schaden)', eig6:'Schlägt mit 50 % Chance zurück (3 Schaden)', txt:'Zeigt bei Gefahr ihren leuchtend gefärbten Bauch.', txt2:'Ihre Pupillen sind herzförmig.', spur:'Die Glut in ihren Flecken wird heller, je tiefer das Wasser ist, aus dem du sie schöpfst.', wo:'Folgt fast jedem Köder.'},
  see:     {n:'Seefrosch', h:'w', l:28, k:5, t:5, sel:'häufig', a:'Wuchtsprung', at:'Angriff mit doppeltem Schaden', as:'Angriff mit zweieinhalbfachem Schaden', b:'Schlammwelle', bt:'Alle Gegner machen in ihren nächsten 3 Zügen 2 Schaden weniger',
    mut:'Schnecken und Muscheln ziehen freiwillig bei ihm ein.', art:'verfressen', eig:'Heilt sich doppelt, wenn er Beute frisst', eig6:'Heilt sich dreifach, wenn er Beute frisst', txt:'Der größte heimische Wasserfrosch.', txt2:'Sein Ruf klingt wie ein keckerndes Lachen.', spur:'Seine Kristalle summen leise, sobald du sie nebeneinanderhältst. Irgendwo muss es einen größeren geben.', wo:'Kommt als Besucher an den Teich oder folgt einem Köder.'},
  gras:    {n:'Grasfrosch', h:'f', l:26, k:5, t:5, sel:'häufig', a:'Winterruhe', at:'Heilt sich selbst um 12 Leben', as:'Heilt sich selbst um 18 Leben', b:'Pilzsporen', bt:'Heilt den schwächsten Frosch um 12 Leben',
    mut:'Auf seinem Rücken wachsen winzige Pilze.', art:'verschlafen', eig:'Erholt sich am Altar doppelt so schnell', eig6:'Erholt sich am Altar viermal so schnell', txt:'Überwintert im Gewässer oder in Erdhöhlen an Land.', txt2:'Er laicht sehr früh im Jahr, in Ballen aus Hunderten Eiern.', spur:'Die Pilze auf seinem Rücken wachsen sonst nirgends. Nur an einer Stelle im Moor hast du schon einmal solche gesehen.', wo:'Versteckt sich in der Hohlen Rieseneiche und kommt manchmal zu Besuch.'},
  rusalka: {n:'Rusalka-Frosch', h:'w', l:24, k:5, t:7, sel:'selten', a:'Teichgesang', at:'Heilt das ganze Team um 7 Leben', as:'Heilt das ganze Team um 10 Leben', b:'Irrgesang', bt:'Ein Gegner greift einmal seine Verbündeten an, Bosse sind immun', kontrolle:1,
    mut:'Wasserpflanzen fallen ihm wie langes Haar über den Rücken.', art:'verträumt', eig:'Heilt das Team zu Kampfbeginn um 3 Leben', eig6:'Heilt das Team zu Kampfbeginn um 6 Leben', txt:'Trägt den Namen der Wassergeister aus slawischen Sagen.', txt2:'In den Sagen verlassen die Rusalken im Frühsommer für eine Woche das Wasser.', spur:'Sie singt immer dieselben fünf Töne. Aus der Tiefe des Teichs antwortet etwas.', wo:'Lässt sich nur blicken, wenn eine Seerose und eine Laterne am Teich stehen. Auch Köder können ihn anlocken.'},
  domowoi: {n:'Domowoi-Frosch', h:'f', l:34, k:4, t:3, sel:'selten', a:'Hausschutz', at:'Fängt bis zu seinem nächsten Zug alle Treffer ab und nimmt dabei 2 Schaden weniger', as:'Fängt bis zu seinem nächsten Zug alle Treffer ab und nimmt dabei 4 Schaden weniger', b:'Herdfeuer', bt:'Heilt das Team in den nächsten 3 Runden um je 4 Leben',
    mut:'Ihm ist ein dichter Bart aus Moos gewachsen.', art:'häuslich', eig:'Das Team erholt sich nach jedem Sieg um 3 Leben mehr', eig6:'Das Team erholt sich nach jedem Sieg um 6 Leben mehr', txt:'Trägt den Namen des slawischen Hausgeists, der Heim und Familie beschützt.', txt2:'In den Sagen wohnt der Domowoi am liebsten hinter dem Ofen.', spur:'Nachts kehrt er immer dieselbe Ecke. Darunter ist der Boden warm.', wo:'Sehr scheu. Der Dachs weiß, wo er steckt, und auch Dornenbüsche, Quellen und Köder können ihn hervorlocken.'},
  leschi:  {n:'Leschi-Frosch', h:'f', l:26, k:6, t:8, sel:'selten', a:'Irrweg', at:'Gegner verfehlen bis zu seinem nächsten Zug zwei von drei Angriffen', as:'Gegner verfehlen bis zu seinem nächsten Zug fast jeden Angriff', b:'Wurzelgriff', bt:'3 Schaden, der Gegner setzt einmal aus, Bosse sind immun', kontrolle:1,
    mut:'Aus seiner Stirn wachsen Zweige, seine Haut ist wie Rinde.', art:'verschmitzt', eig:'Verwirrt zu Kampfbeginn einen Gegner, Bosse ausgenommen', eig6:'Verwirrt zu Kampfbeginn zwei Gegner, Bosse ausgenommen', txt:'Trägt den Namen des slawischen Waldgeists, der Wanderer in die Irre führt.', txt2:'In den Sagen wird der Leschi mal so groß wie ein Baum und mal so klein wie ein Grashalm.', spur:'Folgst du ihm, landest du immer an derselben Stelle: am Rand des Nebelmoors.', wo:'Sehr scheu. Ein besiegter Dachs, Dornenbüsche, Quellen und Köder können ihn hervorlocken.'},
  glimm:   {n:'Irrlichtfrosch', h:'m', l:25, k:6, t:8, sel:'selten', nur:'moor', a:'Lichtertanz', at:'Greift an, danach weichen er und der schwächste Frosch dem nächsten Angriff aus', as:'Greift mit +3 Schaden an, danach weichen er und der schwächste Frosch dem nächsten Angriff aus', b:'Seelenlicht', bt:'Heilt das ganze Team um 4 Leben und lädt das Mondlicht um 3 auf',
    mut:'Auf seinem Kopf brennt eine kühle Flamme, die nie ausgeht.', art:'rätselhaft', eig:'Lädt das Mondlicht zu Kampfbeginn um 2 auf', eig6:'Lädt das Mondlicht zu Kampfbeginn um 4 auf', txt:'Trägt den Namen der Irrlichter, die nachts über den Mooren tanzen sollen.', txt2:'In manchen Sagen führen Irrlichter Wanderer in die Irre, in anderen sicher nach Hause.', spur:'Seine Flamme neigt sich immer in dieselbe Richtung, auch bei Windstille. Dort muss die Quelle liegen.', wo:'Zeigt sich nur nachts im Nebelmoor.'},
  klein:   {n:'Kleiner Wasserfrosch', h:'w', l:21, k:5, t:8, sel:'häufig', a:'Doppelhüpfer', at:'Trifft zweimal, mit je 1 Schaden weniger', as:'Trifft zweimal, mit je 1 Schaden mehr', b:'Spritzer', bt:'2 Schaden an allen Gegnern, ihr nächster Zug macht 2 Schaden weniger',
    mut:'Über seinem Kopf schwebt immer ein Kranz aus Wassertropfen.', art:'vorlaut', eig:'Trifft beim Angriff mit 20 % Chance doppelt', eig6:'Trifft beim Angriff mit 40 % Chance doppelt', txt:'Der Kleinste unter den heimischen Wasserfröschen.', txt2:'Mit dem Seefrosch kann er Nachwuchs bekommen: die Teichfrösche.', spur:'Seine Tropfen fallen nie herunter. Sie zittern nur, sobald irgendwo ein Schattenwesen auftaucht.', wo:'Kommt an den Teich, folgt Ködern und sitzt manchmal in der Rieseneiche.'},
  spring:  {n:'Springfrosch', h:'f', l:22, k:6, t:8, sel:'häufig', a:'Weitsprung', at:'Dreifacher Schaden, braucht danach 4 Runden Pause', as:'Vierfacher Schaden, braucht danach 4 Runden Pause', b:'Sprungregen', bt:'Trifft dreimal zufällige Gegner mit 2 Schaden weniger',
    mut:'An seinen Fersen wachsen kleine Blattfedern.', art:'ungeduldig', eig:'Seine Fähigkeit pausiert eine Runde kürzer', eig6:'Seine Fähigkeit pausiert zwei Runden kürzer', txt:'Wird höchstens acht Zentimeter groß, hat aber auffällig lange Hinterbeine.', txt2:'Er mag helle Laubwälder mit vielen Tümpeln.', spur:'Bei Vollmond springt er immer wieder gegen dieselbe Stelle in der Luft, als wäre dort eine Tür.', wo:'Kommt an den Teich, folgt Ködern und sitzt manchmal in der Rieseneiche.'},
  erd:     {n:'Erdkröte', h:'f', l:36, k:4, t:2, sel:'häufig', a:'Dickes Fell', at:'Das Team nimmt bis zu ihrem nächsten Zug 2 Schaden weniger', as:'Das Team nimmt bis zu ihrem nächsten Zug 3 Schaden weniger', b:'Wanderlied', bt:'Verkürzt die Pausen des ganzen Teams um 2 Runden',
    mut:'Ihre Warzen sind zu winzigen Eicheln geworden.', art:'gemütlich', eig:'Nimmt selbst 1 Schaden weniger', eig6:'Nimmt selbst 2 Schaden weniger', txt:'Eine der häufigsten Amphibienarten Europas.', txt2:'Im Frühjahr machen sich Erdkröten fast gleichzeitig auf den Weg zum Laichen.', spur:'Jedes Jahr wandert sie denselben Weg. Dieses Jahr ist sie zum ersten Mal abgebogen.', wo:'Kommt an den Teich, folgt Ködern und sitzt manchmal in der Rieseneiche.'},
  knob:    {n:'Knoblauchkröte', h:'s', l:28, k:4, t:4, sel:'häufig', a:'Stinkwolke', at:'Alle Gegner machen in ihrem nächsten Zug 2 Schaden weniger', as:'Alle Gegner machen in ihren nächsten 2 Zügen 2 Schaden weniger', b:'Eingraben', bt:'Heilt sich um 8 und ist bis zu ihrem nächsten Zug kein Ziel',
    mut:'Auf ihrem Kopf treibt eine echte Knoblauchzehe aus.', art:'schreckhaft', eig:'Wer sie trifft, macht mit 25 % Chance danach weniger Schaden', eig6:'Wer sie trifft, macht mit 50 % Chance danach weniger Schaden', txt:'Gräbt sich mit den Hinterfüßen rückwärts in den Sand.', txt2:'Erschrickt sie sehr, kann sie nach Knoblauch riechen.', spur:'Tief unter dem Sand hat sie etwas gehört. Seitdem schläft sie lieber oben.', wo:'Lebt im Sand. Kommt zu Besuch oder folgt einer Käferlarve.'},
  kreuz:   {n:'Kreuzkröte', h:'s', l:22, k:5, t:9, sel:'häufig', a:'Flitzen', at:'Greift an und ist sofort noch einmal dran', as:'Greift mit +3 Schaden an und ist sofort noch einmal dran', b:'Rückenwind', bt:'Der stärkste andere Frosch ist sofort noch einmal dran',
    mut:'Ihr Rückenstreifen knistert und sprüht kleine Funken.', art:'rastlos', eig:'Ist nach einem Angriff mit 15 % Chance noch einmal dran', eig6:'Ist nach einem Angriff mit 30 % Chance noch einmal dran', txt:'Läuft oft wie eine Maus, statt zu hüpfen.', txt2:'Ihre Rufe hört man manchmal noch in zwei Kilometern Entfernung.', spur:'Ihre Funken fliegen immer in dieselbe Richtung, auch bei Gegenwind.', wo:'Lebt im Sand. Kommt zu Besuch oder folgt einer Käferlarve.'},
  geburt:  {n:'Geburtshelferkröte', h:'r', l:30, k:4, t:4, sel:'häufig', a:'Eierschutz', at:'Der schwächste andere Frosch entgeht dem nächsten Treffer', as:'Die zwei schwächsten anderen Frösche entgehen dem nächsten Treffer', b:'Nachwuchs', bt:'Drei Kaulquappen treffen zufällige Gegner mit je 3 Schaden',
    mut:'Die Eier auf ihrem Rücken leuchten wie kleine Laternen.', art:'fürsorglich', eig:'Zu Kampfbeginn entgeht ein anderer Frosch dem ersten Treffer', eig6:'Zu Kampfbeginn entgehen zwei andere Frösche dem ersten Treffer', txt:'Die Männchen wickeln sich die Laichschnüre um die Hinterbeine und tragen sie herum.', txt2:'Kurz vor dem Schlüpfen bringen sie die Eier ans Wasser.', spur:'Eines der Eier leuchtet anders als die übrigen. Es ist schon sehr lange nicht geschlüpft.', wo:'Lebt zwischen Felsen. Kommt zu Besuch oder folgt einer Grille.'},
  gelb:    {n:'Gelbbauchunke', h:'r', l:25, k:4, t:5, sel:'häufig', a:'Schreckfarbe', at:'Ein Gegner setzt einmal aus, Bosse sind immun', as:'4 Schaden, der Gegner setzt einmal aus, Bosse sind immun', b:'Pfützenbad', bt:'Heilt sich um 10 und entgeht dem nächsten Treffer', kontrolleA:1,
    mut:'Das Gelb auf ihrem Bauch wandert wie flüssiges Gold.', art:'stolz', eig:'Angriffe auf sie gehen mit 15 % Chance daneben', eig6:'Angriffe auf sie gehen mit 30 % Chance daneben', txt:'Ihr Bauch trägt ein leuchtend gelbes Fleckenmuster.', txt2:'Sie ist im Hügel- und Bergland zu Hause und gibt sich mit Pfützen zufrieden.', spur:'Schaut man lange auf ihren Bauch, sehen die Flecken aus wie eine Landkarte.', wo:'Lebt zwischen Felsen. Kommt zu Besuch oder folgt einer Grille.'},
  moor:    {n:'Moorfrosch', h:'m', l:24, k:5, t:6, sel:'häufig', a:'Blaues Leuchten', at:'Trifft und blendet: Der nächste Angriff geht ins Leere. Doppelt gegen Schatten, Bosse werden nur geschwächt', as:'Wie zuvor, aber mit +3 Schaden', b:'Moorlicht', bt:'Lädt das Mondlicht der Hexe um 5 auf',
    mut:'Sein Blau verblasst nie und leuchtet sogar unter Wasser.', art:'geheimnisvoll', eig:'Macht Schattenwesen 2 Schaden mehr', eig6:'Macht Schattenwesen 4 Schaden mehr', txt:'Zur Laichzeit können die Männchen leuchtend blau werden.', txt2:'Er mag es dort, wo das Grundwasser hoch steht, zum Beispiel in Mooren.', spur:'Er kennt den Weg durch den Nebel. Aber er will ihn nicht noch einmal gehen.', wo:'Lebt im Moor. Kommt zu Besuch oder folgt einer Libelle.'}
};
/* Zuchtfrösche: Es gibt sie nur aus Paaren zweier bestimmter Arten. Das Spiel verrät sie nirgends, nur die Froschbank zeigt goldene Herzen. */
const PAAR = {smej:['unke','gelb'], feuer:['laub','glimm'], wodja:['rusalka','moor'], koscht:['see','knob'], wichor:['spring','kreuz'], bannik:['gras','domowoi'],
  kiki:['klein','geburt'], polew:['erd','teich'], moros:['see','moor'], alko:['spring','rusalka'], wij:['leschi','glas'], indrik:['knob','tomate'], polos:['schubin','herrin'], licho:['kreuz','pfeil'], kolob:['domowoi','tomate']};
Object.assign(FROSCH, {
  smej:   {n:'Smej-Unke', h:'r', l:30, k:5, t:5, a:'Drachenodem', at:'Trifft alle Gegner mit vollem Schaden', as:'Trifft alle Gegner mit +2 Schaden', a2:'Trifft alle Gegner mit +4 Schaden', b:'Nachwachsen', bt:'Heilt sich um 9 und bekommt für den Rest des Kampfes +2 Kraft, höchstens dreimal', b2:'Heilt sich um 14 und bekommt für den Rest des Kampfes +3 Kraft, höchstens dreimal', c:'Drachenzorn', ct:'Je weniger Leben sie selbst hat, desto stärker, bis zum dreifachen Schaden', c2:'Je weniger Leben sie selbst hat, desto stärker, bis zum vierfachen Schaden',
    mut:'Neben ihrem Kopf sind zwei weitere gewachsen. Sie sind sich selten einig.', art:'dreifach eigensinnig', eig:'Wer sie trifft, fängt mit 25 % Chance Feuer (3 Schaden)', eig6:'Wer sie trifft, fängt mit 50 % Chance Feuer (3 Schaden)', txt:'Trägt den Namen des Smej, des Drachen mit mehreren Köpfen aus slawischen Märchen.', txt2:'Rotbauch- und Gelbbauchunken bekommen auch in der Natur gemeinsam Nachwuchs, wo sich ihre Lebensräume berühren.', spur:'Zwei ihrer Köpfe schlafen immer. Der dritte schaut zur Quelle.'},
  feuer:  {n:'Feuervogelfrosch', h:'f', l:23, k:6, t:9, a:'Glutfeder', at:'Greift an, danach brennt der Gegner 2 Runden lang für je 3', as:'Greift an, danach brennt der Gegner 2 Runden lang für je 5', a2:'Greift an, danach brennt der Gegner 2 Runden lang für je 7', b:'Federglanz', bt:'Blendet alle Gegner: Ihr nächster Angriff geht ins Leere. Bosse werden nur geschwächt', b2:'4 Schaden an allen Gegnern, ihr nächster Angriff geht ins Leere. Bosse werden nur geschwächt', c:'Wiedergeburt', ct:'Wird er in diesem Kampf besiegt, steht er einmal mit halbem Leben wieder auf', c2:'Wird er in diesem Kampf besiegt, steht er einmal mit fast vollem Leben wieder auf',
    mut:'Statt Haut trägt er Federn, die nie zu Asche werden.', art:'eitel', eig:'Sein erster Zug im Kampf macht 3 Schaden mehr', eig6:'Sein erster Zug im Kampf macht 6 Schaden mehr', txt:'Trägt den Namen des Feuervogels, dessen Federn im Märchen ganze Säle erhellen.', txt2:'Wer im Märchen eine seiner Federn findet, muss sich auf eine lange Reise gefasst machen.', spur:'Verliert er eine Feder, fliegt sie gegen den Wind davon, immer nach Norden.'},
  wodja:  {n:'Wodjanoi-Frosch', h:'w', l:34, k:4, t:3, a:'Flutwelle', at:'4 Schaden an allen Gegnern und lädt das Mondlicht um 2 auf', as:'6 Schaden an allen Gegnern und lädt das Mondlicht um 2 auf', a2:'8 Schaden an allen Gegnern und lädt das Mondlicht um 3 auf', b:'Algenmantel', bt:'Gibt dem schwächsten Frosch ein Schild, das 12 Schaden schluckt', b2:'Gibt dem schwächsten Frosch ein Schild, das 18 Schaden schluckt', c:'Teichkönig', ct:'Team heilt sich um 5 und bekommt bis Ende der nächsten Runde +1 Kraft', c2:'Team heilt sich um 8 und bekommt bis Ende der nächsten Runde +2 Kraft',
    mut:'Ihm wächst ein langer Bart aus lebenden Algen.', art:'brummig', eig:'Beginnt jeden Kampf mit einem Schild gegen 4 Schaden', eig6:'Beginnt jeden Kampf mit einem Schild gegen 8 Schaden', txt:'Trägt den Namen des Wodjanoi, des alten Wassergeists. In vielen Sagen sieht er aus wie ein Greis mit Froschgesicht.', txt2:'Müller und Fischer sollen ihm früher Geschenke gebracht haben, damit er ihnen gewogen blieb.', spur:'Er kennt jedes Wasser im Wald. Nur über eines spricht er nicht.'},
  koscht: {n:'Koschtschei-Kröte', h:'m', l:25, k:6, t:6, a:'Knochengriff', at:'Greift an und heilt sich um den halben Schaden', as:'Greift mit +3 Schaden an und heilt sich um den halben Schaden', a2:'Greift mit +6 Schaden an und heilt sich um den halben Schaden', b:'Seelenei', bt:'Kann bis Ende der nächsten Runde nicht unter 1 Leben fallen', b2:'Heilt sich um 8 und kann bis Ende der übernächsten Runde nicht unter 1 Leben fallen', c:'Alter Fluch', ct:'Nimmt einem Gegner ein Fünftel seines jetzigen Lebens, mindestens 5', c2:'Nimmt einem Gegner fast ein Drittel seines jetzigen Lebens, mindestens 8',
    mut:'Man kann durch sie hindurchsehen. Ihr Herz schlägt in einem leuchtenden Ei.', art:'unheimlich höflich', eig:'Heilt sich um 4, wenn sie einen Gegner besiegt', eig6:'Heilt sich um 8, wenn sie einen Gegner besiegt', txt:'Trägt den Namen von Koschtschei, dem Unsterblichen aus russischen Märchen.', txt2:'Sein Tod steckt im Märchen in einer Nadel, die Nadel in einem Ei und das Ei in einer Ente.', spur:'Das Ei klopft manchmal zurück, wenn du daran klopfst.'},
  wichor: {n:'Wichor-Frosch', h:'s', l:22, k:5, t:10, a:'Windstoß', at:'Trifft zweimal mit vollem Schaden, wenn möglich zwei verschiedene Gegner', as:'Trifft zweimal mit +2 Schaden, wenn möglich zwei verschiedene Gegner', a2:'Trifft zweimal mit +4 Schaden, wenn möglich zwei verschiedene Gegner', b:'Wirbel', bt:'Verkürzt die Pausen der anderen um 1 Runde und weicht dem nächsten Angriff aus', b2:'Verkürzt die Pausen der anderen um 2 Runden und weicht dem nächsten Angriff aus', c:'Auge des Sturms', ct:'Bis Ende der nächsten Runde geht jeder zweite Angriff auf das Team daneben', c2:'Bis Ende der übernächsten Runde geht jeder zweite Angriff auf das Team daneben',
    mut:'Unterhalb des Bauchs ist er nur noch Wind.', art:'flatterhaft', eig:'Ist im Kampf um 1 schneller', eig6:'Ist im Kampf um 1 schneller und beginnt mit einem Ausweichen', txt:'Trägt den Namen des Wichor, des Wirbelwinds. Im Märchen entführt er Königstöchter.', txt2:'Auf dem Land warf man früher angeblich ein Messer in den Wirbelwind, um den Geist darin zu vertreiben.', spur:'In seinem Wirbel fliegt immer dasselbe Blatt. Es stammt von keinem Baum, den du kennst.'},
  bannik: {n:'Bannik-Frosch', h:'f', l:29, k:4, t:5, a:'Aufguss', at:'Heilt den schwächsten Frosch um 10, der danach dem nächsten Treffer entgeht', as:'Heilt den schwächsten Frosch um 14, der danach dem nächsten Treffer entgeht', a2:'Heilt den schwächsten Frosch um 18, der danach dem nächsten Treffer entgeht', b:'Heißer Dampf', bt:'4 Schaden an allen Gegnern, ihr nächster Zug macht 2 Schaden weniger', b2:'6 Schaden an allen Gegnern, ihre nächsten 2 Züge machen 2 Schaden weniger', c:'Schwitzbad', ct:'Team heilt sich um 6, die Pausen der anderen werden 1 Runde kürzer', c2:'Team heilt sich um 9, die Pausen der anderen werden 2 Runden kürzer',
    mut:'Aus seiner Haut steigt Dampf, der nach Birke duftet.', art:'reinlich', eig:'Erholt sich jede Runde um 1 Leben', eig6:'Erholt sich jede Runde um 2 Leben', txt:'Trägt den Namen des Bannik, des Geists im Badehaus.', txt2:'Der dritte oder vierte Badegang soll früher ihm gehört haben. Man ließ ihm Wasser und Seife zurück.', spur:'In seinem Dampf erscheinen Bilder: ein Kessel, drei Hüte, eine Quelle.'},
  kiki:   {n:'Kikimora-Frosch', h:'f', l:24, k:5, t:8, a:'Spinnfaden', kontrolleA:1, at:'Greift an und fesselt: Der Gegner setzt einmal aus, Bosse werden nur geschwächt', as:'Greift mit +3 Schaden an und fesselt: Der Gegner setzt einmal aus, Bosse werden nur geschwächt', a2:'Greift mit +5 Schaden an und fesselt: Der Gegner setzt einmal aus, Bosse werden nur geschwächt', b:'Nachtspuk', bt:'3 Schaden an allen Gegnern, ihre nächsten 2 Züge machen 2 Schaden weniger', b2:'6 Schaden an allen Gegnern, ihre nächsten 3 Züge machen 2 Schaden weniger', c:'Wollknäuel', ct:'Fünf Knäuel treffen zufällige Gegner mit je 4 Schaden', c2:'Fünf Knäuel treffen zufällige Gegner mit je 6 Schaden',
    mut:'Aus ihren Zehen wächst ein Faden, der nie zu Ende geht.', art:'nachtaktiv', eig:'Ihre normalen Angriffe schwächen den Gegner mit 25 % Chance', eig6:'Ihre normalen Angriffe schwächen den Gegner mit 50 % Chance', txt:'Trägt den Namen der Kikimora, die nachts im Haus am Spinnrad sitzt.', txt2:'Wer sein Haus ordentlich hielt, dem half sie. Allen anderen verknotete sie das Garn.', spur:'Ihr Garn ist blau und leuchtet. Schafe in dieser Farbe gibt es hier nicht.'},
  polew:  {n:'Polewik-Frosch', h:'s', l:31, k:5, t:4, a:'Kornfeld', at:'Team heilt sich um 4 und bekommt bis Ende der nächsten Runde +1 Kraft', as:'Team heilt sich um 6 und bekommt bis Ende der nächsten Runde +1 Kraft', a2:'Team heilt sich um 8 und bekommt bis Ende der nächsten Runde +2 Kraft', b:'Mittagsglut', bt:'Alle Gegner brennen 2 Runden lang für je 3', b2:'Alle Gegner brennen 3 Runden lang für je 4', c:'Erntezeit', ct:'Trifft alle Gegner und heilt sich für jeden um 3', c2:'Trifft alle Gegner mit +3 Schaden und heilt sich für jeden um 5',
    mut:'Auf seinem Rücken wächst Korn. Er erntet es selbst.', art:'pünktlich zur Mittagsruhe', eig:'Sein Team beginnt jeden Kampf 2 Runden lang mit +1 Kraft', eig6:'Sein Team beginnt jeden Kampf 2 Runden lang mit +2 Kraft', txt:'Trägt den Namen des Polewik, des Feldgeists mit Haaren aus Gras und zwei verschiedenen Augen.', txt2:'Bauern ließen ihm früher ein paar Halme stehen. Wer mittags auf dem Feld schlief, bekam Ärger mit ihm.', spur:'Seine Halme neigen sich immer nach Norden, auch ohne Wind.'},
  moros:  {n:'Morosko-Frosch', h:'w', l:28, k:6, t:5, a:'Frosthauch', at:'Greift an, die nächsten 2 Züge des Gegners machen 2 Schaden weniger', as:'Greift mit +2 Schaden an, die nächsten 2 Züge des Gegners machen 2 Schaden weniger', a2:'Greift mit +4 Schaden an, die nächsten 3 Züge des Gegners machen 2 Schaden weniger', b:'Eiszapfen', bt:'Angriff mit doppeltem Schaden, gegen geschwächte Gegner mit zweieinhalbfachem', b2:'Angriff mit zweieinhalbfachem Schaden, gegen geschwächte Gegner mit dreifachem', c:'Erster Frost', ct:'Alle Gegner erstarren und setzen einmal aus, Bosse werden nur geschwächt', c2:'5 Schaden an allen Gegnern. Sie erstarren und setzen einmal aus, Bosse werden nur geschwächt',
    mut:'Wo er sitzt, wachsen Eisblumen. Sogar im Sommer.', art:'streng, aber gerecht', eig:'Wer ihn angreift, wird mit 25 % Chance geschwächt', eig6:'Wer ihn angreift, wird mit 50 % Chance geschwächt', txt:'Trägt den Namen von Morosko, dem Väterchen Frost der Märchen.', txt2:'Im Märchen fragt er das Mädchen im Wald dreimal, ob ihm kalt sei. Höflichkeit zahlt sich bei ihm aus.', spur:'Das Eis an seinen Füßen taut nie. Nur an einer Stelle im Wald wird es warm.'},
  alko:   {n:'Alkonost-Frosch', h:'f', l:25, k:5, t:8, a:'Süßes Lied', kontrolleA:1, at:'Ein Gegner schläft ein und setzt einmal aus, Bosse sind immun', as:'Zwei Gegner schlafen ein und setzen einmal aus, Bosse sind immun', a2:'Zwei Gegner schlafen ein und setzen einmal aus, Bosse sind immun. Team heilt sich um 4', b:'Trostgesang', bt:'Team heilt sich um 5 und wird Gift, Blutung und Fesseln los', b2:'Team heilt sich um 9 und wird Gift, Blutung und Fesseln los', c:'Morgenlied', ct:'Heilt das Team in den nächsten 2 Runden um je 6 Leben', c2:'Heilt das Team in den nächsten 3 Runden um je 8 Leben',
    mut:'Sie hat Flügel und singt Lieder, die man nie wieder vergisst. Leider weiß man danach nicht mehr, worum es ging.', art:'verträumt', eig:'Macht 3 Schaden mehr gegen schlafende und geschwächte Gegner', eig6:'Macht 6 Schaden mehr gegen schlafende und geschwächte Gegner', txt:'Trägt den Namen des Alkonost, eines Paradiesvogels mit dem Gesicht einer Frau.', txt2:'Ihr Gesang soll so schön sein, dass man darüber alles vergisst. Ihre Eier legt sie der Sage nach ans Meer.', spur:'Eines ihrer Lieder kennt die Quelle auch.'},
  wij:    {n:'Wij-Frosch', h:'f', l:33, k:7, t:2, a:'Schwerer Blick', at:'Trifft den Gegner mit dem meisten Leben mit doppeltem Schaden. Panzer und Schilde helfen nicht', as:'Trifft den Gegner mit dem meisten Leben mit zweieinhalbfachem Schaden. Panzer und Schilde helfen nicht', a2:'Trifft den Gegner mit dem meisten Leben mit dreifachem Schaden. Panzer und Schilde helfen nicht', b:'Versteinern', kontrolle:1, bt:'Ein Gegner setzt zweimal aus, Bosse werden nur geschwächt', b2:'6 Schaden, der Gegner setzt zweimal aus, Bosse werden nur geschwächt', c:'Lider heben', ct:'Alle Gegner mit höchstens einem Viertel ihres Lebens fallen um, die anderen nehmen 7 Schaden. Bosse nehmen immer 12', c2:'Alle Gegner mit höchstens einem Drittel ihres Lebens fallen um, die anderen nehmen 10 Schaden. Bosse nehmen immer 18',
    mut:'Seine Augenlider reichen bis zum Boden. Er braucht Hilfe, um sie zu heben.', art:'sehr, sehr müde', eig:'Macht 2 Schaden mehr gegen Gegner mit vollem Leben', eig6:'Macht 5 Schaden mehr gegen Gegner mit vollem Leben', txt:'Trägt den Namen des Wij aus einer Erzählung von Nikolai Gogol.', txt2:'Dort müssen ihm andere die schweren Lider anheben. Was er dann ansieht, kann sich nicht mehr verstecken.', spur:'Einmal hat er kurz geblinzelt und zum Moor geschaut. Seitdem hält er die Augen lieber zu.'},
  indrik: {n:'Indrik-Frosch', h:'r', l:36, k:5, t:3, a:'Hornstoß', at:'Greift mit +2 Schaden an, der schwächste Frosch heilt sich um 5', as:'Greift mit +4 Schaden an, der schwächste Frosch heilt sich um 7', a2:'Greift mit +6 Schaden an, der schwächste Frosch heilt sich um 10', b:'Erdbeben', bt:'Trifft alle Gegner. Panzer und Schilde helfen nicht', b2:'Trifft alle Gegner mit +3 Schaden. Panzer und Schilde helfen nicht', c:'Vater aller Tiere', ct:'Jeder Frosch heilt sich um ein Viertel seines fehlenden Lebens, mindestens um 5', c2:'Jeder Frosch heilt sich um die Hälfte seines fehlenden Lebens, mindestens um 7',
    mut:'Auf seiner Stirn wächst ein Horn. Unter der Erde benutzt er es als Kompass.', art:'würdevoll', eig:'Kann nicht gefesselt oder verwirrt werden', eig6:'Das ganze Team kann nicht gefesselt oder verwirrt werden', txt:'Trägt den Namen des Indrik, der in alten Liedern Vater aller Tiere heißt.', txt2:'Er soll mit seinem Horn unter der Erde graben und so den Quellen und Flüssen den Weg frei machen.', spur:'Einen Gang gräbt er niemals weiter. Er endet vor blauem Licht.'},
  polos:  {n:'Polos-Frosch', h:'k', l:38, k:7, t:5, a:'Goldspur', at:'Trifft alle Gegner und lädt das Mondlicht um 1 auf', as:'Trifft alle Gegner mit +2 Schaden und lädt das Mondlicht um 2 auf', a2:'Trifft alle Gegner mit +4 Schaden und lädt das Mondlicht um 3 auf', b:'Umschlingen', kontrolle:1, bt:'9 Schaden, der Gegner setzt einmal aus, Bosse werden 2 Züge lang geschwächt', b2:'16 Schaden, der Gegner setzt einmal aus, Bosse werden 3 Züge lang geschwächt', c:'Goldhaut', ct:'Die nächsten 3 Treffer auf ihn machen nur 1 Schaden', c2:'Heilt sich um 10. Die nächsten 4 Treffer auf ihn machen nur 1 Schaden',
    mut:'Hinten hört er nicht auf. Sein Schwanz ist länger als der ganze Teich und aus purem Gold.', art:'majestätisch', eig:'Findet nach jedem Sieg 5 Magiestaub extra', eig6:'Findet nach jedem Sieg 10 Magiestaub extra', txt:'Trägt den Namen des Großen Polos, der goldenen Riesenschlange aus den Sagen des Urals.', txt2:'Wo er entlangkriecht, bleibt Gold in der Erde zurück, erzählten sich die Bergleute.', spur:'Seine Spur glänzt noch tagelang. Sie führt jede Nacht einmal um die Höhle herum.'},
  licho:  {n:'Licho-Frosch', h:'s', l:23, k:5, t:7, a:'Böser Blick', at:'Greift an. Bis Ende der nächsten Runde verfehlt der Gegner jeden zweiten Angriff, Bosse jeden vierten', as:'Greift mit +2 Schaden an. Bis Ende der nächsten Runde verfehlt der Gegner zwei von drei Angriffen, Bosse jeden dritten', a2:'Greift mit +4 Schaden an. Bis Ende der nächsten Runde verfehlt der Gegner vier von fünf Angriffen, Bosse zwei von fünf', b:'Pechsträhne', bt:'Bis Ende der nächsten Runde verfehlen alle Gegner jeden dritten Angriff, Bosse jeden sechsten', b2:'Bis Ende der übernächsten Runde verfehlen alle Gegner fast jeden zweiten Angriff, Bosse jeden fünften', c:'Reiner Zufall', ct:'Ein Gegner nimmt zwischen 3 und 20 Schaden. Niemand weiß vorher, wie viel', c2:'Ein Gegner nimmt zwischen 8 und 30 Schaden. Niemand weiß vorher, wie viel',
    mut:'Hat nur ein einziges Auge, und das hat es in sich.', art:'vom Pech begleitet', eig:'Gegner verfehlen ihn mit 10 % Chance', eig6:'Gegner verfehlen ihn mit 20 % Chance', txt:'Trägt den Namen des einäugigen Licho, das im Märchen das Unglück selbst ist.', txt2:'„Wecke Licho nicht, solange es still ist“, sagt ein altes Sprichwort.', spur:'Er stolpert ständig, aber immer in dieselbe Richtung.'},
  kolob:  {n:'Kolobok-Frosch', h:'f', l:27, k:5, t:7, a:'Durchrollen', at:'Rollt durch alle Gegner, jeder weitere nimmt 1 Schaden mehr', as:'Rollt mit +2 Schaden durch alle Gegner, jeder weitere nimmt 1 Schaden mehr', a2:'Rollt mit +4 Schaden durch alle Gegner, jeder weitere nimmt 2 Schaden mehr', b:'Ofenfrisch', bt:'Heilt den schwächsten Frosch um 10, sein nächster Zug macht 2 Schaden mehr', b2:'Heilt den schwächsten Frosch um 17, sein nächster Zug macht 4 Schaden mehr', c:'Weggerollt', ct:'Weicht den nächsten 2 Angriffen aus und ist sofort noch einmal dran', c2:'Weicht den nächsten 3 Angriffen aus und ist sofort noch einmal dran',
    mut:'Er ist kugelrund, knusprig und duftet nach Butter.', art:'vorlaut', eig:'Weicht mit 10 % Chance von selbst aus', eig6:'Weicht mit 20 % Chance von selbst aus', txt:'Trägt den Namen des Kolobok, des kugelrunden Brötchens, das im Märchen einfach davonrollt.', txt2:'Hase, Wolf und Bär entwischt er. Nur auf die Schmeichelei des Fuchses fällt er herein.', spur:'Er rollt nie bergab. Er sagt, da unten sei es ihm zu hell.'}
});
for(const id in PAAR) Object.assign(FROSCH[id], {sel:'nur gezüchtet', nur:'zucht', wo:'Schlüpft nur aus ganz besonderem Laich.'});
// Aus dem Portal: kommt nur vom besiegten Tausendblick, lässt sich nicht züchten, ein Doppelter je Stern
FROSCH.blick = {n:'Tausendblick-Frosch', h:'m', l:31, k:6, t:7, sel:'nur jenseits des Portals', nur:'portal', wo:'Saß im Schatten des Tausendblicks und hat ihn überlebt.',
  a:'Starrer Blick', at:'Greift an. Bis Ende der nächsten Runde nimmt der Gegner von jedem Treffer 2 Schaden mehr', as:'Greift mit +2 Schaden an. Bis Ende der nächsten Runde nimmt der Gegner von jedem Treffer 2 Schaden mehr', a2:'Greift mit +3 Schaden an. Bis Ende der nächsten Runde nimmt der Gegner von jedem Treffer 4 Schaden mehr',
  b:'Tausend Augen', bt:'Das ganze Team entgeht dem jeweils nächsten Treffer. Braucht danach eine Runde länger Pause', b2:'Das ganze Team entgeht dem jeweils nächsten Treffer und heilt sich um 4. Braucht danach eine Runde länger Pause',
  c:'Portalriss', ct:'Trifft alle Gegner. Jeder Frosch heilt sich um ein Viertel des Schadens, höchstens um 7', c2:'Trifft alle Gegner mit +3 Schaden. Jeder Frosch heilt sich um ein Drittel des Schadens, höchstens um 11',
  mut:'Er trägt einen Hirschschädel, der mit ihm wächst. Die Augen gehören ihm. Alle.', art:'wachsam', eig:'Übersteht einmal pro Kampf einen erschöpfenden Treffer mit 1 Leben', eig6:'Übersteht einmal pro Kampf einen erschöpfenden Treffer mit 10 Leben', txt:'In keinem Buch der Hexe steht ein Wort über ihn. Sie hat angefangen, selbst eines zu schreiben.', txt2:'Er schläft nie mit allen Augen gleichzeitig.', spur:'Auf der anderen Seite, sagt er, fließt die Quelle nach oben.'};
/* Höhlenfrösche: nur in der Kristallhöhle und auf Kristallboden. Glasfrosch, Pfeilgiftfrosch und Tomatenfrosch sammeln Sterne wie die Arten des Waldes, die beiden Berggeister brauchen je Stern nur einen Doppelten. */
Object.assign(FROSCH, {
  glas:   {n:'Glasfrosch', h:'k', l:22, k:6, t:8, sel:'nur in der Höhle', nur:'hoehle', wo:'Lebt in der Kristallhöhle. Dort begegnet er dir, oder ein Höhlenköder lockt ihn an.', a:'Unsichtbar', at:'Wird unsichtbar, ist bis zu seinem nächsten Zug kein Ziel und greift dann mit doppeltem Schaden an', as:'Wie zuvor, dazu +2 Kraft beim nächsten Angriff', a2:'Wie zuvor, dazu +4 Kraft beim nächsten Angriff', b:'Herzlicht', bt:'Heilt den schwächsten Frosch um 11 und lädt das Mondlicht um 2 auf', b2:'Heilt den schwächsten Frosch um 17 und lädt das Mondlicht um 3 auf', c:'Prisma', ct:'Trifft alle Gegner, das Team bekommt bis Ende der nächsten Runde +1 Kraft', c2:'Trifft alle Gegner mit +2 Schaden, das Team bekommt bis Ende der nächsten Runde +2 Kraft',
    mut:'Durch seine Haut sieht man ein kleines, leuchtendes Herz.', art:'durchschaubar', eig:'Weicht dem ersten Angriff in jedem Kampf aus', eig6:'Weicht den ersten beiden Angriffen in jedem Kampf aus', txt:'Bei echten Glasfröschen ist die Haut am Bauch durchsichtig. Man kann das Herz schlagen sehen.', txt2:'Im Schlaf versteckt er fast alle roten Blutkörperchen in der Leber und wird dadurch noch durchsichtiger.', spur:'Sein Herz schlägt im selben Takt, in dem die Kristalle flackern.'},
  pfeil:  {n:'Pfeilgiftfrosch', h:'k', l:20, k:5, t:9, sel:'nur in der Höhle', nur:'hoehle', wo:'Lebt in der Kristallhöhle. Dort begegnet er dir, oder ein Höhlenköder lockt ihn an.', a:'Kontaktgift', at:'Greift an und vergiftet 3 Runden lang für je 3. Trifft er denselben Gegner wieder, wird das Gift um 2 stärker, höchstens 7', as:'Greift an und vergiftet 3 Runden lang für je 4. Trifft er denselben Gegner wieder, wird das Gift um 2 stärker, höchstens 8', a2:'Greift an und vergiftet 3 Runden lang für je 5. Trifft er denselben Gegner wieder, wird das Gift um 3 stärker, höchstens 11', b:'Warnfarbe', bt:'Wer bis Ende der nächsten Runde einen Frosch angreift, wird 2 Runden lang für je 4 vergiftet', b2:'Wer bis Ende der nächsten Runde einen Frosch angreift, wird 3 Runden lang für je 5 vergiftet', c:'Giftwolke', ct:'Vergiftet alle Gegner 3 Runden lang für je 3', c2:'Vergiftet alle Gegner 3 Runden lang für je 5',
    mut:'Seine schwarzen Flecken wandern langsam über das Blau.', art:'unnahbar', eig:'Seine normalen Angriffe vergiften mit 25 % Chance', eig6:'Seine normalen Angriffe vergiften mit 50 % Chance', txt:'Pfeilgiftfrösche nehmen ihr Gift mit der Nahrung auf, vor allem mit Ameisen und Milben.', txt2:'Die blaue Farbe ist eine Warnung. Bei Menschen aufgezogene Tiere sind meistens ungiftig.', spur:'Sein Blau ist genau das Blau der Kristalle. Auf den Punkt genau.'},
  tomate: {n:'Tomatenfrosch', h:'k', l:34, k:4, t:3, sel:'nur in der Höhle', nur:'hoehle', wo:'Lebt in der Kristallhöhle. Dort begegnet er dir, oder ein Höhlenköder lockt ihn an.', a:'Aufblasen', at:'Zieht bis zu seinem nächsten Zug alle Angriffe auf sich und nimmt 2 Schaden weniger. Angreifer kleben mit 35 % Chance fest, Bosse sind immun', as:'Wie zuvor, aber 4 Schaden weniger und 50 % Chance', a2:'Wie zuvor, aber 6 Schaden weniger und 65 % Chance', b:'Klebschleim', kontrolle:1, bt:'3 Schaden, der Gegner klebt fest und setzt einmal aus, Bosse werden nur geschwächt', b2:'8 Schaden, der Gegner klebt fest und setzt einmal aus, Bosse werden nur geschwächt', c:'Gummibauch', ct:'Bekommt ein Schild gegen 14 Schaden. Bis Ende der nächsten Runde verletzen sich alle Angreifer um 2', c2:'Bekommt ein Schild gegen 20 Schaden. Bis Ende der nächsten Runde verletzen sich alle Angreifer um 4',
    mut:'Bläst er sich auf, leuchtet er wie eine rote Laterne.', art:'leicht beleidigt', eig:'Beginnt jeden Kampf mit einem Schild gegen 5 Schaden', eig6:'Beginnt jeden Kampf mit einem Schild gegen 10 Schaden', txt:'Tomatenfrösche leben auf Madagaskar. Bei Gefahr blasen sie sich auf.', txt2:'Ihre Haut gibt dann eine klebrige, weiße Flüssigkeit ab, die Angreifern das Maul verklebt.', spur:'Er weigert sich, vom Fluss in der Höhle zu trinken.'},
  schubin:{n:'Schubin-Frosch', h:'k', l:31, k:6, t:4, sel:'sehr selten in der Höhle', nur:'tiefe', wo:'Wohnt ganz tief in der Kristallhöhle. Der Kristallwurm weiß, wo.', a:'Grubenlampe', at:'Zeigt Schwachstellen: Bis Ende der nächsten Runde nehmen alle Gegner von jedem Treffer 2 Schaden mehr', as:'Zeigt Schwachstellen: Bis Ende der nächsten Runde nehmen alle Gegner von jedem Treffer 3 Schaden mehr', a2:'Zeigt Schwachstellen: Bis Ende der nächsten Runde nehmen alle Gegner von jedem Treffer 5 Schaden mehr', b:'Steinschlag', bt:'4 bis 10 Schaden an jedem Gegner', b2:'8 bis 15 Schaden an jedem Gegner', c:'Stützbalken', ct:'Das Team nimmt bis Ende der übernächsten Runde 3 Schaden weniger', c2:'Das Team nimmt bis Ende der übernächsten Runde 5 Schaden weniger',
    mut:'Trägt ein Fell aus Ruß und eine Lampe, die ohne Öl brennt.', art:'brummig, aber hilfsbereit', eig:'Findet nach einem Sieg mit 25 % Chance einen Kristallsplitter', eig6:'Findet nach einem Sieg mit 50 % Chance einen Kristallsplitter', txt:'Trägt den Namen des Schubin, des Berggeists der Bergleute im Donezbecken.', txt2:'Er warnte sie durch Klopfen, wenn ein Stollen einzustürzen drohte. Faulpelzen blies er die Lampe aus.', spur:'Er klopft an die Wand und horcht. Dahinter klopft etwas zurück.'},
  herrin: {n:'Herrin des Kupferbergs', h:'k', l:33, k:5, t:5, sel:'sehr selten in der Höhle', nur:'tiefe', wo:'Wohnt ganz tief in der Kristallhöhle. Die Spiegelkönigin weiß, wo.', a:'Malachitkleid', at:'Zieht bis zu ihrem nächsten Zug alle Angriffe auf sich und nimmt 2 Schaden weniger. Die Hälfte jedes Treffers wird zum Schild für den schwächsten anderen Frosch', as:'Wie zuvor, aber sie nimmt 4 Schaden weniger', a2:'Wie zuvor, aber sie nimmt 6 Schaden weniger', b:'Kristallstacheln', bt:'Trifft alle Gegner mit 2 Schaden weniger. Bis Ende der nächsten Runde verletzen sich alle Angreifer um 3', b2:'Trifft alle Gegner. Bis Ende der nächsten Runde verletzen sich alle Angreifer um 5', c:'Steinernes Herz', ct:'Das ganze Team bekommt ein Schild gegen 8 Schaden', c2:'Das ganze Team bekommt ein Schild gegen 13 Schaden',
    mut:'Ihr Kleid ist aus Malachit und wächst mit. Auf ihrem Kopf sitzt eine Krone aus Kristall.', art:'stolz', eig:'Zu Beginn jedes Kampfes bekommt der schwächste Frosch ein Schild gegen 5 Schaden', eig6:'Zu Beginn jedes Kampfes bekommt das ganze Team ein Schild gegen 5 Schaden', txt:'Trägt den Namen der Herrin des Kupferbergs aus den Sagen des Urals.', txt2:'Sie hütet Malachit und Edelsteine. Ehrliche Bergleute belohnt sie, gierige finden nie wieder etwas.', spur:'„Diese Kristalle sind nicht von mir“, sagt sie und rümpft die Nase.'}
});
const HOEHLENART = ['glas','pfeil','tomate'], TIEFENART = ['schubin','herrin'];
/* Frösche des Tiefen Nebelmoors: drei auf den Pfaden, der Bolotnik nur mit Glück nach Storch oder Nebling */
Object.assign(FROSCH, {
  moosf:  {n:'Moosfrosch', h:'m', l:31, k:4, t:4, sel:'nur im Tiefen Nebelmoor', nur:'tiefmoor', wo:'Lebt auf den Pfaden des Tiefen Nebelmoors.', a:'Moospolster', at:'Das ganze Team bekommt für diesen Kampf 5 Leben mehr, höchstens zweimal', as:'Das ganze Team bekommt für diesen Kampf 7 Leben mehr, höchstens zweimal', a2:'Das ganze Team bekommt für diesen Kampf 10 Leben mehr, höchstens zweimal', b:'Kräuterkunde', bt:'Der nächste Trank verbraucht keinen Zug. Er heilt 10 Leben mehr oder wirkt eine Runde länger', b2:'Der nächste Trank verbraucht keinen Zug. Er heilt 20 Leben mehr oder wirkt zwei Runden länger', c:'Wurzelwerk', ct:'Greift an, mit 1 Schaden mehr für jede vergangene Runde, höchstens 12', c2:'Greift an, mit 2 Schaden mehr für jede vergangene Runde, höchstens 24',
    mut:'Er ist ganz und gar mit Moos bewachsen. Darin wohnt eine Schnecke, die nie auszieht.', art:'geduldig', eig:'Wird er geheilt, bekommt er 2 Leben mehr', eig6:'Wird er geheilt, bekommt er 4 Leben mehr', txt:'Echte Moosfrösche aus Vietnam sehen aus wie ein Klumpen Moos und rollen sich bei Gefahr zu einer Kugel zusammen.', txt2:'Ihre Eier hängen sie über das Wasser. Die Kaulquappen fallen einfach hinein.', spur:'Das Moos auf seinem Rücken wächst im Kreis. In der Mitte ist es immer warm.'},
  spuk:   {n:'Geisterfrosch', h:'m', l:23, k:5, t:8, sel:'nur im Tiefen Nebelmoor', nur:'tiefmoor', wo:'Lebt auf den Pfaden des Tiefen Nebelmoors.', a:'Nachhall', at:'Wiederholt die zuletzt benutzte Fähigkeit eines anderen Froschs in ihrer einfachen Form', as:'Wiederholt die zuletzt benutzte Fähigkeit eines anderen Froschs genauso stark wie das Original', a2:'Wiederholt die zuletzt benutzte Fähigkeit eines anderen Froschs genauso stark und mit 3 Kraft mehr', b:'Seelenband', bt:'Verbindet 3 Runden lang zwei Gegner. Die Hälfte jedes Treffers trifft auch den anderen. Ist nur einer da, nimmt er 8 Schaden', b2:'Verbindet 3 Runden lang zwei Gegner. Drei Viertel jedes Treffers treffen auch den anderen. Ist nur einer da, nimmt er 16 Schaden', c:'Gleichklang', ct:'Verteilt das Leben gleichmäßig auf das ganze Team, dann heilt sich jeder um 3', c2:'Verteilt das Leben gleichmäßig auf das ganze Team, dann heilt sich jeder um 8',
    mut:'Man sieht ihn am besten, wenn man knapp an ihm vorbeischaut.', art:'höflich, aber durchlässig', eig:'Ist er erschöpft, heilt sich der Rest des Teams um 5', eig6:'Ist er erschöpft, heilt sich der Rest des Teams um 10', txt:'Es gibt wirklich Gespensterfrösche. Sie leben in Südafrika an kalten Bächen und in der Skeleton Gorge.', txt2:'Ihre Kaulquappen saugen sich mit dem Maul an den Steinen fest, damit die Strömung sie nicht mitnimmt.', spur:'Er wirft keinen Schatten. Nur an einer Stelle im Moor wirft er zwei.'},
  regen:  {n:'Regenfrosch', h:'m', l:29, k:5, t:5, sel:'nur im Tiefen Nebelmoor', nur:'tiefmoor', wo:'Lebt auf den Pfaden des Tiefen Nebelmoors.', a:'Regenfass', at:'Sammelt bis zu seinem nächsten Zug allen Schaden, den dein Team nimmt. Die Hälfte davon trifft dann den stärksten Gegner', as:'Sammelt bis zu seinem nächsten Zug allen Schaden, den dein Team nimmt. Drei Viertel davon treffen dann den stärksten Gegner', a2:'Sammelt bis zu seinem nächsten Zug allen Schaden, den dein Team nimmt. Alles davon trifft dann den stärksten Gegner', b:'Wetterumschwung', bt:'Schiebt Gift, Blutung und Blendung deines Teams auf einen Gegner und macht 5 Schaden', b2:'Schiebt Gift, Blutung und Blendung deines Teams auf einen Gegner und macht 11 Schaden', c:'Donnergrollen', ct:'Am Ende der nächsten Runde schlägt ein Blitz für 10 Schaden ein, dazu 2 für jeden Treffer deines Teams bis dahin', c2:'Am Ende der nächsten Runde schlägt ein Blitz für 16 Schaden ein, dazu 3 für jeden Treffer deines Teams bis dahin',
    mut:'Über ihm hängt eine kleine Wolke. Sie regnet nur auf ihn.', art:'wetterfühlig', eig:'Angriffe auf das ganze Team schaden ihm nur halb', eig6:'Angriffe auf das ganze Team schaden ihm gar nicht', txt:'Regenfrösche leben im Süden Afrikas unter der Erde und kommen heraus, wenn es regnet.', txt2:'Bei Gefahr pusten sie sich auf, bis sie aussehen wie ein schlecht gelaunter Ball.', spur:'Seine Wolke zieht immer dorthin, wo im Moor am wenigsten Regen fällt.'},
  bolot:  {n:'Bolotnik-Frosch', h:'m', l:34, k:6, t:3, sel:'sehr selten im Tiefen Nebelmoor', nur:'sumpf', wo:'Sitzt ganz unten im Tiefen Nebelmoor. Der Storch und der Nebling wissen, wo.', a:'Tribut', at:'Greift an und nimmt dem Gegner für den Rest des Kampfes 2 Kraft, die er selbst bekommt, Bossen nur 1. Höchstens zweimal', as:'Greift mit +2 Schaden an und nimmt dem Gegner für den Rest des Kampfes 2 Kraft, die er selbst bekommt, Bossen nur 1. Höchstens zweimal', a2:'Greift mit +4 Schaden an und nimmt dem Gegner für den Rest des Kampfes 4 Kraft, die er selbst bekommt, Bossen nur 2. Höchstens zweimal', b:'Schlingschlamm', bt:'3 Schaden, der Gegner ist 2 Runden lang als Letzter dran, auch Bosse', b2:'9 Schaden, der Gegner ist 3 Runden lang als Letzter dran, auch Bosse', c:'Versinken', ct:'Greift an, danach versinkt der Gegner 3 Züge lang: erst 2, dann 4, dann 6 Schaden. Panzer und Schilde helfen nicht', c2:'Greift an, danach versinkt der Gegner 3 Züge lang: erst 4, dann 7, dann 10 Schaden. Panzer und Schilde helfen nicht',
    mut:'Sein Bauch ist ein kleiner Sumpf. Manchmal blubbert darin etwas zurück.', art:'träge und unergründlich', eig:'Macht 2 Schaden mehr gegen Gegner, die langsamer sind als er', eig6:'Macht 4 Schaden mehr gegen Gegner, die langsamer sind als er', txt:'Trägt den Namen des Bolotnik, des Sumpfgeists aus ostslawischen Sagen.', txt2:'Er soll am Grund des Moors sitzen und warten, bis jemand den falschen Schritt macht.', spur:'Er sagt, unter dem Schlamm sei noch ein Stockwerk. Er war nie dort. Aber von dort kommt Musik.'}
});
const MOORART = ['moosf','spuk','regen'];
const paarVon = (a, b) => a === b ? undefined : Object.keys(PAAR).find(z => PAAR[z].includes(a) && PAAR[z].includes(b));
/* Zuchtstufen 0 bis 5 heben die Werte der ganzen Art */
const ZUCHT = [{}, {l:2}, {l:2,t:1}, {l:2,t:1,k:1}, {l:5,t:1,k:1}, {l:5,t:1,k:2}], ZUCHTTEXT = ['', '+2 Leben', '+1 Tempo', '+1 Kraft', '+3 Leben', '+1 Kraft'];
const ZUCHTPREIS = [[150,1,3],[300,1,5],[500,2,7],[800,2,9],[1200,3,12],[300,1,4]], ZUCHTGABE = {w:'tau', f:'harz', s:'sonne', r:'salz', m:'wermut', k:'leuchtmoos'}; // Staub, Quellwasser, Zutat zum Lebensraum; danach gilt der letzte Eintrag
function zuchtKosten(a, b, stufe){
  if(a === b){ const [s,q,z] = ZUCHTPREIS[Math.min(stufe,5)]; return {s, z:{quell:q, [ZUCHTGABE[FROSCH[a].h]]:z}}; }
  const z = {quell:2}; for(const id of [a,b]){ const g = ZUCHTGABE[FROSCH[id].h]; z[g] = (z[g]||0)+3; } return {s:250, z};
}
const GLITZER = {natur:1000, zucht:500, paar:200, leucht:3}; // 1 zu …; bei der Zucht steigt die Chance mit jedem Fehlversuch

/* Dritte Fähigkeit ab 4 Sternen (c, ct) und die zweite Verstärkung ab 5 Sternen: a2, b2, c2 */
const HOCH = {
  teich:   {c:'Seerosenduft', ct:'Bis Ende der nächsten Runde heilt sich jeder Frosch bei einem Angriff um 3', c2:'Bis Ende der nächsten Runde heilt sich jeder Frosch bei einem Angriff um 5', a2:'Team +4 Kraft bis Ende der nächsten Runde', b2:'Ein Gegner setzt zweimal aus, Bosse sind immun'},
  laub:    {c:'Klettenblatt', ct:'Die nächsten 3 Treffer auf einen Gegner machen je 5 Schaden mehr', c2:'Die nächsten 3 Treffer auf einen Gegner machen je 8 Schaden mehr', a2:'Greift mit +5 Schaden an und weicht dem nächsten Angriff aus', b2:'Trifft alle Gegner mit 1 Schaden mehr'},
  unke:    {c:'Lavaspritzer', ct:'3 Schaden an allen Gegnern, danach brennen sie 2 Runden lang für je 2', c2:'5 Schaden an allen Gegnern, danach brennen sie 2 Runden lang für je 3', a2:'Halbiert den Gegnerschaden, Angreifer verletzen sich um 4', b2:'4 Schaden, dann 4 Runden lang je 4 Giftschaden'},
  see:     {c:'Muschelregen', ct:'Opfert 6 eigenes Leben und trifft alle Gegner mit vollem Schaden', c2:'Opfert 6 eigenes Leben und trifft alle Gegner mit +3 Schaden', a2:'Angriff mit dreifachem Schaden', b2:'3 Schaden an allen Gegnern, ihre nächsten 3 Züge machen 2 Schaden weniger'},
  gras:    {c:'Pilzkreis', ct:'Wer bis Ende der nächsten Runde getroffen wird, heilt sich danach um 3', c2:'Wer bis Ende der nächsten Runde getroffen wird, heilt sich danach um 5', a2:'Heilt sich selbst um 24 Leben', b2:'Heilt den schwächsten Frosch um 18 Leben'},
  rusalka: {c:'Strudel', ct:'Entzieht einem Gegner 8 Leben und gibt sie dem schwächsten Frosch', c2:'Entzieht einem Gegner 12 Leben und gibt sie dem schwächsten Frosch', a2:'Heilt das ganze Team um 13 Leben', b2:'Ein Gegner greift zweimal seine Verbündeten an, Bosse sind immun'},
  domowoi: {c:'Kerzenschein', ct:'Ein erschöpfter Frosch steht mit 8 Leben wieder auf, einmal pro Kampf', c2:'Ein erschöpfter Frosch steht mit 16 Leben wieder auf, einmal pro Kampf', a2:'Fängt bis zu seinem nächsten Zug alle Treffer ab und nimmt dabei 6 Schaden weniger', b2:'Heilt das Team in den nächsten 3 Runden um je 6 Leben'},
  leschi:  {c:'Waldgericht', ct:'Je weniger Leben der Gegner hat, desto stärker, bis zum dreifachen Schaden', c2:'Je weniger Leben der Gegner hat, desto stärker, bis zum vierfachen Schaden', a2:'Gegner verfehlen bis zu seinem nächsten Zug fast jeden Angriff, und er heilt sich um 6', b2:'7 Schaden, der Gegner setzt einmal aus, Bosse sind immun'},
  glimm:   {c:'Irrfeuer', ct:'Ein Gegner brennt 3 Runden lang für je 4. Fällt er, springt das Feuer auf den nächsten über', c2:'Ein Gegner brennt 3 Runden lang für je 6. Fällt er, springt das Feuer auf den nächsten über', a2:'Greift mit +5 Schaden an, danach weichen er und der schwächste Frosch dem nächsten Angriff aus', b2:'Heilt das ganze Team um 6 Leben und lädt das Mondlicht um 4 auf'},
  klein:   {c:'Regenbogen', ct:'Zufällig: Team heilt sich um 8, Team +2 Kraft für zwei Runden oder 5 Schaden an allen Gegnern', c2:'Zufällig: Team heilt sich um 12, Team +3 Kraft für zwei Runden oder 8 Schaden an allen Gegnern', a2:'Trifft dreimal, mit je 1 Schaden mehr', b2:'4 Schaden an allen Gegnern, ihr nächster Zug macht 2 Schaden weniger'},
  spring:  {c:'Blattflügel', ct:'Fliegt hoch, ist bis zu seinem nächsten Zug kein Ziel und greift dann mit doppeltem Schaden an', c2:'Fliegt hoch, ist bis zu seinem nächsten Zug kein Ziel und greift dann mit dreifachem Schaden an', a2:'Fünffacher Schaden, braucht danach 4 Runden Pause', b2:'Trifft viermal zufällige Gegner mit 2 Schaden weniger'},
  erd:     {c:'Eichensaat', ct:'Nach 2 Runden wächst ein Bäumchen: 6 Schaden an allen Gegnern, 6 Leben für das Team', c2:'Nach 2 Runden wächst ein Bäumchen: 9 Schaden an allen Gegnern, 9 Leben für das Team', a2:'Das Team nimmt bis zu ihrem nächsten Zug 4 Schaden weniger', b2:'Verkürzt die Pausen des ganzen Teams um 3 Runden'},
  knob:    {c:'Knoblauchzopf', ct:'Bis Ende der nächsten Runde verletzen sich alle Angreifer um 3', c2:'Bis Ende der nächsten Runde verletzen sich alle Angreifer um 5', a2:'Alle Gegner machen in ihren nächsten 3 Zügen 2 Schaden weniger', b2:'Heilt sich um 14 und ist bis zu ihrem nächsten Zug kein Ziel'},
  kreuz:   {c:'Kettenblitz', ct:'Trifft einen Gegner und springt auf alle anderen weiter, mit je 2 Schaden weniger', c2:'Trifft einen Gegner und springt mit vollem Schaden auf alle anderen weiter', a2:'Greift mit +5 Schaden an und ist sofort noch einmal dran', b2:'Der stärkste andere Frosch ist sofort noch einmal dran und macht dabei 3 Schaden mehr'},
  geburt:  {c:'Laternenei', ct:'Der schwächste Frosch übersteht den nächsten erschöpfenden Treffer mit 5 Leben', c2:'Der schwächste Frosch übersteht den nächsten erschöpfenden Treffer mit 12 Leben', a2:'Das ganze Team entgeht dem nächsten Treffer', b2:'Fünf Kaulquappen treffen zufällige Gegner mit je 3 Schaden'},
  gelb:    {c:'Goldregen', ct:'Greift mit +2 Schaden an. Besiegt sie damit einen Gegner, gibt es 5 Magiestaub, einmal pro Kampf', c2:'Greift mit +4 Schaden an. Besiegt sie damit einen Gegner, gibt es 10 Magiestaub, einmal pro Kampf', a2:'8 Schaden, der Gegner setzt einmal aus, Bosse sind immun', b2:'Heilt sich um 16 und entgeht dem nächsten Treffer'},
  moor:    {c:'Nordlicht', ct:'Das nächste Mondlicht der Hexe macht in diesem Kampf 10 Schaden mehr', c2:'Das nächste Mondlicht der Hexe macht in diesem Kampf 18 Schaden mehr', a2:'Wie zuvor, aber mit +5 Schaden', b2:'Lädt das Mondlicht der Hexe um 7 auf'}
};
for(const id in HOCH) Object.assign(FROSCH[id], HOCH[id]);
// Aktive Fähigkeit als [Name, Wirkung]. x: {id, stark, neu, dritt, top}; top heißt, dass genau diese Fähigkeit ein zweites Mal verstärkt ist
const kannText = (x, F=FROSCH[x.id]) => x.dritt ? [F.c, x.top ? F.c2 : F.ct] : x.neu ? [F.b, x.top ? F.b2 : F.bt] : [F.a, x.top ? F.a2 : x.stark ? F.as : F.at];

const GEGNER = {
  moskito:  {n:'Moskito', l:13, k:4, t:8, typ:'beute'},
  spinne:   {n:'Spinne', l:19, k:6, t:5, typ:'beute'},
  schnecke: {n:'Nacktschnecke', l:24, k:4, t:2, typ:'beute'},
  schatten: {n:'Schattenwesen', l:22, k:6, t:6, typ:'schatten'},
  jung:     {n:'Jungfuchs', l:20, k:6, t:8, typ:'feind'},
  regenwurm:{n:'Regenwurm', l:22, k:5, t:3, typ:'beute'},
  dachs:    {n:'Der Dachs', l:150, k:12, t:7, typ:'feind', boss:1},
  fuchs:    {n:'Alter Fuchs', l:86, k:9, t:7, typ:'feind', boss:1},
  egel:     {n:'Blutegel', l:24, k:6, t:3, typ:'beute'},
  raub:     {n:'Libellenlarve', l:28, k:8, t:7, typ:'feind'},
  moorschatten:{n:'Moorschatten', l:30, k:7, t:6, typ:'schatten'},
  geist:    {n:'Sumpfgeist', l:26, k:6, t:9, typ:'feind'},
  irrlicht: {n:'Irrlicht', l:20, k:6, t:10, typ:'feind'},
  reiher:   {n:'Der Graureiher', l:140, k:11, t:8, typ:'feind', boss:1},
  wolf:     {n:'Der Schattenwolf', l:190, k:13, t:8, typ:'schatten', boss:1},
  wutfuchs: {n:'Rasender Fuchs', l:115, k:10, t:7, typ:'feind', boss:1},
  wutjung:  {n:'Wilder Jungfuchs', l:36, k:8, t:9, typ:'feind'},
  binse:    {n:'Muhme Binse', l:180, k:13, t:7, typ:'feind', boss:1},
  moder:    {n:'Muhme Moder', l:145, k:11, t:5, typ:'feind', boss:1},
  raune:    {n:'Muhme Raune', l:180, k:14, t:9, typ:'feind', boss:1},
  trug:     {n:'Trugbild', l:16, k:5, t:9, typ:'feind'},
  tausend:  {n:'Der Tausendblick', l:270, k:13, t:8, typ:'schatten', boss:1},
  welpe:    {n:'Schattenwelpe', l:26, k:6, t:9, typ:'schatten'},
  // Kristallhöhle. panzer schluckt je Treffer so viel Schaden, Gift und Feuer kommen hindurch; ding ist kein Lebewesen
  fleder:   {n:'Kleine Fledermaus', l:22, k:6, t:11, typ:'feind'},
  maulwurf: {n:'Maulwurf', l:58, k:10, t:2, typ:'feind'},
  hspinne:  {n:'Höhlenspinne', l:40, k:7, t:6, typ:'feind'},
  assel:    {n:'Assel', l:34, k:6, t:3, typ:'feind', panzer:3},
  kassel:   {n:'Kristallassel', l:46, k:5, t:4, typ:'feind', panzer:3},
  kwurm:    {n:'Der Kristallwurm', l:320, k:17, t:5, typ:'feind', boss:1},
  skoen:    {n:'Die Spiegelkönigin', l:350, k:16, t:9, typ:'feind', boss:1},
  spiegel:  {n:'Spiegel', l:42, k:0, t:0, typ:'feind', ding:1},
  // Tiefes Nebelmoor
  fmaus:    {n:'Feldmaus', l:26, k:5, t:12, typ:'feind'},
  storch:   {n:'Der Storch', l:340, k:16, t:8, typ:'feind', boss:1},
  nebling:  {n:'Der Nebling', l:420, k:21, t:8, typ:'schatten', boss:1},
  // Baumkrone
  milbe:    {n:'Milbe', l:24, k:6, t:7, typ:'beute'},
  wespe:    {n:'Wespe', l:32, k:7, t:12, typ:'feind'},
  wanze:    {n:'Stinkwanze', l:46, k:8, t:4, typ:'feind'},
  // Fluss: fern ist der Abstand zur Kaulquappe. Wer bei 0 ist, schnappt zu; jeder Treffer treibt ihn wieder zurück
  stichling:{n:'Stichling', l:38, k:9, t:9, typ:'feind', fern:1},
  blindfisch:{n:'Blinder Höhlenfisch', l:84, k:15, t:4, typ:'feind', fern:2},
  aal:      {n:'Zitteraal', l:92, k:14, t:8, typ:'feind', fern:2},
  hecht:    {n:'Der Alte Hecht', l:340, k:17, t:8, typ:'feind', boss:1, fern:2},
  stalker:  {n:'Der ohne Nummer', l:350, k:14, t:9, typ:'feind', boss:1},
  rwels:    {n:'Der Riesenwels', l:205, k:13, t:4, typ:'feind', boss:1},
  raal:     {n:'Der Riesenaal', l:250, k:13, t:7, typ:'feind', boss:1},
  uralt:    {n:'Der Uralte Hecht', l:310, k:16, t:8, typ:'feind', boss:1},
  schwest:  {n:'Die Schwester', l:380, k:18, t:9, typ:'schatten', boss:1}
};
const WARE = {
  w:       {n:'Wasserfeld', p:12, art:'boden', txt:'Lebensraum für Wasserfrösche. Zwei Felder pro Art.'},
  f:       {n:'Waldboden', p:12, art:'boden', txt:'Lebensraum für Waldfrösche. Zwei Felder pro Art.'},
  s:       {n:'Sand', p:25, art:'boden', ab:5, txt:'Lebensraum für Sandkröten. Zwei Felder pro Art.'},
  r:       {n:'Fels', p:35, art:'boden', ab:8, txt:'Lebensraum für Felsbewohner. Zwei Felder pro Art.'},
  m:       {n:'Moor', p:50, art:'boden', ab:10, txt:'Lebensraum für Moorfrösche. Zwei Felder pro Art.'},
  k:       {n:'Kristallboden', p:60, art:'boden', tief:1, txt:'Lebensraum für Höhlenfrösche. Zwei Felder pro Art.'},
  trank:   {n:'Heiltrank', p:20, art:'trank', txt:'Heilt 15 Leben im Kampf oder weckt erschöpfte Frösche.'},
  seerose: {n:'Seerose', p:25, art:'deko', nass:1, txt:'Ein Sitzplatz auf dem Wasser.'},
  schilf:  {n:'Schilf', p:18, art:'deko', nass:1, txt:'Raschelt leise im Wind.'},
  laterne: {n:'Bemalte Laterne', p:35, art:'deko', licht:'#ffe08a', txt:'Geht abends von selbst an.'},
  pilze:   {n:'Leuchtpilze', p:30, art:'deko', licht:'#8af0dc', txt:'Schimmern in der Nacht.'},
  kessel:  {n:'Alter Kessel', p:45, art:'deko', txt:'Frösche halten ihn für eine Badewanne.'},
  zaun:    {n:'Krummer Zaun', p:15, art:'deko', txt:'Hält nichts und niemanden auf.'},
  figur:   {n:'Holzfigur', p:40, art:'deko', txt:'Ein geschnitzter Hüter mit freundlichem Blick.'},
  // Nur bei der Elster: stufe 2 ist selten, stufe 3 besonders
  sonnenblume:{n:'Sonnenblumen', p:20, art:'deko', txt:'Drehen sich nach der Sonne, sagt die Hexe.'},
  kuerbis:    {n:'Kürbislicht', p:45, art:'deko', licht:'#ffb45a', txt:'Grinst und leuchtet in der Nacht.'},
  windspiel:  {n:'Windspiel', p:70, art:'deko', stufe:2, txt:'Aus Holz, Glas und ein paar Federn.'},
  matroschka: {n:'Matroschka-Frosch', p:85, art:'deko', stufe:2, txt:'Darin sitzt ein Frosch. Und darin noch einer.'},
  samowar:    {n:'Samowar', p:95, art:'deko', stufe:2, txt:'Hält den Tee warm, falls Besuch kommt.'},
  spieluhr:   {n:'Spieluhr', p:110, art:'deko', stufe:2, txt:'Obenauf dreht sich ein kleiner Frosch.'},
  mondspiegel:{n:'Mondspiegel', p:220, art:'deko', stufe:3, licht:'#b9d4ff', txt:'Zeigt nachts einen anderen Mond als den am Himmel.'},
  feuerfeder: {n:'Feder des Feuervogels', p:300, art:'deko', stufe:3, licht:'#ff9a4d', txt:'Glüht im Dunkeln und wird niemals kalt.'},
stein:   {n:'Kreisstein', p:0, art:'deko', zeichen:'kreis', txt:'Trägt das Zeichen des Kreises.'},
  sternstein:{n:'Sternstein', p:0, art:'deko', zeichen:'stern', txt:'Trägt das Zeichen des Sterns.'},
  salzstein: {n:'Salzstein', p:0, art:'deko', zeichen:'salz', txt:'Trägt das Zeichen des Salzes.'},
  steg:       {n:'Holzsteg', p:0, bretter:3, art:'deko', nass:1, txt:'Zum Sonnen über dem Wasser.'},
  bruecke:    {n:'Kleine Brücke', p:0, bretter:4, art:'deko', nass:1, txt:'Führt von hier nach dort.'},
  bank:       {n:'Holzbank', p:0, bretter:3, art:'deko', txt:'Für eine Hexe oder vier Frösche.'},
  schaukel:   {n:'Froschschaukel', p:0, bretter:5, art:'deko', txt:'Quietscht ein bisschen.'},
  haeuschen:  {n:'Froschhäuschen', p:0, bretter:5, art:'deko', txt:'Mit runder Tür und Moosdach.'},
  wolfsstein: {n:'Stein des Schattenwolfs', p:0, art:'deko', licht:'#a070ff', txt:'Nachts blinzelt er. Nur der Schattenwolf hinterlässt ihn.'},
  nebelkerze:{n:'Nebelkerze', p:0, art:'deko', licht:'#7fb4ff', txt:'Sie brennt blau. Manchmal winkt jemand daraus.'},
  schwnest:  {n:'Schwesternnest', p:0, art:'deko', licht:'#fff0b0', txt:'Für zwei gebaut. Endlich.'},
  // Figuren aus Schnitzklötzen; FIGUR sagt, was sie bewirken
  flussbecken:{n:'Leuchtendes Flussbecken', p:0, art:'deko', licht:'#6fd8ff', txt:'Ein Stück vom verborgenen Fluss. Alle zehn haben darin gebadet.'},
  froschfigur:{n:'Froschfigur', p:0, art:'deko', txt:'Aus einem einzigen Klotz geschnitzt. Sie lächelt ein bisschen schief.'},
  sternfigur: {n:'Sternenfigur', p:0, art:'deko', licht:'#ffe9a8', txt:'Das Holz schimmert, obwohl niemand es bemalt hat.'},
  muhmfigur:  {n:'Muhmenfigur', p:0, art:'deko', licht:'#c98aff', txt:'Du hast ihr keine Augen geschnitzt. Sie hat trotzdem welche.'},
  goldfrosch: {n:'Goldener Frosch', p:0, art:'deko', licht:'#ffe08a', txt:'Für alle Arten des Waldes. Er sieht dir ein bisschen ähnlich.'},
  sternglas:  {n:'Sternenglas', p:0, art:'deko', licht:'#fff0b0', txt:'Darin schwimmt das Licht deiner ersten Meisterklasse.'},
  schattenlampe:{n:'Schattenlaterne', p:0, art:'deko', licht:'#b98aff', txt:'Leuchtet dunkel. Frag nicht, wie.'},
  himmelsnest:{n:'Himmelsnest', p:0, art:'deko', licht:'#cfe4ff', txt:'Lag ganz oben, wo der Stumpf die Sterne berührt.'},
  vogelhaus:  {n:'Vogelhaus', p:0, bretter:20, staub:250, art:'deko', txt:'Lege Futter hinein, und die Elster dankt es dir am nächsten Morgen.'},
  // mat: Zutaten, die beim Bauen dazukommen; tief: erst, wenn man die Kristallhöhle kennt
  kgarten:    {n:'Kristallgarten', p:0, bretter:2, mat:{splitter:8, perle:1}, tief:1, art:'deko', licht:'#9fd8ff', txt:'Leuchtet nachts und wechselt langsam die Farbe.'},
  klore:      {n:'Kleine Lore', p:0, bretter:5, mat:{splitter:4}, tief:1, art:'deko', txt:'Die Frösche fahren darin hin und her.'},
  mooskissen: {n:'Leuchtmooskissen', p:0, bretter:1, mat:{leuchtmoos:6}, tief:1, art:'deko', licht:'#8dffc0', txt:'So weich, dass jeder darauf einschläft.'},
  klangstein: {n:'Klangkristalle', p:0, bretter:1, mat:{splitter:6, leuchtmoos:2}, tief:1, art:'deko', txt:'Tippt ein Frosch dagegen, singen sie.'},
  // max: so viele darf man besitzen
  beet:       {n:'Hochbeet', p:0, bretter:8, max:4, art:'deko', txt:'Hier wachsen Kräuter. Und manchmal etwas, das noch niemand kennt.'},
  kgestell:   {n:'Kräutergestell', p:0, bretter:4, art:'deko', txt:'Hier trocknet, was gut riecht.'},
  schilder:   {n:'Krummer Wegweiser', p:0, bretter:3, art:'deko', txt:'Zeigt in drei Richtungen. Alle sind falsch.'},
  angelsteg:  {n:'Angelsteg mit Laterne', p:0, bretter:6, art:'deko', nass:1, licht:'#ffe08a', txt:'Gefangen wird hier nichts. Nur geschaut.'},
  haengematte:{n:'Hängematte', p:0, bretter:5, art:'deko', txt:'Wer sich hineinlegt, steht so bald nicht wieder auf.'},
  rutsche:    {n:'Froschrutsche', p:0, bretter:6, art:'deko', txt:'Hinauf ist mühsam, hinunter ist herrlich.'},
  feuerstelle:{n:'Lagerfeuer', p:0, bretter:4, art:'deko', licht:'#ff9a4d', txt:'Nachts versammeln sich die Frösche darum.'},
  besen:      {n:'Besenständer', p:0, bretter:4, art:'deko', txt:'Einer der Besen kann nicht stillstehen.'},
  regal:      {n:'Kräuterregal mit Fläschchen', p:0, bretter:5, art:'deko', txt:'Nichts anfassen, was blubbert.'},
  teleskop:   {n:'Teleskop', p:0, bretter:25, staub:250, mat:{splitter:4}, tief:1, max:1, umriss:'Dafür fehlt noch etwas, das tief unter der Erde glitzert.', art:'deko', txt:'In sternklaren Nächten holst du dir den Himmel ganz nah heran.'},
  reisig:     {n:'Reisigfiguren', p:0, bretter:3, art:'deko', txt:'Aus Zweigen und Schnur. Wer hat sie gebunden?'},
  mobile:     {n:'Knochen-Mobile', p:0, bretter:4, mat:{faden:1}, art:'deko', txt:'Dreht sich. Auch wenn kein Wind geht.'},
  steinhaufen:{n:'Steinhaufen', p:0, bretter:2, art:'deko', txt:'Lag der gestern nicht anders?'},
  maske:      {n:'Alte Holzmaske', p:0, bretter:5, art:'deko', txt:'Sie schaut immer an dir vorbei. Fast immer.'},
  // wn: gibt es nur vom 1. bis zum 31. Dezember. Was man hat, bleibt
  xtanne:     {n:'Geschmückte Tanne', p:0, bretter:8, mat:{harz:2}, wn:1, art:'deko', licht:'#ffe08a', txt:'Ganz oben sitzt ein Stern, der nachts wirklich leuchtet.'},
  xzaun:      {n:'Lichterzaun', p:0, bretter:2, wn:1, art:'deko', licht:'#ffc9a0', txt:'Krumm wie immer, aber festlich.'},
  advent:     {n:'Adventskranz', p:0, bretter:3, mat:{wermut:2}, wn:1, art:'deko', licht:'#ffd36a', txt:'An jedem Adventssonntag brennt eine Kerze mehr.'},
  lebkuchen:  {n:'Lebkuchenhäuschen', p:0, bretter:6, wn:1, art:'deko', txt:'Die Frösche behaupten, es sei schon immer so klein gewesen.'},
  schlitten:  {n:'Schlitten', p:0, bretter:5, wn:1, art:'deko', txt:'Fährt nirgendwohin, macht aber gute Laune.'},
  schneefrosch:{n:'Schneefrosch', p:60, wn:1, art:'deko', txt:'Schmilzt nicht. Auch nicht im Sommer.'},
  geschenke:  {n:'Geschenkestapel', p:80, wn:1, art:'deko', txt:'Eines davon wackelt.'},
  // Geschenke der Sternbilder
  sfrosch:    {n:'Sternenfrosch', p:0, art:'deko', licht:'#cfe4ff', txt:'Aus Glas, und innen drin ist Nacht.'},
  shaus:      {n:'Hühnerbeinhäuschen', p:0, art:'deko', licht:'#ffe08a', txt:'Es trippelt, wenn niemand hinsieht.'},
  snest:      {n:'Glitzernest', p:0, art:'deko', licht:'#fff0b0', txt:'Die Elster schwört, sie habe nichts damit zu tun.'},
  slaterne:   {n:'Sternenlaterne', p:0, art:'deko', licht:'#ffe9b0', txt:'Wirft kleine Sterne auf den Boden.'},
  smobile:    {n:'Mondmobile', p:0, art:'deko', licht:'#d6c8ff', txt:'Mond und Sterne drehen sich im Kreis, ganz ohne Eile.'},
  sfeder:     {n:'Feuervogelschale', p:0, art:'deko', licht:'#ff9a4d', txt:'Darin glimmt es warm, und nichts verbrennt.'},
  land:       {n:'Alter Grundbrief', art:'land', txt:'56 neue Felder, noch etwas verwildert.'},
  fliege:  {n:'Fliegenglas', p:25, art:'koeder', r:.1, txt:'Lockt alle Arten an, 10 % selten.'},
  kaefer:  {n:'Wasserkäfer', p:40, art:'koeder', h:'w', r:.1, txt:'Lockt nur Wasserfrösche an, 10 % selten.'},
  wurm:    {n:'Waldwurm', p:40, art:'koeder', h:'f', r:.1, txt:'Lockt nur Waldfrösche an, 10 % selten.'},
  larve:   {n:'Käferlarve', p:40, art:'koeder', h:'s', r:0, ab:5, txt:'Lockt nur Sandkröten an.'},
  grille:  {n:'Grille', p:40, art:'koeder', h:'r', r:0, ab:8, txt:'Lockt nur Felsbewohner an.'},
  libelle: {n:'Libelle', p:40, art:'koeder', h:'m', r:0, ab:10, txt:'Lockt nur Moorfrösche an.'},
  motte:   {n:'Mondmotte', p:80, art:'koeder', stufe:2, r:.3, txt:'Lockt alle Arten an, 30 % selten.'},
  hkoeder: {n:'Höhlenköder', p:0, art:'koeder', stufe:3, h:'k', r:.02, txt:'Lockt nur Höhlenfrösche an. Mit etwas Glück kommt jemand aus der Tiefe.'}
};
/* ---------- Hochbeete und Zierpflanzen ----------
   Zwei verschiedene Kräuter ergeben immer eine Zierpflanze. Wächst sie in eine Blutmondnacht hinein, wird sie zur roten Variante (Kennung + r). */
const BEETKRAUT = ['kraut','sonne','wermut','pilz','beere'];
const PFLANZE = {
  daemmerblume:{n:'Dämmerblume', p:['kraut','sonne'], tipp:'Sie mag weder Tag noch Nacht, sondern das dazwischen.', txt:'Öffnet sich morgens und abends.'},
  silberfarn:  {n:'Silberfarn', p:['kraut','wermut'], licht:'#dfe8ff', tipp:'Bitter und kühl zugleich, und sie schimmert.', txt:'Schimmert, sobald es dunkel wird.'},
  mondpilz:    {n:'Mondpilzchen', p:['kraut','pilz'], licht:'#7fc4ff', tipp:'Klein, mit Hut, und nachts verrät sie sich.', txt:'Leuchtet blau und summt ein bisschen.'},
  nachtrose:   {n:'Nachtrose', p:['kraut','beere'], licht:'#fff0a0', tipp:'Sie hat Dornen und Freunde, die leuchten.', txt:'Ihr Duft lockt Glühwürmchen an.'},
  goldgras:    {n:'Goldgras', p:['sonne','wermut'], tipp:'Im Wind sieht sie aus wie ein kleines Feld.', txt:'Wiegt sich, als hörte es Musik.'},
  schirmblume: {n:'Schirmblume', p:['sonne','pilz'], tipp:'Darunter bleibt man trocken.', txt:'Frösche sitzen gern in ihrem Schatten.'},
  glutbeere:   {n:'Glutbeere', p:['sonne','beere'], licht:'#ff8a4d', tipp:'Sie sieht heiß aus, ist es aber nicht.', txt:'Glimmt am Abend wie ein Rest Feuer.'},
  moosball:    {n:'Moosbällchen', p:['wermut','pilz'], tipp:'Weich, rund und nicht ganz ruhig.', txt:'Hüpft ab und zu. Meistens, wenn keiner schaut.'},
  kringel:     {n:'Kringelranke', p:['wermut','beere'], tipp:'Lass deine Schnürsenkel nicht in ihrer Nähe liegen.', txt:'Wickelt sich um alles, was stillhält.'},
  schnapp:     {n:'Schnappmäulchen', p:['pilz','beere'], tipp:'Fliegen meiden sie.', txt:'Schnappt nach Fliegen und trifft fast nie.'}
};
for(const k in PFLANZE){ const {n, txt, licht} = PFLANZE[k]; WARE[k] = {n, p:0, art:'deko', txt, ...(licht && {licht})}; WARE[k+'r'] = {n:'Blutmond-'+n, p:0, art:'deko', licht:'#ff5a5a', txt:'Rot wie der Mond, unter dem sie wuchs.'}; }
const kreuzung = (a, b) => Object.keys(PFLANZE).find(k => a !== b && PFLANZE[k].p.includes(a) && PFLANZE[k].p.includes(b));
/* ---------- Dekokategorien ---------- k: was dazugehört, zu: Hinweis, solange die Kategorie noch verschlossen ist */
const KATEGORIE = {
  garten:  {n:'Garten', k:['beet','zaun','laterne','figur','sonnenblume','kuerbis','bank','vogelhaus','kgestell','schilder']},
  wasser:  {n:'Am Wasser', k:['seerose','schilf','steg','bruecke','angelsteg']},
  spiel:   {n:'Froschspielplatz', zu:'Mit den ersten eigenen Brettern fällt dir bestimmt etwas ein.', k:['schaukel','haeuschen','haengematte','rutsche','feuerstelle','matroschka','spieluhr','windspiel']},
  hexe:    {n:'Hexenkram', zu:'Der Alte Fuchs bewacht noch ein paar Baupläne.', k:['kessel','besen','regal','teleskop','pilze','samowar','mondspiegel','feuerfeder','stein','sternstein','salzstein']},
  unheim:  {n:'Unheimliches', zu:'Etwas raschelt im Moor …', k:['reisig','mobile','steinhaufen','maske']},
  tief:    {n:'Kristallhöhle', zu:'Tief unter der Erde glitzert es.', k:['kgarten','klore','mooskissen','klangstein']},
  pflanzen:{n:'Zierpflanzen', zu:'In einem Hochbeet wächst mehr, als man denkt.', k:Object.keys(PFLANZE).flatMap(k => [k, k+'r'])},
  andenken:{n:'Andenken', zu:'Besondere Taten hinterlassen besondere Dinge.', k:['flussbecken','froschfigur','sternfigur','muhmfigur','wolfsstein','nebelkerze','schwnest','goldfrosch','sternglas','schattenlampe','himmelsnest','sfrosch','shaus','snest','slaterne','smobile','sfeder']},
  weihnacht:{n:'Weihnachten', k:['xtanne','xzaun','advent','lebkuchen','schlitten','schneefrosch','geschenke']}
};
for(const a in KATEGORIE) KATEGORIE[a].k.forEach(k => WARE[k].kat = a);
/* ---------- Schnitzfiguren ---------- d: Umriss zum Nachfahren in einem Feld von 100 × 100 */
const KLOTZGLUECK = .1, KLOTZPECH = 12, FIGURMAL = {frosch:1.5, stern:5, muhme:1.5};
const FIGUR = {
  frosch:{w:'froschfigur', t:'Seltene Frösche kommen 1,5-mal so oft.', d:'M50 26Q53 12 64 12Q78 14 72 32Q88 40 86 64Q84 84 68 84H32Q16 84 14 64Q12 40 28 32Q22 14 36 12Q47 12 50 26Z'},
  stern: {w:'sternfigur', t:'Glitzernde Frösche tauchen fünfmal so oft auf, auch bei der Zucht.', d:'M50 8L61 36L92 39L68 59L76 88L50 71L24 88L32 59L8 39L39 36Z'},
  muhme: {w:'muhmfigur', t:'Dein nächster Ausflug ins Nebelmoor versinkt im Wahnsinn. Dafür bringt er anderthalbmal so viel Beute.', moor:1, d:'M50 8Q76 14 72 42Q86 64 82 88H18Q14 64 28 42Q24 14 50 8Z'}
};
const istDezember = (d=new Date()) => d.getMonth() === 11;
function adventKerzen(d=new Date()){ // so viele Adventssonntage sind schon da gewesen
  const v = new Date(d.getFullYear(),11,24); v.setDate(24-v.getDay()); const erster = new Date(v); erster.setDate(v.getDate()-21); return Math.max(0, Math.min(4, Math.floor((d-erster)/6048e5)+1));
}
/* ---------- Haustiere ---------- */
const TIER = {
  katze:{n:'Katze', artikel:'die Katze', laut:'schnurr', name:'Minka', txt:'Bringt dir morgens eine Zutat mit.'},
  hund: {n:'Hund', artikel:'der Hund', laut:'wuff', name:'Bruno', txt:'Gräbt ab und zu Bretter oder einen Knochen aus.'},
  rabe: {n:'Rabe', artikel:'der Rabe', laut:'kraehen', name:'Korax', txt:'Stibitzt der Elster ein bisschen Magiestaub.'}
};
// Was das Begleittier an einem neuen Morgen gefunden hat
function tierFund(art){
  if(art === 'katze') return {z:zufall(['kraut','pilz','sonne','wermut','beere','harz','salz']), n:1+(Math.random() < .35)};
  if(art === 'hund'){ const w = Math.random(); return w < .06 ? {knochen:1} : w < .55 ? {bretter:1+(Math.random() < .3)} : null; }
  return {staub:6+Math.floor(Math.random()*9)};
}
const LOCKT = ['kgarten','klangstein','mondspiegel','spieluhr','windspiel','feuerfeder','sternglas','goldfrosch','himmelsnest']; // so etwas Glitzerndes gefällt dem Raben
// Kostüme, nur zum Anschauen. s: Platz, an jedem darf ein Stück sitzen
const TIERPLATZ = {kopf:'Kopf', hals:'Hals', ruecken:'Rücken'};
const TIERKLEID = {
  hexhut: {n:'Kleiner Hexenhut', s:'kopf', z:{kraut:4,wermut:2}}, kapuze:{n:'Froschkapuze', s:'kopf', z:{kraut:6,beere:2}}, blumen:{n:'Blumenkranz', s:'kopf', z:{sonne:4,kraut:4}}, pilzkappe:{n:'Pilzhut', s:'kopf', z:{pilz:8}},
  umhang: {n:'Sternenumhang', s:'ruecken', z:{tau:4,beere:3}}, strick:{n:'Gestrickter Schal', s:'hals', z:{wermut:6}}, fluegel:{n:'Fledermausflügel', s:'ruecken', z:{faden:3,harz:2}}, wichtel:{n:'Wichtelmütze', s:'kopf', z:{beere:6,wermut:2}, wn:1}
};
/* ---------- Sternbilder ---------- p: Sterne in der Reihenfolge der Linien, jede Linie kostet Sternenstaub */
const LINIE = 5, STERNBILD = [
  {n:'Der Frosch', bild:'teich', lohn:'sfrosch', p:[[20,70],[14,52],[26,36],[32,20],[42,30],[58,30],[68,20],[74,36],[86,52],[80,70],[50,80],[20,70]], txt:'Der erste Frosch wollte wissen, wie tief der Himmel ist. Er sprang hinein und fand ihn so gemütlich, dass er geblieben ist.'},
  {n:'Das Hexenhaus', bild:'huette', lohn:'shaus', p:[[28,92],[38,72],[25,66],[25,42],[50,18],[75,42],[75,66],[62,72],[72,92]], txt:'Einmal lief das Haus der Hexe im Schlaf davon, immer bergauf, bis es keinen Boden mehr gab. Morgens war es zurück. Aber seine Spur ist noch da.'},
  {n:'Die Elster', bild:'elster', lohn:'snest', p:[[10,42],[25,32],[42,40],[60,55],[92,74],[60,72],[40,68],[28,52],[25,32]], txt:'Sie hat versucht, einen Stern zu stehlen. Er war zu heiß. Seitdem behauptet sie, sie habe ihn dort oben nur abgelegt.'},
  {n:'Der Fuchs', bild:'jung', lohn:'slaterne', p:[[16,20],[36,36],[50,32],[64,36],[84,20],[78,54],[50,84],[22,54],[16,20]], txt:'Bevor er der Alte Fuchs war, war er ein junger, der jede Nacht Sterne zählte. Er kam nie über zwölf hinaus.'},
  {n:'Die Katze', bild:'katze', lohn:'smobile', p:[[30,88],[34,60],[25,38],[28,14],[42,26],[54,26],[68,14],[70,38],[62,60],[72,88],[92,70],[84,48]], txt:'Sie sitzt dort, wo der Himmel am wärmsten ist, und tut so, als hätte sie dich nicht gesehen.'},
  {n:'Der Feuervogel', bild:'feuervogel', lohn:'sfeder', p:[[50,12],[58,28],[92,20],[80,46],[62,54],[74,88],[50,68],[26,90],[38,54],[20,46],[8,20],[42,28],[50,12]], txt:'Man sieht ihn nur, wenn man nicht nach ihm sucht. Wer ihn findet, dem bleibt eine ganze Weile lang warm.'}
];
const HOEHLENKOEDER = {leuchtmoos:3, splitter:2};
// Kleidung der Hexe: s ist das Fach im Schrank, kraut und pilz sind die Kosten beim Nähen.
const FACH = {kopf:'Kopf', kleid:'Kleid', hals:'Schultern', stab:'Stab'};
// z: Zutaten, zn/zt: der Zauber, den man mit diesem Stück lernt und danach an jedes Stück heften kann
const KLEID = {
  rottuch:  {n:'Rotes Kopftuch', s:'kopf', z:{}},
  moostuch: {n:'Moosgrünes Kopftuch', s:'kopf', z:{kraut:4}},
  kranz:    {n:'Mondkrautkranz', s:'kopf', z:{kraut:8, sonne:2}},
  pilzhut:  {n:'Pilzhut', s:'kopf', z:{pilz:10, harz:1}},
  spitzhut: {n:'Spitzhut', s:'kopf', z:{kraut:6, wermut:3, faden:1}},
  strohhut: {n:'Strohhut', s:'kopf', z:{sonne:8, kraut:6}, zn:'Sonnengruß', zt:'Tagsüber wächst 1 Sonnenkraut mehr auf jeder Wiese.'},
  kokoschnik: {n:'Kokoschnik', s:'kopf', z:{beere:6, sonne:4, quell:1}, zn:'Gunst der Elster', zt:'Erfüllte Wünsche bringen 2 Ansehen mehr.'},
  geweih:   {n:'Geweih des Tausendblicks', s:'kopf', z:{}, nur:1},
  grubenhelm: {n:'Grubenhelm', s:'kopf', z:{splitter:6, leuchtmoos:3, harz:3}, tief:1, zn:'Grubenlicht', zt:'Beim Lichtstrahl glüht ein falsch gedrehter Kristall.'},
  farnkranz: {n:'Farnblütenkranz', s:'kopf', z:{farn:1, tau:5, kraut:6}, zn:'Farnglück', zt:'Farnblüten zeigen sich nachts doppelt so oft.'},
  pflaume:  {n:'Pflaumenkleid', s:'kleid', z:{}},
  moos:     {n:'Mooskleid', s:'kleid', z:{kraut:6, pilz:2, wermut:3}},
  fliegen:  {n:'Fliegenpilzkleid', s:'kleid', z:{pilz:10, beere:3}},
  nacht:    {n:'Sternennachtkleid', s:'kleid', z:{kraut:8, tau:4, faden:2}},
  beerenkleid: {n:'Dornbeerenkleid', s:'kleid', z:{beere:10, kraut:6}, zn:'Beerenlese', zt:'Jeder Dornenbusch gibt 1 Dornbeere mehr.'},
  quellkleid: {n:'Quellwasserkleid', s:'kleid', z:{quell:5, tau:4, salz:3}, zn:'Quellsegen', zt:'Jede Quelle gibt 1 Quellwasser mehr.'},
  nebelmantel: {n:'Nebelmantel', s:'kleid', z:{faden:6, tau:5, wermut:4}, zn:'Nebelblick', zt:'Im Nebelmoor siehst du ein Stück weiter.'},
  kristallmantel: {n:'Kristallmantel', s:'kleid', z:{splitter:10, perle:2, faden:3}, tief:1, zn:'Kristallhaut', zt:'Die Lore verzeiht dir einen Zusammenstoß.'},
  halstuch: {n:'Rotes Halstuch', s:'hals', z:{}},
  blaetter: {n:'Blätterkragen', s:'hals', z:{kraut:4, wermut:2}},
  kette:    {n:'Blütenkette', s:'hals', z:{kraut:6, sonne:3}},
  stola:    {n:'Warme Stola', s:'hals', z:{kraut:4, wermut:3, sonne:2}},
  wermutschal: {n:'Wermutschal', s:'hals', z:{wermut:8, kraut:5}, zn:'Kräuterduft', zt:'Erschöpfte Frösche erholen sich ein Viertel schneller.'},
  salzkette: {n:'Salzkristallkette', s:'hals', z:{salz:8, harz:2}, zn:'Steinglanz', zt:'Jeder alte Stein gibt 1 Steinsalz mehr.'},
  medaillon: {n:'Ammoniten-Medaillon', s:'hals', z:{}, nur:1},
  gluehumhang: {n:'Glühwürmchenumhang', s:'hals', z:{tau:5, faden:3, sonne:4}, zn:'Nachtlicht', zt:'Nachts begegnen dir in der Wildnis öfter Frösche.'},
  kristallstab: {n:'Kristallstab', s:'stab', z:{}},
  pilzstab:     {n:'Fliegenpilzstab', s:'stab', z:{pilz:6, harz:2}},
  bluetenstab:  {n:'Blütenstab', s:'stab', z:{kraut:8, tau:2, harz:1}},
  laternenstab: {n:'Laternenstab', s:'stab', z:{harz:4, sonne:3}},
  mondstab:     {n:'Mondstab', s:'stab', z:{harz:3, tau:4, quell:1}},
  harzstab:     {n:'Knorriger Harzstab', s:'stab', z:{harz:8, beere:2}, zn:'Holzhand', zt:'Jeder Baumstumpf gibt 1 Brett mehr.'},
  dornenstab:   {n:'Dornenstab', s:'stab', z:{beere:8, harz:3, wermut:3}, zn:'Goldauge', zt:'Goldene Funde sind auf der Wiese häufiger.'},
  quellstab:    {n:'Quellstab', s:'stab', z:{quell:4, salz:4, harz:2}, zn:'Lockruf', zt:'Köder brauchen 5 Minuten weniger.'},
  splitterstab: {n:'Splitterstab', s:'stab', z:{splitter:8, harz:3, perle:1}, tief:1, zn:'Steinsinn', zt:'Jeder Fund in der Höhle bringt 1 Kristallsplitter mehr.'}
};
const HEFTEN = 15;
const VOLL = 12, FELDER = 2, ALTAR = 24;
/* ---------- Grundstück ----------
   Jedes Feld behält für immer seine Nummer: Stück × 56 + Zeile × 7 + Spalte. Neues Land kommt abwechselnd rechts und links dazu. */
const STUECK = 56, LANDPREIS = [400,1200,3000,7000], LAGE = [0,1,-1,2,-2];
const links = n => Math.min(...LAGE.slice(0,n));
const spalte = (c, n) => (LAGE[Math.floor(c/STUECK)] - links(n))*7 + c%7, zeile = c => Math.floor(c%STUECK/7);
const feldNr = (x, y, n) => x < 0 || x >= n*7 || y < 0 || y > 7 ? -1 : LAGE.indexOf(Math.floor(x/7)+links(n))*STUECK + y*7 + x%7;
// Baumstumpf: Ab diesen Höhen gibt es zusätzliche Beute, jede Stufe bringt ihre zu der darunter dazu
const METERPX = 60, HOEHEN = [22,47,75,110].map(m => m*METERPX), HOEHENNAME = ['bei den Blättern','bei den morschen Ästen','über den Wolken','in den Sternen'], hoehenStufe = top => HOEHEN.filter(h => top >= h).length;
function stumpfBeute(s){
  const w = (a,b) => a+Math.floor(Math.random()*(b-a+1)), ing = {harz:w(1,2)}, plus = (k,n) => ing[k] = (ing[k]||0)+n; let staub = 0, deko = false;
  if(s > 0) plus('beere', w(2,3)); if(s > 1){ plus('harz',2); staub += w(25,40); } if(s > 2) plus(zufall(['quell','faden']), 2); if(s > 3){ staub += w(40,60); Math.random() < .25 ? plus('farn',1) : Math.random() < .35 ? deko = true : plus('quell',1); }
  return {bretter:2+Math.min(3,s), ing, staub, deko};
}
const HINDERNIS = {
  unkraut: {n:'Unkraut', f:'laub', neu:6, g:40},
  stumpf:  {n:'Baumstumpf', f:'see', neu:3, g:25},
  fels:    {n:'Alter Stein', f:'unke', neu:2, g:20},
  dorn:    {n:'Dornenbusch', f:'gras', neu:2, g:10},
  quelle:  {n:'Verwunschene Quelle', f:'rusalka', neu:1, g:5},
  geode:   {n:'Verschlossene Geode', f:'geburt', neu:0, g:0},
  gleis:   {n:'Altes Gleis', f:'spring', neu:0, g:0},
  wand:    {n:'Brüchige Wand', f:'knob', neu:0, g:0}
};
const verwildert = stueck => { // Hindernisse auf frisch gekauftem Land
  const f = Array.from({length:STUECK}, (_,i) => stueck*STUECK+i).map(c => [Math.random(),c]).sort((a,b) => a[0]-b[0]).map(x => x[1]);
  return Object.entries(HINDERNIS).flatMap(([a,h]) => Array.from({length:h.neu}, () => ({a, c:f.pop()})));
};
/* ---------- Wildnis: drei Stücke breit, jeden Morgen neu bewachsen ---------- */
const WILDBREIT = 3, WILDWUCHS = {stumpf:9, unkraut:6, fels:5, dorn:4};
function wildNeu(tag){
  const n = WILDBREIT*STUECK, boden = Array(n).fill('.');
  // ein paar Tümpel und Laubflecken als Abwechslung im Boden
  ['w','f','f','m'].forEach((h,i) => { const x = Math.floor((i+.2+Math.random()*.6)*WILDBREIT*7/4), y = 1+Math.floor(Math.random()*5); for(const [a,b] of [[0,0],[1,0],[0,1],[1,1],[2,1]]) if(Math.random() < .85){ const c = feldNr(x+a,y+b,WILDBREIT); if(c >= 0) boden[c] = h; } });
  const hind = Object.entries({...WILDWUCHS, quelle:Math.random() < 1/3 ? 1 : 0}).flatMap(([a,n]) => Array.from({length:n}, () => ({a, c:-1})));
  return wildStreu({tag, boden:boden.join(''), hind, wuchs:[]});
}
/* ---------- Kristallhöhle: zweite Ebene der Wildnis ----------
   Die Felder ganz links und ganz rechts in der Mitte bleiben frei, dort sind der Einstieg und das Tor. */
const TIEFWUCHS = {geode:5, wand:5, gleis:2}, EINSTIEG = [0,3], TORPLATZ = [WILDBREIT*7-2,2], FLUSSPLATZ = [11,0];
function tiefNeu(tag){
  const n = WILDBREIT*STUECK, boden = Array(n).fill('.');
  ['w','k','k','w','k'].forEach((h,i) => { const x = 2+Math.floor((i+.2+Math.random()*.6)*(WILDBREIT*7-5)/5), y = 1+Math.floor(Math.random()*5); for(const [a,b] of [[0,0],[1,0],[0,1],[1,1],[2,1]]) if(Math.random() < .85){ const c = feldNr(x+a,y+b,WILDBREIT); if(c >= 0) boden[c] = h; } });
  for(const [x0,y0,b] of [[EINSTIEG[0],EINSTIEG[1]-1,2],[TORPLATZ[0]-2,TORPLATZ[1]-1,4],[FLUSSPLATZ[0],-2,2]]) for(let x=0;x<b;x++) for(let y=0;y<4;y++) if(y0+y >= 0){ const c = feldNr(x0+x,y0+y,WILDBREIT); if(c >= 0) boden[c] = '#'; }
  const hind = Object.entries(TIEFWUCHS).flatMap(([a,n]) => Array.from({length:n}, () => ({a, c:-1})));
  const X = wildStreu({tag, boden:boden.join(''), hind, wuchs:[]}, ['stalag','kristallg','leuchtg','stalag','kristallg']); X.boden = X.boden.replaceAll('#','.'); return X;
}
const zone = c => Math.min(2, Math.floor(spalte(c,WILDBREIT)/7)); // 0 Eingang, 1 Mitte, 2 nahe am Tor
const gruppeTief = z => Math.random() < .06 ? ['kassel'] : zufall([[['fleder','fleder','fleder'],['assel','assel'],['schatten','fleder']], [['fleder','maulwurf','fleder'],['assel','hspinne','assel'],['schatten','hspinne','schatten']], [['maulwurf','maulwurf'],['maulwurf','hspinne','fleder'],['schatten','maulwurf','schatten']]][z]);
const tiefBoss = () => Math.random() < .5 ? ['kwurm'] : ['spiegel','skoen','spiegel'];
// Fossilien der Brüchigen Wand: Größe in Feldern, Kristalle stecken in Geoden. w ist die Häufigkeit
const FUND = {
  ammonit:  {n:'Ammonit', art:'fossil', b:3, h:3, w:2, staub:60, txt:'Ammoniten waren mit den Tintenfischen verwandt. Sie starben vor etwa 66 Millionen Jahren aus, zur selben Zeit wie die großen Dinosaurier.'},
  trilobit: {n:'Trilobit', art:'fossil', b:2, h:2, w:3, staub:50, txt:'Trilobiten krabbelten schon vor über 500 Millionen Jahren über den Meeresboden. Die Linsen ihrer Augen waren aus Kalkspat, also aus Stein.'},
  haizahn:  {n:'Haizahn', art:'fossil', b:1, h:2, w:5, staub:35, txt:'Haie verlieren ihr Leben lang Zähne, und immer neue wachsen nach. Deshalb findet man versteinerte Haizähne so häufig.'},
  seeigel:  {n:'Seeigel', art:'fossil', b:2, h:2, w:3, staub:45, txt:'Versteinerte Seeigel tragen einen Stern mit fünf Strahlen. Früher glaubten manche Leute, sie fielen bei Gewitter vom Himmel und schützten vor Blitzen.'},
  farnab:   {n:'Farnabdruck', art:'fossil', b:2, h:3, w:3, staub:50, txt:'Farne gibt es seit mehr als 350 Millionen Jahren. Aus den Wäldern jener Zeit wurde später Steinkohle.'},
  bernstein:{n:'Bernstein mit Mücke', art:'fossil', b:1, h:1, w:1, staub:90, txt:'Bernstein ist das versteinerte Harz uralter Bäume. Der Bernstein der Ostsee ist rund 40 Millionen Jahre alt. Die Mücke auch.'},
  amethyst: {n:'Amethyst', art:'kristall', w:4, staub:40, txt:'Amethyst ist violetter Quarz. Sein griechischer Name bedeutet „nicht betrunken“, weil er angeblich vor Rausch schützte.'},
  malachit: {n:'Malachit', art:'kristall', w:3, staub:45, txt:'Malachit verdankt sein Grün dem Kupfer. Im Ural fand man früher Blöcke, die mehrere Tonnen schwer waren.'},
  bergk:    {n:'Bergkristall', art:'kristall', w:5, staub:35, txt:'Bergkristall ist reiner, klarer Quarz. In der Antike hielt man ihn für Eis, das so kalt gefroren war, dass es nie wieder taut.'},
  citrin:   {n:'Citrin', art:'kristall', w:3, staub:45, txt:'Echter Citrin ist gelber Quarz und ziemlich selten. Viele Citrine im Handel sind in Wahrheit erhitzte Amethyste.'},
  fluorit:  {n:'Fluorit', art:'kristall', w:2, staub:55, txt:'Fluorit leuchtet oft, wenn man ultraviolettes Licht darauf scheinen lässt. Nach ihm ist die Fluoreszenz benannt.'},
  rosenq:   {n:'Rosenquarz', art:'kristall', w:4, staub:40, txt:'Seine rosa Farbe kommt vermutlich von winzigen Fasern eines anderen Minerals, die im Quarz eingeschlossen sind.'}
};
const fundArt = art => Object.keys(FUND).filter(k => FUND[k].art === art);
function losen(liste, gewicht){ let w = Math.random()*liste.reduce((s,k) => s+gewicht(k), 0); return liste.find(k => (w -= gewicht(k)) < 0) || liste.at(-1); }
// Notizen: 15 % je Wand oder Geode, spätestens beim sechsten Versuch. Seite 15 erst, wenn beide Bosse besiegt sind
const SEITEN = 15, seiteOffen = H => H.seiten < (H.wurm && H.spiegel ? SEITEN : SEITEN-1);
function sucheSeite(H, chance=.15){
  if(!seiteOffen(H)) return false;
  if(Math.random() < chance || chance < 1 && H.pech >= 5){ H.seiten++; H.pech = 0; return true; } H.pech++; return false;
}
// Verteilt Hindernisse und Pflanzen über das ganze Gelände: Von mehreren zufälligen Feldern gewinnt das mit dem größten Abstand zu den schon belegten
function wildStreu(X, arten=['tanne','tanne','strauch','farn','fliegenpilz']){
  const frei = [...X.boden].map((b,c) => b === '.' ? c : -1).filter(c => c >= 0);
  const streuer = () => {
    const da = [], abstand = c => Math.min(...da.map(d => Math.hypot(spalte(c,WILDBREIT)-spalte(d,WILDBREIT), zeile(c)-zeile(d))));
    return ok => {
      const gut = ok ? frei.filter(ok) : frei, wahl = Array.from({length:12}, () => zufall(gut.length ? gut : frei)).map(c => [abstand(c),c]).reduce((a,b) => b[0] > a[0] ? b : a)[1];
      frei.splice(frei.indexOf(wahl),1); da.push(wahl); return wahl;
    };
  };
  const hindOrt = streuer(), wuchsOrt = streuer();
  X.hind.map(h => [Math.random(),h]).sort((a,b) => a[0]-b[0]).forEach(([,h]) => h.c = hindOrt());
  // Hohe Tannen nicht direkt vor ein Hindernis stellen, sonst verdecken sie es
  const verdeckt = c => X.hind.some(h => spalte(h.c,WILDBREIT) === spalte(c,WILDBREIT) && zeile(c) > zeile(h.c) && zeile(c)-zeile(h.c) < 3);
  X.wuchs = Array.from({length:26}, (_,i) => { const a = arten[i%5]; return [a, wuchsOrt(a === 'tanne' ? c => !verdeckt(c) : null)]; });
  X.eben = 1; return X;
}
const EREIGNIS = {tag:{kampf:.15, truhe:.08, frosch:.07}, nacht:{kampf:.3, truhe:.13, frosch:.12}};
function wildEreignis(nacht){ let w = Math.random(); const E = EREIGNIS[nacht ? 'nacht' : 'tag']; for(const k in E) if((w -= E[k]) < 0) return k; return null; }
const gruppeWild = (nacht, macht=0) => nacht && macht > 8 && Math.random() < .5 ? ['schatten','schatten','moskito'] : zufall(nacht ? [['schatten','moskito'],['schatten','spinne'],['regenwurm','schatten'],['schatten','schatten']] : [['moskito','moskito'],['spinne','schnecke'],['moskito','spinne'],['schnecke','moskito']]);
function gewuerfelt(){ let w = Math.random()*100; for(const a in HINDERNIS) if((w -= HINDERNIS[a].g) < 0) return a; return 'unkraut'; }
const RITUAL = {kraut:6, pilz:4}, WECHSEL = 10;
const STERNE = [1,2,6,24,60,120]; // so viele Frösche einer Art insgesamt
const AUSBAU = [null, null, {s:300, t:'Zweiter Köderplatz und die Zucht, sobald du das Zuchtbuch hast'}, {s:1200, t:'Wiederbelebungskristall, einmal pro Dungeon'}, {s:4000, t:'Erholung dauert 5 statt 10 Minuten'}, {s:10000, k:2, t:'Wiederbelebung mit vollem Leben'}];
const ZEICHENPREIS = [null, null, {s:50}, {s:200}, {s:800}, {k:1}];
const STERNEZUCHT = [1,2,3,4,5,6], eigeneSterne = id => ['zucht','portal','tiefe','sumpf'].includes(FROSCH[id]?.nur), schwellen = id => eigeneSterne(id) ? STERNEZUCHT : STERNE, sterne = (n, id) => schwellen(id).filter(x => n >= x).length;
// Der Hexenbaum: drei Äste, jeder von unten nach oben, die letzte Knospe bringt einen Skill, der Mondlicht ersetzen kann. st.baum merkt sich je Ast, wie weit er ist
const BAUM = {
  wurzel:{n:'Wurzel', t:'Schutz', s:[{n:'Dicke Haut', k:1, t:'Alle Frösche haben 3 Leben mehr.'}, {n:'Zähe Säfte', k:1, t:'Blutungen und Gift enden eine Runde früher.'}, {n:'Breite Krone', k:2, t:'Angriffe auf das ganze Team machen 1 Schaden weniger.'}, {n:'Tiefe Wurzeln', k:2, t:'Alle Frösche haben weitere 3 Leben mehr.'}, {n:'Wurzelkreis', k:3, skill:'kreis', t:'Neuer Hexenskill: Wurzeln schützen jeden Frosch vor den nächsten 6 Schaden.'}, {n:'Eisenrinde', k:3, t:'Alle Frösche haben noch einmal 2 Leben mehr.'}, {n:'Dichtes Geflecht', k:4, t:'Der Wurzelkreis schützt vor 8 statt 6 Schaden.'}, {n:'Herzholz', k:5, t:'Erschöpfte Frösche erholen sich doppelt so schnell.'}]},
  mond:{n:'Mond', t:'Angriff', s:[{n:'Mondsplitter', k:1, t:'Dein Hexenskill ist zu Beginn jedes Kampfes schon zu einem Viertel geladen.'}, {n:'Schattenblick', k:1, t:'Frösche machen 1 Schaden mehr gegen Schattenwesen.'}, {n:'Wilde Triebe', k:2, t:'Alle Frösche haben 1 Kraft mehr.'}, {n:'Voller Mond', k:2, t:'Mondlicht macht 4 und Blutmond 7 Schaden mehr.'}, {n:'Blutmond', k:3, skill:'blut', t:'Neuer Hexenskill: 35 Schaden an einem Gegner, auch an Bossen.'}, {n:'Silbersichel', k:3, t:'Jeder gewonnene Kampf bringt 6 Magiestaub mehr.'}, {n:'Mondflut', k:4, t:'Dein Hexenskill ist zu Beginn jedes Kampfes schon halb geladen.'}, {n:'Mondsegen', k:5, t:'Jeder besiegte Boss lässt mit 25 % Chance einen Magiekristall zusätzlich da.'}]},
  quelle:{n:'Quelle', t:'Heilung', s:[{n:'Süßer Saft', k:1, t:'Heiltränke heilen im Kampf 5 Leben mehr.'}, {n:'Moosbett', k:1, t:'Eine Rast heilt 15 statt 10 Leben.'}, {n:'Morgentau', k:2, t:'Nach jedem Kampf heilen alle Frösche 3 Leben.'}, {n:'Klarer Kopf', k:2, t:'In jedem Kampf pausiert die erste Fähigkeit jedes Froschs eine Runde kürzer.'}, {n:'Quellregen', k:3, skill:'quell', t:'Neuer Hexenskill: Heilt alle Frösche um 7 und weckt einen erschöpften mit 7 Leben.'}, {n:'Warmer Regen', k:3, t:'Nach jedem Kampf heilen alle Frösche 3 weitere Leben.'}, {n:'Große Tasche', k:4, t:'Du kannst 4 statt 3 Tränke mitnehmen.'}, {n:'Ewige Quelle', k:5, t:'Mondlicht, Blutmond und Wurzelkreis heilen nebenbei alle Frösche um 2 Leben.'}]},
  bluete:{n:'Blüte', t:'Zuhause', s:[{n:'Fleißige Frösche', k:1, t:'Deine Frösche sammeln am Altar ein Fünftel mehr Magiestaub.'}, {n:'Lockere Erde', k:1, t:'Jede Kräuterernte im Hochbeet bringt 1 Stück mehr.'}, {n:'Süßer Duft', k:2, t:'Köder brauchen 5 Minuten weniger.'}, {n:'Warmes Wasser', k:2, t:'Gelege schlüpfen schon nach 20 statt 30 Minuten.'}, {n:'Sternenfänger', k:3, t:'Jede gefangene Sternschnuppe gibt 1 Sternenstaub mehr.'}, {n:'Großzügiger Wald', k:3, t:'Jeder Baumstumpf gibt 2 Bretter mehr.'}, {n:'Feine Nase', k:4, t:'Dein Begleittier bringt doppelt so viel mit.'}, {n:'Goldene Eier', k:5, t:'Überraschungen in der Zucht sind doppelt so wahrscheinlich.'}]}
};
// Zuchtbecken: Preis des zweiten und dritten. EIPREIS: So viele Kristalle machen aus dem richtigen Paar sicher einen Zuchtfrosch
const BECKEN = [null, {s:400,k:3}, {s:1200,k:6}], EIPREIS = 5;
const ast = (baum, a, n) => (baum?.[a]||0) >= n;
const SKILL = {mond:{n:'Mondlicht', t:'20 Schaden an allen'}, kreis:{n:'Wurzelkreis', ast:'wurzel', t:'Schild gegen 6 Schaden für alle'}, blut:{n:'Blutmond', ast:'mond', t:'35 Schaden an einem Gegner'}, quell:{n:'Quellregen', ast:'quelle', t:'Heilt alle um 7, weckt einen'}};
const werte = (id, stern=1, zucht=0, baum) => { const Z = ZUCHT[zucht] || {}; return {l:FROSCH[id].l+3*(stern-1)+(Z.l||0)+(ast(baum,'wurzel',1)?3:0)+(ast(baum,'wurzel',4)?3:0)+(ast(baum,'wurzel',6)?2:0), k:FROSCH[id].k+(stern>2?1:0)+(Z.k||0)+(ast(baum,'mond',3)?1:0), t:FROSCH[id].t+(stern>3?1:0)+(Z.t||0)}; };
const ausbeute = (n, stufe) => Math.ceil(n*(10+2*stufe)/10); // ganzzahlig gerechnet, damit 6 × 1,5 nicht durch Rundungsfehler springt
const ruhezeit = (id, stern, altar) => (altar > 3 ? 3e5 : 6e5) / (id === 'gras' && stern > 4 ? stern > 5 ? 4 : 2 : 1);
const zufall = a => a[Math.floor(Math.random()*a.length)];
const zufall2 = a => [...a].sort(() => Math.random()-.5);

/* ---------- Kampf ---------- */
// finster: In der Finsteren Rieseneiche sind alle Gegner zäher und stärker, Schattenwolf und Rasender Fuchs bringen eigene Werte mit. Blutung: 3 Runden je 3, wirft niemanden um, ein Heiltrank stoppt sie im ganzen Team
const FINSTER = {leben:1.6, kraft:2, eigen:['wolf','wutfuchs','wutjung','storch','nebling','fmaus']}, BLUTUNG = 3;
function kampfNeu(team, gegner, ladung=0, finster=false, baum={}){ // team: {id, hp, stern, stark, neu}
  const f = team.map(x => { const F = FROSCH[x.id], w = werte(x.id, x.stern, x.zucht, baum); return {id:x.id, n:F.n, frosch:true, ...w, max:w.l, hp:Math.min(w.l, x.hp), frei:0, stern:x.stern||1, stark:!!x.stark, neu:!!x.neu, dritt:!!x.dritt, top:!!x.top, kontrolle:!x.dritt && !!(x.neu ? F.kontrolle : F.kontrolleA),
    fn:kannText(x)[0], ft:kannText(x)[1]}; });
  const g = gegner.map(id => typeof id === 'object' ? [id.id, id.l, id] : [id, id === 'irrlicht' && gegner.includes('reiher') ? 30 : GEGNER[id].l]).map(([id,l,X]) => ({id, ...(X || GEGNER[id]), max:l, hp:l, // an der Seite des Reihers sind Irrlichter zäher
    bonus:0, schwach:0, gift:0, blind:false}));
  if(finster) g.filter(x => !FINSTER.eigen.includes(x.id)).forEach(x => { x.hp = x.max = Math.round(x.max*FINSTER.leben); x.k += FINSTER.kraft; });
  const u = [...f, ...g]; u.forEach((x,i) => x.i = i);
  f.filter(x => x.id === 'blick' && x.stern > 4).forEach(x => x.ei = x.auge = x.stern > 5 ? 10 : 1);
  const r = f.find(x => x.id === 'rusalka' && x.stern > 4); if(r) f.forEach(x => x.hp = Math.min(x.max, x.hp + (r.stern > 5 ? 6 : 3)));
  const w = f.find(x => x.id === 'leschi' && x.stern > 4);
  if(w) g.filter(x => !x.boss).sort(() => Math.random()-.5).slice(0, w.stern-4).forEach(x => x.irr = true);
  const eier = f.find(x => x.id === 'geburt' && x.stern > 4); if(eier) schwaechste(f, eier, eier.stern-4).forEach(x => x.weicht = true);
  const flamme = f.find(x => x.id === 'glimm' && x.stern > 4); if(flamme) ladung = Math.min(VOLL, ladung + (flamme.stern-4)*2);
  f.filter(x => x.stern > 4).forEach(x => { const g = x.stern-4; if(x.id === 'feuer') x.schub = 3*g; if(x.id === 'wodja') x.schild = 4*g; if(x.id === 'wichor'){ x.t++; x.weicht = g > 1; } if(x.id === 'glas') x.flink = g; if(x.id === 'tomate') x.schild = 5*g; });
  const polewik = f.find(x => x.id === 'polew' && x.stern > 4), herrin = f.find(x => x.id === 'herrin' && x.stern > 4);
  if(herrin) (herrin.stern > 5 ? f : schwaechste(f, null, 1)).forEach(x => x.schild = (x.schild||0)+5);
  if(ast(baum,'mond',1)) ladung = Math.min(VOLL, ladung+(ast(baum,'mond',7) ? 6 : 3));
  return {baum, sturm:0, fell:0, herd:0, wache:null, irrweg:0, meldung:[], u, runde:0, reihe:[], ladung, chor:polewik ? 2 : 0, chorPlus:polewik ? polewik.stern-4 : 2, warn:0, splitt:0, echo:0, stuetz:0, stuetzN:0, pechAn:0, pechN:0, baer:0, rinde:0, schutz:false, dorn:0, herdPlus:4, duft:0, pilz:0, zopf:0, saat:null, nord:0, staub:0, letzte:null, kunde:0, nochmal:false, fass:null, donner:null, gestank:0, ablenk:null, traenke:0, geklaut:0, polster:0};
}
// Ein Frosch unter fremdem Willen: eigene Werte und Fähigkeit, aber auf der falschen Seite. Die Kennung beginnt mit bann_, damit seine Eigenheiten nicht für die Gegner zählen
const gebannt = (x, baum) => { const w = werte(x.id, x.stern, x.zucht, baum); return {id:'bann_'+x.id, wer:x.id, stern:x.stern, bann:1, n:FROSCH[x.id].n, l:w.l, k:w.k, t:w.t, typ:'feind', fname:kannText(x)[0], fart:nachArt(x.id)}; };
// Der Verfolger kämpft hinter der Tür an deiner Seite: ein Frosch im Team, den niemand steuert
const ERLEBEN = 170;
function mitGast(K, hp){ K.u.push({id:'gast', n:'Der ohne Nummer', frosch:true, gast:1, l:ERLEBEN, max:ERLEBEN, hp:Math.min(ERLEBEN, hp), k:13, t:6, frei:99, stern:1, i:K.u.length}); return K; }
const schwaechste = (a, ohne, n) => a.filter(x => x !== ohne && x.hp > 0).sort((p,q) => p.hp/p.max - q.hp/q.max).slice(0,n);
// Ein Spiegel ist kein Gegner für sich: Ohne die Königin zerfällt er
const lebt = (K, frosch) => K.u.filter(x => x.hp > 0 && !!x.frosch === frosch);
const ende = K => !lebt(K,false).length ? 'sieg' : !lebt(K,true).some(x => !x.gast) || K.u.some(x => x.gast && x.hp <= 0) ? 'niederlage' : null;
function naechster(K){
  while(!ende(K)){
    const gefangen = lebt(K,true).filter(x => x.halt > 0); // ohne Storch oder ohne wachen Frosch daneben fällt der Gefangene aus dem Schnabel
    if(gefangen.length && (gefangen.length === lebt(K,true).length || !lebt(K,false).some(g => g.id === 'storch'))) gefangen.forEach(x => { x.halt = 0; K.meldung.push({t:'sagt', s:`${x.n} plumpst aus dem Schnabel!`}); });
    const indrik = lebt(K,true).find(x => x.id === 'indrik' && x.stern > 4); if(indrik) (indrik.stern > 5 ? lebt(K,true) : [indrik]).forEach(x => x.fest = x.wirr = 0);
    if(!K.reihe.length){
      K.runde++;
      lebt(K,true).filter(x => x.id === 'bannik' && x.stern > 4).forEach(x => x.hp = Math.min(x.max, x.hp+x.stern-4));
      K.reihe = K.u.filter(x => x.hp > 0).sort((a,b) => (a.schlamm >= K.runde)-(b.schlamm >= K.runde) || b.t - a.t);
      if(K.donner && K.runde >= K.donner.r){ const D = K.donner, z = D.auf.hp > 0 ? D.auf : zufall(lebt(K,false)); K.donner = null; K.meldung.push({t:'sagt', s:`Es donnert! Ein Blitz schlägt in ${z.n} ein.`}); triff(K, null, z, D.n, K.meldung); if(ende(K)) return null; }
      for(const [k, ein, viele] of [['blut','blutet','bluten'],['gift','spürt das Gift','spüren das Gift']]){ const wund = lebt(K,true).filter(x => x[k] > 0); if(!wund.length) continue; K.meldung.push({t:'sagt', s:`${wund.map(x => x.n).join(' und ')} ${wund.length > 1 ? viele : ein}.`}); wund.forEach(x => { x[k]--; const n = Math.min(BLUTUNG, x.hp-1); x.hp -= n; if(n) K.meldung.push({t:'treffer', auf:x.i, n}); }); }
      if(K.herd > 0){ K.herd--; K.meldung.push({t:'sagt', s:K.morgenlied ? 'Das Morgenlied klingt nach.' : 'Das Herdfeuer wärmt dein Team.'}); lebt(K,true).forEach(x => heile(x, K.herdPlus, K.meldung)); quappeHeilt(K, K.meldung); }
      if(K.saat && K.runde >= K.saat.r){ const {n} = K.saat; K.saat = null; K.meldung.push({t:'sagt', s:'Ein Eichenbäumchen bricht aus dem Boden!'}); lebt(K,false).forEach(x => triff(K, null, x, n, K.meldung)); lebt(K,true).forEach(x => heile(x, n, K.meldung)); quappeHeilt(K, K.meldung); if(ende(K)) return null; }
    }
    const x = K.reihe.shift();
    if(x.hp <= 0 || x.ding) continue;
    aufheben(K, x);
    if(K.wache === x) K.wache = null;
    if(x.id === 'regen' && K.fass || x.nach === 'regen' && K.fass){ const n = Math.min(45, Math.ceil(K.fass.n*K.fass.teil)), z = [...lebt(K,false)].filter(g => !g.unten).sort((a,b) => b.hp-a.hp)[0]; K.fass = null; if(n && z){ K.meldung.push({t:'sagt', s:'Das Regenfass läuft über!'}); triff(K, x, z, n, K.meldung); if(ende(K)) return null; } }
    x.unten = false;
    if(x.halt > 0){ x.halt--; K.meldung.push({t:'sagt', s:x.halt ? `${x.n} zappelt im Schnabel.` : `${x.n} strampelt sich frei!`}); continue; }
    if(x.frosch && x.fest > 0){ x.fest--; K.meldung.push({t:'sagt', s:`${x.n} hängt ${x.faden > 1 ? 'im Nebel' : x.faden ? 'an einem klebrigen Faden' : 'im Schilf'} fest und setzt aus.`}); continue; }
    if(x.frosch && x.wirr > 0){ x.wirr = 0; const z = zufall(lebt(K,true).filter(f => f !== x)), n = z && Math.min(Math.ceil(x.k/2), z.hp-1); if(z){ K.meldung.push({t:'sagt', s:`${x.n} ist verwirrt und schlägt nach ${z.n}!`}); if(n){ z.hp -= n; K.meldung.push({t:'treffer', auf:z.i, n}); } continue; } }
    return x;
  }
  return null;
}
// Wirkungen, die nur bis zum nächsten eigenen Zug halten. nach: Art, deren Fähigkeit der Geisterfrosch zuletzt nachgeahmt hat
const aufheben = (K, x) => [x.id, x.nach].forEach(id => { if(id === 'unke') K.schutz = false; if(id === 'leschi') K.irrweg = 0; if(id === 'erd') K.fell = 0; });
const laden = K => K.ladung = Math.min(VOLL, K.ladung + 1);
const plus = K => (K.chor >= K.runde ? K.chorPlus : 0) + (K.baer >= K.runde ? 2 : 0) - (K.gestank >= K.runde ? 2 : 0);
// Ein Frosch kann im eigenen Zug umfallen, wenn Spiegel oder Splitter ihn treffen: Heilung weckt dann niemanden auf, außer mit weckt
function heile(x, n, ev, weckt){ if(!x || !x.hp && !weckt) return; if(x.id === 'moosf' && x.stern > 4) n += (x.stern-4)*2; const d = Math.min(n, x.max - x.hp); x.hp += d; ev.push({t:'heil', auf:x.i, n:d}); }
const vergifte = (x, zuege, n) => { x.giftN = Math.max(n, x.gift > 0 ? x.giftN||4 : 0); x.gift = Math.max(x.gift||0, zuege); };
const triffAlle = (K, von, auf, n, ev) => { n = Math.max(1, n-ast(K.baum,'wurzel',3)); if(auf.id === 'regen' && auf.stern > 4){ if(auf.stern > 5) return ev.push({t:'daneben', auf:auf.i, s:`Es perlt an ${auf.n} ab.`}); n = Math.ceil(n/2); } triff(K, von, auf, n, ev); };
// Wer das Team angreift, sticht sich an dem, was es gerade umgibt
function dornen(K, von, ev){
  if(K.schutz && K.dorn) triff(K, null, von, K.dorn, ev);
  if(K.zopf >= K.runde) triff(K, null, von, K.zopfN, ev);
  if(K.splitt >= K.runde) triff(K, null, von, 4, ev);
  if(K.warn >= K.runde && von.hp) vergifte(von, K.warnZ, K.warnN);
}
function triff(K, von, auf, n, ev){
  if(von && von.hp <= 0 || auf.hp <= 0) return;
  if(auf.halt > 0) return; // im Schnabel ist er sicher
  if(von?.frosch && von.blendzug && !auf.frosch){ ev.push({t:'daneben', auf:auf.i, s:`${von.n} ist geblendet und verfehlt.`}); return; }
  if(auf.id === 'storch' && von?.frosch && K.ablenk?.hp > 0){ const m = K.ablenk; K.ablenk = null; ev.push({t:'sagt', s:'Die Feldmaus flitzt dazwischen!'}); auf = m; }
  if(!auf.frosch && auf.unten){ ev.push({t:'daneben', auf:auf.i, s:auf.id === 'hecht' ? `${auf.n} lauert irgendwo im Schilf.` : `${auf.n} steckt tief in der Erde.`}); return; }
  if(auf.frosch){
    if(von && !von.frosch && (von.pechAn >= K.runde && Math.random() < von.pechN*(von.boss ? .5 : 1) || K.pechAn >= K.runde && Math.random() < K.pechN*(von.boss ? .5 : 1))){ ev.push({t:'daneben', auf:auf.i, s:`Pech! ${von.n} verfehlt.`}); return; }
    if(von && !von.frosch && Math.random() < K.irrweg){ ev.push({t:'daneben', auf:auf.i}); return; }
    if(K.wache?.hp > 0){ auf = K.wache; n = Math.max(1, n - (auf.top ? 6 : auf.stark ? 4 : 2)); }
    if(['licho','kolob'].includes(auf.id) && auf.stern > 4 && von && Math.random() < (auf.stern-4)*.1){ ev.push({t:'daneben', auf:auf.i}); return; }
    if(auf.flink > 0){ auf.flink--; ev.push({t:'daneben', auf:auf.i}); return; }
    if(auf.id === 'gelb' && auf.stern > 4 && von && Math.random() < (auf.stern > 5 ? .3 : .15)){ ev.push({t:'daneben', auf:auf.i}); return; }
    n = Math.max(1, n - K.fell - (K.rinde >= K.runde ? 2 : 0) - (K.stuetz >= K.runde ? K.stuetzN : 0) - (auf.id === 'erd' && auf.stern > 4 ? auf.stern-4 : 0));
    if(auf.weicht || auf.id === 'laub' && auf.stern > 4 && Math.random() < (auf.stern > 5 ? .3 : .15)){ auf.weicht = false; ev.push({t:'daneben', auf:auf.i}); return; }
    if(von && !von.frosch && K.sturm >= K.runde && (K.boe = !K.boe)){ ev.push({t:'daneben', auf:auf.i}); return; }
    if(K.schutz) n = Math.ceil(n/2);
    if(auf.gold > 0){ auf.gold--; n = 1; }
    if(auf.schild > 0){ const a = Math.min(auf.schild, n); auf.schild -= a; n -= a; if(!n){ ev.push({t:'schild', auf:auf.i}); return; } }
    laden(K);
  } else if(von?.id === 'moor' && auf.typ === 'schatten' && von.stern > 4) n += (von.stern-4)*2;
  if(!auf.frosch && von && auf.id === 'irrlicht' && Math.random() < .25){ ev.push({t:'daneben', auf:auf.i}); return; }
  if(von?.frosch && auf.klette > 0){ auf.klette--; n += auf.kletteN; }
  if(auf.offen >= K.runde) n += auf.offenN;
  if(von?.frosch && auf.typ === 'schatten' && ast(K.baum,'mond',2)) n++;
  if(auf.id === 'raune' && von?.frosch && Math.random() < .5 && lebt(K,false).some(g => g.id === 'trug')){ ev.push({t:'daneben', auf:auf.i}); return; } // die Trugbilder lenken ab
  if(auf.starr) n = Math.ceil(n/2);
  if(!auf.frosch && !K.roh){ // Höhlengegner; K.roh: Gift, Feuer und schwere Blicke gehen durch Panzer, Schilde und Krusten
    if(auf.id === 'fleder' && K.breit) n += 4;
    if(auf.rund >= K.runde) n = Math.max(1, Math.floor(n/4)); else if(auf.panzer) n = Math.max(1, n-auf.panzer);
    if(auf.schild > 0){ const a = Math.min(auf.schild, n); auf.schild -= a; n -= a; if(!n){ ev.push({t:'schild', auf:auf.i}); return; } }
    if(auf.id === 'kwurm'){ auf.kruste ??= 4; if(auf.kruste > 0){ n = Math.max(1, Math.ceil(n*.35)); if(!--auf.kruste){ auf.bloss = K.runde+2; ev.push({t:'sagt', s:'Die Kristallkruste zerspringt!'}); } } }
    if(auf.id === 'skoen' && von?.frosch && lebt(K,false).some(g => g.id === 'spiegel')){ const z = Math.ceil(n*.35); n = Math.max(1, n-z); ev.push({t:'sagt', s:'Die Spiegel werfen einen Teil zurück!'}); triff(K, null, von, Math.min(z, 9), ev); }
  }
  if(auf.id === 'nebling'){ // Wen er nachahmt, der durchschaut ihn. Bei 30 % hält der Nebel jeden Treffer auf, bis die magere Gestalt erscheint
    if(von?.frosch && von.i === auf.fi) n = Math.ceil(n*1.5)+2;
    if(!auf.mager){ const rest = Math.ceil(auf.max*.3); if(auf.hp <= rest){ ev.push({t:'daneben', auf:auf.i, s:'Der Treffer geht durch bloßen Nebel.'}); return; } n = Math.min(n, auf.hp-rest); }
  }
  const ei = auf.ei && auf.hp <= n ? auf.ei : 0; // Laternenei und Wiedergeburt fangen den letzten Treffer ab
  if(!ei && auf.seele >= K.runde) n = Math.min(n, auf.hp-1);
  if(ei) auf.ei = 0;
  auf.hp = Math.max(ei, auf.hp - n);
  ev.push({t:'treffer', von:von && von.i, auf:auf.i, n});
  if(auf.frosch && K.fass) K.fass.n += n;
  if(von?.frosch && auf.fern !== undefined && auf.hp && n > 7) auf.fern = Math.min(3, auf.fern+1);
  if(!auf.frosch && auf.hp) auf.wund = (auf.wund||0)+n; // wie viel er seit seinem letzten Zug eingesteckt hat
  if(von?.frosch && !auf.frosch && K.donner) K.donner.n += K.donner.plus;
  if(!auf.frosch && auf.band >= K.runde && !K.imBand){ const z = lebt(K,false).find(g => g !== auf && g.band >= K.runde); if(z){ K.imBand = true; triff(K, null, z, Math.ceil(n*auf.bandN), ev); K.imBand = false; } }
  if(ei) ev.push({t:'sagt', s:ei === auf.auge ? `Ein rotes Auge öffnet sich. ${auf.n} hält stand!` : auf.kerze && auf.id === 'feuer' ? `${auf.n} steigt aus der Asche auf!` : `Das Laternenei leuchtet auf und rettet ${auf.n}!`});
  if(auf.frosch && von && !von.frosch){
    dornen(K, von, ev);
    if(auf === K.wache && auf.id === 'tomate' && !von.boss && von.hp && Math.random() < (auf.top ? .65 : auf.stark ? .5 : .35)){ von.schlaf = 1; ev.push({t:'sagt', s:`${von.n} klebt am Tomatenfrosch fest!`}); }
    if(auf === K.wache && auf.id === 'herrin'){ const f = schwaechste(lebt(K,true), auf, 1)[0]; if(f){ f.schild = Math.min(20, (f.schild||0)+Math.ceil(n/2)); ev.push({t:'schild', auf:f.i}); } }
    if(auf.hp && auf.id === 'moros' && auf.stern > 4 && Math.random() < (auf.stern-4)*.25) von.schwach = Math.max(1, von.schwach);
    if(auf.hp && K.pilz >= K.runde) heile(auf, K.pilzN, ev);
    if(auf.hp && auf.id === 'unke' && auf.stern > 4 && Math.random() < (auf.stern > 5 ? .5 : .25)) triff(K, auf, von, 3, ev);
    if(auf.id === 'smej' && auf.stern > 4 && Math.random() < (auf.stern > 5 ? .5 : .25)) Object.assign(von, {brand:Math.max(1, von.brand||0), brandN:Math.max(3, von.brand > 0 ? von.brandN : 0)});
    if(auf.id === 'knob' && auf.stern > 4 && Math.random() < (auf.stern > 5 ? .5 : .25)) von.schwach = Math.max(1, von.schwach);
  }
  if(auf.id === 'assel' && auf.hp && von?.frosch && !(auf.rund >= K.runde) && Math.random() < .4){ auf.rund = K.runde+1; ev.push({t:'sagt', s:'Die Assel rollt sich zu einer Kugel zusammen.'}); }
  if(auf.hp) return;
  if(auf.id === 'skoen') lebt(K,false).filter(g => g.id === 'spiegel').forEach(g => { g.hp = 0; ev.push({t:'weg', auf:g.i}); });
  if(auf.id === 'spiegel'){ ev.push({t:'weg', auf:auf.i}, {t:'sagt', s:'Der Spiegel zerspringt! Splitter regnen auf alle herab.'}); lebt(K,true).forEach(f => triff(K, null, f, 4, ev)); lebt(K,false).filter(g => g.id === 'skoen').forEach(g => { K.roh = true; triff(K, null, g, 12, ev); K.roh = false; }); return; }
  aufheben(K, auf);
  ev.push({t:'weg', auf:auf.i});
  if(auf.id === 'spuk' && auf.stern > 4){ const rest = lebt(K,true); if(rest.length){ ev.push({t:'sagt', s:`${auf.n} weht als kühler Hauch durch dein Team.`}); rest.forEach(f => heile(f, (auf.stern-4)*5, ev)); } }
  if(auf.id === 'wanze' && von?.frosch){ K.gestank = K.runde+1; ev.push({t:'sagt', s:'Pfui! Eine Stinkwolke steigt auf. Dein Team macht 2 Schaden weniger.'}); }
  if(auf.brand > 0 && auf.springt){ const z = lebt(K,false)[0]; if(z){ Object.assign(z, {brand:3, brandN:auf.brandN, springt:true}); ev.push({t:'sagt', s:`Das Irrfeuer springt auf ${z.n} über!`}); } }
  if(von?.id === 'koscht' && von.stern > 4) heile(von, 4*(von.stern-4), ev);
  if(auf.typ === 'beute' && von?.frosch) heile(von, 3 * (von.id === 'see' && von.stern > 4 ? von.stern - 3 : 1), ev);
}
// Starke Kontrolle wirkt nicht auf Bosse. Solange Begleiter leben, muss einer von ihnen das Ziel sein.
const zielOk = (K, x, ziel) => { const N = nachhall(K, x); return N ? !!K.letzte && alsAndere(x, N, () => zielOk1(K, x, ziel)) : zielOk1(K, x, ziel); };
const zielOk1 = (K, x, ziel) => !(x.dritt && x.id === 'feuer' && x.kerze) && !(x.dritt && x.id === 'domowoi' && (x.kerze || lebt(K,true).length === K.u.filter(f => f.frosch).length)) && !(x.kontrolle && ziel?.boss && lebt(K,false).some(g => !g.boss && !g.ding)) && !(x.kontrolle && ziel?.ding);
// Nachhall: Der Geisterfrosch wird für einen Zug zu der Art, deren Fähigkeit zuletzt zu sehen war
const nachhall = (K, x) => x.id === 'spuk' && !x.neu && !x.dritt && (K.letzte || {});
function alsAndere(x, L, tu){
  const S = {id:x.id, neu:x.neu, dritt:x.dritt, stark:x.stark, top:x.top, k:x.k, stern:x.stern, kontrolle:x.kontrolle, fn:x.fn}, wie = x.stark || x.top;
  Object.assign(x, {id:L.id, neu:L.neu, dritt:L.dritt, stark:wie && L.stark, top:wie && L.top, k:S.k+(S.top ? 3 : 0), stern:1, kontrolle:L.kontrolle});
  try { return tu(); } finally { const mehr = x.k-S.k-(S.top ? 3 : 0); Object.assign(x, S); x.k += mehr; } // Kraft, die er dabei gewonnen hat, behält er
}
// Was dem ganzen Team hilft, hilft auch der Kaulquappe: Heilung gibt ein Herz zurück, Schutz hält den nächsten Biss ab
const TEAMSCHUTZ = ['schutz','fell','rinde','stuetz','irrweg','sturm','pechAn','pilz'];
function quappeHeilt(K, ev){ const q = K.quappe; if(q?.herz > 0 && q.herz < 3){ q.herz++; ev.push({t:'quappe', gut:1, s:'Die Heilung hilft auch der Kaulquappe!'}); } }
function mitQuappe(K, tu){
  const q = K.quappe; if(!(q?.herz > 0)) return tu();
  const vorher = TEAMSCHUTZ.map(k => K[k]), F = lebt(K,true).map(f => [f, f.schild||0, f.weicht]), ev = tu(), da = lebt(K,true);
  if(da.length && da.every(f => ev.some(v => v.t === 'heil' && v.auf === f.i))) quappeHeilt(K, ev);
  if(!q.schild && (TEAMSCHUTZ.some((k,i) => K[k] && K[k] !== vorher[i]) || F.every(([f,s]) => (f.schild||0) > s) || F.every(([f,,w]) => f.weicht && !w))){ q.schild = 1; ev.push({t:'quappe', gut:1, s:'Auch die Kaulquappe ist jetzt geschützt.'}); }
  return ev;
}
function froschZug(K, x, art, ziel){
  x.blendzug = x.blend > 0 && Math.random() < .5; if(x.blend > 0) x.blend--;
  if(art === 'kann') K.hall = x.i;
  if(art === 'kann' && x.id !== 'spuk') K.letzte = {id:x.id, neu:x.neu, dritt:x.dritt, stark:x.stark, top:x.top, kontrolle:x.kontrolle, fn:x.fn};
  const ev = mitQuappe(K, () => froschZug1(K, x, art, ziel)); x.blendzug = false; return ev;
}
function froschZug1(K, x, art, ziel){
  const ev = einZug(K, x, art, ziel); if(art !== 'kann' || !K.echo) return ev; K.echo = 0;
  const z = ziel?.hp > 0 ? ziel : lebt(K,false)[0]; if(ende(K) || x.hp <= 0 || !zielOk(K, x, z)) return ev;
  const frei = x.frei; x.frei = 0; ev.push({t:'sagt', s:`Das Echo wiederholt: ${x.fn}!`}, ...einZug(K, x, art, z)); x.frei = frei; return ev;
}
function einZug(K, x, art, ziel){
  if(art === 'kann' && nachhall(K, x)){
    if(x.frei > K.runde) throw Error('Fähigkeit pausiert noch'); if(!zielOk(K, x, ziel)) throw Error('Geht gerade nicht');
    const L = K.letzte, ev = alsAndere(x, L, () => einZug(K, x, art, ziel)); x.nach = L.id; ev[0].s = L.fn; ev.unshift({t:'sagt', s:`${x.n} lässt etwas nachhallen …`}); return ev;
  }
  const ev = [];
  const kraft = Math.max(1, x.k + plus(K) + (x.schub || 0)), eigen = z => x.stern < 5 ? 0 : x.id === 'alko' ? z.schlaf || z.schwach > 0 ? (x.stern-4)*3 : 0 : x.id === 'wij' && z.hp === z.max ? x.stern > 5 ? 5 : 2 : x.id === 'bolot' && (z.t < x.t || z.schlamm >= K.runde) ? (x.stern-4)*2 : 0;
  const schlag = (z, n) => triff(K, x, z, n+eigen(z), ev), hart = (z, n) => { K.roh = true; schlag(z, n); K.roh = false; };
  const nochmal = f => K.reihe.unshift(f);
  x.schub = 0;
  if(art === 'angriff'){
    laden(K); if(x.taub){ x.taub = 0; if(Math.random() < .5){ x.flug = 0; ev.push({t:'daneben', auf:ziel.i, s:`${x.n} hört nur ein Piepen und schlägt daneben.`}); return ev; } }
    schlag(ziel, kraft*(x.flug || 1)); x.flug = 0;
    if(x.stern > 4 && ziel.hp && Math.random() < (x.stern-4)*.25){ if(x.id === 'kiki') ziel.schwach = Math.max(1, ziel.schwach); if(x.id === 'pfeil') vergifte(ziel, 2, 4); }
    if(K.duft >= K.runde) heile(x, K.duftN, ev);
    if(x.id === 'klein' && x.stern > 4 && Math.random() < (x.stern-4)*.2) schlag(ziel, kraft);
    if(x.id === 'kreuz' && x.stern > 4 && x.extra !== K.runde && Math.random() < (x.stern-4)*.15){ x.extra = K.runde; nochmal(x); }
    return ev;
  }
  if(x.frei > K.runde) throw Error('Fähigkeit pausiert noch');
  if(!zielOk(K, x, ziel)) throw Error('Geht gerade nicht');
  x.frei = K.runde + 3 + (x.id === 'blick' && x.neu ? 1 : 0) + (x.id === 'spring' && !x.neu && !x.dritt ? 2 : 0) - (x.id === 'spring' && x.stern > 4 ? x.stern-4 : 0) - (!x.warm && ast(K.baum,'quelle',4)); x.warm = true;
  ev.push({t:'kann', auf:x.i, s:x.fn});
  const alle = lebt(K,false), team = lebt(K,true);
  alle.forEach = f => { K.breit = true; for(const [i,g] of alle.entries()) f(g, i); K.breit = false; }; // Flächenangriffe treffen Fledermäuse härter
  const streue = (mal, n) => { laden(K); for(let i=0;i<mal;i++){ const g = lebt(K,false); if(g.length) schlag(zufall(g), n); } };
  const brenne = (g, brand, brandN, springt) => { if(g.hp > 0){ Object.assign(g, {brand, brandN, springt}); if(g.schild > 0){ g.schild = 0; ev.push({t:'sagt', s:`Der Kokon um ${g.n} verbrennt.`}); } } }, T = x.top, stufe = (stark, top) => T ? top : x.stark ? stark : 0;
  const kuerzer = n => team.forEach(f => { if(f !== x) f.frei -= n; });
  if(x.dritt) ({
    moosf(){ laden(K); schlag(ziel, kraft + Math.min(T ? 24 : 12, (K.runde-1)*(T ? 2 : 1))); },
    spuk(){ const teil = team.reduce((s,f) => s+f.hp, 0)/team.reduce((s,f) => s+f.max, 0); team.forEach(f => { const neu = Math.max(1, Math.round(f.max*teil)), d = neu-f.hp; if(d > 0) ev.push({t:'heil', auf:f.i, n:d}); f.hp = neu; }); team.forEach(f => heile(f, T ? 8 : 3, ev)); },
    regen(){ laden(K); K.donner = {r:K.runde+2, auf:ziel, n:T ? 16 : 10, plus:T ? 3 : 2}; },
    bolot(){ laden(K); schlag(ziel, kraft); if(ziel.hp > 0){ ziel.sink = 3; ziel.sinkN = T ? [10,7,4] : [6,4,2]; } },
    kiki(){ streue(5, T ? 6 : 4); },
    polew(){ laden(K); alle.forEach(g => schlag(g, kraft + (T ? 3 : 0))); heile(x, alle.length*(T ? 5 : 3), ev); },
    moros(){ laden(K); alle.forEach(g => { if(g.boss) g.schwach = Math.max(1, g.schwach); else g.schlaf = 1; if(T) schlag(g, 5); }); },
    alko(){ K.herd = T ? 3 : 2; K.herdPlus = T ? 8 : 6; K.morgenlied = true; },
    wij(){ laden(K); alle.forEach(g => hart(g, g.boss ? T ? 18 : 12 : g.hp <= g.max/(T ? 3 : 4) ? g.hp : T ? 10 : 7)); },
    indrik(){ team.forEach(f => heile(f, Math.max(T ? 7 : 5, Math.ceil((f.max-f.hp)/(T ? 2 : 4))), ev)); },
    polos(){ if(T) heile(x, 10, ev); x.gold = T ? 4 : 3; },
    licho(){ laden(K); schlag(ziel, T ? 8+Math.floor(Math.random()*23) : 3+Math.floor(Math.random()*18)); },
    kolob(){ x.flink = T ? 3 : 2; nochmal(x); },
    glas(){ laden(K); alle.forEach(g => schlag(g, kraft + (T ? 2 : 0))); K.chorPlus = Math.max(K.chor >= K.runde ? K.chorPlus : 0, T ? 2 : 1); K.chor = K.runde + 1; },
    pfeil(){ alle.forEach(g => vergifte(g, 3, T ? 5 : 3)); },
    tomate(){ x.schild = Math.max(x.schild||0, T ? 20 : 14); K.zopf = K.runde + 1; K.zopfN = T ? 4 : 2; },
    schubin(){ K.stuetz = K.runde + 2; K.stuetzN = T ? 5 : 3; },
    herrin(){ team.forEach(f => f.schild = Math.max(f.schild||0, T ? 13 : 8)); },
    blick(){ laden(K); const vor = alle.reduce((s,g) => s+g.hp, 0); alle.forEach(g => schlag(g, kraft + (T ? 3 : 0))); const n = vor-alle.reduce((s,g) => s+g.hp, 0); team.forEach(f => heile(f, Math.min(T ? 11 : 7, Math.ceil(n/(T ? 3 : 4))), ev)); },
    smej(){ laden(K); schlag(ziel, Math.ceil(kraft * (1 + (T ? 3 : 2)*(1 - x.hp/x.max)))); },
    feuer(){ x.kerze = true; x.ei = Math.ceil(x.max*(T ? .8 : .5)); },
    wodja(){ team.forEach(f => heile(f, T ? 8 : 5, ev)); K.chorPlus = Math.max(K.chor >= K.runde ? K.chorPlus : 0, T ? 2 : 1); K.chor = K.runde + 1; },
    koscht(){ laden(K); schlag(ziel, Math.min(T ? 40 : 28, Math.max(T ? 8 : 5, Math.ceil(ziel.hp*(T ? .3 : .2))))); },
    wichor(){ K.sturm = K.runde + (T ? 2 : 1); K.boe = false; },
    bannik(){ team.forEach(f => heile(f, T ? 9 : 6, ev)); kuerzer(T ? 2 : 1); },
    teich(){ K.duft = K.runde + 1; K.duftN = T ? 5 : 3; },
    laub(){ ziel.klette = 3; ziel.kletteN = T ? 8 : 5; },
    unke(){ laden(K); alle.forEach(g => { schlag(g, T ? 5 : 3); brenne(g, 2, T ? 3 : 2, false); }); },
    see(){ laden(K); x.hp = Math.max(1, x.hp - 6); alle.forEach(g => schlag(g, kraft + (T ? 3 : 0))); },
    gras(){ K.pilz = K.runde + 1; K.pilzN = T ? 5 : 3; },
    rusalka(){ laden(K); const n = T ? 12 : 8; schlag(ziel, n); heile(schwaechste(team, null, 1)[0], n, ev); },
    domowoi(){ const f = K.u.find(f => f.frosch && !f.hp); f.frei = 0; f.weicht = f.unten = false; x.kerze = true; heile(f, T ? 16 : 8, ev, true); },
    leschi(){ laden(K); schlag(ziel, Math.ceil(kraft * (1 + (T ? 3 : 2)*(1 - ziel.hp/ziel.max)))); },
    glimm(){ laden(K); brenne(ziel, 3, T ? 6 : 4, true); },
    klein(){ const w = Math.floor(Math.random()*3); ev.push({t:'sagt', s:['Der Regenbogen heilt dein Team.','Der Regenbogen macht dein Team stärker.','Der Regenbogen blendet die Gegner.'][w]});
      if(!w) team.forEach(f => heile(f, T ? 12 : 8, ev)); else if(w < 2){ K.chor = K.runde + 1; K.chorPlus = T ? 3 : 2; } else { laden(K); alle.forEach(g => schlag(g, T ? 8 : 5)); } },
    spring(){ x.unten = true; x.flug = T ? 3 : 2; },
    erd(){ K.saat = {r:K.runde + 2, n:T ? 9 : 6}; },
    knob(){ K.zopf = K.runde + 1; K.zopfN = T ? 5 : 3; },
    kreuz(){ laden(K); [ziel, ...[...alle].filter(g => g !== ziel)].forEach((g,i) => schlag(g, Math.max(1, kraft - (T ? 0 : 2*i)))); },
    geburt(){ schwaechste(team, null, 1).forEach(f => f.ei = T ? 12 : 5); },
    gelb(){ laden(K); schlag(ziel, kraft + (T ? 4 : 2)); if(!ziel.hp && !K.staub) K.staub = T ? 10 : 5; },
    moor(){ K.nord = T ? 18 : 10; }
  })[x.id]();
  else if(x.neu) ({
    moosf(){ K.kunde = T ? 2 : 1; },
    spuk(){ const z = zufall([...alle].filter(g => g !== ziel)); if(!z){ laden(K); return schlag(ziel, T ? 16 : 8); } [ziel, z].forEach(g => { g.band = K.runde+2; g.bandN = T ? .75 : .5; }); alle.forEach(g => { if(g !== ziel && g !== z) g.band = 0; }); },
    regen(){ laden(K); const G = team.some(f => f.gift > 0 || f.blut > 0), B = team.some(f => f.blend > 0 || f.taub); team.forEach(f => f.gift = f.blut = f.blend = f.taub = 0); if(G) vergifte(ziel, 3, 4); if(B){ if(ziel.boss) ziel.schwach = Math.max(1, ziel.schwach); else ziel.blind = true; } schlag(ziel, T ? 11 : 5); },
    bolot(){ laden(K); const i = K.reihe.indexOf(ziel); if(i >= 0){ K.reihe.splice(i,1); K.reihe.push(ziel); } ziel.schlamm = K.runde+(T ? 3 : 2); schlag(ziel, T ? 9 : 3); },
    kiki(){ laden(K); alle.forEach(g => { g.schwach = Math.max(T ? 3 : 2, g.schwach); schlag(g, T ? 6 : 3); }); },
    polew(){ laden(K); alle.forEach(g => brenne(g, T ? 3 : 2, T ? 4 : 3, false)); },
    moros(){ laden(K); schlag(ziel, Math.ceil(kraft*((T ? 2.5 : 2)+(ziel.schwach > 0 ? .5 : 0)))); },
    alko(){ team.forEach(f => { f.gift = f.blut = f.fest = f.wirr = 0; heile(f, T ? 9 : 5, ev); }); },
    wij(){ laden(K); if(ziel.boss) ziel.schwach = Math.max(2, ziel.schwach); else ziel.schlaf = 2; if(T) schlag(ziel, 6); },
    indrik(){ laden(K); alle.forEach(g => hart(g, kraft + (T ? 3 : 0))); },
    polos(){ laden(K); if(ziel.boss) ziel.schwach = Math.max(T ? 3 : 2, ziel.schwach); else ziel.schlaf = 1; schlag(ziel, T ? 16 : 9); },
    licho(){ K.pechAn = K.runde + (T ? 2 : 1); K.pechN = T ? .45 : .33; },
    kolob(){ const f = schwaechste(team, null, 1)[0]; heile(f, T ? 17 : 10, ev); f.schub = Math.max(f.schub||0, T ? 4 : 2); },
    glas(){ heile(schwaechste(team, null, 1)[0], T ? 17 : 11, ev); K.ladung = Math.min(VOLL, K.ladung + (T ? 3 : 2)); },
    pfeil(){ K.warn = K.runde + 1; K.warnZ = T ? 3 : 2; K.warnN = T ? 5 : 4; },
    tomate(){ laden(K); if(ziel.boss) ziel.schwach = Math.max(1, ziel.schwach); else ziel.schlaf = 1; schlag(ziel, T ? 8 : 3); },
    schubin(){ laden(K); alle.forEach(g => schlag(g, T ? 8+Math.floor(Math.random()*8) : 4+Math.floor(Math.random()*7))); },
    herrin(){ laden(K); alle.forEach(g => schlag(g, Math.max(1, kraft - (T ? 0 : 2)))); K.zopf = K.runde + 1; K.zopfN = T ? 5 : 3; },
    blick(){ team.forEach(f => { f.weicht = true; if(T) heile(f, 4, ev); }); },
    smej(){ heile(x, T ? 14 : 9, ev); if((x.wuchs||0) < 3){ x.wuchs = (x.wuchs||0)+1; x.k += T ? 3 : 2; } },
    feuer(){ laden(K); alle.forEach(g => { if(g.boss) g.schwach = Math.max(1, g.schwach); else g.blind = true; if(T) schlag(g, 4); }); },
    wodja(){ const f = schwaechste(team, null, 1)[0]; f.schild = Math.max(f.schild||0, T ? 18 : 12); },
    koscht(){ x.seele = K.runde + (T ? 2 : 1); if(T) heile(x, 8, ev); },
    wichor(){ kuerzer(T ? 2 : 1); x.weicht = true; },
    bannik(){ laden(K); alle.forEach(g => { g.schwach = Math.max(T ? 2 : 1, g.schwach); schlag(g, T ? 6 : 4); }); },
    teich(){ if(ziel.boss) ziel.schwach = T ? 2 : 1; else ziel.schlaf = T ? 2 : 1; },
    laub(){ laden(K); alle.forEach(g => schlag(g, Math.max(1, kraft+(T ? 1 : -1)))); },
    unke(){ laden(K); schlag(ziel, T ? 4 : 2); ziel.gift = 0; vergifte(ziel, T ? 4 : 3, 4); },
    see(){ alle.forEach(g => { g.schwach = 3; if(T) schlag(g, 3); }); },
    gras(){ heile(team.sort((a,b) => a.hp/a.max - b.hp/b.max)[0], T ? 18 : 12, ev); },
    rusalka(){ if(ziel.boss) ziel.schwach = T ? 2 : 1; else ziel.irr = T ? 2 : 1; },
    domowoi(){ K.morgenlied = false; K.herd = 3; K.herdPlus = T ? 6 : 4; },
    leschi(){ laden(K); if(ziel.boss) ziel.schwach = 1; else ziel.schlaf = true; schlag(ziel, T ? 7 : 3); },
    klein(){ laden(K); alle.forEach(g => { g.schwach = Math.max(1, g.schwach); schlag(g, T ? 4 : 2); }); },
    spring(){ streue(T ? 4 : 3, Math.max(1, kraft-2)); },
    erd(){ team.forEach(f => { if(f !== x) f.frei -= T ? 3 : 2; }); },
    knob(){ heile(x, T ? 14 : 8, ev); x.unten = true; },
    kreuz(){ const f = team.filter(f => f !== x).sort((a,b) => b.k - a.k)[0]; if(f){ if(T) f.schub = 3; nochmal(f); } },
    geburt(){ streue(T ? 5 : 3, 3); },
    gelb(){ heile(x, T ? 16 : 10, ev); x.weicht = true; },
    moor(){ K.ladung = Math.min(VOLL, K.ladung + (T ? 7 : 5)); },
    glimm(){ team.forEach(f => heile(f, T ? 6 : 4, ev)); K.ladung = Math.min(VOLL, K.ladung + (T ? 4 : 3)); }
  })[x.id]();
  else ({
    moosf(){ if((K.polster||0) < 2){ K.polster = (K.polster||0)+1; const n = T ? 10 : x.stark ? 7 : 5; team.forEach(f => { f.max += n; f.hp += n; ev.push({t:'heil', auf:f.i, n}); }); } else heile(schwaechste(team, null, 1)[0], T ? 10 : x.stark ? 7 : 5, ev); },
    regen(){ K.fass = {n:0, teil:T ? 1 : x.stark ? .75 : .5}; },
    bolot(){ laden(K); schlag(ziel, kraft + stufe(2,4)); if(ziel.hp > 0 && (x.tribut||0) < 2){ const n = Math.min(ziel.k-1, (T ? 4 : 2)/(ziel.boss ? 2 : 1)); if(n > 0){ x.tribut = (x.tribut||0)+1; ziel.k -= n; x.k += n; ev.push({t:'sagt', s:`${ziel.n} zahlt Tribut: ${n} Kraft wechselt den Besitzer.`}); } } },
    kiki(){ laden(K); if(ziel.boss || ziel.ding) ziel.schwach = Math.max(1, ziel.schwach); else ziel.schlaf = 1; schlag(ziel, kraft + stufe(3,5)); },
    polew(){ team.forEach(f => heile(f, 4 + stufe(2,4), ev)); K.chorPlus = Math.max(K.chor >= K.runde ? K.chorPlus : 0, T ? 2 : 1); K.chor = K.runde + 1; },
    moros(){ laden(K); schlag(ziel, kraft + stufe(2,4)); ziel.schwach = Math.max(T ? 3 : 2, ziel.schwach); },
    alko(){ [ziel, ...zufall2([...alle].filter(g => g !== ziel && !g.boss && !g.ding))].slice(0, x.stark || T ? 2 : 1).forEach(g => { if(g.boss) g.schwach = Math.max(1, g.schwach); else g.schlaf = 1; }); if(T) team.forEach(f => heile(f, 4, ev)); },
    wij(){ laden(K); hart([...alle].filter(g => !g.unten).sort((a,b) => b.hp-a.hp)[0] || ziel, Math.ceil(kraft*(2+stufe(.5,1)))); },
    indrik(){ laden(K); schlag(ziel, kraft + 2 + stufe(2,4)); heile(schwaechste(team, null, 1)[0], T ? 10 : x.stark ? 7 : 5, ev); },
    polos(){ laden(K); alle.forEach(g => schlag(g, kraft + stufe(2,4))); K.ladung = Math.min(VOLL, K.ladung + 1 + stufe(1,2)); },
    licho(){ laden(K); schlag(ziel, kraft + stufe(2,4)); ziel.pechAn = K.runde + 1; ziel.pechN = T ? .8 : x.stark ? .66 : .5; },
    kolob(){ laden(K); [ziel, ...[...alle].filter(g => g !== ziel)].forEach((g,i) => { K.breit = alle.length > 1; schlag(g, kraft + stufe(2,4) + i*(T ? 2 : 1)); K.breit = false; }); },
    glas(){ x.unten = true; x.flug = 2; x.schub = stufe(2,4); },
    pfeil(){ laden(K); const mal = ziel.saft; schlag(ziel, kraft); if(ziel.hp > 0){ const n = T ? 5 : x.stark ? 4 : 3; ziel.saft = mal ? Math.min(T ? 11 : x.stark ? 8 : 7, mal+(T ? 3 : 2)) : n; vergifte(ziel, 3, ziel.saft); } },
    tomate(){ K.wache = x; },
    schubin(){ alle.forEach(g => { g.offenN = Math.max(g.offen >= K.runde ? g.offenN : 0, 2 + stufe(1,3)); g.offen = K.runde + 1; }); },
    herrin(){ K.wache = x; },
    blick(){ laden(K); schlag(ziel, kraft + stufe(2,3)); ziel.offen = K.runde+1; ziel.offenN = T ? 4 : 2; },
    smej(){ laden(K); alle.forEach(g => schlag(g, kraft + stufe(2,4))); },
    feuer(){ laden(K); schlag(ziel, kraft); brenne(ziel, 2, T ? 7 : x.stark ? 5 : 3, false); },
    wodja(){ alle.forEach(g => schlag(g, T ? 8 : x.stark ? 6 : 4)); K.ladung = Math.min(VOLL, K.ladung + (T ? 3 : 2)); },
    koscht(){ laden(K); const vor = ziel.hp; schlag(ziel, kraft + stufe(3,6)); heile(x, Math.ceil((vor-ziel.hp)/2), ev); },
    wichor(){ laden(K); const n = kraft + stufe(2,4); schlag(ziel, n); const z = zufall(lebt(K,false).filter(g => g !== ziel)) || ziel; if(z.hp > 0) schlag(z, n); },
    bannik(){ const f = schwaechste(team, null, 1)[0]; heile(f, T ? 18 : x.stark ? 14 : 10, ev); f.weicht = true; },
    teich(){ K.chor = K.runde + 1; K.chorPlus = T ? 4 : x.stark ? 3 : 2; },
    laub(){ laden(K); schlag(ziel, kraft + stufe(3,5)); x.weicht = true; },
    unke(){ K.schutz = true; K.dorn = stufe(2,4); },
    see(){ laden(K); schlag(ziel, Math.ceil(kraft * (T ? 3 : x.stark ? 2.5 : 2))); },
    gras(){ heile(x, T ? 24 : x.stark ? 18 : 12, ev); },
    rusalka(){ team.forEach(f => heile(f, T ? 13 : x.stark ? 10 : 7, ev)); },
    domowoi(){ K.wache = x; },
    leschi(){ K.irrweg = x.stark || T ? .85 : .65; if(T) heile(x, 6, ev); },
    klein(){ laden(K); const n = Math.max(1, kraft + (x.stark ? 1 : -1)); schlag(ziel, n); const z = ziel.hp > 0 ? ziel : lebt(K,false)[0]; if(z) schlag(z, n); if(T){ const y = ziel.hp > 0 ? ziel : lebt(K,false)[0]; if(y) schlag(y, n); } },
    spring(){ laden(K); schlag(ziel, kraft * (T ? 5 : x.stark ? 4 : 3)); },
    erd(){ K.fell = T ? 4 : x.stark ? 3 : 2; },
    glimm(){ laden(K); schlag(ziel, kraft + stufe(3,5)); x.weicht = true; schwaechste(team, x, 1).forEach(f => f.weicht = true); },
    knob(){ alle.forEach(g => g.schwach = Math.max(g.schwach, T ? 3 : x.stark ? 2 : 1)); },
    kreuz(){ laden(K); schlag(ziel, kraft + stufe(3,5)); nochmal(x); },
    geburt(){ schwaechste(team, x, x.stark ? 2 : 1).forEach(f => f.weicht = true); if(T) x.weicht = true; },
    gelb(){ if(ziel.boss) ziel.schwach = Math.max(1, ziel.schwach); else ziel.schlaf = true; if(x.stark){ laden(K); schlag(ziel, T ? 8 : 4); } },
    moor(){ laden(K); if(ziel.boss) ziel.schwach = Math.max(1, ziel.schwach); else ziel.blind = true; schlag(ziel, (kraft + stufe(3,5)) * (ziel.typ === 'schatten' ? 2 : 1)); }
  })[x.id]();
  return ev;
}
const ruft = (K, id, n) => { for(let i=0;i<n;i++){ const W = GEGNER[id]; K.u.push({id, ...W, max:W.l, hp:W.l, bonus:0, schwach:0, gift:0, blind:false, i:K.u.length}); } };
/* Der Nebling: ahmt alle drei Runden einen anderen Frosch nach. NACH sagt, was er aus dessen Fähigkeit macht.
   Unter 50 % löst er sich vor jedem Wechsel auf, unter 30 % bleibt nur eine magere Gestalt mit roten Augen. */
function schnapp(K, x, ev){ // drei Herzen hat eine Kaulquappe. Danach taucht sie ab, sterben kann sie nicht
  x.fern = 2; const q = K.quappe;
  if(K.wache?.hp > 0){ ev.push({t:'sagt', s:`${K.wache.n} wirft sich vor die Kaulquappe!`}); triff(K, x, K.wache, x.k, ev); return; } // wer das Team bewacht, bewacht auch sie
  if(q.schild){ q.schild = 0; ev.push({t:'quappe', gut:1, s:`${x.n} beißt daneben. Die Kaulquappe ist geschützt!`}); dornen(K, x, ev); return; }
  q.herz--; dornen(K, x, ev); ev.push({t:'quappe', s:K.quappe.herz ? `${x.n} schnappt nach der Kaulquappe!` : 'Die Kaulquappe taucht ab. Vielleicht findest du sie ein andermal wieder.'});
}
const NACH = {alle:['smej','polos','kolob','wodja','see','schubin','blick'], heil:['gras','rusalka','polew','bannik','moosf','regen'], schild:['unke','domowoi','erd','tomate','herrin','geburt','glas'], gift:['pfeil','feuer','knob','bolot'], fessel:['kiki','gelb','leschi','moros','moor','alko'], staerke:['teich','spuk','licho']};
const nachArt = id => Object.keys(NACH).find(a => NACH[a].includes(id)) || 'hart';
// Was eine fremde Fähigkeit auf der Gegenseite bewirkt. Gebannte heilen den, der sie lenkt
function nachahmen(K, x, ziele, trifft, reihum, kraft, ev){
  ({
    alle(){ reihum(7, x.fname); }, heil(){ ev.push({t:'kann', auf:x.i, s:x.fname}); heile(x.bann && lebt(K,false).find(g => g.boss) || x, x.bann ? 14 : 18, ev); }, schild(){ ev.push({t:'kann', auf:x.i, s:x.fname}); x.schild = Math.max(x.schild||0, 16); },
    gift(){ const z = zufall(ziele); if(trifft(z, kraft-5, x.fname)) z.gift = 2-ast(K.baum,'wurzel',2); },
    fessel(){ const frei = ziele.length > 1 && !lebt(K,true).some(f => f.fest > 0), z = zufall(ziele); if(trifft(z, kraft-5, x.fname) && frei){ z.fest = 1; z.faden = 2; } },
    staerke(){ ev.push({t:'kann', auf:x.i, s:x.fname}); x.bonus = Math.min(4, (x.bonus||0)+2); }, hart(){ trifft(zufall(ziele), kraft+4, x.fname); }
  })[x.fart]();
}
function neblingZug(K, x, ziele, trifft, reihum, kraft, ev){
  const teil = x.hp/x.max;
  if(!x.mager && x.hp <= Math.ceil(x.max*.3)){ Object.assign(x, {mager:1, wut:true, form:null, fi:-1, dunst:0, offen:0}); x.t += 5; ev.push({t:'sagt', s:'Der Nebel fällt von ihm ab. Darunter steht etwas Mageres mit roten Augen.'}); return ev; }
  if(x.mager){
    const w = Math.random();
    if(w < .35 && !lebt(K,true).some(f => f.blend > 0)){ const z = zufall(ziele); if(trifft(z, kraft-4, 'Roter Blick')){ z.blend = 2; ev.push({t:'sagt', s:`${z.n} ist geblendet! Mondlicht oder ein Heiltrank hilft.`}); } return ev; }
    if(w < .85){ const z = ziele.find(f => f.blend > 0) || zufall(ziele); trifft(z, kraft+2+(z.blend > 0 ? 5 : 0), 'Knochenhand'); return ev; }
    return reihum(7, 'Kalter Atem');
  }
  if(x.wechsel === undefined || K.runde >= x.wechsel){
    if(teil < .5 && !x.dunst){ x.dunst = 1; x.form = null; x.fi = -1; x.offen = K.runde+1; x.offenN = 4; ev.push({t:'sagt', s:'Der Nebling zerfließt. Jetzt ist er verwundbar!'}); return ev; }
    const andere = ziele.filter(f => f.i !== x.fi), z = zufall(andere.length ? andere : ziele);
    Object.assign(x, {dunst:0, form:z.id, formS:z.stern, fi:z.i, fart:nachArt(z.id), fname:z.fn, wechsel:K.runde+3}); ev.push({t:'sagt', s:`Der Nebel verdichtet sich. Vor dir sitzt noch einmal, nur blasser: ${z.n}!`});
    if(teil < .5) return ev; // solange er stark ist, kostet ihn der Wechsel keinen Zug
  }
  if(x.dunst) return ev;
  if(Math.random() < .5) nachahmen(K, x, ziele, trifft, reihum, kraft, ev); else trifft(zufall(ziele), kraft, 'Nebelhieb');
  return ev;
}
const blickStufe = x => Math.min(3, Math.floor((1-x.hp/x.max)*4));
function gegnerZug(K, x){
  const ev = [], ab = x.schwach > 0 ? (x.schwach--, 2) : 0;
  if(x.gift > 0){ x.gift--; ev.push({t:'sagt', s:`Das Gift setzt ${x.n} zu.`}); K.roh = true; triff(K, null, x, x.giftN||4, ev); K.roh = false; if(!x.hp) return ev; }
  if(x.brand > 0){ x.brand--; ev.push({t:'sagt', s:`${x.n} brennt.`}); const noch = x.brand; x.brand = Math.max(1, noch); K.roh = true; triff(K, null, x, x.brandN, ev); K.roh = false; x.brand = noch; if(!x.hp) return ev; }
  if(x.sink > 0){ x.sink--; ev.push({t:'sagt', s:`${x.n} versinkt im Schlamm.`}); K.roh = true; triff(K, null, x, x.sinkN[x.sink], ev); K.roh = false; if(!x.hp) return ev; }
  if(x.schlaf){ x.schlaf--; ev.push({t:'sagt', s:`${x.n} setzt aus.`}); return ev; }
  if(x.blind){ x.blind = false; ev.push({t:'sagt', s:`${x.n} ist geblendet und schlägt ins Leere.`}); return ev; }
  const kraft = Math.max(1, x.k + x.bonus - ab);
  if(x.irr){
    x.irr--; const opfer = lebt(K,false).filter(g => g !== x);
    ev.push({t:'sagt', s:opfer.length ? `${x.n} ist verwirrt und greift die eigenen Leute an!` : `${x.n} irrt verwirrt umher.`});
    if(opfer.length) triff(K, x, zufall(opfer), kraft, ev);
    return ev;
  }
  const da = lebt(K,true).filter(f => !(f.halt > 0)), oben = da.filter(f => !f.unten), ziele = oben.length ? oben : da;
  if(!ziele.length) return ev;
  const trifft = (z, n, wie) => { const v = ev.length; ev.push({t:'kann', auf:x.i, s:wie}); triff(K, x, z, Math.max(1, n), ev); return ev.slice(v).some(q => q.t === 'treffer' && q.auf === z.i && q.von === x.i) && z.hp > 0; };
  const reihum = (n, wie) => { ev.push({t:'kann', auf:x.i, s:wie}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, n-ab), ev)); return ev; };
  if(x.bann){ if(Math.random() < .5) nachahmen(K, x, ziele, trifft, reihum, kraft, ev); else trifft(zufall(ziele), kraft, 'Leerer Blick'); return ev; }
  const wund = x.wund||0; x.wund = 0;
  if(x.id === 'hecht' && x.gang){ // aus dem Schilf heraus holt er sich die Kaulquappe, sonst den schwächsten Frosch
    x.gang = 0; x.offen = K.runde+1; x.offenN = 5; if(K.quappe?.herz > 0) schnapp(K, x, ev); else trifft(schwaechste(ziele, null, 1)[0], kraft+6, 'Aus dem Schilf'); return ev;
  }
  if(x.fern !== undefined && K.quappe?.herz > 0){
    if(x.fern < 1){ schnapp(K, x, ev); return ev; }
    if(Math.random() < (x.boss ? .45 : .8)){ x.fern--; ev.push({t:'sagt', s:x.fern ? `${x.n} schwimmt näher an die Kaulquappe heran.` : `${x.n} ist gleich bei der Kaulquappe!`}); return ev; }
  }
  if(x.id === 'stichling'){ trifft(zufall(ziele), kraft+2*(lebt(K,false).filter(g => g.id === 'stichling').length-1), 'Stachelstoß'); return ev; }
  if(x.id === 'blindfisch'){ const z = ziele.find(f => f.i === K.hall); trifft(z || zufall(ziele), kraft+(z ? 3 : 0), z ? 'Dem Klang nach' : 'Blinder Biss'); return ev; } // hört, wer zuletzt eine Fähigkeit benutzt hat
  if(x.id === 'aal'){ const z = zufall(ziele), n = ziele[(ziele.indexOf(z)+1)%ziele.length]; trifft(z, kraft-2, 'Stromschlag'); if(n !== z && n.hp > 0){ ev.push({t:'sagt', s:`Der Schlag springt auf ${n.n} über!`}); triffAlle(K, x, n, Math.ceil(kraft/2), ev); } return ev; }
  if(x.id === 'hecht'){ const w = Math.random(); if(w < .3){ x.gang = 1; x.unten = true; ev.push({t:'sagt', s:'Der Alte Hecht verschwindet im Schilf.'}); return ev; } if(w < .5) return reihum(8, 'Schwanzschlag'); trifft(zufall(ziele), kraft, 'Hechtbiss'); return ev; }
  if(x.id === 'stalker'){
    if(!x.haus && x.hp <= x.max/2){ x.haus = 1; x.ort = 'wand'; x.wut = true; x.bonus = 2; x.t += 3; ev.push({t:'sagt', s:'Das Hexenhaus steht auf, packt ihn mit seinen Armen und schleudert ihn zu Boden!'}); K.roh = true; triff(K, null, x, 26, ev); K.roh = false; return ev; }
    x.ort = zufall(['dach','wand','tuer'].filter(o => o !== x.ort)); ev.push({t:'zeichne'});
    if(x.ort === 'dach') return reihum(x.wut ? 10 : 8, 'Sprung vom Dach');
    if(x.ort === 'wand'){ trifft(schwaechste(ziele, null, 1)[0], kraft+2, 'Lange Zunge'); return ev; }
    trifft(zufall(ziele), kraft-4, 'Krallenhieb'); x.offen = K.runde+1; x.offenN = 7; if(x.hp) ev.push({t:'sagt', s:'Er richtet sich auf. Der Kristall in seiner Brust liegt frei!'}); return ev;
  }
  const er = lebt(K,true).find(f => f.gast);
  if(x.id === 'rwels'){ if(Math.random() < .35){ reihum(6, 'Sog'); if(er?.hp > 0){ ev.push({t:'sagt', s:'Der Sog reißt ihn fast vom Felsen!'}); triff(K, x, er, 9, ev); } return ev; } trifft(er && Math.random() < .4 ? er : zufall(ziele), kraft, 'Riesenmaul'); return ev; }
  if(x.id === 'raal'){ // umschlingt den Felsen, bis er genug eingesteckt hat
    if(x.wickel && wund >= 24){ x.wickel = 0; x.offen = K.runde+1; x.offenN = 4; ev.push({t:'sagt', s:'Der Riesenaal lässt den Felsen los!'}); return ev; }
    if(x.wickel && er){ ev.push({t:'kann', auf:x.i, s:'Umschlingen'}); triff(K, x, er, 13, ev); return ev; }
    if(er && Math.random() < .45){ x.wickel = 1; ev.push({t:'sagt', s:'Der Riesenaal schlingt sich um den Felsen und drückt zu. Triff ihn hart, dann lässt er los!'}); return ev; }
    if(Math.random() < .35) return reihum(8, 'Stromschlag'); trifft(zufall(ziele), kraft, 'Schlangenbiss'); return ev;
  }
  if(x.id === 'uralt'){
    if(wund >= 26 && Math.random() < .6){ ev.push({t:'sagt', s:'Ein Treffer ins Auge! Der Uralte Hecht schnappt ins Leere.'}); return ev; }
    const w = Math.random(); if(w < .3) return reihum(9, 'Flutwelle'); if(er && w < .62){ trifft(er, kraft+3, 'Uralter Biss'); return ev; } trifft(zufall(ziele), kraft+2, 'Uralter Biss'); return ev;
  }
  if(x.id === 'fmaus'){
    if(!K.ablenk && lebt(K,false).some(g => g.id === 'storch') && Math.random() < .4){ K.ablenk = x; ev.push({t:'kann', auf:x.i, s:'Ablenken'}); return ev; }
    trifft(zufall(ziele), kraft, 'Knabbern'); return ev;
  }
  if(x.id === 'storch'){ // hält höchstens zweimal pro Kampf einen Frosch im Schnabel, und nie den letzten
    const maus = lebt(K,false).find(g => g.id === 'fmaus'), haelt = lebt(K,true).some(f => f.halt > 0), w = Math.random();
    if(!x.happen && maus && x.hp < x.max/3 && !haelt){ x.happen = 1; maus.hp = 0; maus.weg = 1; ev.push({t:'kann', auf:x.i, s:'Leckerbissen'}, {t:'sagt', s:'Er schnappt nach der Feldmaus! Sie entwischt, doch ihr Käse bleibt im Schnabel.'}, {t:'weg', auf:maus.i}); heile(x, 35, ev); return ev; }
    if(haelt){ if(w < .5) return reihum(8, 'Flügelschlag'); trifft(zufall(ziele), kraft-2, 'Fußtritt'); return ev; }
    const n = x.fang||0, darf = ziele.length > 1 && (n < 1 ? K.runde > 1 : n < 2 && x.hp < x.max/2 && K.runde > x.fangR+3);
    if(darf && w < .4){ const z = zufall(ziele); x.fang = n+1; x.fangR = K.runde; z.halt = 2; if(K.wache === z) K.wache = null; ev.push({t:'kann', auf:x.i, s:'Schnabelfang'}, {t:'sagt', s:`Schwupp! ${z.n} steckt im Schnabel fest.`}); return ev; }
    if(w < .68) return reihum(8, 'Flügelschlag');
    trifft(zufall(ziele), kraft+2, 'Schnabelhieb'); return ev;
  }
  if(x.id === 'nebling') return neblingZug(K, x, ziele, trifft, reihum, kraft, ev);
  if(x.id === 'milbe'){ if(lebt(K,false).length < 5 && Math.random() < .35){ ruft(K, 'milbe', 1); const m = K.u.at(-1); m.hp = Math.ceil(m.max/2); ev.push({t:'sagt', s:'Aus einer Milbe werden zwei!'}); return ev; } trifft(zufall(ziele), kraft, 'Zwicken'); return ev; }
  if(x.id === 'wespe'){ const z = ziele.find(f => f.stich > 0 && Math.random() < .6) || zufall(ziele); if(trifft(z, kraft+2*Math.min(3, z.stich||0), 'Wespenstich')) z.stich = (z.stich||0)+1; return ev; } // sticht am liebsten dorthin, wo es schon schmerzt
  if(x.id === 'wanze'){ trifft(zufall(ziele), kraft, 'Panzerstoß'); return ev; }
  if(x.id === 'schwest'){
    const w = Math.random();
    if(!x.finster && x.hp <= x.max/2){ x.finster = 1; x.wut = true; x.t += 4; x.bonus = 2; ev.push({t:'kann', auf:x.i, s:'Finsternis'}, {t:'sagt', s:'Schwarzer Rauch schlägt aus ihren Flügeln. Sie wird schneller!'}); return ev; }
    if(K.traenke > 0 && (x.dieb||0) < 2 && w < .22){ x.dieb = (x.dieb||0)+1; K.traenke--; K.geklaut++; ev.push({t:'kann', auf:x.i, s:'Diebesgriff'}, {t:'sagt', s:'Sie stiehlt einen Trank und trinkt ihn aus!'}); heile(x, 25, ev); return ev; }
    if(w < .5) return reihum(x.finster ? 9 : 7, 'Scherbenregen');
    trifft(w < .7 ? schwaechste(ziele, null, 1)[0] : zufall(ziele), kraft, 'Schwarze Schwinge'); return ev;
  }
  if(x.id === 'fleder'){
    const z = zufall(ziele); if(Math.random() < .25){ if(trifft(z, 2-ab, 'Ultraschall')){ z.taub = 1; ev.push({t:'sagt', s:`${z.n} klingeln die Ohren.`}); } return ev; }
    if(trifft(z, kraft, 'Nachtbiss') || !z.hp) heile(x, 4, ev); return ev;
  }
  if(x.id === 'maulwurf'){ // gräbt sich ein und bricht im nächsten Zug unter einem Frosch hervor
    if(x.gang){ x.gang = 0; x.offen = K.runde+1; x.offenN = 4; trifft(zufall(ziele), kraft+4, 'Durchbruch'); if(x.hp) ev.push({t:'sagt', s:'Das Licht blendet den Maulwurf. Er ist angeschlagen.'}); return ev; }
    const w = Math.random(); if(w < .4){ x.gang = 1; x.unten = true; ev.push({t:'sagt', s:'Der Maulwurf wühlt sich in den Boden.'}); return ev; }
    if(w < .65){ const z = zufall(ziele), hatte = z.schild > 0 || z.weicht || z.flink > 0; z.schild = 0; z.weicht = false; z.flink = 0; trifft(z, kraft-5, 'Dreckschaufel'); if(hatte && z.hp) ev.push({t:'sagt', s:`Der Dreck reißt ${z.n} den Schutz weg.`}); return ev; }
    trifft(zufall(ziele), kraft, 'Grabkralle'); return ev;
  }
  if(x.id === 'hspinne'){
    const freund = lebt(K,false).filter(g => g !== x && !g.schild && !g.unten); if(!x.kokon && freund.length && Math.random() < .4){ x.kokon = 1; const g = zufall(freund); g.schild = 14; ev.push({t:'kann', auf:x.i, s:'Kokon'}, {t:'schild', auf:g.i}); return ev; }
    const frei = ziele.filter(() => !lebt(K,true).some(q => q.fest > 0)); if(frei.length > 1 && !(x.brand > 0) && Math.random() < .35){ const z = zufall(frei); if(trifft(z, 3-ab, 'Klebefaden')){ z.fest = 1; z.faden = 1; ev.push({t:'sagt', s:`${z.n} klebt am Faden fest!`}); } return ev; }
    trifft(zufall(ziele), kraft, 'Spinnenbiss'); return ev;
  }
  if(x.id === 'assel' || x.id === 'kassel'){
    if(x.id === 'kassel' && (x.schritte = (x.schritte||0)+1) > 3){ x.hp = 0; x.weg = 1; ev.push({t:'sagt', s:'Die Kristallassel verschwindet in einer Felsspalte!'}); return ev; }
    if(ziele.length > 1 && Math.random() < .4){ ev.push({t:'kann', auf:x.i, s:'Kugelrolle'}); zufall2(ziele).slice(0,2).forEach(z => triff(K, x, z, Math.max(1, kraft-1), ev)); return ev; }
    trifft(zufall(ziele), kraft, 'Rempler'); return ev;
  }
  if(x.id === 'kwurm'){ // die Kruste schluckt fast alles, bricht nach einigen Treffern und wächst nach zwei Runden nach
    const halb = x.hp <= x.max/2; x.kruste ??= 4;
    if(!x.kruste && K.runde > x.bloss){ x.kruste = halb ? 3 : 4; ev.push({t:'sagt', s:'Knirschend wächst neuer Kristall über seine Haut.'}); }
    if(halb && !x.wut){ x.wut = true; x.bonus = 2; ev.push({t:'sagt', s:'Der Kristallwurm brüllt. Von der Decke rieselt Staub.'}); }
    if(x.gang){ x.gang = 0; trifft(zufall(ziele), kraft+5+(halb && !x.bonus ? 2 : 0), 'Aus der Tiefe'); return ev; }
    const w = Math.random(); if(w < .25){ x.gang = 1; x.unten = true; ev.push({t:'sagt', s:'Der Kristallwurm bohrt sich in den Fels. Der Boden bebt.'}); return ev; }
    if(w < .55) return reihum(halb ? 8 : 6, 'Splitterregen');
    trifft(zufall(ziele), kraft, 'Kristallzähne'); return ev;
  }
  if(x.id === 'skoen'){
    if(!x.neue && x.hp <= x.max/2){ x.neue = 1; ruft(K, 'spiegel', 2-lebt(K,false).filter(g => g.id === 'spiegel').length); ev.push({t:'sagt', s:'Sie schlägt mit den Flügeln, und neue Spiegel wachsen aus dem Boden!'}); return ev; }
    const w = Math.random(); if(w < .3) return reihum(6, 'Glasschrei');
    if(w < .5){ const z = zufall(ziele); if(trifft(z, kraft-5, 'Blendlicht')){ z.taub = 1; ev.push({t:'sagt', s:`${z.n} sieht nur noch Funken.`}); } return ev; }
    trifft(w < .75 ? schwaechste(ziele, null, 1)[0] : zufall(ziele), kraft, 'Scherbenflügel'); return ev;
  }
  if(x.id === 'dachs'){
    if(!x.wut && x.hp <= x.max/2){ x.wut = true; x.bonus = 3; ev.push({t:'sagt', s:'Der Dachs knurrt. Seine Augen glühen noch heller!'}); }
    const wild = Math.max(1, x.k + x.bonus - ab);
    if(Math.random() < .35){ ev.push({t:'kann', auf:x.i, s:'Erdwurf'}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6-ab), ev)); }
    else { ev.push({t:'kann', auf:x.i, s:'Prankenhieb'}); triff(K, x, zufall(ziele), wild, ev); }
    return ev;
  }
  if(x.id === 'reiher'){ // steht still wie ein Ast und stößt ohne Vorwarnung zu
    x.starr = false; const w = Math.random();
    if(w < .2){ x.starr = true; ev.push({t:'sagt', s:'Der Graureiher steht reglos im Wasser. Treffer gleiten an ihm ab.'}); return ev; }
    if(w < .5){ ev.push({t:'kann', auf:x.i, s:'Flügelschlag'}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:'Schnabelstoß'}); triff(K, x, zufall(ziele), kraft+2, ev); return ev;
  }
  if(x.id === 'binse'){ // fesselt, aber nie zwei Frösche zugleich
    const w = Math.random(), frei = ziele.filter(f => !lebt(K,true).some(q => q.fest > 0));
    if(w < .35 && frei.length > 1){ const z = zufall(frei); ev.push({t:'kann', auf:x.i, s:'Schilffessel'}); triff(K, x, z, Math.max(1, 5-ab), ev); if(z.hp > 0 && ev.some(v => v.t === 'treffer' && v.auf === z.i)){ z.fest = 1; ev.push({t:'sagt', s:`Schilf schlingt sich um ${z.n}!`}); } return ev; }
    if(w < .6){ ev.push({t:'kann', auf:x.i, s:'Netzwurf'}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:'Sichelhieb'}); triff(K, x, zufall(ziele), kraft, ev); return ev;
  }
  if(x.id === 'moder'){ // trinkt zweimal von ihrem eigenen Gebräu
    if(x.hp <= x.max*[.6,.3][x.schluck||0]){ x.schluck = (x.schluck||0)+1; ev.push({t:'kann', auf:x.i, s:'Trank der Muhmen'}); heile(x, 22, ev); return ev; }
    if(Math.random() < .4){ ev.push({t:'kann', auf:x.i, s:'Giftsud'}); ziele.forEach(z => { const n = ev.length; triffAlle(K, x, z, Math.max(1, 4-ab), ev); if(z.hp > 0 && ev.slice(n).some(v => v.t === 'treffer' && v.auf === z.i)) z.gift = 2-ast(K.baum,'wurzel',2); }); return ev; }
    ev.push({t:'kann', auf:x.i, s:'Kellenhieb'}); triff(K, x, zufall(ziele), kraft, ev); return ev;
  }
  if(x.id === 'raune'){ // zweimal zerfließt sie in Trugbilder
    if(x.hp <= x.max*[.7,.35][x.trug||0]){ x.trug = (x.trug||0)+1; ruft(K, 'trug', 2-lebt(K,false).filter(g => g.id === 'trug').length); ev.push({t:'sagt', s:'Raune zerfließt im Nebel. Welche ist die echte?'}); return ev; }
    const w = Math.random(); if(w < .3 && ziele.length > 1){ const z = zufall(ziele); ev.push({t:'kann', auf:x.i, s:'Stimmen'}); triff(K, x, z, Math.max(1, 4-ab), ev); if(z.hp > 0 && ev.some(v => v.t === 'treffer' && v.auf === z.i)){ z.wirr = 1; ev.push({t:'sagt', s:`${z.n} hört Stimmen, die nicht da sind.`}); } return ev; }
    if(w < .55){ ev.push({t:'kann', auf:x.i, s:'Raunen'}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:'Nebelnadel'}); triff(K, x, zufall(ziele), kraft, ev); return ev;
  }
  if(x.id === 'tausend'){ // mit jedem verlorenen Viertel öffnen sich mehr Augen
    const s = blickStufe(x), w = Math.random(); if(s > (x.augen||0)){ x.augen = s; ev.push({t:'sagt', s:['','Neue Augen öffnen sich!','Überall öffnen sich Augen!','ALLE AUGEN SEHEN DICH AN.'][s]}); }
    if(w < .3){ ev.push({t:'kann', auf:x.i, s:'Tausend Blicke'}); for(let i=0;i<2+s;i++){ const z = lebt(K,true).filter(f => !f.unten); if(z.length) triff(K, x, zufall(z), Math.max(1, 5-ab), ev); } return ev; }
    if(w < .55){ ev.push({t:'kann', auf:x.i, s:'Starren'}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6+s-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:'Geweihstoß'}); triff(K, x, zufall(ziele), kraft+s, ev); return ev;
  }
  if(x.id === 'wolf'){ // ab halbem Leben lösen sich einmal zwei Welpen aus ihm
    if(!x.welpen && x.hp <= x.max/2){
      x.welpen = true; ruft(K, 'welpe', 2);
      ev.push({t:'sagt', s:'Sein Schatten reißt auf. Zwei Welpen springen heraus!'}); return ev;
    }
    const w = Math.random();
    if(w < .35){ ev.push({t:'kann', auf:x.i, s:'Schattensprung'}); triff(K, x, schwaechste(ziele, null, 1)[0], kraft+2, ev); return ev; }
    if(w < .6){ ev.push({t:'kann', auf:x.i, s:'Nachtgeheul'}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 7-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:'Biss'}); triff(K, x, zufall(ziele), kraft, ev); return ev;
  }
  if(x.boss){
    const junge = lebt(K,false).filter(g => g !== x), w = Math.random();
    if(w < .2 && junge.some(j => !j.bonus)){ junge.forEach(j => j.bonus = 2); ev.push({t:'kann', auf:x.i, s:'Heulen'}); return ev; }
    if(w < .5){ ev.push({t:'kann', auf:x.i, s:'Schweifwirbel'}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, (x.id === 'wutfuchs' ? 7 : 5)-ab), ev)); return ev; }
    if(x.id === 'wutfuchs'){ // reißt Wunden, wenn der Biss sitzt
      ev.push({t:'kann', auf:x.i, s:'Reißbiss'}); const z = zufall(ziele); triff(K, x, z, kraft, ev); const t = K.u[ev.find(v => v.t === 'treffer' && v.von === x.i)?.auf];
      if(t?.hp > 0 && Math.random() < .7){ t.blut = 3-ast(K.baum,'wurzel',2); ev.push({t:'sagt', s:`${t.n} blutet! Ein Heiltrank stoppt die Wunde.`}); }
      return ev;
    }
    ev.push({t:'kann', auf:x.i, s:'Biss'});
  }
  triff(K, x, zufall(ziele), kraft, ev);
  if(x.id === 'egel' && x.hp && x.hp < x.max && ev.some(v => v.t === 'treffer')) heile(x, 3, ev);
  return ev;
}
// Greift die Hexe ein, verbraucht das nur den Zug des Froschs, der gerade dran ist.
const trankHeilt = (baum, art) => (art === 'gross' ? 30 : 15)+(ast(baum,'quelle',1) ? 5 : 0), mondKraft = (K, art='mond') => (art === 'blut' ? 35+(K.rot ? 10 : 0)+(ast(K.baum,'mond',4) ? 7 : 0) : 20+(ast(K.baum,'mond',4) ? 4 : 0))+K.nord;
// Neben Tränken: der gewählte Hexenskill. Blutmond braucht ein Ziel
const hexenZug = (K, art, ziel) => mitQuappe(K, () => hexenZug1(K, art, ziel));
function hexenZug1(K, art, ziel){
  const V = TRANK[art]?.von, U = K.kunde; if(TRANK[art] && U){ K.kunde = 0; K.kundeN = U; K.nochmal = true; const e = hexenZug(K, art, ziel); K.kundeN = 0; return e; } // Kräuterkunde
  if(V) return V.flatMap(k => hexenZug(K, k, ziel)); // Kombinationstrank: beide Wirkungen in einem Zug
  const ev = [], lang = K.kundeN||0;
  if(art === 'trank' || art === 'gross'){ const f = lebt(K,true).sort((a,b) => a.hp/a.max - b.hp/b.max)[0]; lebt(K,true).forEach(x => x.blut = x.gift = x.blend = 0); heile(f, trankHeilt(K.baum, art)+lang*10, ev); }
  else if(art === 'baer') K.baer = K.runde+3+lang;
  else if(art === 'rinde') K.rinde = K.runde+3+lang;
  else if(art === 'queck') lebt(K,true).forEach(f => f.frei = 0);
  else if(art === 'echo') K.echo = 1;
  else if(art === 'splitt') K.splitt = K.runde+3+lang;
  else if(art === 'nebel') lebt(K,false).forEach(g => { if(!g.boss) g.schlaf = true; });
  else {
    K.ladung = 0; if(art === 'mond') lebt(K,true).forEach(f => f.blend = 0);
    if(art === 'kreis') lebt(K,true).forEach(f => { f.schild = (f.schild||0)+(ast(K.baum,'wurzel',7) ? 8 : 6); ev.push({t:'schild', auf:f.i}); });
    else if(art === 'quell'){ const f = K.u.find(x => x.frosch && !x.hp); lebt(K,true).forEach(x => heile(x, 7, ev)); if(f){ frisch(f); f.hp = 7; ev.push({t:'sagt', s:`Der Regen weckt ${f.n}!`}); } }
    else { const n = mondKraft(K, art); (art === 'blut' ? [ziel?.hp > 0 ? ziel : lebt(K,false)[0]] : lebt(K,false)).forEach(g => { K.breit = art !== 'blut'; triff(K, null, g, n, ev); K.breit = false; }); K.nord = 0; }
    if(art !== 'quell' && ast(K.baum,'quelle',8)) lebt(K,true).forEach(x => heile(x, 2, ev));
  }
  return ev;
}
const frisch = x => { x.frei = 0; x.weicht = x.unten = false; x.ei = x.flug = x.schild = x.blut = x.gift = x.fest = x.wirr = x.taub = x.flink = x.gold = x.halt = x.blend = x.stich = 0; };
function belebe(K, ganz){
  K.u.filter(x => x.frosch).forEach(x => { x.hp = ganz ? x.max : Math.ceil(x.max/2); frisch(x); });
  K.reihe = []; K.baer = K.rinde = 0; K.fell = 0; K.schutz = false; K.chor = 0; K.wache = null; K.irrweg = 0; K.echo = K.splitt = K.warn = K.stuetz = K.gestank = K.kunde = 0; K.fass = null;
}

/* ---------- Wegekarte ---------- */
function karteNeu(){
  const misch = a => a.map(x => [Math.random(),x]).sort((a,b) => a[0]-b[0]).map(x => x[1]);
  const drei = () => misch(['kampf','wiese','truhe','frosch']).slice(0,3);
  return [misch(['kampf',zufall(['kampf','wiese'])]), drei(), misch(['kampf',zufall(['kampf','wiese'])]), drei(), misch(['haendler',zufall(['truhe','kampf'])]), ['boss']];
}
function karteFinster(){
  const misch = a => a.map(x => [Math.random(),x]).sort((a,b) => a[0]-b[0]).map(x => x[1]), drei = () => misch(['kampf','wiese','truhe','frosch']).slice(0,3);
  return [misch(['kampf',zufall(['kampf','wiese'])]), drei(), ['kampf','kampf'], misch(['rast',zufall(['truhe','frosch'])]), drei(), ['kampf','kampf'], misch(['haendler',zufall(['truhe','kampf'])]), drei(), misch(['rast','kampf']), ['boss']];
}
const SPALT = .22, FRIEDLICH = ['wiese','truhe','frosch','rast','haendler']; // nach so einem Feld kann sich der Spalt zum Schattenwolf öffnen
const gruppeFinster = ebene => gruppe(ebene < 3 ? 1 : 3);
const karteBau = () => [['kampf','kampf'], ['kampf','truhe','rast'].sort(() => Math.random()-.5), ['kampf',zufall(['truhe','rast'])], ['boss']];
const gruppeBau = ebene => zufall(ebene < 1 ? [['regenwurm','regenwurm','regenwurm'],['regenwurm','schatten']] : [['schatten','regenwurm','regenwurm'],['schatten','schatten']]);
const lage = (n,i) => n === 1 ? .5 : i/(n-1);
const verbunden = (K,e,i,j) => K[e+1].length === 1 || Math.abs(lage(K[e].length,i) - lage(K[e+1].length,j)) <= .5;
const gruppe = ebene => zufall(ebene === 0 ? [['moskito','moskito'],['moskito','schnecke']]
  : ebene < 3 ? [['moskito','spinne','schnecke'],['spinne','spinne'],['moskito','moskito','spinne']]
  : [['schatten','moskito','spinne'],['schatten','schatten'],['schatten','schnecke','moskito']]);

/* ---------- Zeichen in der Wiese ---------- */
// Alchemistisches Salz in einem Zug: ein voller Kreis und danach gerade hindurch auf die andere Seite
function salzZeichen(p){
  if(p.length < 14) return false; const xs = p.map(q => q.x), ys = p.map(q => q.y), gr = Math.max(Math.max(...xs)-Math.min(...xs), Math.max(...ys)-Math.min(...ys));
  for(let j = Math.floor(p.length*.4); j < p.length-2; j++){
    const a = p[j], e = p.at(-1), weit = Math.hypot(e.x-a.x, e.y-a.y); if(Math.hypot(a.x-p[0].x, a.y-p[0].y) > gr*.28 || weit < gr*.65 || Math.abs(e.y-a.y) > Math.abs(e.x-a.x)*.7) continue;
    const rest = p.slice(j); let len = 0; for(let i=1;i<rest.length;i++) len += Math.hypot(rest[i].x-rest[i-1].x, rest[i].y-rest[i-1].y);
    if(weit/len > .88 && zeichen1(p.slice(0,j+1)) === 'kreis') return true;
  }
  return false;
}
const zeichen = p => salzZeichen(p) ? 'salz' : zeichen1(p);
function zeichen1(p){
  let len = 0; for(let i=1;i<p.length;i++) len += Math.hypot(p[i].x-p[i-1].x, p[i].y-p[i-1].y);
  const xs = p.map(q=>q.x), ys = p.map(q=>q.y);
  const gr = Math.max(Math.max(...xs)-Math.min(...xs), Math.max(...ys)-Math.min(...ys));
  if(p.length < 8 || gr < 90) return null;
  if(Math.hypot(p[0].x-p.at(-1).x, p[0].y-p.at(-1).y) > gr*.35) return null;
  const N = 60, r = [p[0]]; let rest = len/N, a = p[0];
  for(let i=1;i<p.length;){
    const d = Math.hypot(p[i].x-a.x, p[i].y-a.y);
    if(d < rest){ rest -= d; a = p[i++]; }
    else { a = {x:a.x+(p[i].x-a.x)*rest/d, y:a.y+(p[i].y-a.y)*rest/d}; r.push(a); rest = len/N; if(r.length > N) break; }
  }
  const mx = r.reduce((s,q)=>s+q.x,0)/r.length, my = r.reduce((s,q)=>s+q.y,0)/r.length;
  const rad = r.map(q => Math.hypot(q.x-mx,q.y-my)), m = rad.reduce((s,x)=>s+x)/rad.length;
  const streu = Math.sqrt(rad.reduce((s,x)=>s+(x-m)**2,0)/rad.length)/m;
  let dreh = 0;
  for(let i=2;i<r.length;i++){
    const w = Math.atan2(r[i].y-r[i-1].y,r[i].x-r[i-1].x) - Math.atan2(r[i-1].y-r[i-2].y,r[i-1].x-r[i-2].x);
    dreh += Math.atan2(Math.sin(w),Math.cos(w));
  }
  dreh = Math.abs(dreh)/Math.PI;
  if(streu < .2 && dreh > 1.4) return 'kreis';
  if(streu >= .2 && dreh > 2.7 && dreh < 4.8) return 'stern'; // Fünfstern in einem Zug dreht sich zweimal
  return null;
}

/* ---------- Nebelmoor ---------- */
// Je mehr Macht die Muhmen durch deinen Handel haben, desto weiter kippt das Moor: Stufe 0 bis 4
const WAHN = [2,5,9,14], wahnStufe = macht => WAHN.filter(w => macht >= w).length;
function karteMoor(nacht){
  const misch = a => a.sort(() => Math.random()-.5), licht = nacht ? ['irrlicht'] : ['rast'];
  return [misch(['kampf',zufall(['kampf','truhe'])]), misch(['kampf','truhe','frosch',...licht]).slice(0,3), ['muhmen'], misch(['kampf','kampf','frosch',...licht]).slice(0,3), misch(['kampf',zufall(['truhe','rast'])]), ['boss']];
}
// Während des Rituals: drei Stützpunkte mit je einer Muhme, danach das Portal
const STUETZ = [{n:'Schilfkreis', boss:'binse', wer:['egel','binse','egel'], ruf:'Muhme Binse wetzt ihre Sichel.'}, {n:'Versunkene Küche', boss:'moder', wer:['geist','moder','geist'], ruf:'Muhme Moder rührt in einem Kessel, der größer ist als sie.'}, {n:'Hügel der Stimmen', boss:'raune', wer:['raune'], ruf:'Muhme Raune steht ganz oben. Und unten. Und hinter dir.'}];
const kartePortal = () => [['kampf','kampf'], ['rast'], ['boss']];
const gruppeMoor = (ebene, nacht) => zufall(ebene < 2 ? nacht ? [['egel','moorschatten'],['irrlicht','egel'],['geist','egel']] : [['egel','egel'],['raub','egel'],['geist','egel']]
  : nacht ? [['moorschatten','moorschatten'],['irrlicht','irrlicht','egel'],['geist','moorschatten']] : [['raub','raub'],['geist','raub'],['egel','egel','raub']]);
// Tiefes Nebelmoor: neun Etappen, am Ende der Storch. Baumkrone: fünf Etappen über der Finsternis; ist die Schwester erlöst, wartet oben nur noch die Schatzkammer
function karteTiefmoor(nacht){
  const misch = a => [...a].sort(() => Math.random()-.5), licht = nacht ? 'irrlicht' : 'rast';
  return [misch(['kampf','kampf']), misch(['kampf','truhe','frosch']), misch(['kampf',licht]), misch(['kampf','kampf','truhe']), ['rast'], misch(['kampf','frosch',licht]), misch(['kampf','kampf']), misch(['rast','truhe']), ['boss']];
}
const gruppeTiefmoor = ebene => zufall(ebene < 3 ? [['fmaus','fmaus','egel'],['raub','fmaus'],['geist','egel'],['moorschatten','fmaus']] : [['moorschatten','moorschatten'],['fmaus','fmaus','fmaus'],['raub','geist'],['geist','moorschatten','fmaus']]);
const karteKrone = frei => [['kampf','kampf'], ['truhe','kampf'].sort(() => Math.random()-.5), ['kampf','kampf'], ['rast'], [frei ? 'schatz' : 'boss']];
const gruppeKrone = ebene => zufall(ebene < 1 ? [['milbe','milbe','milbe'],['wespe','milbe']] : ebene < 2 ? [['wespe','wanze'],['milbe','wanze','milbe']] : [['wespe','wanze','wespe'],['wanze','wanze'],['wespe','milbe','wespe']]);
/* ---------- Der verborgene Fluss ---------- */
const karteFluss = () => [['kampf','truhe'].sort(() => Math.random()-.5), ['retten'], ['kampf','rast'].sort(() => Math.random()-.5), ['retten'], ['boss']];
const gruppeFluss = ebene => zufall(ebene < 2 ? [['stichling','stichling','stichling'],['stichling','blindfisch']] : [['aal','blindfisch'],['stichling','aal','stichling'],['blindfisch','stichling','blindfisch']]);
const HALLE = [['stichling','rwels','stichling'], ['raal'], ['aal','uralt','aal']];
const FLUSSNOTIZ = 9, FLUSSPECH = 3, SICHTUNGEN = 7, WACHSTAGE = 3; // ab dieser Notiz, spätestens beim vierten Mal; so oft sieht man ihn, so viele Spieltage wächst er
// Die Durchgestrichenen. q: was an ihnen anders ist, nr: ihr Schild
const VERLOREN = [
  {q:'blatt', nr:3, t:'Aus ihrem Kopf wächst ein Keim. Sie hält ihn immer in die Richtung, in der oben die Sonne steht.'},
  {q:'augen', nr:12, t:'Im Bericht waren es noch vier Augen. Das fünfte hat dich nicht mehr losgelassen.'},
  {q:'glut', nr:20, t:'Auf ihrem Kopf brennt eine kleine Flamme, sogar unter Wasser. Die anderen wärmen sich an ihr.'},
  {q:'ton', nr:31, t:'Sie singt noch immer. Hier unten hält sich niemand mehr die Ohren zu.'},
  {q:'stern', nr:8, t:'In ihrer Haut ist Nacht. Sie hat den Himmel nie gesehen und trägt ihn trotzdem bei sich.'},
  {q:'moos', nr:17, t:'Auf ihr wächst ein Garten. Winzige Schnecken wohnen darin und zahlen keine Miete.'},
  {q:'blase', nr:26, t:'Sie lebt in ihrer eigenen Blase und winkt heraus.'},
  {q:'doppel', nr:22, t:'Zwei Schwänze, zwei Meinungen. Meistens schwimmt sie im Kreis.'},
  {q:'horn', nr:35, t:'Mit ihrem Horn hat sie ein Loch in die Käfigtür gebohrt. Für alle anderen.'},
  {q:'schatten', nr:38, t:'Ihr Schatten schwimmt ein kleines Stück hinter ihr her. Er ist ein bisschen zu langsam.'}
];
// Seine Hütte: Stufen und Einrichtung. b: Bretter, s: Staub, z: Zutaten; ohne Preis ist es ein Andenken
const HUTTE = [null, {n:'Strohlager', b:10}, {n:'Holzhütte', b:25, z:{harz:5}}, {n:'Gemütliche Höhle', b:50, s:500, z:{leuchtmoos:6}}];
const MOEBELPLATZ = {bett:'Bett', boden:'Boden', wand:'Wand', decke:'Decke', ding:'Lieblingsding'};
const MOEBELWARE = {
  nest:{p:'bett', n:'Moosnest', b:2}, haengebett:{p:'bett', n:'Hängebett', b:4}, teppich:{p:'boden', n:'Flickenteppich', b:3}, moosteppich:{p:'boden', n:'Moosteppich', b:2, z:{leuchtmoos:2}},
  schild:{p:'wand', n:'Sein altes Schild'}, bild:{p:'wand', n:'Bild von euch beiden'}, muschelvorhang:{p:'wand', n:'Muschelvorhang', b:2, z:{perle:1}},
  gluehlampe:{p:'decke', n:'Glühwürmchenlampe', b:3}, mobile:{p:'decke', n:'Mondmobile', b:3}, schloss:{p:'ding', n:'Offenes Käfigschloss'}, napf:{p:'ding', n:'Futternapf', b:1}, ball:{p:'ding', n:'Lieblingsball', b:1}
};
/* ---------- Schieberätsel ---------- drei Spalten, vier Reihen, 0 ist die Lücke. Gelöst: 1 bis 11, dann die Lücke unten rechts */
const PB = 3, PH = 4, PFERTIG = [...Array(PB*PH-1).keys()].map(i => i+1).concat(0);
const pNachbarn = l => [[l%PB > 0, l-1], [l%PB < PB-1, l+1], [l >= PB, l-PB], [l < PB*(PH-1), l+PB]].filter(([da]) => da).map(([,n]) => n);
const pGeloest = P => P.every((x,i) => x === PFERTIG[i]);
const pSchieb = (P, i) => { const l = P.indexOf(0); if(!pNachbarn(l).includes(i)) return null; const n = [...P]; n[l] = n[i]; n[i] = 0; return n; };
function pMischen(){ let P = PFERTIG, vor = -1; for(let k=0;k<160;k++){ const l = P.indexOf(0), i = zufall(pNachbarn(l).filter(n => n !== vor)); P = pSchieb(P, i); vor = l; } return pGeloest(P) ? pMischen() : P; }
const pGueltig = P => { if(!Array.isArray(P) || P.length !== PB*PH || [...P].sort((a,b) => a-b).some((x,i) => x !== i)) return false; const z = P.filter(Boolean); let u = 0; z.forEach((a,i) => z.slice(i+1).forEach(b => u += a > b)); return u%2 === 0; }; // bei drei Spalten entscheidet allein die Zahl der Verdrehungen, ob es lösbar ist
// Das Wiesel weiß den nächsten Zug: gewichtete Bestensuche, nicht der kürzeste Weg, aber immer einer
function pHilfe(P){
  const h = Q => Q.reduce((s,x,i) => x ? s+Math.abs((x-1)%PB-i%PB)+Math.abs(Math.floor((x-1)/PB)-Math.floor(i/PB)) : s, 0), eimer = [], weg = new Map([[P.join(), null]]), rein = (Q, g) => (eimer[g+h(Q)*4] ??= []).push([Q,g]); rein(P,0);
  for(let f=0;f<eimer.length;f++) while(eimer[f]?.length){ const [Q,g] = eimer[f].pop();
    if(pGeloest(Q)){ let k = Q.join(), erst = null; while(weg.get(k)){ erst = weg.get(k)[1]; k = weg.get(k)[0]; } return erst; }
    for(const i of pNachbarn(Q.indexOf(0))){ const N = pSchieb(Q,i), k = N.join(); if(!weg.has(k)){ weg.set(k, [Q.join(), i]); rein(N,g+1); if(g+1+h(N)*4 < f) f = g+h(N)*4; } } }
  return null;
}
// Was der Elster gestohlen wurde: Ansehen, ab dem jeder Teil beginnt
const FALLRUF = [10,25,40,60,80];
// Ein Irrlicht meint es nicht immer gut
const irrlichtFolge = () => { const w = Math.random(); return w < .35 ? 'weg' : w < .6 ? 'schatz' : 'falle'; };
// Was die Muhmen anbieten. macht: was sie heimlich davon haben
const HANDEL = {
  tausch:  {wer:0, macht:0, gib:'4 deiner häufigsten Zutaten', nimm:'2 seltene Zutaten'},
  moor:    {wer:0, macht:1, gib:'2 Schattenfäden', nimm:'3 Felder Moor'},
  rezept:  {wer:1, macht:2, gib:'einen Hauch Froschmagie (jeder Frosch verliert für diesen Ausflug 10 Leben)', nimm:'ein unbekanntes Rezept'},
  traenke: {wer:1, macht:1, gib:'einen Tropfen Altarwasser', nimm:'zwei starke Tränke'},
  blick:   {wer:2, macht:1, gib:'einen Tropfen Altarwasser', nimm:'klare Sicht durch den ganzen Nebel'},
  kraft:   {wer:2, macht:2, gib:'einen Hauch Froschmagie (jeder Frosch verliert für diesen Ausflug 10 Leben)', nimm:'einen Magiekristall'}
};

/* ---------- Zutaten und Tränke ---------- */
const ZUTAT = { // schritt: Handgriff beim Brauen
  kraut:  {n:'Mondkraut', wo:'Wiese und Unkraut', schritt:'kraut'},
  pilz:   {n:'Waldpilze', eins:'Waldpilz', wo:'Wiese und Unkraut', schritt:'pilz'},
  sonne:  {n:'Sonnenkraut', wo:'Wiese in der Rieseneiche, nur am Tag', schritt:'kraut', p:24},
  tau:    {n:'Nachttau', wo:'Wiese in der Rieseneiche, nur in der Nacht', schritt:'tropf', p:30},
  wermut: {n:'Wermut', wo:'Unkraut', schritt:'kraut', p:24},
  harz:   {n:'Harz', wo:'Baumstümpfe', schritt:'schmelz', p:24},
  beere:  {n:'Dornbeeren', eins:'Dornbeere', wo:'Dornenbüsche', schritt:'moerser', p:24},
  salz:   {n:'Steinsalz', wo:'alte Steine', schritt:'moerser', p:24},
  quell:  {n:'Quellwasser', wo:'verwunschene Quellen', schritt:'tropf', p:45, stufe:2},
  faden:  {n:'Schattenfäden', eins:'Schattenfaden', wo:'Schattenwesen', p:45, stufe:2},
  farn:   {n:'Farnblüten', eins:'Farnblüte', wo:'nachts auf der Wiese, sehr selten', schritt:'kraut'},
  splitter:   {n:'Kristallsplitter', wo:'Kristallhöhle: Geoden, Gleise und Wände', schritt:'moerser', tief:1},
  leuchtmoos: {n:'Leuchtmoos', wo:'Kristallhöhle: Wände und Fledermäuse', schritt:'kraut', tief:1},
  perle:      {n:'Höhlenperlen', eins:'Höhlenperle', wo:'Kristallhöhle, selten', schritt:'tropf', tief:1}
};
// z: Zutaten, p: Preis des Rezepts, ruf: ab diesem Ansehen verkauft es die Elster, kampf: im Kampf einsetzbar
const TRANK = {
  trank:   {n:'Heiltrank', z:{kraut:4,pilz:2}, kampf:1, farbe:'#e86a7c', txt:'+15 Leben für den schwächsten Frosch. Weckt am Altar alle erschöpften Frösche.'},
  gross:   {n:'Großer Heiltrank', z:{kraut:4,sonne:2,quell:1}, kampf:1, farbe:'#ff8fa8', p:220, stufe:2, ruf:15, txt:'+30 Leben für den schwächsten Frosch.'},
  baer:    {n:'Bärentrank', z:{beere:3,harz:2,pilz:2}, kampf:1, farbe:'#b5703f', p:140, ruf:0, txt:'Dein Team macht 3 Runden lang 2 Schaden mehr.'},
  rinde:   {n:'Rindentrank', z:{harz:3,salz:2,kraut:2}, kampf:1, farbe:'#9a7a52', p:140, ruf:0, txt:'Dein Team nimmt 3 Runden lang 2 Schaden weniger.'},
  queck:   {n:'Quecktrank', z:{tau:3,beere:2,quell:1}, kampf:1, farbe:'#a9e4ee', p:300, stufe:2, ruf:35, txt:'Alle Fähigkeiten sind sofort wieder bereit.'},
  nebel:   {n:'Nebeltrank', z:{tau:2,wermut:3,faden:1}, kampf:1, farbe:'#b9b4cf', p:320, stufe:2, ruf:35, txt:'Alle Gegner setzen einmal aus. Wirkt nicht auf Bosse.'},
  locke:   {n:'Lockelixier', z:{sonne:2,beere:2,wermut:1}, farbe:'#f2a65a', p:160, ruf:0, txt:'Der nächste Köder ist sofort fertig und lockt doppelt so oft Seltenes an.'},
  ernte:   {n:'Erntetrank', z:{sonne:3,salz:1,kraut:2}, farbe:'#c9d65a', p:150, ruf:0, txt:'Die nächste Wiese bringt doppelte Beute.'},
  daemmer: {n:'Dämmertrank', z:{tau:2,sonne:2,faden:1}, farbe:'#8d62c9', p:240, stufe:2, ruf:15, txt:'Aus Tag wird sofort Nacht, aus Nacht ein neuer Morgen.'},
  glueck:  {n:'Glückstrank', z:{farn:1,quell:2,faden:2}, farbe:'#ffd36a', p:450, stufe:3, ruf:60, txt:'Der nächste Dungeonboss lässt sicher einen Magiekristall da.'},
  // Vogelfutter fürs Vogelhaus. futter: diese Art Ware bringt die Elster am nächsten Tag vor allem mit
  koerner: {n:'Körnermischung', z:{sonne:3,pilz:2}, futter:'deko', farbe:'#e2b75e', p:90, ruf:-20, txt:'Am nächsten Tag bringt die Elster mehr Deko mit.'},
  beeren:  {n:'Beerenknödel', z:{beere:3,harz:1}, futter:'zutat', farbe:'#8f3a6a', p:90, ruf:-20, txt:'Am nächsten Tag bringt die Elster mehr Zutaten mit.'},
  wurzel:  {n:'Wurzelfutter', z:{wermut:3,salz:1}, futter:'boden', farbe:'#8d6a3f', p:110, ruf:0, txt:'Am nächsten Tag bringt die Elster mehr Böden für Habitate mit.'},
  krokant: {n:'Käferkrokant', z:{harz:2,pilz:3}, futter:'koeder', farbe:'#4a9aa6', p:110, ruf:0, txt:'Am nächsten Tag bringt die Elster mehr Köder mit.'},
  tinte:   {n:'Tintenkuchen', z:{tau:2,beere:2}, futter:'rezept', farbe:'#4a4f8f', p:180, stufe:2, ruf:10, txt:'Am nächsten Tag bringt die Elster mehr Rezepte mit.'},
  glitzer: {n:'Glitzerfutter', z:{faden:2,quell:1}, futter:'glitzer', farbe:'#d6c7f5', p:260, stufe:2, ruf:25, txt:'Am nächsten Tag ist alles im Angebot eine Stufe seltener.'},
  honig:   {n:'Honigküchlein', z:{sonne:2,quell:1}, futter:'honig', farbe:'#f2b04a', p:120, ruf:-100, txt:'Hebt dein Ansehen um 8. Am nächsten Tag kommt die Elster sicher und ist friedlich.'},
  echo:    {n:'Echotrank', z:{leuchtmoos:2,tau:2,faden:1}, kampf:1, farbe:'#8fe8ff', p:360, stufe:2, ruf:30, tief:1, txt:'Die nächste Fähigkeit wirkt zweimal.'},
  splitt:  {n:'Splittertrank', z:{splitter:3,salz:2,harz:1}, kampf:1, farbe:'#9f8af0', p:260, ruf:10, tief:1, txt:'4 Runden lang verletzen sich alle Angreifer um 4.'},
  leucht:  {n:'Leuchttrank', z:{leuchtmoos:3,perle:1,sonne:2}, farbe:'#8dffc0', p:420, stufe:2, ruf:40, tief:1, txt:'Beim nächsten Gelege ist die Chance auf Überraschungen dreimal so hoch.'},
  // Kombinationstränke aus dem Kristallkessel: zwei fertige Tränke, beide Wirkungen in einem Zug
  moospanzer: {n:'Moospanzer', z:{}, von:['trank','rinde'], kampf:1, farbe:'#7fae58', txt:'+15 Leben für den schwächsten Frosch, und 3 Runden lang nimmt dein Team 2 Schaden weniger.'},
  baerenwut:  {n:'Bärenwut', z:{}, von:['baer','queck'], kampf:1, farbe:'#d2603a', txt:'3 Runden lang macht dein Team 2 Schaden mehr, und alle Fähigkeiten sind sofort bereit.'},
  goldernte:  {n:'Goldene Ernte', z:{}, von:['ernte','glueck'], farbe:'#ffc23a', txt:'Die nächste Wiese bringt doppelte Beute, und der nächste Dungeonboss lässt sicher einen Magiekristall da.'}
};
const REZEPT = Object.keys(TRANK).filter(k => !TRANK[k].von);
// Kessel: n Tränke auf einmal; der letzte mischt auch fertige Tränke
const KESSEL = [null, {n:'Alter Kessel', kann:1}, {n:'Kupferkessel', kann:3, s:600, z:{harz:6,salz:6,quell:2}, t:'Braut bis zu 3 gleiche Tränke auf einmal.'}, {n:'Kristallkessel', kann:5, s:2000, z:{splitter:12,leuchtmoos:8,perle:3}, t:'Braut bis zu 5 gleiche Tränke auf einmal und verbindet zwei fertige Tränke zu einem.'}];
// Rezepte und Zutaten sind ganz normale Waren der Elster
for(const k in TRANK) if(TRANK[k].p) WARE['r_'+k] = {tief:TRANK[k].tief, n:'Rezept: '+TRANK[k].n, p:TRANK[k].p, art:'rezept', stufe:TRANK[k].stufe, rezept:k, txt:TRANK[k].txt};
for(const k in ZUTAT) if(ZUTAT[k].p) WARE['z_'+k] = {n:'3 × '+ZUTAT[k].n, p:ZUTAT[k].p, art:'zutat', stufe:ZUTAT[k].stufe, zutat:k, txt:'Zum Brauen im Kessel.'};
const PACKT = 3, packt = baum => PACKT+ast(baum,'quelle',7); // so viele Tränke passen in die Tasche
// Ausprobieren: Es zählt nur, welche Zutaten zusammenkommen. treffer: so viele davon gehören zu einem noch unbekannten Rezept.
function mische(sorten, bekannt){
  let treffer = 0;
  for(const k of REZEPT){ const z = Object.keys(TRANK[k].z), g = sorten.filter(x => z.includes(x)).length;
    if(g === z.length && g === sorten.length) return {rezept:k, neu:!bekannt.includes(k), treffer:g};
    if(!bekannt.includes(k)) treffer = Math.max(treffer, g); }
  return {rezept:null, treffer};
}

/* ---------- Teich ---------- */
const felder = (grid,h) => grid.filter(x => x === h).length;
const platz = (grid,frogs,h) => Math.floor(felder(grid,h)/FELDER) - frogs.filter(f => FROSCH[f].h === h).length;
const lockt = (id,put) => FROSCH[id].sel !== 'selten' || id === 'rusalka' && ['seerose','laterne'].every(d => put.some(x => x.id === d));

/* ---------- Köder ---------- */
const SICHER = 10; // spätestens beim zehnten Köder kommt eine seltene Art, sofern Platz ist
function anbiss(k, grid, frogs, pech, faktor=1){
  const W = WARE[k], da = Object.keys(FROSCH).filter(id => (W.h === 'k' ? HOEHLENART.includes(id) || TIEFENART.includes(id) : !FROSCH[id].nur && (!W.h || FROSCH[id].h === W.h)) && (frogs.includes(id) || platz(grid,frogs,FROSCH[id].h) > 0));
  if(W.h === 'k'){ const n = da.filter(id => HOEHLENART.includes(id)), t = da.filter(id => TIEFENART.includes(id)); return {id:!n.length ? null : zufall(t.length && Math.random() < W.r*faktor ? t : n), pech}; } // zählt nicht zum Pechschutz der seltenen Waldfrösche
  const selten = W.r ? da.filter(id => FROSCH[id].sel === 'selten') : [], normal = da.filter(id => FROSCH[id].sel !== 'selten');
  if(selten.length && (pech >= SICHER-1 || Math.random() < W.r*faktor)) return {id:zufall(selten), pech:0};
  if(!normal.length) return {id:null, pech}; // der Lebensraum ist verschwunden, während der Köder stand
  return {id:zufall(normal), pech:selten.length ? pech+1 : pech};
}

/* ---------- Tag und Nacht ---------- */
const SPIELTAG = 18e5; // 15 Minuten Tag, 15 Minuten Nacht, läuft nach der Geräteuhr und darum auch bei geschlossenem Spiel weiter
const uhr = t => ({tag:Math.floor(t/SPIELTAG), p:t%SPIELTAG/SPIELTAG}); // p unter 0,5 ist Tag
// Jede 13. Nacht ist Blutmond, jede dritte sternklar. Fällt beides zusammen, gewinnt der Blutmond
const blutTag = tag => tag%13 === 12, klarTag = tag => tag%3 === 1 && !blutTag(tag);
const HALB = SPIELTAG/2, BLUTWUCHS = 1.8;
const blutHalb = h => h%2 === 1 && blutTag((h-1)/2); // halbe Tage zählen: gerade ist Tag, ungerade Nacht
// Wann ist eine Pflanze reif, die bei t0 gesetzt wurde und so viele Spieltage braucht?
function reifeZeit(t0, tage, blut){
  let t = t0, rest = tage*SPIELTAG;
  for(;;){ const h = Math.floor(t/HALB), bis = (h+1)*HALB, v = blut && blutHalb(h) ? BLUTWUCHS : 1; if((bis-t)*v >= rest) return t+rest/v; rest -= (bis-t)*v; t = bis; }
}
function blutZwischen(a, b){ for(let h = Math.floor(a/HALB); h*HALB < b; h++) if(blutHalb(h)) return true; return false; }
// Beet: {a, b, t, n}. b fehlt bei einem einzelnen Kraut, n ist der Zeitpunkt des Gießens und spart einen Spieltag
function beetStand(B, blut){
  const art = B.b && kreuzung(B.a, B.b), tage = art ? 3 : 2, reif = B.n ? Math.max(B.n, reifeZeit(B.t, tage-1, blut)) : reifeZeit(B.t, tage, blut);
  return {reif, art:art && blut && blutZwischen(B.t, reif) ? art+'r' : art, n:art ? 1 : B.b ? 6 : 3};
}
// 0 heller Tag bis 1 tiefe Nacht, dazwischen je zwei Minuten Dämmerung
const dunkelheit = p => Math.min(1, Math.max(0, .5 - Math.sin(p*Math.PI*2)/(2*Math.sin(Math.PI*2/30))));

/* ---------- Elster: Ansehen, Angebot und Handel ---------- */
const GRUND = ['w','f','fliege'], ANGEBOT = 5, GEFUTTERT = 3; // Grundsortiment ist immer da, dazu kommen fünf wechselnde Waren
const WECHSELND = Object.keys(WARE).filter(k => WARE[k].p && !GRUND.includes(k) && k !== 'trank' && !WARE[k].wn), DEKOWARE = WECHSELND.filter(k => WARE[k].art === 'deko');
const rufPlus = (ruf, n) => Math.max(-100, Math.min(100, ruf+n));
const RUFSTUFE = ruf => ruf <= -50 ? 'verärgert' : ruf < 0 ? 'misstrauisch' : ruf === 0 ? 'neutral' : ruf < 50 ? 'freundlich' : 'vertraut';
// Je höher das Ansehen, desto öfter Stufe 2 und 3
function stufeWuerfeln(ruf){ const s = ruf/100, drei = Math.max(0, .06+.14*s), zwei = .25+.2*s, w = Math.random(); return w < drei ? 3 : w < drei+zwei ? 2 : 1; }
function ausStufe(liste, stufe){ for(let n = stufe; n > 0; n--){ const da = liste.filter(k => (WARE[k].stufe || 1) === n); if(da.length) return zufall(da); } return zufall(liste); }
function elsterTag(tag, ruf, offen, futter){ // offen: Waren, für die genug Arten erforscht sind; futter: was gestern im Vogelhaus lag
  const w = Math.random(), art = ruf < 0 && futter !== 'honig' ? w < .1 ? 'rot' : w < .2 ? 'weg' : '' : '', ware = [];
  const stufe = () => Math.min(3, stufeWuerfeln(ruf)+(futter === 'glitzer' ? 1 : 0));
  const dazu = (liste, mal) => { const rest = liste.filter(k => !ware.some(x => x.k === k)); if(!rest.length) return false; const k = ausStufe(rest, stufe()); return ware.push({k, n:({boden:4, koeder:2, zutat:2}[WARE[k].art] || 1)*(mal && WARE[k].art === 'boden' ? 2 : 1)}); };
  while(ware.length < GEFUTTERT && dazu(offen.filter(k => WARE[k].art === futter), true));
  while(ware.length < ANGEBOT && dazu(offen));
  const geschenk = ruf > 0 && Math.random() < .1 ? Math.random() < .1 ? 'knochen' : ausStufe(DEKOWARE, stufe()) : null;
  return {tag, art, ware, geschenk, trink:0};
}
const AERGER = [-10,-4,-1]; // nach dem dritten, zweiten, ersten Gebot unter dem Mindestpreis
function biete(h, preis, gebot, trink=0){ // h: {rest, min}; trink: heute schon durch Trinkgeld verdientes Ansehen
  if(gebot >= preis) return {ok:true, laune:gebot > preis ? 'trinkgeld' : 'fair', ruf:gebot > preis ? Math.min(10-trink, Math.max(1, Math.floor((gebot-preis)/5))) : 0};
  if(h.rest <= 0) return {ok:false, laune:'stur', gegen:preis, ruf:0};
  if(gebot >= h.min) return {ok:true, laune:'handel', ruf:-2};
  h.rest--;
  return {ok:false, laune:h.rest ? 'gegen' : 'stur', gegen:h.rest ? h.min : preis, ruf:AERGER[h.rest]};
}
if(typeof module !== 'undefined') module.exports = {karteFluss,gruppeFluss,HALLE,VERLOREN,HUTTE,MOEBELWARE,MOEBELPLATZ,gebannt,mitGast,ERLEBEN,SICHTUNGEN,FIGUR,FIGURMAL,KLOTZGLUECK,KLOTZPECH,MOORART,karteTiefmoor,gruppeTiefmoor,karteKrone,gruppeKrone,PFERTIG,pNachbarn,pGeloest,pSchieb,pMischen,pGueltig,pHilfe,FALLRUF,NACH,packt,BECKEN,EIPREIS,BEETKRAUT,PFLANZE,kreuzung,KATEGORIE,istDezember,adventKerzen,TIER,tierFund,TIERKLEID,TIERPLATZ,STERNBILD,LINIE,blutTag,klarTag,reifeZeit,blutZwischen,beetStand,HOEHLENART,TIEFENART,FUND,fundArt,losen,sucheSeite,seiteOffen,SEITEN,tiefNeu,zone,gruppeTief,tiefBoss,REZEPT,KESSEL,HOEHLENKOEDER,EINSTIEG,TORPLATZ,eigeneSterne,BAUM,SKILL,ast,trankHeilt,mondKraft,STUETZ,kartePortal,blickStufe,HOEHEN,hoehenStufe,stumpfBeute,karteFinster,gruppeFinster,SPALT,FRIEDLICH,FINSTER,PAAR,paarVon,ZUCHT,zuchtKosten,schwellen,GLITZER,HEFTEN,kannText,HOCH,karteMoor,gruppeMoor,wahnStufe,WAHN,HANDEL,irrlichtFolge,ZUTAT,TRANK,PACKT,mische,wildNeu,wildStreu,wildEreignis,gruppeWild,WILDWUCHS,SPIELTAG,uhr,dunkelheit,GRUND,WECHSELND,DEKOWARE,elsterTag,rufPlus,spalte,zeile,feldNr,links,verwildert,gewuerfelt,HINDERNIS,karteBau,gruppeBau,FROSCH,GEGNER,WARE,KLEID,VOLL,STERNE,AUSBAU,ZEICHENPREIS,sterne,werte,ausbeute,ruhezeit,kampfNeu,naechster,froschZug,gegnerZug,hexenZug,belebe,zielOk,lebt,ende,karteNeu,verbunden,gruppe,zeichen,platz,lockt,biete,anbiss};
