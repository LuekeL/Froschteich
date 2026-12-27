/* Automatisch aus regeln.js gebaut (sprache/baue.js). Nicht von Hand ändern. */
// Spielregeln ohne Oberfläche, damit sie sich einzeln testen lassen.
// a ist die Grundfähigkeit (as: verstärkt), b die zweite aus dem Altarritual. eig ist die Eigenart ab 5 Sternen, eig6 in der Meisterklasse.
const FROSCH = {
  teich:   {n:"Pond Frog", h:'w', l:25, k:5, t:6, sel:"common", a:"Pond Chorus", at:"Team +2 strength until the end of the next round", as:"Team +3 strength until the end of the next round", b:"Lullaby", bt:"One enemy skips a turn, bosses are immune", kontrolle:1,
    mut:"A glowing bud blooms on its back.", art:"curious", eig:"Finds 6 extra magic dust after every fourth win", eig6:"Finds 6 extra magic dust after every second win", txt:"In nature, a cross between the Marsh Frog and the Pool Frog.", txt2:"It likes sunny spots and plenty of plants along the bank.", spur:"Its bud only opens when the wind comes from the mist.", wo:"Your very first frog, found while gathering herbs."},
  laub:    {n:"Tree Frog", h:'f', l:20, k:6, t:9, sel:"common", a:"Leaf Leap", at:"Attacks and dodges the next attack", as:"Attacks with +3 damage and dodges the next attack", b:"Whirling Leaves", bt:"Hits all enemies with 1 less damage",
    mut:"A leaf grows out of its head and shimmers in the dark.", art:"fidgety", eig:"Has a 15% chance to dodge on its own", eig6:"Has a 30% chance to dodge on its own", txt:"Sticky pads on its fingers and toes let it climb even glass.", txt2:"It is tiny, yet it has one of the loudest voices of all our native frogs.", spur:"At night its leaf always points the same way. You have marked the direction on your map.", wo:"Happily moves in as soon as there is some forest floor."},
  unke:    {n:"Fire-bellied Toad", h:'w', l:30, k:4, t:4, sel:"common", a:"Warning Belly", at:"Halves enemy damage until its next turn", as:"Halves enemy damage, attackers hurt themselves for 2", b:"Poison Trail", bt:"2 damage, then 4 poison damage each round for 3 rounds",
    mut:"The spots on its belly glow like embers.", art:"grumpy", eig:"Has a 25% chance to strike back (3 damage)", eig6:"Has a 50% chance to strike back (3 damage)", txt:"Shows its brightly coloured belly when in danger.", txt2:"Its pupils are heart-shaped.", spur:"The embers in its spots glow brighter the deeper the water you scooped it from.", wo:"Follows almost any bait."},
  see:     {n:"Marsh Frog", h:'w', l:28, k:5, t:5, sel:"common", a:"Mighty Leap", at:"Attack with double damage", as:"Attack with two and a half times the damage", b:"Mud Wave", bt:"All enemies deal 2 less damage on their next 3 turns",
    mut:"Snails and shells move in with him of their own accord.", art:"greedy", eig:"Heals twice as much when it eats prey", eig6:"Heals three times as much when it eats prey", txt:"The largest of our native water frogs.", txt2:"Its call sounds like cackling laughter.", spur:"Its crystals hum softly when you hold them side by side. There must be a bigger one somewhere.", wo:"Visits the pond or follows a bait."},
  gras:    {n:"Common Frog", h:'f', l:26, k:5, t:5, sel:"common", a:"Winter Sleep", at:"Heals itself for 12 life", as:"Heals itself for 18 life", b:"Mushroom Spores", bt:"Heals the weakest frog for 12 life",
    mut:"Tiny mushrooms grow on its back.", art:"sleepy", eig:"Recovers twice as fast at the altar", eig6:"Recovers four times as fast at the altar", txt:"Spends the winter under water or in burrows on land.", txt2:"It spawns very early in the year, in clumps of hundreds of eggs.", spur:"The mushrooms on its back grow nowhere else. You have only ever seen their like in one spot in the moor.", wo:"Hides in the Hollow Oak and sometimes comes to visit."},
  rusalka: {n:"Rusalka Frog", h:'w', l:24, k:5, t:7, sel:"rare", a:"Pond Song", at:"Heals the whole team for 7 life", as:"Heals the whole team for 10 life", b:"Bewildering Song", bt:"One enemy attacks its own allies once, bosses are immune", kontrolle:1,
    mut:"Water plants fall down its back like long hair.", art:"dreamy", eig:"Heals the team for 3 life at the start of a fight", eig6:"Heals the team for 6 life at the start of a fight", txt:"Named after the water spirits of Slavic legend.", txt2:"In the legends, the rusalkas leave the water for one week in early summer.", spur:"It always sings the same five notes. Something answers from the depths of the pond.", wo:"Only shows itself when a water lily and a lantern stand at the pond. Baits can attract it too."},
  domowoi: {n:"Domovoi Frog", h:'f', l:34, k:4, t:3, sel:"rare", a:"House Guard", at:"Takes every hit until its next turn, with 2 less damage each", as:"Takes every hit until its next turn, with 4 less damage each", b:"Hearth Fire", bt:"Heals the team for 4 life in each of the next 3 rounds",
    mut:"It has grown a thick beard of moss.", art:"homely", eig:"The team recovers 3 more life after every win", eig6:"The team recovers 6 more life after every win", txt:"Named after the Slavic house spirit that protects home and family.", txt2:"In the legends, the domovoi likes to live behind the stove.", spur:"At night it always sweeps the same corner. The ground beneath it is warm.", wo:"Very shy. The badger knows where it hides, and thorn bushes, springs and baits can lure it out as well."},
  leschi:  {n:"Leshy Frog", h:'f', l:26, k:6, t:8, sel:"rare", a:"Wrong Turn", at:"Until its next turn, enemies miss two out of three attacks", as:"Until its next turn, enemies miss almost every attack", b:"Root Grip", bt:"3 damage, the enemy skips a turn, bosses are immune", kontrolle:1,
    mut:"Twigs grow from its forehead, and its skin is like bark.", art:"mischievous", eig:"Confuses one enemy at the start of a fight, except bosses", eig6:"Confuses two enemies at the start of a fight, except bosses", txt:"Named after the Slavic forest spirit that leads travellers astray.", txt2:"In the legends, the leshy is sometimes as tall as a tree and sometimes as small as a blade of grass.", spur:"Follow it and you always end up in the same place: at the edge of the Misty Moor.", wo:"Very shy. A beaten badger, thorn bushes, springs and baits can lure it out."},
  glimm:   {n:"Will-o’-the-Wisp Frog", h:'m', l:25, k:6, t:8, sel:"rare", nur:'moor', a:"Dance of Lights", at:"Attacks, then it and the weakest frog dodge the next attack", as:"Attacks with +3 damage, then it and the weakest frog dodge the next attack", b:"Soul Light", bt:"Heals the whole team for 4 life and charges the moonlight by 3",
    mut:"A cool flame burns on its head and never goes out.", art:"puzzling", eig:"Charges the moonlight by 2 at the start of a fight", eig6:"Charges the moonlight by 4 at the start of a fight", txt:"Named after the will-o’-the-wisps said to dance over the moors at night.", txt2:"In some legends will-o’-the-wisps lead travellers astray, in others they lead them safely home.", spur:"Its flame always leans the same way, even when there is no wind. That must be where the source lies.", wo:"Only appears at night in the Misty Moor."},
  klein:   {n:"Pool Frog", h:'w', l:21, k:5, t:8, sel:"common", a:"Double Hop", at:"Hits twice, each with 1 less damage", as:"Hits twice, each with 1 more damage", b:"Splash", bt:"2 damage to all enemies, their next turn deals 2 less damage",
    mut:"A wreath of water drops always floats above its head.", art:"cheeky", eig:"Has a 20% chance to hit twice when attacking", eig6:"Has a 40% chance to hit twice when attacking", txt:"The smallest of our native water frogs.", txt2:"It can have young with the Marsh Frog: the Pond Frogs.", spur:"Its drops never fall. They only tremble when a shadow creature appears somewhere.", wo:"Visits the pond, follows baits and sometimes sits in the Great Oak."},
  spring:  {n:"Agile Frog", h:'f', l:22, k:6, t:8, sel:"common", a:"Long Jump", at:"Triple damage, then needs a 4-round break", as:"Quadruple damage, then needs a 4-round break", b:"Rain of Leaps", bt:"Hits random enemies three times with 2 less damage",
    mut:"Little leaf feathers grow on its heels.", art:"impatient", eig:"Its ability is ready one round sooner", eig6:"Its ability is ready two rounds sooner", txt:"Grows no longer than eight centimetres, but has remarkably long hind legs.", txt2:"It likes bright leafy woods with lots of little pools.", spur:"At full moon it keeps jumping at the same spot in the air, as if there were a door.", wo:"Visits the pond, follows baits and sometimes sits in the Great Oak."},
  erd:     {n:"Common Toad", h:'f', l:36, k:4, t:2, sel:"common", a:"Thick Skin", at:"The team takes 2 less damage until its next turn", as:"The team takes 3 less damage until its next turn", b:"Wandering Song", bt:"Shortens the whole team’s breaks by 2 rounds",
    mut:"Its warts have turned into tiny acorns.", art:"easy-going", eig:"Takes 1 less damage itself", eig6:"Takes 2 less damage itself", txt:"One of the most common amphibians in Europe.", txt2:"In spring, common toads set off for their spawning ponds at almost the same time.", spur:"Every year it walks the same path. This year, for the first time, it took a turning.", wo:"Visits the pond, follows baits and sometimes sits in the Great Oak."},
  knob:    {n:"Garlic Toad", h:'s', l:28, k:4, t:4, sel:"common", a:"Stink Cloud", at:"All enemies deal 2 less damage on their next turn", as:"All enemies deal 2 less damage on their next 2 turns", b:"Dig In", bt:"Heals itself for 8 and can’t be targeted until its next turn",
    mut:"A real clove of garlic is sprouting on its head.", art:"jumpy", eig:"Whoever hits it has a 25% chance to deal less damage afterwards", eig6:"Whoever hits it has a 50% chance to deal less damage afterwards", txt:"Digs itself backwards into the sand with its hind feet.", txt2:"When badly startled, it can smell of garlic.", spur:"It heard something deep below the sand. Since then it prefers to sleep on top.", wo:"Lives in sand. Comes to visit or follows a beetle grub."},
  kreuz:   {n:"Natterjack Toad", h:'s', l:22, k:5, t:9, sel:"common", a:"Scurry", at:"Attacks and immediately gets another turn", as:"Attacks with +3 damage and immediately gets another turn", b:"Tailwind", bt:"The strongest other frog immediately gets another turn",
    mut:"The stripe on its back crackles and throws little sparks.", art:"restless", eig:"Has a 15% chance to get another turn after an attack", eig6:"Has a 30% chance to get another turn after an attack", txt:"Often runs like a mouse instead of hopping.", txt2:"Its calls can sometimes be heard two kilometres away.", spur:"Its sparks always fly in the same direction, even against the wind.", wo:"Lives in sand. Comes to visit or follows a beetle grub."},
  geburt:  {n:"Midwife Toad", h:'r', l:30, k:4, t:4, sel:"common", a:"Egg Guard", at:"The weakest other frog escapes the next hit", as:"The two weakest other frogs escape the next hit", b:"Offspring", bt:"Three tadpoles hit random enemies for 3 damage each",
    mut:"The eggs on its back glow like little lanterns.", art:"caring", eig:"At the start of a fight, one other frog escapes the first hit", eig6:"At the start of a fight, two other frogs escape the first hit", txt:"The males wrap the strings of eggs around their hind legs and carry them about.", txt2:"Shortly before they hatch, they bring the eggs to the water.", spur:"One of the eggs glows differently from the rest. It has not hatched for a very long time.", wo:"Lives among rocks. Comes to visit or follows a cricket."},
  gelb:    {n:"Yellow-bellied Toad", h:'r', l:25, k:4, t:5, sel:"common", a:"Startling Colours", at:"One enemy skips a turn, bosses are immune", as:"4 damage, the enemy skips a turn, bosses are immune", b:"Puddle Bath", bt:"Heals itself for 10 and escapes the next hit", kontrolleA:1,
    mut:"The yellow on its belly drifts like liquid gold.", art:"proud", eig:"Attacks on it have a 15% chance to miss", eig6:"Attacks on it have a 30% chance to miss", txt:"Its belly carries a pattern of bright yellow spots.", txt2:"It is at home in hills and mountains and is quite happy with a puddle.", spur:"If you look at its belly for long enough, the spots look like a map.", wo:"Lives among rocks. Comes to visit or follows a cricket."},
  moor:    {n:"Moor Frog", h:'m', l:24, k:5, t:6, sel:"common", a:"Blue Glow", at:"Hits and dazzles: the next attack misses. Double against shadows, bosses are only weakened", as:"As before, but with +3 damage", b:"Moor Light", bt:"Charges the witch’s moonlight by 5",
    mut:"Its blue never fades and even glows under water.", art:"mysterious", eig:"Deals 2 more damage to shadow creatures", eig6:"Deals 4 more damage to shadow creatures", txt:"During the spawning season the males can turn bright blue.", txt2:"It likes places where the groundwater is high, such as moors.", spur:"It knows the way through the mist. But it doesn’t want to take it again.", wo:"Lives in the moor. Comes to visit or follows a dragonfly."}
};
/* Zuchtfrösche: Es gibt sie nur aus Paaren zweier bestimmter Arten. Das Spiel verrät sie nirgends, nur die Froschbank zeigt goldene Herzen. */
const PAAR = {smej:['unke','gelb'], feuer:['laub','glimm'], wodja:['rusalka','moor'], koscht:['see','knob'], wichor:['spring','kreuz'], bannik:['gras','domowoi'],
  kiki:['klein','geburt'], polew:['erd','teich'], moros:['see','moor'], alko:['spring','rusalka'], wij:['leschi','glas'], indrik:['knob','tomate'], polos:['schubin','herrin'], licho:['kreuz','pfeil'], kolob:['domowoi','tomate']};
Object.assign(FROSCH, {
  smej:   {n:"Zmey Toad", h:'r', l:30, k:5, t:5, a:"Dragon Breath", at:"Hits all enemies with full damage", as:"Hits all enemies with +2 damage", a2:"Hits all enemies with +4 damage", b:"Regrow", bt:"Heals itself for 9 and gains +2 strength for the rest of the fight, up to three times", b2:"Heals itself for 14 and gains +3 strength for the rest of the fight, up to three times", c:"Dragon Rage", ct:"The less life it has left, the stronger it gets, up to triple damage", c2:"The less life it has left, the stronger it gets, up to quadruple damage",
    mut:"Two more heads have grown beside its own. They rarely agree.", art:"stubborn times three", eig:"Whoever hits it has a 25% chance to catch fire (3 damage)", eig6:"Whoever hits it has a 50% chance to catch fire (3 damage)", txt:"Named after the Zmey, the many-headed dragon of Slavic fairy tales.", txt2:"Fire-bellied and yellow-bellied toads have young together in nature too, wherever their habitats meet.", spur:"Two of its heads are always asleep. The third one looks towards the source."},
  feuer:  {n:"Firebird Frog", h:'f', l:23, k:6, t:9, a:"Ember Feather", at:"Attacks, then the enemy burns for 3 each round for 2 rounds", as:"Attacks, then the enemy burns for 5 each round for 2 rounds", a2:"Attacks, then the enemy burns for 7 each round for 2 rounds", b:"Feather Gleam", bt:"Dazzles all enemies: their next attack misses. Bosses are only weakened", b2:"4 damage to all enemies, their next attack misses. Bosses are only weakened", c:"Rebirth", ct:"If it is defeated in this fight, it gets back up once with half its life", c2:"If it is defeated in this fight, it gets back up once with almost full life",
    mut:"Instead of skin it wears feathers that never turn to ash.", art:"vain", eig:"Its first turn in a fight deals 3 more damage", eig6:"Its first turn in a fight deals 6 more damage", txt:"Named after the Firebird, whose feathers light up whole halls in the fairy tales.", txt2:"In the tales, whoever finds one of its feathers should prepare for a long journey.", spur:"When it loses a feather, the feather flies off against the wind, always to the north."},
  wodja:  {n:"Vodyanoy Frog", h:'w', l:34, k:4, t:3, a:"Tidal Wave", at:"4 damage to all enemies and charges the moonlight by 2", as:"6 damage to all enemies and charges the moonlight by 2", a2:"8 damage to all enemies and charges the moonlight by 3", b:"Algae Cloak", bt:"Gives the weakest frog a shield that absorbs 12 damage", b2:"Gives the weakest frog a shield that absorbs 18 damage", c:"King of the Pond", ct:"The team heals for 5 and gains +1 strength until the end of the next round", c2:"The team heals for 8 and gains +2 strength until the end of the next round",
    mut:"It has grown a long beard of living algae.", art:"gruff", eig:"Starts every fight with a shield against 4 damage", eig6:"Starts every fight with a shield against 8 damage", txt:"Named after the vodyanoy, the old water spirit. In many legends he looks like an old man with a frog’s face.", txt2:"Millers and fishermen are said to have brought him gifts to stay on his good side.", spur:"It knows every water in the forest. There is only one it won’t talk about."},
  koscht: {n:"Koschei Toad", h:'m', l:25, k:6, t:6, a:"Bony Grip", at:"Attacks and heals itself for half the damage", as:"Attacks with +3 damage and heals itself for half the damage", a2:"Attacks with +6 damage and heals itself for half the damage", b:"Soul Egg", bt:"Can’t drop below 1 life until the end of the next round", b2:"Heals itself for 8 and can’t drop below 1 life for two full rounds", c:"Ancient Curse", ct:"Takes a fifth of an enemy’s current life, at least 5", c2:"Takes almost a third of an enemy’s current life, at least 8",
    mut:"You can see right through it. Its heart beats inside a glowing egg.", art:"eerily polite", eig:"Heals itself for 4 when it defeats an enemy", eig6:"Heals itself for 8 when it defeats an enemy", txt:"Named after Koschei the Deathless from Russian fairy tales.", txt2:"In the tale his death is hidden in a needle, the needle in an egg, and the egg in a duck.", spur:"Sometimes, when you knock on the egg, it knocks back."},
  wichor: {n:"Vikhor Frog", h:'s', l:22, k:5, t:10, a:"Gust of Wind", at:"Hits twice with full damage, two different enemies if possible", as:"Hits twice with +2 damage, two different enemies if possible", a2:"Hits twice with +4 damage, two different enemies if possible", b:"Whirl", bt:"Shortens the others’ breaks by 1 round and dodges the next attack", b2:"Shortens the others’ breaks by 2 rounds and dodges the next attack", c:"Eye of the Storm", ct:"Until the end of the next round, every second attack on the team misses", c2:"For two full rounds, every second attack on the team misses",
    mut:"Below the belly it is nothing but wind.", art:"flighty", eig:"Is 1 faster in fights", eig6:"Is 1 faster in fights and starts with a dodge", txt:"Named after Vikhor, the whirlwind. In the tales he carries off princesses.", txt2:"In the countryside people are said to have thrown a knife into the whirlwind to drive out the spirit inside.", spur:"The same leaf always flies in its whirl. It comes from no tree you know."},
  bannik: {n:"Bannik Frog", h:'f', l:29, k:4, t:5, a:"Steam Splash", at:"Heals the weakest frog for 10, which then escapes the next hit", as:"Heals the weakest frog for 14, which then escapes the next hit", a2:"Heals the weakest frog for 18, which then escapes the next hit", b:"Hot Steam", bt:"4 damage to all enemies, their next turn deals 2 less damage", b2:"6 damage to all enemies, their next 2 turns deal 2 less damage", c:"Steam Bath", ct:"The team heals for 6, the others’ breaks are 1 round shorter", c2:"The team heals for 9, the others’ breaks are 2 rounds shorter",
    mut:"Steam that smells of birch rises from its skin.", art:"cleanly", eig:"Recovers 1 life every round", eig6:"Recovers 2 life every round", txt:"Named after the bannik, the spirit of the bathhouse.", txt2:"The third or fourth bathing round is said to have belonged to him. People left him water and soap.", spur:"Pictures appear in its steam: a cauldron, three hats, a source."},
  kiki:   {n:"Kikimora Frog", h:'f', l:24, k:5, t:8, a:"Spun Thread", kontrolleA:1, at:"Attacks and ties up: the enemy skips a turn, bosses are only weakened", as:"Attacks with +3 damage and ties up: the enemy skips a turn, bosses are only weakened", a2:"Attacks with +5 damage and ties up: the enemy skips a turn, bosses are only weakened", b:"Night Haunt", bt:"3 damage to all enemies, their next 2 turns deal 2 less damage", b2:"6 damage to all enemies, their next 3 turns deal 2 less damage", c:"Balls of Wool", ct:"Five balls of wool hit random enemies for 4 damage each", c2:"Five balls of wool hit random enemies for 6 damage each",
    mut:"A thread grows from its toes and never comes to an end.", art:"nocturnal", eig:"Its normal attacks have a 25% chance to weaken the enemy", eig6:"Its normal attacks have a 50% chance to weaken the enemy", txt:"Named after the kikimora, who sits at the spinning wheel in the house at night.", txt2:"She helped those who kept a tidy house. Everyone else got knots in their yarn.", spur:"Its yarn is blue and glows. There are no sheep of that colour around here."},
  polew:  {n:"Polevik Frog", h:'s', l:31, k:5, t:4, a:"Field of Grain", at:"The team heals for 4 and gains +1 strength until the end of the next round", as:"The team heals for 6 and gains +1 strength until the end of the next round", a2:"The team heals for 8 and gains +2 strength until the end of the next round", b:"Midday Heat", bt:"All enemies burn for 3 each round for 2 rounds", b2:"All enemies burn for 4 each round for 3 rounds", c:"Harvest Time", ct:"Hits all enemies and heals itself for 3 per enemy", c2:"Hits all enemies with +3 damage and heals itself for 5 per enemy",
    mut:"Grain grows on its back. It does the harvesting itself.", art:"always on time for the midday nap", eig:"Its team starts every fight with +1 strength for 2 rounds", eig6:"Its team starts every fight with +2 strength for 2 rounds", txt:"Named after the polevik, the field spirit with hair of grass and two different eyes.", txt2:"Farmers used to leave a few stalks standing for him. Whoever slept in the field at noon got into trouble with him.", spur:"Its stalks always lean to the north, even without wind."},
  moros:  {n:"Morozko Frog", h:'w', l:28, k:6, t:5, a:"Frosty Breath", at:"Attacks, the enemy’s next 2 turns deal 2 less damage", as:"Attacks with +2 damage, the enemy’s next 2 turns deal 2 less damage", a2:"Attacks with +4 damage, the enemy’s next 3 turns deal 2 less damage", b:"Icicle", bt:"Attack with double damage, two and a half times against weakened enemies", b2:"Attack with two and a half times the damage, triple against weakened enemies", c:"First Frost", ct:"All enemies freeze and skip a turn, bosses are only weakened", c2:"5 damage to all enemies. They freeze and skip a turn, bosses are only weakened",
    mut:"Frost flowers grow wherever it sits. Even in summer.", art:"strict but fair", eig:"Whoever attacks it has a 25% chance to be weakened", eig6:"Whoever attacks it has a 50% chance to be weakened", txt:"Named after Morozko, the Father Frost of the fairy tales.", txt2:"In the tale he asks the girl in the forest three times whether she is cold. Good manners pay off with him.", spur:"The ice on its feet never melts. There is only one spot in the forest where it gets warm."},
  alko:   {n:"Alkonost Frog", h:'f', l:25, k:5, t:8, a:"Sweet Song", kontrolleA:1, at:"One enemy falls asleep and skips a turn, bosses are immune", as:"Two enemies fall asleep and skip a turn, bosses are immune", a2:"Two enemies fall asleep and skip a turn, bosses are immune. The team heals for 4", b:"Song of Comfort", bt:"The team heals for 5 and is freed from poison, bleeding and ropes", b2:"The team heals for 9 and is freed from poison, bleeding and ropes", c:"Morning Song", ct:"Heals the team for 6 life in each of the next 2 rounds", c2:"Heals the team for 8 life in each of the next 3 rounds",
    mut:"It has wings and sings songs you never forget. Sadly, afterwards you no longer know what they were about.", art:"dreamy", eig:"Deals 3 more damage to sleeping and weakened enemies", eig6:"Deals 6 more damage to sleeping and weakened enemies", txt:"Named after the Alkonost, a bird of paradise with the face of a woman.", txt2:"Her song is said to be so beautiful that you forget everything else. According to legend, she lays her eggs by the sea.", spur:"The source knows one of its songs too."},
  wij:    {n:"Viy Frog", h:'f', l:33, k:7, t:2, a:"Heavy Gaze", at:"Hits the enemy with the most life for double damage. Armour and shields don’t help", as:"Hits the enemy with the most life for two and a half times the damage. Armour and shields don’t help", a2:"Hits the enemy with the most life for triple damage. Armour and shields don’t help", b:"Turn to Stone", kontrolle:1, bt:"One enemy skips two turns, bosses are only weakened", b2:"6 damage, the enemy skips two turns, bosses are only weakened", c:"Lift the Lids", ct:"All enemies with no more than a quarter of their life fall over, the others take 7 damage. Bosses always take 12", c2:"All enemies with no more than a third of their life fall over, the others take 10 damage. Bosses always take 18",
    mut:"Its eyelids reach down to the ground. It needs help to lift them.", art:"very, very tired", eig:"Deals 2 more damage to enemies with full life", eig6:"Deals 5 more damage to enemies with full life", txt:"Named after Viy from a story by Nikolai Gogol.", txt2:"In it, others have to lift his heavy eyelids. Whatever he looks at then can no longer hide.", spur:"It once blinked for a moment and looked towards the moor. Since then it prefers to keep its eyes shut."},
  indrik: {n:"Indrik Frog", h:'r', l:36, k:5, t:3, a:"Horn Thrust", at:"Attacks with +2 damage, the weakest frog heals for 5", as:"Attacks with +4 damage, the weakest frog heals for 7", a2:"Attacks with +6 damage, the weakest frog heals for 10", b:"Earthquake", bt:"Hits all enemies. Armour and shields don’t help", b2:"Hits all enemies with +3 damage. Armour and shields don’t help", c:"Father of All Animals", ct:"Every frog heals for a quarter of its missing life, at least 5", c2:"Every frog heals for half of its missing life, at least 7",
    mut:"A horn grows on its forehead. Under the ground it uses it as a compass.", art:"dignified", eig:"Can’t be tied up or confused", eig6:"The whole team can’t be tied up or confused", txt:"Named after the Indrik, called the father of all animals in old songs.", txt2:"It is said to dig with its horn under the ground, clearing the way for springs and rivers.", spur:"There is one tunnel it never digs any further. It ends at a blue light."},
  polos:  {n:"Poloz Frog", h:'k', l:38, k:7, t:5, a:"Golden Trail", at:"Hits all enemies and charges the moonlight by 1", as:"Hits all enemies with +2 damage and charges the moonlight by 2", a2:"Hits all enemies with +4 damage and charges the moonlight by 3", b:"Coil", kontrolle:1, bt:"9 damage, the enemy skips a turn, bosses are weakened for 2 turns", b2:"16 damage, the enemy skips a turn, bosses are weakened for 3 turns", c:"Golden Skin", ct:"The next 3 hits on it deal only 1 damage", c2:"Heals itself for 10. The next 4 hits on it deal only 1 damage",
    mut:"It doesn’t stop at the back. Its tail is longer than the whole pond and made of pure gold.", art:"majestic", eig:"Finds 5 extra magic dust after every win", eig6:"Finds 10 extra magic dust after every win", txt:"Named after the Great Poloz, the giant golden snake from the legends of the Urals.", txt2:"Wherever it crawls, gold stays behind in the earth, or so the miners used to say.", spur:"Its trail shines for days. It leads once around the cave every night."},
  licho:  {n:"Likho Frog", h:'s', l:23, k:5, t:7, a:"Evil Eye", at:"Attacks. Until the end of the next round the enemy misses every second attack, bosses every fourth", as:"Attacks with +2 damage. Until the end of the next round the enemy misses two out of three attacks, bosses every third", a2:"Attacks with +4 damage. Until the end of the next round the enemy misses four out of five attacks, bosses two out of five", b:"Streak of Bad Luck", bt:"Until the end of the next round all enemies miss every third attack, bosses every sixth", b2:"For two full rounds all enemies miss almost every second attack, bosses every fifth", c:"Pure Chance", ct:"One enemy takes between 3 and 20 damage. Nobody knows in advance how much", c2:"One enemy takes between 8 and 30 damage. Nobody knows in advance how much",
    mut:"Has only a single eye, and that one packs a punch.", art:"followed by bad luck", eig:"Enemies have a 10% chance to miss it", eig6:"Enemies have a 20% chance to miss it", txt:"Named after the one-eyed Likho, who is misfortune itself in the fairy tales.", txt2:"“Don’t wake Likho while it is quiet,” says an old proverb.", spur:"It stumbles all the time, but always in the same direction."},
  kolob:  {n:"Kolobok Frog", h:'f', l:27, k:5, t:7, a:"Roll Through", at:"Rolls through all enemies, each one takes 1 more damage than the last", as:"Rolls through all enemies with +2 damage, each one takes 1 more damage than the last", a2:"Rolls through all enemies with +4 damage, each one takes 2 more damage than the last", b:"Fresh from the Oven", bt:"Heals the weakest frog for 10, its next turn deals 2 more damage", b2:"Heals the weakest frog for 17, its next turn deals 4 more damage", c:"Rolled Away", ct:"Dodges the next 2 attacks and immediately gets another turn", c2:"Dodges the next 3 attacks and immediately gets another turn",
    mut:"It is perfectly round, crispy and smells of butter.", art:"cheeky", eig:"Has a 10% chance to dodge on its own", eig6:"Has a 20% chance to dodge on its own", txt:"Named after Kolobok, the little round bun that simply rolls away in the fairy tale.", txt2:"It escapes the hare, the wolf and the bear. Only the fox’s flattery catches it out.", spur:"It never rolls downhill. It says it is too bright down there."}
});
for(const id in PAAR) Object.assign(FROSCH[id], {sel:"only bred", nur:'zucht', wo:"Only hatches from very special spawn."});
// Aus dem Portal: kommt nur vom besiegten Tausendblick, lässt sich nicht züchten, ein Doppelter je Stern
FROSCH.blick = {n:"Thousand-Gaze Frog", h:'m', l:31, k:6, t:7, sel:"only beyond the portal", nur:'portal', wo:"Sat in the shadow of the Thousand-Gaze and survived it.",
  a:"Fixed Stare", at:"Attacks. Until the end of the next round the enemy takes 2 more damage from every hit", as:"Attacks with +2 damage. Until the end of the next round the enemy takes 2 more damage from every hit", a2:"Attacks with +3 damage. Until the end of the next round the enemy takes 4 more damage from every hit",
  b:"A Thousand Eyes", bt:"Every frog on the team escapes the next hit on it. Then needs a break one round longer", b2:"Every frog on the team escapes the next hit on it and heals for 4. Then needs a break one round longer",
  c:"Portal Rift", ct:"Hits all enemies. Every frog heals for a quarter of the damage, up to 7", c2:"Hits all enemies with +3 damage. Every frog heals for a third of the damage, up to 11",
  mut:"It wears a deer skull that grows along with it. The eyes are its own. All of them.", art:"watchful", eig:"Survives one exhausting hit per fight with 1 life", eig6:"Survives one exhausting hit per fight with 10 life", txt:"None of the witch’s books says a word about it. She has started writing one herself.", txt2:"It never sleeps with all its eyes at once.", spur:"On the other side, it says, the source flows upwards."};
/* Höhlenfrösche: nur in der Kristallhöhle und auf Kristallboden. Glasfrosch, Pfeilgiftfrosch und Tomatenfrosch sammeln Sterne wie die Arten des Waldes, die beiden Berggeister brauchen je Stern nur einen Doppelten. */
Object.assign(FROSCH, {
  glas:   {n:"Glass Frog", h:'k', l:22, k:6, t:8, sel:"only in the cave", nur:'hoehle', wo:"Lives in the Crystal Cave. You meet it there, or a cave bait lures it in.", a:"Invisible", at:"Turns invisible, can’t be targeted until its next turn and then attacks with double damage", as:"As before, plus +2 strength on the next attack", a2:"As before, plus +4 strength on the next attack", b:"Heart Light", bt:"Heals the weakest frog for 11 and charges the moonlight by 2", b2:"Heals the weakest frog for 17 and charges the moonlight by 3", c:"Prism", ct:"Hits all enemies, the team gains +1 strength until the end of the next round", c2:"Hits all enemies with +2 damage, the team gains +2 strength until the end of the next round",
    mut:"You can see a small glowing heart through its skin.", art:"easy to see through", eig:"Dodges the first attack in every fight", eig6:"Dodges the first two attacks in every fight", txt:"The skin on the belly of real glass frogs is see-through. You can watch the heart beating.", txt2:"While asleep it hides almost all its red blood cells in its liver, which makes it even more transparent.", spur:"Its heart beats in time with the flickering of the crystals."},
  pfeil:  {n:"Poison Dart Frog", h:'k', l:20, k:5, t:9, sel:"only in the cave", nur:'hoehle', wo:"Lives in the Crystal Cave. You meet it there, or a cave bait lures it in.", a:"Contact Poison", at:"Attacks and poisons for 3 each round for 3 rounds. If it hits the same enemy again, the poison grows by 2, up to 7", as:"Attacks and poisons for 4 each round for 3 rounds. If it hits the same enemy again, the poison grows by 2, up to 8", a2:"Attacks and poisons for 5 each round for 3 rounds. If it hits the same enemy again, the poison grows by 3, up to 11", b:"Warning Colour", bt:"Whoever attacks a frog before the end of the next round is poisoned for 4 each round for 2 rounds", b2:"Whoever attacks a frog before the end of the next round is poisoned for 5 each round for 3 rounds", c:"Poison Cloud", ct:"Poisons all enemies for 3 each round for 3 rounds", c2:"Poisons all enemies for 5 each round for 3 rounds",
    mut:"Its black spots drift slowly across the blue.", art:"aloof", eig:"Its normal attacks have a 25% chance to poison", eig6:"Its normal attacks have a 50% chance to poison", txt:"Poison dart frogs take in their poison with their food, mostly ants and mites.", txt2:"The blue colour is a warning. Animals raised by people are usually not poisonous.", spur:"Its blue is exactly the blue of the crystals. Down to the last speck."},
  tomate: {n:"Tomato Frog", h:'k', l:34, k:4, t:3, sel:"only in the cave", nur:'hoehle', wo:"Lives in the Crystal Cave. You meet it there, or a cave bait lures it in.", a:"Puff Up", at:"Draws all attacks until its next turn and takes 2 less damage. Attackers have a 35% chance to get stuck, bosses are immune", as:"As before, but 4 less damage and a 50% chance", a2:"As before, but 6 less damage and a 65% chance", b:"Sticky Slime", kontrolle:1, bt:"3 damage, the enemy gets stuck and skips a turn, bosses are only weakened", b2:"8 damage, the enemy gets stuck and skips a turn, bosses are only weakened", c:"Rubber Belly", ct:"Gains a shield against 14 damage. Until the end of the next round all attackers hurt themselves for 2", c2:"Gains a shield against 20 damage. Until the end of the next round all attackers hurt themselves for 4",
    mut:"When it puffs itself up, it glows like a red lantern.", art:"easily offended", eig:"Starts every fight with a shield against 5 damage", eig6:"Starts every fight with a shield against 10 damage", txt:"Tomato frogs live in Madagascar. When in danger, they puff themselves up.", txt2:"Their skin then gives off a sticky white liquid that glues the attacker’s mouth shut.", spur:"It refuses to drink from the river in the cave."},
  schubin:{n:"Shubin Frog", h:'k', l:31, k:6, t:4, sel:"very rare in the cave", nur:'tiefe', wo:"Lives very deep in the Crystal Cave. The Crystal Worm knows where.", a:"Miner’s Lamp", at:"Shows weak spots: until the end of the next round all enemies take 2 more damage from every hit", as:"Shows weak spots: until the end of the next round all enemies take 3 more damage from every hit", a2:"Shows weak spots: until the end of the next round all enemies take 5 more damage from every hit", b:"Rockfall", bt:"4 to 10 damage to every enemy", b2:"8 to 15 damage to every enemy", c:"Support Beam", ct:"The team takes 3 less damage for two full rounds", c2:"The team takes 5 less damage for two full rounds",
    mut:"Wears a coat of soot and a lamp that burns without oil.", art:"gruff but helpful", eig:"Has a 25% chance to find a crystal shard after a win", eig6:"Has a 50% chance to find a crystal shard after a win", txt:"Named after Shubin, the mine spirit of the miners in the Donets Basin.", txt2:"He warned them by knocking when a tunnel was about to collapse. He blew out the lamps of the lazy ones.", spur:"It knocks on the wall and listens. Something behind it knocks back."},
  herrin: {n:"Mistress of the Copper Mountain", h:'k', l:33, k:5, t:5, sel:"very rare in the cave", nur:'tiefe', wo:"Lives very deep in the Crystal Cave. The Mirror Queen knows where.", a:"Malachite Dress", at:"Draws all attacks until its next turn and takes 2 less damage. Half of every hit becomes a shield for the weakest other frog", as:"As before, but it takes 4 less damage", a2:"As before, but it takes 6 less damage", b:"Crystal Spikes", bt:"Hits all enemies with 2 less damage. Until the end of the next round all attackers hurt themselves for 3", b2:"Hits all enemies. Until the end of the next round all attackers hurt themselves for 5", c:"Heart of Stone", ct:"The whole team gains a shield against 8 damage", c2:"The whole team gains a shield against 13 damage",
    mut:"Her dress is made of malachite and grows with her. A crown of crystal sits on her head.", art:"proud", eig:"At the start of every fight, the weakest frog gains a shield against 5 damage", eig6:"At the start of every fight, the whole team gains a shield against 5 damage", txt:"Named after the Mistress of the Copper Mountain from the legends of the Urals.", txt2:"She guards malachite and gemstones. She rewards honest miners, and greedy ones never find anything again.", spur:"“These crystals are not mine,” she says and wrinkles her nose."}
});
const HOEHLENART = ['glas','pfeil','tomate'], TIEFENART = ['schubin','herrin'];
/* Frösche des Tiefen Nebelmoors: drei auf den Pfaden, der Bolotnik nur mit Glück nach Storch oder Nebling */
Object.assign(FROSCH, {
  moosf:  {n:"Moss Frog", h:'m', l:31, k:4, t:4, sel:"only in the Deep Misty Moor", nur:'tiefmoor', wo:"Lives on the paths of the Deep Misty Moor.", a:"Moss Cushion", at:"The whole team gains 5 more life for this fight, up to twice", as:"The whole team gains 7 more life for this fight, up to twice", a2:"The whole team gains 10 more life for this fight, up to twice", b:"Herb Lore", bt:"The next potion doesn’t use up a turn. It heals 10 more life or lasts one round longer", b2:"The next potion doesn’t use up a turn. It heals 20 more life or lasts two rounds longer", c:"Rootwork", ct:"Attacks with 1 more damage for every round that has passed, up to 12", c2:"Attacks with 2 more damage for every round that has passed, up to 24",
    mut:"It is overgrown with moss from head to toe. A snail lives in there and never moves out.", art:'geduldig', eig:"When healed, it gains 2 more life", eig6:"When healed, it gains 4 more life", txt:"Real mossy frogs from Vietnam look like a clump of moss and roll up into a ball when in danger.", txt2:"They hang their eggs above the water. The tadpoles simply drop in.", spur:"The moss on its back grows in a circle. It is always warm in the middle."},
  spuk:   {n:"Ghost Frog", h:'m', l:23, k:5, t:8, sel:"only in the Deep Misty Moor", nur:'tiefmoor', wo:"Lives on the paths of the Deep Misty Moor.", a:"Lingering Echo", at:"Repeats the last ability another frog used, in its basic form", as:"Repeats the last ability another frog used, just as strong as the original", a2:"Repeats the last ability another frog used, just as strong and with 3 more strength", b:"Bond of Souls", bt:"Links two enemies for 3 rounds. Half of every hit also strikes the other one. If there is only one, it takes 8 damage", b2:"Links two enemies for 3 rounds. Three quarters of every hit also strike the other one. If there is only one, it takes 16 damage", c:"Harmony", ct:"Shares the life evenly across the whole team, then everyone heals for 3", c2:"Shares the life evenly across the whole team, then everyone heals for 8",
    mut:"You see it best when you look just past it.", art:"polite but see-through", eig:"When it is exhausted, the rest of the team heals for 5", eig6:"When it is exhausted, the rest of the team heals for 10", txt:"There really are ghost frogs. They live by cold streams in South Africa and in Skeleton Gorge.", txt2:"Their tadpoles cling to the stones with their mouths so that the current doesn’t carry them off.", spur:"It casts no shadow. In just one spot in the moor it casts two."},
  regen:  {n:"Rain Frog", h:'m', l:29, k:5, t:5, sel:"only in the Deep Misty Moor", nur:'tiefmoor', wo:"Lives on the paths of the Deep Misty Moor.", a:"Rain Barrel", at:"Until its next turn, collects all the damage your team takes. Half of it then hits the strongest enemy", as:"Until its next turn, collects all the damage your team takes. Three quarters of it then hit the strongest enemy", a2:"Until its next turn, collects all the damage your team takes. All of it then hits the strongest enemy", b:"Change of Weather", bt:"Pushes your team’s poison, bleeding and dazzling onto one enemy and deals 5 damage", b2:"Pushes your team’s poison, bleeding and dazzling onto one enemy and deals 11 damage", c:"Rolling Thunder", ct:"At the end of the next round, lightning strikes for 10 damage, plus 2 for every hit your team lands until then", c2:"At the end of the next round, lightning strikes for 16 damage, plus 3 for every hit your team lands until then",
    mut:"A little cloud hangs above it. It only rains on this frog.", art:"sensitive to the weather", eig:"Attacks on the whole team only do half damage to it", eig6:"Attacks on the whole team do no damage to it at all", txt:"Rain frogs live underground in southern Africa and come out when it rains.", txt2:"When in danger, they puff themselves up until they look like a bad-tempered ball.", spur:"Its cloud always drifts to where the least rain falls in the moor."},
  bolot:  {n:"Bolotnik Frog", h:'m', l:34, k:6, t:3, sel:"very rare in the Deep Misty Moor", nur:'sumpf', wo:"Sits at the very bottom of the Deep Misty Moor. The Stork and the Mistling know where.", a:"Tribute", at:"Attacks and takes 2 strength from the enemy for the rest of the fight and keeps it, only 1 from bosses. Up to twice", as:"Attacks with +2 damage and takes 2 strength from the enemy for the rest of the fight and keeps it, only 1 from bosses. Up to twice", a2:"Attacks with +4 damage and takes 4 strength from the enemy for the rest of the fight and keeps it, only 2 from bosses. Up to twice", b:"Clinging Mud", bt:"3 damage, the enemy goes last for 2 rounds, even bosses", b2:"9 damage, the enemy goes last for 3 rounds, even bosses", c:"Sinking", ct:"Attacks, then the enemy sinks for 3 turns: first 2, then 4, then 6 damage. Armour and shields don’t help", c2:"Attacks, then the enemy sinks for 3 turns: first 4, then 7, then 10 damage. Armour and shields don’t help",
    mut:"Its belly is a little swamp. Sometimes something in there bubbles back.", art:"sluggish and unfathomable", eig:"Deals 2 more damage to enemies that are slower than it", eig6:"Deals 4 more damage to enemies that are slower than it", txt:"Named after the bolotnik, the swamp spirit of East Slavic legend.", txt2:"He is said to sit at the bottom of the moor, waiting until someone takes the wrong step.", spur:"It says there is another floor beneath the mud. It has never been there. But music comes from it."}
});
const MOORART = ['moosf','spuk','regen'];
const paarVon = (a, b) => a === b ? undefined : Object.keys(PAAR).find(z => PAAR[z].includes(a) && PAAR[z].includes(b));
/* Zuchtstufen 0 bis 5 heben die Werte der ganzen Art */
const ZUCHT = [{}, {l:2}, {l:2,t:1}, {l:2,t:1,k:1}, {l:5,t:1,k:1}, {l:5,t:1,k:2}], ZUCHTTEXT = ['', "+2 life", "+1 speed", "+1 strength", "+3 life", "+1 strength"];
const ZUCHTPREIS = [[150,1,3],[300,1,5],[500,2,7],[800,2,9],[1200,3,12],[300,1,4]], ZUCHTGABE = {w:'tau', f:'harz', s:'sonne', r:'salz', m:'wermut', k:'leuchtmoos'}; // Staub, Quellwasser, Zutat zum Lebensraum; danach gilt der letzte Eintrag
function zuchtKosten(a, b, stufe){
  if(a === b){ const [s,q,z] = ZUCHTPREIS[Math.min(stufe,5)]; return {s, z:{quell:q, [ZUCHTGABE[FROSCH[a].h]]:z}}; }
  const z = {quell:2}; for(const id of [a,b]){ const g = ZUCHTGABE[FROSCH[id].h]; z[g] = (z[g]||0)+3; } return {s:250, z};
}
const GLITZER = {natur:1000, zucht:500, paar:200, leucht:3}; // 1 zu …; bei der Zucht steigt die Chance mit jedem Fehlversuch

/* Dritte Fähigkeit ab 4 Sternen (c, ct) und die zweite Verstärkung ab 5 Sternen: a2, b2, c2 */
const HOCH = {
  teich:   {c:"Water Lily Scent", ct:"Until the end of the next round, every frog heals for 3 when it attacks", c2:"Until the end of the next round, every frog heals for 5 when it attacks", a2:"Team +4 strength until the end of the next round", b2:"One enemy skips two turns, bosses are immune"},
  laub:    {c:"Burdock Leaf", ct:"The next 3 hits on one enemy deal 5 more damage each", c2:"The next 3 hits on one enemy deal 8 more damage each", a2:"Attacks with +5 damage and dodges the next attack", b2:"Hits all enemies with 1 more damage"},
  unke:    {c:"Lava Splash", ct:"3 damage to all enemies, then they burn for 2 each round for 2 rounds", c2:"5 damage to all enemies, then they burn for 3 each round for 2 rounds", a2:"Halves enemy damage, attackers hurt themselves for 4", b2:"4 damage, then 4 poison damage each round for 4 rounds"},
  see:     {c:"Shell Rain", ct:"Gives up 6 of its own life and hits all enemies with full damage", c2:"Gives up 6 of its own life and hits all enemies with +3 damage", a2:"Attack with triple damage", b2:"3 damage to all enemies, their next 3 turns deal 2 less damage"},
  gras:    {c:"Fairy Ring", ct:"Whoever is hit before the end of the next round then heals for 3", c2:"Whoever is hit before the end of the next round then heals for 5", a2:"Heals itself for 24 life", b2:"Heals the weakest frog for 18 life"},
  rusalka: {c:"Whirlpool", ct:"Drains 8 life from an enemy and gives it to the weakest frog", c2:"Drains 12 life from an enemy and gives it to the weakest frog", a2:"Heals the whole team for 13 life", b2:"One enemy attacks its own allies twice, bosses are immune"},
  domowoi: {c:"Candlelight", ct:"An exhausted frog gets back up with 8 life, once per fight", c2:"An exhausted frog gets back up with 16 life, once per fight", a2:"Takes every hit until its next turn, with 6 less damage each", b2:"Heals the team for 6 life in each of the next 3 rounds"},
  leschi:  {c:"Judgement of the Woods", ct:"The less life the enemy has, the stronger it gets, up to triple damage", c2:"The less life the enemy has, the stronger it gets, up to quadruple damage", a2:"Until its next turn, enemies miss almost every attack, and it heals itself for 6", b2:"7 damage, the enemy skips a turn, bosses are immune"},
  glimm:   {c:"Wandering Fire", ct:"One enemy burns for 4 each round for 3 rounds. If it falls, the fire jumps to the next one", c2:"One enemy burns for 6 each round for 3 rounds. If it falls, the fire jumps to the next one", a2:"Attacks with +5 damage, then it and the weakest frog dodge the next attack", b2:"Heals the whole team for 6 life and charges the moonlight by 4"},
  klein:   {c:"Rainbow", ct:"At random: the team heals for 8, team +2 strength for two rounds or 5 damage to all enemies", c2:"At random: the team heals for 12, team +3 strength for two rounds or 8 damage to all enemies", a2:"Hits three times, each with 1 more damage", b2:"4 damage to all enemies, their next turn deals 2 less damage"},
  spring:  {c:"Leaf Wings", ct:"Flies up, can’t be targeted until its next turn and then attacks with double damage", c2:"Flies up, can’t be targeted until its next turn and then attacks with triple damage", a2:"Five times the damage, then needs a 4-round break", b2:"Hits random enemies four times with 2 less damage"},
  erd:     {c:"Oak Seed", ct:"After 2 rounds a sapling grows: 6 damage to all enemies, 6 life for the team", c2:"After 2 rounds a sapling grows: 9 damage to all enemies, 9 life for the team", a2:"The team takes 4 less damage until its next turn", b2:"Shortens the whole team’s breaks by 3 rounds"},
  knob:    {c:"Garlic Braid", ct:"Until the end of the next round all attackers hurt themselves for 3", c2:"Until the end of the next round all attackers hurt themselves for 5", a2:"All enemies deal 2 less damage on their next 3 turns", b2:"Heals itself for 14 and can’t be targeted until its next turn"},
  kreuz:   {c:"Chain Lightning", ct:"Hits one enemy and jumps on to all the others, with 2 less damage each", c2:"Hits one enemy and jumps on to all the others with full damage", a2:"Attacks with +5 damage and immediately gets another turn", b2:"The strongest other frog immediately gets another turn and deals 3 more damage"},
  geburt:  {c:"Lantern Egg", ct:"The weakest frog survives the next exhausting hit with 5 life", c2:"The weakest frog survives the next exhausting hit with 12 life", a2:"The whole team escapes the next hit", b2:"Five tadpoles hit random enemies for 3 damage each"},
  gelb:    {c:"Rain of Gold", ct:"Attacks with +2 damage. If that defeats an enemy, you get 5 magic dust, once per fight", c2:"Attacks with +4 damage. If that defeats an enemy, you get 10 magic dust, once per fight", a2:"8 damage, the enemy skips a turn, bosses are immune", b2:"Heals itself for 16 and escapes the next hit"},
  moor:    {c:"Northern Lights", ct:"The witch’s next moonlight in this fight deals 10 more damage", c2:"The witch’s next moonlight in this fight deals 18 more damage", a2:"As before, but with +5 damage", b2:"Charges the witch’s moonlight by 7"}
};
for(const id in HOCH) Object.assign(FROSCH[id], HOCH[id]);
// Aktive Fähigkeit als [Name, Wirkung]. x: {id, stark, neu, dritt, top}; top heißt, dass genau diese Fähigkeit ein zweites Mal verstärkt ist
const kannText = (x, F=FROSCH[x.id]) => x.dritt ? [F.c, x.top ? F.c2 : F.ct] : x.neu ? [F.b, x.top ? F.b2 : F.bt] : [F.a, x.top ? F.a2 : x.stark ? F.as : F.at];

const GEGNER = {
  moskito:  {n:"Mosquito", l:13, k:4, t:8, typ:'beute'},
  spinne:   {n:"Spider", l:19, k:6, t:5, typ:'beute'},
  schnecke: {n:"Slug", l:24, k:4, t:2, typ:'beute'},
  schatten: {n:"Shadow Creature", l:22, k:6, t:6, typ:'schatten'},
  jung:     {n:"Fox Cub", l:20, k:6, t:8, typ:'feind'},
  regenwurm:{n:"Earthworm", l:22, k:5, t:3, typ:'beute'},
  dachs:    {n:"The Badger", l:150, k:12, t:7, typ:'feind', boss:1},
  fuchs:    {n:"Old Fox", l:86, k:9, t:7, typ:'feind', boss:1},
  egel:     {n:"Leech", l:24, k:6, t:3, typ:'beute'},
  raub:     {n:"Dragonfly Larva", l:28, k:8, t:7, typ:'feind'},
  moorschatten:{n:"Moor Shadow", l:30, k:7, t:6, typ:'schatten'},
  geist:    {n:"Swamp Ghost", l:26, k:6, t:9, typ:'feind'},
  irrlicht: {n:"Will-o’-the-Wisp", l:20, k:6, t:10, typ:'feind'},
  reiher:   {n:"The Grey Heron", l:140, k:11, t:8, typ:'feind', boss:1},
  wolf:     {n:"The Shadow Wolf", l:190, k:13, t:8, typ:'schatten', boss:1},
  wutfuchs: {n:"Raging Fox", l:115, k:10, t:7, typ:'feind', boss:1},
  wutjung:  {n:"Wild Fox Cub", l:36, k:8, t:9, typ:'feind'},
  binse:    {n:"Aunty Rush", l:180, k:13, t:7, typ:'feind', boss:1},
  moder:    {n:"Aunty Mould", l:145, k:11, t:5, typ:'feind', boss:1},
  raune:    {n:"Aunty Murmur", l:180, k:14, t:9, typ:'feind', boss:1},
  trug:     {n:"Mirage", l:16, k:5, t:9, typ:'feind'},
  tausend:  {n:"The Thousand-Gaze", l:270, k:13, t:8, typ:'schatten', boss:1},
  welpe:    {n:"Shadow Pup", l:26, k:6, t:9, typ:'schatten'},
  // Kristallhöhle. panzer schluckt je Treffer so viel Schaden, Gift und Feuer kommen hindurch; ding ist kein Lebewesen
  fleder:   {n:"Little Bat", l:22, k:6, t:11, typ:'feind'},
  maulwurf: {n:"Mole", l:58, k:10, t:2, typ:'feind'},
  hspinne:  {n:"Cave Spider", l:40, k:7, t:6, typ:'feind'},
  assel:    {n:"Woodlouse", l:34, k:6, t:3, typ:'feind', panzer:3},
  kassel:   {n:"Crystal Woodlouse", l:46, k:5, t:4, typ:'feind', panzer:3},
  kwurm:    {n:"The Crystal Worm", l:320, k:17, t:5, typ:'feind', boss:1},
  skoen:    {n:"The Mirror Queen", l:350, k:16, t:9, typ:'feind', boss:1},
  spiegel:  {n:"Mirror", l:42, k:0, t:0, typ:'feind', ding:1},
  // Tiefes Nebelmoor
  fmaus:    {n:"Field Mouse", l:26, k:5, t:12, typ:'feind'},
  storch:   {n:"The Stork", l:340, k:16, t:8, typ:'feind', boss:1},
  nebling:  {n:"The Mistling", l:420, k:21, t:8, typ:'schatten', boss:1},
  // Baumkrone
  milbe:    {n:"Mite", l:24, k:6, t:7, typ:'beute'},
  wespe:    {n:"Wasp", l:32, k:7, t:12, typ:'feind'},
  wanze:    {n:"Stink Bug", l:46, k:8, t:4, typ:'feind'},
  // Fluss: fern ist der Abstand zur Kaulquappe. Wer bei 0 ist, schnappt zu; jeder Treffer treibt ihn wieder zurück
  stichling:{n:"Stickleback", l:38, k:9, t:9, typ:'feind', fern:1},
  blindfisch:{n:"Blind Cavefish", l:84, k:15, t:4, typ:'feind', fern:2},
  aal:      {n:"Electric Eel", l:92, k:14, t:8, typ:'feind', fern:2},
  hecht:    {n:"The Old Pike", l:340, k:17, t:8, typ:'feind', boss:1, fern:2},
  stalker:  {n:"The One Without a Number", l:350, k:14, t:9, typ:'feind', boss:1},
  rwels:    {n:"The Giant Catfish", l:205, k:13, t:4, typ:'feind', boss:1},
  raal:     {n:"The Giant Eel", l:250, k:13, t:7, typ:'feind', boss:1},
  uralt:    {n:"The Ancient Pike", l:310, k:16, t:8, typ:'feind', boss:1},
  schwest:  {n:"The Sister", l:380, k:18, t:9, typ:'schatten', boss:1}
};
const WARE = {
  w:       {n:"Water Tile", p:12, art:'boden', txt:"Habitat for water frogs. Two tiles per species."},
  f:       {n:"Forest Floor", p:12, art:'boden', txt:"Habitat for forest frogs. Two tiles per species."},
  s:       {n:"Sand", p:25, art:'boden', ab:5, txt:"Habitat for sand toads. Two tiles per species."},
  r:       {n:"Rock", p:35, art:'boden', ab:8, txt:"Habitat for rock dwellers. Two tiles per species."},
  m:       {n:"Moor", p:50, art:'boden', ab:10, txt:"Habitat for moor frogs. Two tiles per species."},
  k:       {n:"Crystal Ground", p:60, art:'boden', tief:1, txt:"Habitat for cave frogs. Two tiles per species."},
  trank:   {n:"Healing Potion", p:20, art:'trank', txt:"Heals 15 life in a fight or wakes exhausted frogs."},
  seerose: {n:"Water Lily", p:25, art:'deko', nass:1, txt:"A seat on the water."},
  schilf:  {n:"Reeds", p:18, art:'deko', nass:1, txt:"Rustle softly in the wind."},
  laterne: {n:"Painted Lantern", p:35, art:'deko', licht:'#ffe08a', txt:"Lights itself in the evening."},
  pilze:   {n:"Glowing Mushrooms", p:30, art:'deko', licht:'#8af0dc', txt:"They shimmer in the night."},
  kessel:  {n:"Old Cauldron", p:45, art:'deko', txt:"Frogs think it is a bathtub."},
  zaun:    {n:"Crooked Fence", p:15, art:'deko', txt:"Holds back nothing and nobody."},
  figur:   {n:"Wooden Figure", p:40, art:'deko', txt:"A carved guardian with a friendly face."},
  // Nur bei der Elster: stufe 2 ist selten, stufe 3 besonders
  sonnenblume:{n:"Sunflowers", p:20, art:'deko', txt:"They turn to follow the sun, says the witch."},
  kuerbis:    {n:"Pumpkin Light", p:45, art:'deko', licht:'#ffb45a', txt:"Grins and glows in the night."},
  windspiel:  {n:"Wind Chime", p:70, art:'deko', stufe:2, txt:"Made of wood, glass and a few feathers."},
  matroschka: {n:"Matryoshka Frog", p:85, art:'deko', stufe:2, txt:"There is a frog inside. And another one inside that."},
  samowar:    {n:"Samovar", p:95, art:'deko', stufe:2, txt:"Keeps the tea warm in case someone drops by."},
  spieluhr:   {n:"Music Box", p:110, art:'deko', stufe:2, txt:"A little frog spins on top."},
  mondspiegel:{n:"Moon Mirror", p:220, art:'deko', stufe:3, licht:'#b9d4ff', txt:"At night it shows a different moon from the one in the sky."},
  feuerfeder: {n:"Feather of the Firebird", p:300, art:'deko', stufe:3, licht:'#ff9a4d', txt:"Glows in the dark and never gets cold."},
stein:   {n:"Circle Stone", p:0, art:'deko', zeichen:'kreis', txt:"Bears the sign of the circle."},
  sternstein:{n:"Star Stone", p:0, art:'deko', zeichen:'stern', txt:"Bears the sign of the star."},
  salzstein: {n:"Salt Stone", p:0, art:'deko', zeichen:'salz', txt:"Bears the sign of salt."},
  steg:       {n:"Wooden Jetty", p:0, bretter:3, art:'deko', nass:1, txt:"For sunbathing above the water."},
  bruecke:    {n:"Little Bridge", p:0, bretter:4, art:'deko', nass:1, txt:"Leads from here to there."},
  bank:       {n:"Wooden Bench", p:0, bretter:3, art:'deko', txt:"For one witch or four frogs."},
  schaukel:   {n:"Frog Swing", p:0, bretter:5, art:'deko', txt:"Squeaks a little."},
  haeuschen:  {n:"Frog Cottage", p:0, bretter:5, art:'deko', txt:"With a round door and a roof of moss."},
  wolfsstein: {n:"Stone of the Shadow Wolf", p:0, art:'deko', licht:'#a070ff', txt:"At night it blinks. Only the Shadow Wolf leaves one behind."},
  nebelkerze:{n:"Mist Candle", p:0, art:'deko', licht:'#7fb4ff', txt:"It burns blue. Sometimes someone waves from inside."},
  schwnest:  {n:"Sisters’ Nest", p:0, art:'deko', licht:'#fff0b0', txt:"Built for two. At last."},
  // Figuren aus Schnitzklötzen; FIGUR sagt, was sie bewirken
  flussbecken:{n:"Glowing River Basin", p:0, art:'deko', licht:'#6fd8ff', txt:"A little piece of the hidden river. All ten of them have bathed in it."},
  froschfigur:{n:"Frog Figurine", p:0, art:'deko', txt:"Carved from a single block. Its smile is a little crooked."},
  sternfigur: {n:"Star Figurine", p:0, art:'deko', licht:'#ffe9a8', txt:"The wood shimmers, though nobody painted it."},
  muhmfigur:  {n:"Aunty Figurine", p:0, art:'deko', licht:'#c98aff', txt:"You carved no eyes. She has some anyway."},
  goldfrosch: {n:"Golden Frog", p:0, art:'deko', licht:'#ffe08a', txt:"For all the species of the forest. It looks a little like you."},
  sternglas:  {n:"Jar of Stars", p:0, art:'deko', licht:'#fff0b0', txt:"The light of your first master class floats inside."},
  schattenlampe:{n:"Shadow Lantern", p:0, art:'deko', licht:'#b98aff', txt:"It glows darkly. Don’t ask how."},
  himmelsnest:{n:"Sky Nest", p:0, art:'deko', licht:'#cfe4ff', txt:"It lay at the very top, where the stump touches the stars."},
  vogelhaus:  {n:"Bird House", p:0, bretter:20, staub:250, art:'deko', txt:"Put food inside and the magpie will thank you the next morning."},
  // mat: Zutaten, die beim Bauen dazukommen; tief: erst, wenn man die Kristallhöhle kennt
  kgarten:    {n:"Crystal Garden", p:0, bretter:2, mat:{splitter:8, perle:1}, tief:1, art:'deko', licht:'#9fd8ff', txt:"Glows at night and slowly changes colour."},
  klore:      {n:"Little Mine Cart", p:0, bretter:5, mat:{splitter:4}, tief:1, art:'deko', txt:"The frogs ride back and forth in it."},
  mooskissen: {n:"Glowmoss Cushion", p:0, bretter:1, mat:{leuchtmoos:6}, tief:1, art:'deko', licht:'#8dffc0', txt:"So soft that everyone falls asleep on it."},
  klangstein: {n:"Singing Crystals", p:0, bretter:1, mat:{splitter:6, leuchtmoos:2}, tief:1, art:'deko', txt:"They sing when a frog taps them."},
  // max: so viele darf man besitzen
  beet:       {n:"Raised Bed", p:0, bretter:8, max:4, art:'deko', txt:"Herbs grow here. And sometimes something nobody knows yet."},
  kgestell:   {n:"Herb Rack", p:0, bretter:4, art:'deko', txt:"Where things that smell good hang to dry."},
  schilder:   {n:"Crooked Signpost", p:0, bretter:3, art:'deko', txt:"Points in three directions. All of them are wrong."},
  angelsteg:  {n:"Fishing Jetty with Lantern", p:0, bretter:6, art:'deko', nass:1, licht:'#ffe08a', txt:"Nothing is ever caught here. Only watched."},
  haengematte:{n:"Hammock", p:0, bretter:5, art:'deko', txt:"Whoever lies down in it won’t be getting up any time soon."},
  rutsche:    {n:"Frog Slide", p:0, bretter:6, art:'deko', txt:"Going up is hard work, going down is glorious."},
  feuerstelle:{n:"Campfire", p:0, bretter:4, art:'deko', licht:'#ff9a4d', txt:"At night the frogs gather around it."},
  besen:      {n:"Broom Stand", p:0, bretter:4, art:'deko', txt:"One of the brooms can’t stand still."},
  regal:      {n:"Herb Shelf with Little Bottles", p:0, bretter:5, art:'deko', txt:"Don’t touch anything that bubbles."},
  teleskop:   {n:"Telescope", p:0, bretter:25, staub:250, mat:{splitter:4}, tief:1, max:1, umriss:"You are still missing something that glitters deep under the earth.", art:'deko', txt:"On clear starry nights you can bring the sky very close."},
  reisig:     {n:"Twig Figures", p:0, bretter:3, art:'deko', txt:"Made of twigs and string. Who tied them?"},
  mobile:     {n:"Bone Mobile", p:0, bretter:4, mat:{faden:1}, art:'deko', txt:"It turns. Even when there is no wind."},
  steinhaufen:{n:"Stone Pile", p:0, bretter:2, art:'deko', txt:"Wasn’t it lying differently yesterday?"},
  maske:      {n:"Old Wooden Mask", p:0, bretter:5, art:'deko', txt:"It always looks past you. Almost always."},
  // wn: gibt es nur vom 1. bis zum 31. Dezember. Was man hat, bleibt
  xtanne:     {n:"Decorated Fir Tree", p:0, bretter:8, mat:{harz:2}, wn:1, art:'deko', licht:'#ffe08a', txt:"At the very top sits a star that really shines at night."},
  xzaun:      {n:"Fence with Fairy Lights", p:0, bretter:2, wn:1, art:'deko', licht:'#ffc9a0', txt:"As crooked as ever, but festive."},
  advent:     {n:"Advent Wreath", p:0, bretter:3, mat:{wermut:2}, wn:1, art:'deko', licht:'#ffd36a', txt:"One more candle burns on each Advent Sunday."},
  lebkuchen:  {n:"Gingerbread House", p:0, bretter:6, wn:1, art:'deko', txt:"The frogs insist it has always been this small."},
  schlitten:  {n:"Sleigh", p:0, bretter:5, wn:1, art:'deko', txt:"Goes nowhere, but puts you in a good mood."},
  schneefrosch:{n:"Snow Frog", p:60, wn:1, art:'deko', txt:"Doesn’t melt. Not even in summer."},
  geschenke:  {n:"Pile of Presents", p:80, wn:1, art:'deko', txt:"One of them is wobbling."},
  // Geschenke der Sternbilder
  sfrosch:    {n:"Star Frog", p:0, art:'deko', licht:'#cfe4ff', txt:"Made of glass, and inside it is night."},
  shaus:      {n:"Chicken-leg Hut", p:0, art:'deko', licht:'#ffe08a', txt:"It scurries about when nobody is looking."},
  snest:      {n:"Glitter Nest", p:0, art:'deko', licht:'#fff0b0', txt:"The magpie swears she has nothing to do with it."},
  slaterne:   {n:"Star Lantern", p:0, art:'deko', licht:'#ffe9b0', txt:"Casts little stars on the ground."},
  smobile:    {n:"Moon Mobile", p:0, art:'deko', licht:'#d6c8ff', txt:"Moon and stars turn in a circle, in no hurry at all."},
  sfeder:     {n:"Firebird Bowl", p:0, art:'deko', licht:'#ff9a4d', txt:"Something glows warmly inside, and nothing burns."},
  land:       {n:"Old Land Deed", art:'land', txt:"56 new tiles, still a little overgrown."},
  fliege:  {n:"Jar of Flies", p:25, art:'koeder', r:.1, txt:"Attracts all species, 10% rare."},
  kaefer:  {n:"Water Beetle", p:40, art:'koeder', h:'w', r:.1, txt:"Attracts only water frogs, 10% rare."},
  wurm:    {n:"Forest Worm", p:40, art:'koeder', h:'f', r:.1, txt:"Attracts only forest frogs, 10% rare."},
  larve:   {n:"Beetle Grub", p:40, art:'koeder', h:'s', r:0, ab:5, txt:"Attracts only sand toads."},
  grille:  {n:"Cricket", p:40, art:'koeder', h:'r', r:0, ab:8, txt:"Attracts only rock dwellers."},
  libelle: {n:"Dragonfly", p:40, art:'koeder', h:'m', r:0, ab:10, txt:"Attracts only moor frogs."},
  motte:   {n:"Moon Moth", p:80, art:'koeder', stufe:2, r:.3, txt:"Attracts all species, 30% rare."},
  hkoeder: {n:"Cave Bait", p:0, art:'koeder', stufe:3, h:'k', r:.02, txt:"Attracts only cave frogs. With a bit of luck, someone comes up from the depths."}
};
/* ---------- Hochbeete und Zierpflanzen ----------
   Zwei verschiedene Kräuter ergeben immer eine Zierpflanze. Wächst sie in eine Blutmondnacht hinein, wird sie zur roten Variante (Kennung + r). */
const BEETKRAUT = ['kraut','sonne','wermut','pilz','beere'];
const PFLANZE = {
  daemmerblume:{n:"Twilight Flower", p:['kraut','sonne'], tipp:"It likes neither day nor night, but the bit in between.", txt:"Opens in the morning and in the evening."},
  silberfarn:  {n:"Silver Fern", p:['kraut','wermut'], licht:'#dfe8ff', tipp:"Bitter and cool at once, and it shimmers.", txt:"Shimmers as soon as it gets dark."},
  mondpilz:    {n:"Moon Mushroom", p:['kraut','pilz'], licht:'#7fc4ff', tipp:"Small, with a hat, and at night it gives itself away.", txt:"Glows blue and hums a little."},
  nachtrose:   {n:"Night Rose", p:['kraut','beere'], licht:'#fff0a0', tipp:"It has thorns, and friends that glow.", txt:"Its scent attracts fireflies."},
  goldgras:    {n:"Golden Grass", p:['sonne','wermut'], tipp:"In the wind it looks like a little field.", txt:"Sways as if it could hear music."},
  schirmblume: {n:"Parasol Flower", p:['sonne','pilz'], tipp:"You stay dry beneath it.", txt:"Frogs like to sit in its shade."},
  glutbeere:   {n:"Ember Berry", p:['sonne','beere'], licht:'#ff8a4d', tipp:"It looks hot, but it isn’t.", txt:"Glows in the evening like the last of a fire."},
  moosball:    {n:"Moss Ball", p:['wermut','pilz'], tipp:"Soft, round and not entirely still.", txt:"Hops now and then. Mostly when nobody is looking."},
  kringel:     {n:"Curly Vine", p:['wermut','beere'], tipp:"Don’t leave your shoelaces anywhere near it.", txt:"Winds itself around anything that keeps still."},
  schnapp:     {n:"Little Snapper", p:['pilz','beere'], tipp:"Flies keep away from it.", txt:"Snaps at flies and almost never catches one."}
};
for(const k in PFLANZE){ const {n, txt, licht} = PFLANZE[k]; WARE[k] = {n, p:0, art:'deko', txt, ...(licht && {licht})}; WARE[k+'r'] = {n:"Blood Moon "+n, p:0, art:'deko', licht:'#ff5a5a', txt:"Red as the moon it grew under."}; }
const kreuzung = (a, b) => Object.keys(PFLANZE).find(k => a !== b && PFLANZE[k].p.includes(a) && PFLANZE[k].p.includes(b));
/* ---------- Dekokategorien ---------- k: was dazugehört, zu: Hinweis, solange die Kategorie noch verschlossen ist */
const KATEGORIE = {
  garten:  {n:"Garden", k:['beet','zaun','laterne','figur','sonnenblume','kuerbis','bank','vogelhaus','kgestell','schilder']},
  wasser:  {n:"By the Water", k:['seerose','schilf','steg','bruecke','angelsteg']},
  spiel:   {n:"Frog Playground", zu:"Once you have your first planks, you are sure to come up with something.", k:['schaukel','haeuschen','haengematte','rutsche','feuerstelle','matroschka','spieluhr','windspiel']},
  hexe:    {n:"Witch’s Bits and Bobs", zu:"The Old Fox is still guarding a few building plans.", k:['kessel','besen','regal','teleskop','pilze','samowar','mondspiegel','feuerfeder','stein','sternstein','salzstein']},
  unheim:  {n:"Creepy Things", zu:"Something is rustling in the moor …", k:['reisig','mobile','steinhaufen','maske']},
  tief:    {n:"Crystal Cave", zu:"Something glitters deep under the earth.", k:['kgarten','klore','mooskissen','klangstein']},
  pflanzen:{n:"Ornamental Plants", zu:"More grows in a raised bed than you might think.", k:Object.keys(PFLANZE).flatMap(k => [k, k+'r'])},
  andenken:{n:"Keepsakes", zu:"Special deeds leave special things behind.", k:['flussbecken','froschfigur','sternfigur','muhmfigur','wolfsstein','nebelkerze','schwnest','goldfrosch','sternglas','schattenlampe','himmelsnest','sfrosch','shaus','snest','slaterne','smobile','sfeder']},
  weihnacht:{n:"Christmas", k:['xtanne','xzaun','advent','lebkuchen','schlitten','schneefrosch','geschenke']}
};
for(const a in KATEGORIE) KATEGORIE[a].k.forEach(k => WARE[k].kat = a);
/* ---------- Schnitzfiguren ---------- d: Umriss zum Nachfahren in einem Feld von 100 × 100 */
const KLOTZGLUECK = .1, KLOTZPECH = 12, FIGURMAL = {frosch:1.5, stern:5, muhme:1.5};
const FIGUR = {
  frosch:{w:'froschfigur', t:"Rare frogs turn up 1.5 times as often.", d:'M50 26Q53 12 64 12Q78 14 72 32Q88 40 86 64Q84 84 68 84H32Q16 84 14 64Q12 40 28 32Q22 14 36 12Q47 12 50 26Z'},
  stern: {w:'sternfigur', t:"Sparkling frogs turn up five times as often, even when breeding.", d:'M50 8L61 36L92 39L68 59L76 88L50 71L24 88L32 59L8 39L39 36Z'},
  muhme: {w:'muhmfigur', t:"Your next trip to the Misty Moor sinks into madness. In return, it brings one and a half times the loot.", moor:1, d:'M50 8Q76 14 72 42Q86 64 82 88H18Q14 64 28 42Q24 14 50 8Z'}
};
const istDezember = (d=new Date()) => d.getMonth() === 11;
function adventKerzen(d=new Date()){ // so viele Adventssonntage sind schon da gewesen
  const v = new Date(d.getFullYear(),11,24); v.setDate(24-v.getDay()); const erster = new Date(v); erster.setDate(v.getDate()-21); return Math.max(0, Math.min(4, Math.floor((d-erster)/6048e5)+1));
}
/* ---------- Haustiere ---------- */
const TIER = {
  katze:{n:"Cat", artikel:"the cat", laut:'schnurr', name:"Minka", txt:"Brings you an ingredient in the morning."},
  hund: {n:"Dog", artikel:"the dog", laut:'wuff', name:"Bruno", txt:"Digs up planks or a bone now and then."},
  rabe: {n:"Raven", artikel:"the raven", laut:'kraehen', name:"Korax", txt:"Pinches a little magic dust from the magpie."}
};
// Was das Begleittier an einem neuen Morgen gefunden hat
function tierFund(art){
  if(art === 'katze') return {z:zufall(['kraut','pilz','sonne','wermut','beere','harz','salz']), n:1+(Math.random() < .35)};
  if(art === 'hund'){ const w = Math.random(); return w < .06 ? {knochen:1} : w < .55 ? {bretter:1+(Math.random() < .3)} : null; }
  return {staub:6+Math.floor(Math.random()*9)};
}
const LOCKT = ['kgarten','klangstein','mondspiegel','spieluhr','windspiel','feuerfeder','sternglas','goldfrosch','himmelsnest']; // so etwas Glitzerndes gefällt dem Raben
// Kostüme, nur zum Anschauen. s: Platz, an jedem darf ein Stück sitzen
const TIERPLATZ = {kopf:"Head", hals:"Neck", ruecken:"Back"};
const TIERKLEID = {
  hexhut: {n:"Little Witch’s Hat", s:'kopf', z:{kraut:4,wermut:2}}, kapuze:{n:"Frog Hood", s:'kopf', z:{kraut:6,beere:2}}, blumen:{n:"Flower Wreath", s:'kopf', z:{sonne:4,kraut:4}}, pilzkappe:{n:"Mushroom Hat", s:'kopf', z:{pilz:8}},
  umhang: {n:"Starry Cape", s:'ruecken', z:{tau:4,beere:3}}, strick:{n:"Knitted Scarf", s:'hals', z:{wermut:6}}, fluegel:{n:"Bat Wings", s:'ruecken', z:{faden:3,harz:2}}, wichtel:{n:"Pixie Hat", s:'kopf', z:{beere:6,wermut:2}, wn:1}
};
/* ---------- Sternbilder ---------- p: Sterne in der Reihenfolge der Linien, jede Linie kostet Sternenstaub */
const LINIE = 5, STERNBILD = [
  {n:"The Frog", bild:'teich', lohn:'sfrosch', p:[[20,70],[14,52],[26,36],[32,20],[42,30],[58,30],[68,20],[74,36],[86,52],[80,70],[50,80],[20,70]], txt:"The first frog wanted to know how deep the sky is. It jumped in and found it so cosy that it stayed."},
  {n:"The Witch’s House", bild:'huette', lohn:'shaus', p:[[28,92],[38,72],[25,66],[25,42],[50,18],[75,42],[75,66],[62,72],[72,92]], txt:"Once the witch’s house ran off in its sleep, always uphill, until there was no more ground. It was back by morning. But its tracks are still there."},
  {n:"The Magpie", bild:'elster', lohn:'snest', p:[[10,42],[25,32],[42,40],[60,55],[92,74],[60,72],[40,68],[28,52],[25,32]], txt:"She tried to steal a star. It was too hot. Ever since, she has claimed she only put it down up there."},
  {n:"The Fox", bild:'jung', lohn:'slaterne', p:[[16,20],[36,36],[50,32],[64,36],[84,20],[78,54],[50,84],[22,54],[16,20]], txt:"Before he was the Old Fox, he was a young one who counted stars every night. He never got past twelve."},
  {n:"The Cat", bild:'katze', lohn:'smobile', p:[[30,88],[34,60],[25,38],[28,14],[42,26],[54,26],[68,14],[70,38],[62,60],[72,88],[92,70],[84,48]], txt:"She sits where the sky is warmest and pretends she hasn’t seen you."},
  {n:"The Firebird", bild:'feuervogel', lohn:'sfeder', p:[[50,12],[58,28],[92,20],[80,46],[62,54],[74,88],[50,68],[26,90],[38,54],[20,46],[8,20],[42,28],[50,12]], txt:"You only see it when you aren’t looking for it. Whoever finds it stays warm for quite a while."}
];
const HOEHLENKOEDER = {leuchtmoos:3, splitter:2};
// Kleidung der Hexe: s ist das Fach im Schrank, kraut und pilz sind die Kosten beim Nähen.
const FACH = {kopf:"Head", kleid:"Dress", hals:"Shoulders", stab:"Staff"};
// z: Zutaten, zn/zt: der Zauber, den man mit diesem Stück lernt und danach an jedes Stück heften kann
const KLEID = {
  rottuch:  {n:"Red Headscarf", s:'kopf', z:{}},
  moostuch: {n:"Moss-green Headscarf", s:'kopf', z:{kraut:4}},
  kranz:    {n:"Moonwort Wreath", s:'kopf', z:{kraut:8, sonne:2}},
  pilzhut:  {n:"Mushroom Hat", s:'kopf', z:{pilz:10, harz:1}},
  spitzhut: {n:"Pointed Hat", s:'kopf', z:{kraut:6, wermut:3, faden:1}},
  strohhut: {n:"Straw Hat", s:'kopf', z:{sonne:8, kraut:6}, zn:"Sun Salutation", zt:"During the day, 1 more sunwort grows on every meadow."},
  kokoschnik: {n:"Kokoshnik", s:'kopf', z:{beere:6, sonne:4, quell:1}, zn:"The Magpie’s Favour", zt:"Fulfilled wishes give 2 more standing."},
  geweih:   {n:"Antlers of the Thousand-Gaze", s:'kopf', z:{}, nur:1},
  grubenhelm: {n:"Mining Helmet", s:'kopf', z:{splitter:6, leuchtmoos:3, harz:3}, tief:1, zn:"Miner’s Light", zt:"In the light beam puzzle, one wrongly turned crystal glows."},
  farnkranz: {n:"Fern Blossom Wreath", s:'kopf', z:{farn:1, tau:5, kraut:6}, zn:"Fern Luck", zt:"Fern blossoms appear twice as often at night."},
  pflaume:  {n:"Plum Dress", s:'kleid', z:{}},
  moos:     {n:"Moss Dress", s:'kleid', z:{kraut:6, pilz:2, wermut:3}},
  fliegen:  {n:"Toadstool Dress", s:'kleid', z:{pilz:10, beere:3}},
  nacht:    {n:"Starry Night Dress", s:'kleid', z:{kraut:8, tau:4, faden:2}},
  beerenkleid: {n:"Thornberry Dress", s:'kleid', z:{beere:10, kraut:6}, zn:"Berry Picking", zt:"Every thorn bush gives 1 more thornberry."},
  quellkleid: {n:"Spring Water Dress", s:'kleid', z:{quell:5, tau:4, salz:3}, zn:"Blessing of the Spring", zt:"Every spring gives 1 more spring water."},
  nebelmantel: {n:"Mist Cloak", s:'kleid', z:{faden:6, tau:5, wermut:4}, zn:"Mist Sight", zt:"You can see a little further in the Misty Moor."},
  kristallmantel: {n:"Crystal Cloak", s:'kleid', z:{splitter:10, perle:2, faden:3}, tief:1, zn:"Crystal Skin", zt:"The mine cart forgives you one crash."},
  halstuch: {n:"Red Neckerchief", s:'hals', z:{}},
  blaetter: {n:"Leaf Collar", s:'hals', z:{kraut:4, wermut:2}},
  kette:    {n:"Blossom Chain", s:'hals', z:{kraut:6, sonne:3}},
  stola:    {n:"Warm Stole", s:'hals', z:{kraut:4, wermut:3, sonne:2}},
  wermutschal: {n:"Wormwood Scarf", s:'hals', z:{wermut:8, kraut:5}, zn:"Scent of Herbs", zt:"Exhausted frogs recover a quarter faster."},
  salzkette: {n:"Salt Crystal Necklace", s:'hals', z:{salz:8, harz:2}, zn:"Stone Gleam", zt:"Every old stone gives 1 more rock salt."},
  medaillon: {n:"Ammonite Medallion", s:'hals', z:{}, nur:1},
  gluehumhang: {n:"Firefly Cape", s:'hals', z:{tau:5, faden:3, sonne:4}, zn:"Night Light", zt:"At night you meet frogs more often in the Wilds."},
  kristallstab: {n:"Crystal Staff", s:'stab', z:{}},
  pilzstab:     {n:"Toadstool Staff", s:'stab', z:{pilz:6, harz:2}},
  bluetenstab:  {n:"Blossom Staff", s:'stab', z:{kraut:8, tau:2, harz:1}},
  laternenstab: {n:"Lantern Staff", s:'stab', z:{harz:4, sonne:3}},
  mondstab:     {n:"Moon Staff", s:'stab', z:{harz:3, tau:4, quell:1}},
  harzstab:     {n:"Gnarled Resin Staff", s:'stab', z:{harz:8, beere:2}, zn:"Wood Hand", zt:"Every tree stump gives 1 more plank."},
  dornenstab:   {n:"Thorn Staff", s:'stab', z:{beere:8, harz:3, wermut:3}, zn:"Golden Eye", zt:"Golden finds are more common on the meadow."},
  quellstab:    {n:"Spring Staff", s:'stab', z:{quell:4, salz:4, harz:2}, zn:"Luring Call", zt:"Baits take 5 minutes less."},
  splitterstab: {n:"Shard Staff", s:'stab', z:{splitter:8, harz:3, perle:1}, tief:1, zn:"Stone Sense", zt:"Every find in the cave gives 1 more crystal shard."}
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
const METERPX = 60, HOEHEN = [22,47,75,110].map(m => m*METERPX), HOEHENNAME = ["among the leaves","by the rotten branches","above the clouds","among the stars"], hoehenStufe = top => HOEHEN.filter(h => top >= h).length;
function stumpfBeute(s){
  const w = (a,b) => a+Math.floor(Math.random()*(b-a+1)), ing = {harz:w(1,2)}, plus = (k,n) => ing[k] = (ing[k]||0)+n; let staub = 0, deko = false;
  if(s > 0) plus('beere', w(2,3)); if(s > 1){ plus('harz',2); staub += w(25,40); } if(s > 2) plus(zufall(['quell','faden']), 2); if(s > 3){ staub += w(40,60); Math.random() < .25 ? plus('farn',1) : Math.random() < .35 ? deko = true : plus('quell',1); }
  return {bretter:2+Math.min(3,s), ing, staub, deko};
}
const HINDERNIS = {
  unkraut: {n:"Weeds", f:'laub', neu:6, g:40},
  stumpf:  {n:"Tree Stump", f:'see', neu:3, g:25},
  fels:    {n:"Old Stone", f:'unke', neu:2, g:20},
  dorn:    {n:"Thorn Bush", f:'gras', neu:2, g:10},
  quelle:  {n:"Enchanted Spring", f:'rusalka', neu:1, g:5},
  geode:   {n:"Sealed Geode", f:'geburt', neu:0, g:0},
  gleis:   {n:"Old Track", f:'spring', neu:0, g:0},
  wand:    {n:"Brittle Wall", f:'knob', neu:0, g:0}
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
  ammonit:  {n:"Ammonite", art:'fossil', b:3, h:3, w:2, staub:60, txt:"Ammonites were related to squid. They died out around 66 million years ago, at the same time as the big dinosaurs."},
  trilobit: {n:"Trilobite", art:'fossil', b:2, h:2, w:3, staub:50, txt:"Trilobites were crawling across the sea floor more than 500 million years ago. The lenses of their eyes were made of calcite, in other words of stone."},
  haizahn:  {n:"Shark Tooth", art:'fossil', b:1, h:2, w:5, staub:35, txt:"Sharks lose teeth all their lives, and new ones keep growing. That is why fossil shark teeth are so common."},
  seeigel:  {n:"Sea Urchin", art:'fossil', b:2, h:2, w:3, staub:45, txt:"Fossil sea urchins carry a five-rayed star. Some people used to believe they fell from the sky in thunderstorms and protected against lightning."},
  farnab:   {n:"Fern Imprint", art:'fossil', b:2, h:3, w:3, staub:50, txt:"Ferns have been around for more than 350 million years. The forests of that time later turned into coal."},
  bernstein:{n:"Amber with a Gnat", art:'fossil', b:1, h:1, w:1, staub:90, txt:"Amber is the fossilised resin of ancient trees. Baltic amber is around 40 million years old. So is the gnat."},
  amethyst: {n:"Amethyst", art:'kristall', w:4, staub:40, txt:"Amethyst is purple quartz. Its Greek name means “not drunk”, because it was said to protect against drunkenness."},
  malachit: {n:"Malachite", art:'kristall', w:3, staub:45, txt:"Malachite owes its green to copper. Blocks weighing several tonnes used to be found in the Urals."},
  bergk:    {n:"Rock Crystal", art:'kristall', w:5, staub:35, txt:"Rock crystal is pure, clear quartz. In ancient times it was thought to be ice, frozen so hard that it would never melt again."},
  citrin:   {n:"Citrine", art:'kristall', w:3, staub:45, txt:"Real citrine is yellow quartz and quite rare. Many citrines on sale are actually heated amethysts."},
  fluorit:  {n:"Fluorite", art:'kristall', w:2, staub:55, txt:"Fluorite often glows when ultraviolet light shines on it. Fluorescence is named after it."},
  rosenq:   {n:"Rose Quartz", art:'kristall', w:4, staub:40, txt:"Its pink colour probably comes from tiny fibres of another mineral trapped inside the quartz."}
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
const AUSBAU = [null, null, {s:300, t:"A second bait spot, and breeding as soon as you have the breeding book"}, {s:1200, t:"Revival crystal, once per dungeon"}, {s:4000, t:"Recovery takes 5 minutes instead of 10"}, {s:10000, k:2, t:"Revival with full life"}];
const ZEICHENPREIS = [null, null, {s:50}, {s:200}, {s:800}, {k:1}];
const STERNEZUCHT = [1,2,3,4,5,6], eigeneSterne = id => ['zucht','portal','tiefe','sumpf'].includes(FROSCH[id]?.nur), schwellen = id => eigeneSterne(id) ? STERNEZUCHT : STERNE, sterne = (n, id) => schwellen(id).filter(x => n >= x).length;
// Der Hexenbaum: drei Äste, jeder von unten nach oben, die letzte Knospe bringt einen Skill, der Mondlicht ersetzen kann. st.baum merkt sich je Ast, wie weit er ist
const BAUM = {
  wurzel:{n:"Root", t:"Protection", s:[{n:"Thick Hide", k:1, t:"All frogs have 3 more life."}, {n:"Tough Sap", k:1, t:"Bleeding and poison end one round sooner."}, {n:"Broad Crown", k:2, t:"Attacks on the whole team deal 1 less damage."}, {n:"Deep Roots", k:2, t:"All frogs have another 3 more life."}, {n:"Circle of Roots", k:3, skill:'kreis', t:"New witch skill: roots protect every frog from the next 6 damage."}, {n:"Iron Bark", k:3, t:"All frogs have yet another 2 more life."}, {n:"Dense Weave", k:4, t:"The Circle of Roots protects against 8 damage instead of 6."}, {n:"Heartwood", k:5, t:"Exhausted frogs recover twice as fast."}]},
  mond:{n:"Moon", t:"Attack", s:[{n:"Moon Shard", k:1, t:"Your witch skill starts every fight already a quarter charged."}, {n:"Shadow Sight", k:1, t:"Frogs deal 1 more damage to shadow creatures."}, {n:"Wild Shoots", k:2, t:"All frogs have 1 more strength."}, {n:"Full Moon", k:2, t:"Moonlight deals 4 more damage and Blood Moon 7 more."}, {n:"Blood Moon", k:3, skill:'blut', t:"New witch skill: 35 damage to one enemy, even bosses."}, {n:"Silver Sickle", k:3, t:"Every fight you win gives 6 more magic dust."}, {n:"Moon Tide", k:4, t:"Your witch skill starts every fight already half charged."}, {n:"Blessing of the Moon", k:5, t:"Every beaten boss has a 25% chance to leave an extra magic crystal."}]},
  quelle:{n:"Spring", t:"Healing", s:[{n:"Sweet Sap", k:1, t:"Healing potions heal 5 more life in fights."}, {n:"Bed of Moss", k:1, t:"A rest heals 15 life instead of 10."}, {n:"Morning Dew", k:2, t:"After every fight all frogs heal 3 life."}, {n:"Clear Head", k:2, t:"In every fight, each frog’s first ability is ready one round sooner."}, {n:"Spring Rain", k:3, skill:'quell', t:"New witch skill: heals all frogs for 7 and wakes one exhausted frog with 7 life."}, {n:"Warm Rain", k:3, t:"After every fight all frogs heal another 3 life."}, {n:"Big Bag", k:4, t:"You can take 4 potions with you instead of 3."}, {n:"Eternal Spring", k:5, t:"Moonlight, Blood Moon and Circle of Roots also heal all frogs for 2 life."}]},
  bluete:{n:"Blossom", t:"Home", s:[{n:"Hard-working Frogs", k:1, t:"Your frogs gather a fifth more magic dust at the altar."}, {n:"Loose Soil", k:1, t:"Every herb harvest in the raised bed gives 1 more."}, {n:"Sweet Scent", k:2, t:"Baits take 5 minutes less."}, {n:"Warm Water", k:2, t:"Spawn hatches after just 20 minutes instead of 30."}, {n:"Star Catcher", k:3, t:"Every shooting star you catch gives 1 more stardust."}, {n:"Generous Forest", k:3, t:"Every tree stump gives 2 more planks."}, {n:"Fine Nose", k:4, t:"Your pet brings back twice as much."}, {n:"Golden Eggs", k:5, t:"Surprises in breeding are twice as likely."}]}
};
// Zuchtbecken: Preis des zweiten und dritten. EIPREIS: So viele Kristalle machen aus dem richtigen Paar sicher einen Zuchtfrosch
const BECKEN = [null, {s:400,k:3}, {s:1200,k:6}], EIPREIS = 5;
const ast = (baum, a, n) => (baum?.[a]||0) >= n;
const SKILL = {mond:{n:"Moonlight", t:"20 damage to everyone"}, kreis:{n:"Circle of Roots", ast:'wurzel', t:"Shield against 6 damage for all"}, blut:{n:"Blood Moon", ast:'mond', t:"35 damage to one enemy"}, quell:{n:"Spring Rain", ast:'quelle', t:"Heals all for 7, wakes one"}};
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
function mitGast(K, hp){ K.u.push({id:'gast', n:"The One Without a Number", frosch:true, gast:1, l:ERLEBEN, max:ERLEBEN, hp:Math.min(ERLEBEN, hp), k:13, t:6, frei:99, stern:1, i:K.u.length}); return K; }
const schwaechste = (a, ohne, n) => a.filter(x => x !== ohne && x.hp > 0).sort((p,q) => p.hp/p.max - q.hp/q.max).slice(0,n);
// Ein Spiegel ist kein Gegner für sich: Ohne die Königin zerfällt er
const lebt = (K, frosch) => K.u.filter(x => x.hp > 0 && !!x.frosch === frosch);
const ende = K => !lebt(K,false).length ? 'sieg' : !lebt(K,true).some(x => !x.gast) || K.u.some(x => x.gast && x.hp <= 0) ? 'niederlage' : null;
function naechster(K){
  while(!ende(K)){
    const gefangen = lebt(K,true).filter(x => x.halt > 0); // ohne Storch oder ohne wachen Frosch daneben fällt der Gefangene aus dem Schnabel
    if(gefangen.length && (gefangen.length === lebt(K,true).length || !lebt(K,false).some(g => g.id === 'storch'))) gefangen.forEach(x => { x.halt = 0; K.meldung.push({t:'sagt', s:`${x.n} plops out of the beak!`}); });
    const indrik = lebt(K,true).find(x => x.id === 'indrik' && x.stern > 4); if(indrik) (indrik.stern > 5 ? lebt(K,true) : [indrik]).forEach(x => x.fest = x.wirr = 0);
    if(!K.reihe.length){
      K.runde++;
      lebt(K,true).filter(x => x.id === 'bannik' && x.stern > 4).forEach(x => x.hp = Math.min(x.max, x.hp+x.stern-4));
      K.reihe = K.u.filter(x => x.hp > 0).sort((a,b) => (a.schlamm >= K.runde)-(b.schlamm >= K.runde) || b.t - a.t);
      if(K.donner && K.runde >= K.donner.r){ const D = K.donner, z = D.auf.hp > 0 ? D.auf : zufall(lebt(K,false)); K.donner = null; K.meldung.push({t:'sagt', s:`It thunders! Lightning strikes ${z.n}.`}); triff(K, null, z, D.n, K.meldung); if(ende(K)) return null; }
      for(const [k, ein, viele] of [['blut',"is bleeding","are bleeding"],['gift',"feels the poison","feel the poison"]]){ const wund = lebt(K,true).filter(x => x[k] > 0); if(!wund.length) continue; K.meldung.push({t:'sagt', s:`${wund.map(x => x.n).join(" and ")} ${wund.length > 1 ? viele : ein}.`}); wund.forEach(x => { x[k]--; const n = Math.min(BLUTUNG, x.hp-1); x.hp -= n; if(n) K.meldung.push({t:'treffer', auf:x.i, n}); }); }
      if(K.herd > 0){ K.herd--; K.meldung.push({t:'sagt', s:K.morgenlied ? "The morning song lingers." : "The hearth fire warms your team."}); lebt(K,true).forEach(x => heile(x, K.herdPlus, K.meldung)); quappeHeilt(K, K.meldung); }
      if(K.saat && K.runde >= K.saat.r){ const {n} = K.saat; K.saat = null; K.meldung.push({t:'sagt', s:"An oak sapling bursts out of the ground!"}); lebt(K,false).forEach(x => triff(K, null, x, n, K.meldung)); lebt(K,true).forEach(x => heile(x, n, K.meldung)); quappeHeilt(K, K.meldung); if(ende(K)) return null; }
    }
    const x = K.reihe.shift();
    if(x.hp <= 0 || x.ding) continue;
    aufheben(K, x);
    if(K.wache === x) K.wache = null;
    if(x.id === 'regen' && K.fass || x.nach === 'regen' && K.fass){ const n = Math.min(45, Math.ceil(K.fass.n*K.fass.teil)), z = [...lebt(K,false)].filter(g => !g.unten).sort((a,b) => b.hp-a.hp)[0]; K.fass = null; if(n && z){ K.meldung.push({t:'sagt', s:"The Rain Barrel overflows!"}); triff(K, x, z, n, K.meldung); if(ende(K)) return null; } }
    x.unten = false;
    if(x.halt > 0){ x.halt--; K.meldung.push({t:'sagt', s:x.halt ? `${x.n} is wriggling in the beak.` : `${x.n} kicks itself free!`}); continue; }
    if(x.frosch && x.fest > 0){ x.fest--; K.meldung.push({t:'sagt', s:`${x.n} is stuck ${x.faden > 1 ? "in the mist" : x.faden ? "on a sticky thread" : "in the reeds"} and skips a turn.`}); continue; }
    if(x.frosch && x.wirr > 0){ x.wirr = 0; const z = zufall(lebt(K,true).filter(f => f !== x)), n = z && Math.min(Math.ceil(x.k/2), z.hp-1); if(z){ K.meldung.push({t:'sagt', s:`${x.n} is confused and hits out at ${z.n}!`}); if(n){ z.hp -= n; K.meldung.push({t:'treffer', auf:z.i, n}); } continue; } }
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
const triffAlle = (K, von, auf, n, ev) => { n = Math.max(1, n-ast(K.baum,'wurzel',3)); if(auf.id === 'regen' && auf.stern > 4){ if(auf.stern > 5) return ev.push({t:'daneben', auf:auf.i, s:`It rolls right off ${auf.n}.`}); n = Math.ceil(n/2); } triff(K, von, auf, n, ev); };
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
  if(von?.frosch && von.blendzug && !auf.frosch){ ev.push({t:'daneben', auf:auf.i, s:`${von.n} is dazzled and misses.`}); return; }
  if(auf.id === 'storch' && von?.frosch && K.ablenk?.hp > 0){ const m = K.ablenk; K.ablenk = null; ev.push({t:'sagt', s:"The field mouse darts in between!"}); auf = m; }
  if(!auf.frosch && auf.unten){ ev.push({t:'daneben', auf:auf.i, s:auf.id === 'hecht' ? `${auf.n} is lurking somewhere in the reeds.` : `${auf.n} is deep in the earth.`}); return; }
  if(auf.frosch){
    if(von && !von.frosch && (von.pechAn >= K.runde && Math.random() < von.pechN*(von.boss ? .5 : 1) || K.pechAn >= K.runde && Math.random() < K.pechN*(von.boss ? .5 : 1))){ ev.push({t:'daneben', auf:auf.i, s:`Bad luck! ${von.n} misses.`}); return; }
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
    if(auf.id === 'kwurm'){ auf.kruste ??= 4; if(auf.kruste > 0){ n = Math.max(1, Math.ceil(n*.35)); if(!--auf.kruste){ auf.bloss = K.runde+2; ev.push({t:'sagt', s:"The crystal crust shatters!"}); } } }
    if(auf.id === 'skoen' && von?.frosch && lebt(K,false).some(g => g.id === 'spiegel')){ const z = Math.ceil(n*.35); n = Math.max(1, n-z); ev.push({t:'sagt', s:"The mirrors throw some of it back!"}); triff(K, null, von, Math.min(z, 9), ev); }
  }
  if(auf.id === 'nebling'){ // Wen er nachahmt, der durchschaut ihn. Bei 30 % hält der Nebel jeden Treffer auf, bis die magere Gestalt erscheint
    if(von?.frosch && von.i === auf.fi) n = Math.ceil(n*1.5)+2;
    if(!auf.mager){ const rest = Math.ceil(auf.max*.3); if(auf.hp <= rest){ ev.push({t:'daneben', auf:auf.i, s:"The hit passes through nothing but mist."}); return; } n = Math.min(n, auf.hp-rest); }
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
  if(ei) ev.push({t:'sagt', s:ei === auf.auge ? `A red eye opens. ${auf.n} holds on!` : auf.kerze && auf.id === 'feuer' ? `${auf.n} rises from the ashes!` : `The lantern egg lights up and saves ${auf.n}!`});
  if(auf.frosch && von && !von.frosch){
    dornen(K, von, ev);
    if(auf === K.wache && auf.id === 'tomate' && !von.boss && von.hp && Math.random() < (auf.top ? .65 : auf.stark ? .5 : .35)){ von.schlaf = 1; ev.push({t:'sagt', s:`${von.n} is stuck to the Tomato Frog!`}); }
    if(auf === K.wache && auf.id === 'herrin'){ const f = schwaechste(lebt(K,true), auf, 1)[0]; if(f){ f.schild = Math.min(20, (f.schild||0)+Math.ceil(n/2)); ev.push({t:'schild', auf:f.i}); } }
    if(auf.hp && auf.id === 'moros' && auf.stern > 4 && Math.random() < (auf.stern-4)*.25) von.schwach = Math.max(1, von.schwach);
    if(auf.hp && K.pilz >= K.runde) heile(auf, K.pilzN, ev);
    if(auf.hp && auf.id === 'unke' && auf.stern > 4 && Math.random() < (auf.stern > 5 ? .5 : .25)) triff(K, auf, von, 3, ev);
    if(auf.id === 'smej' && auf.stern > 4 && Math.random() < (auf.stern > 5 ? .5 : .25)) Object.assign(von, {brand:Math.max(1, von.brand||0), brandN:Math.max(3, von.brand > 0 ? von.brandN : 0)});
    if(auf.id === 'knob' && auf.stern > 4 && Math.random() < (auf.stern > 5 ? .5 : .25)) von.schwach = Math.max(1, von.schwach);
  }
  if(auf.id === 'assel' && auf.hp && von?.frosch && !(auf.rund >= K.runde) && Math.random() < .4){ auf.rund = K.runde+1; ev.push({t:'sagt', s:"The woodlouse rolls itself into a ball."}); }
  if(auf.hp) return;
  if(auf.id === 'skoen') lebt(K,false).filter(g => g.id === 'spiegel').forEach(g => { g.hp = 0; ev.push({t:'weg', auf:g.i}); });
  if(auf.id === 'spiegel'){ ev.push({t:'weg', auf:auf.i}, {t:'sagt', s:"The mirror shatters! Shards rain down on everyone."}); lebt(K,true).forEach(f => triff(K, null, f, 4, ev)); lebt(K,false).filter(g => g.id === 'skoen').forEach(g => { K.roh = true; triff(K, null, g, 12, ev); K.roh = false; }); return; }
  aufheben(K, auf);
  ev.push({t:'weg', auf:auf.i});
  if(auf.id === 'spuk' && auf.stern > 4){ const rest = lebt(K,true); if(rest.length){ ev.push({t:'sagt', s:`${auf.n} drifts through your team as a cool breath.`}); rest.forEach(f => heile(f, (auf.stern-4)*5, ev)); } }
  if(auf.id === 'wanze' && von?.frosch){ K.gestank = K.runde+1; ev.push({t:'sagt', s:"Ugh! A stink cloud rises. Your team deals 2 less damage."}); }
  if(auf.brand > 0 && auf.springt){ const z = lebt(K,false)[0]; if(z){ Object.assign(z, {brand:3, brandN:auf.brandN, springt:true}); ev.push({t:'sagt', s:`The wandering fire jumps to ${z.n}!`}); } }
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
function quappeHeilt(K, ev){ const q = K.quappe; if(q?.herz > 0 && q.herz < 3){ q.herz++; ev.push({t:'quappe', gut:1, s:"The healing helps the tadpole too!"}); } }
function mitQuappe(K, tu){
  const q = K.quappe; if(!(q?.herz > 0)) return tu();
  const vorher = TEAMSCHUTZ.map(k => K[k]), F = lebt(K,true).map(f => [f, f.schild||0, f.weicht]), ev = tu(), da = lebt(K,true);
  if(da.length && da.every(f => ev.some(v => v.t === 'heil' && v.auf === f.i))) quappeHeilt(K, ev);
  if(!q.schild && (TEAMSCHUTZ.some((k,i) => K[k] && K[k] !== vorher[i]) || F.every(([f,s]) => (f.schild||0) > s) || F.every(([f,,w]) => f.weicht && !w))){ q.schild = 1; ev.push({t:'quappe', gut:1, s:"The tadpole is protected now too."}); }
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
  const frei = x.frei; x.frei = 0; ev.push({t:'sagt', s:`The echo repeats: ${x.fn}!`}, ...einZug(K, x, art, z)); x.frei = frei; return ev;
}
function einZug(K, x, art, ziel){
  if(art === 'kann' && nachhall(K, x)){
    if(x.frei > K.runde) throw Error("Ability not ready yet"); if(!zielOk(K, x, ziel)) throw Error("Not possible right now");
    const L = K.letzte, ev = alsAndere(x, L, () => einZug(K, x, art, ziel)); x.nach = L.id; ev[0].s = L.fn; ev.unshift({t:'sagt', s:`${x.n} lets something echo …`}); return ev;
  }
  const ev = [];
  const kraft = Math.max(1, x.k + plus(K) + (x.schub || 0)), eigen = z => x.stern < 5 ? 0 : x.id === 'alko' ? z.schlaf || z.schwach > 0 ? (x.stern-4)*3 : 0 : x.id === 'wij' && z.hp === z.max ? x.stern > 5 ? 5 : 2 : x.id === 'bolot' && (z.t < x.t || z.schlamm >= K.runde) ? (x.stern-4)*2 : 0;
  const schlag = (z, n) => triff(K, x, z, n+eigen(z), ev), hart = (z, n) => { K.roh = true; schlag(z, n); K.roh = false; };
  const nochmal = f => K.reihe.unshift(f);
  x.schub = 0;
  if(art === 'angriff'){
    laden(K); if(x.taub){ x.taub = 0; if(Math.random() < .5){ x.flug = 0; ev.push({t:'daneben', auf:ziel.i, s:`${x.n} hears nothing but ringing and misses.`}); return ev; } }
    schlag(ziel, kraft*(x.flug || 1)); x.flug = 0;
    if(x.stern > 4 && ziel.hp && Math.random() < (x.stern-4)*.25){ if(x.id === 'kiki') ziel.schwach = Math.max(1, ziel.schwach); if(x.id === 'pfeil') vergifte(ziel, 2, 4); }
    if(K.duft >= K.runde) heile(x, K.duftN, ev);
    if(x.id === 'klein' && x.stern > 4 && Math.random() < (x.stern-4)*.2) schlag(ziel, kraft);
    if(x.id === 'kreuz' && x.stern > 4 && x.extra !== K.runde && Math.random() < (x.stern-4)*.15){ x.extra = K.runde; nochmal(x); }
    return ev;
  }
  if(x.frei > K.runde) throw Error("Ability not ready yet");
  if(!zielOk(K, x, ziel)) throw Error("Not possible right now");
  x.frei = K.runde + 3 + (x.id === 'blick' && x.neu ? 1 : 0) + (x.id === 'spring' && !x.neu && !x.dritt ? 2 : 0) - (x.id === 'spring' && x.stern > 4 ? x.stern-4 : 0) - (!x.warm && ast(K.baum,'quelle',4)); x.warm = true;
  ev.push({t:'kann', auf:x.i, s:x.fn});
  const alle = lebt(K,false), team = lebt(K,true);
  alle.forEach = f => { K.breit = true; for(const [i,g] of alle.entries()) f(g, i); K.breit = false; }; // Flächenangriffe treffen Fledermäuse härter
  const streue = (mal, n) => { laden(K); for(let i=0;i<mal;i++){ const g = lebt(K,false); if(g.length) schlag(zufall(g), n); } };
  const brenne = (g, brand, brandN, springt) => { if(g.hp > 0){ Object.assign(g, {brand, brandN, springt}); if(g.schild > 0){ g.schild = 0; ev.push({t:'sagt', s:`The cocoon around ${g.n} burns up.`}); } } }, T = x.top, stufe = (stark, top) => T ? top : x.stark ? stark : 0;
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
    klein(){ const w = Math.floor(Math.random()*3); ev.push({t:'sagt', s:["The rainbow heals your team.","The rainbow makes your team stronger.","The rainbow dazzles the enemies."][w]});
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
    bolot(){ laden(K); schlag(ziel, kraft + stufe(2,4)); if(ziel.hp > 0 && (x.tribut||0) < 2){ const n = Math.min(ziel.k-1, (T ? 4 : 2)/(ziel.boss ? 2 : 1)); if(n > 0){ x.tribut = (x.tribut||0)+1; ziel.k -= n; x.k += n; ev.push({t:'sagt', s:`${ziel.n} pays tribute: ${n} strength changes hands.`}); } } },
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
  if(K.wache?.hp > 0){ ev.push({t:'sagt', s:`${K.wache.n} jumps in front of the tadpole!`}); triff(K, x, K.wache, x.k, ev); return; } // wer das Team bewacht, bewacht auch sie
  if(q.schild){ q.schild = 0; ev.push({t:'quappe', gut:1, s:`${x.n} misses its bite. The tadpole is protected!`}); dornen(K, x, ev); return; }
  q.herz--; dornen(K, x, ev); ev.push({t:'quappe', s:K.quappe.herz ? `${x.n} snaps at the tadpole!` : "The tadpole dives away. Maybe you will find it again another time."});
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
  if(!x.mager && x.hp <= Math.ceil(x.max*.3)){ Object.assign(x, {mager:1, wut:true, form:null, fi:-1, dunst:0, offen:0}); x.t += 5; ev.push({t:'sagt', s:"The mist falls away. Beneath it stands something gaunt with red eyes."}); return ev; }
  if(x.mager){
    const w = Math.random();
    if(w < .35 && !lebt(K,true).some(f => f.blend > 0)){ const z = zufall(ziele); if(trifft(z, kraft-4, "Red Gaze")){ z.blend = 2; ev.push({t:'sagt', s:`${z.n} is dazzled! Moonlight or a healing potion helps.`}); } return ev; }
    if(w < .85){ const z = ziele.find(f => f.blend > 0) || zufall(ziele); trifft(z, kraft+2+(z.blend > 0 ? 5 : 0), "Bone Hand"); return ev; }
    return reihum(7, "Cold Breath");
  }
  if(x.wechsel === undefined || K.runde >= x.wechsel){
    if(teil < .5 && !x.dunst){ x.dunst = 1; x.form = null; x.fi = -1; x.offen = K.runde+1; x.offenN = 4; ev.push({t:'sagt', s:"The Mistling dissolves. Now it is vulnerable!"}); return ev; }
    const andere = ziele.filter(f => f.i !== x.fi), z = zufall(andere.length ? andere : ziele);
    Object.assign(x, {dunst:0, form:z.id, formS:z.stern, fi:z.i, fart:nachArt(z.id), fname:z.fn, wechsel:K.runde+3}); ev.push({t:'sagt', s:`The mist thickens. In front of you, once more, only paler: ${z.n}!`});
    if(teil < .5) return ev; // solange er stark ist, kostet ihn der Wechsel keinen Zug
  }
  if(x.dunst) return ev;
  if(Math.random() < .5) nachahmen(K, x, ziele, trifft, reihum, kraft, ev); else trifft(zufall(ziele), kraft, "Mist Strike");
  return ev;
}
const blickStufe = x => Math.min(3, Math.floor((1-x.hp/x.max)*4));
function gegnerZug(K, x){
  const ev = [], ab = x.schwach > 0 ? (x.schwach--, 2) : 0;
  if(x.gift > 0){ x.gift--; ev.push({t:'sagt', s:`The poison gnaws at ${x.n}.`}); K.roh = true; triff(K, null, x, x.giftN||4, ev); K.roh = false; if(!x.hp) return ev; }
  if(x.brand > 0){ x.brand--; ev.push({t:'sagt', s:`${x.n} is burning.`}); const noch = x.brand; x.brand = Math.max(1, noch); K.roh = true; triff(K, null, x, x.brandN, ev); K.roh = false; x.brand = noch; if(!x.hp) return ev; }
  if(x.sink > 0){ x.sink--; ev.push({t:'sagt', s:`${x.n} sinks into the mud.`}); K.roh = true; triff(K, null, x, x.sinkN[x.sink], ev); K.roh = false; if(!x.hp) return ev; }
  if(x.schlaf){ x.schlaf--; ev.push({t:'sagt', s:`${x.n} skips a turn.`}); return ev; }
  if(x.blind){ x.blind = false; ev.push({t:'sagt', s:`${x.n} is dazzled and hits nothing.`}); return ev; }
  const kraft = Math.max(1, x.k + x.bonus - ab);
  if(x.irr){
    x.irr--; const opfer = lebt(K,false).filter(g => g !== x);
    ev.push({t:'sagt', s:opfer.length ? `${x.n} is confused and attacks its own side!` : `${x.n} wanders about in confusion.`});
    if(opfer.length) triff(K, x, zufall(opfer), kraft, ev);
    return ev;
  }
  const da = lebt(K,true).filter(f => !(f.halt > 0)), oben = da.filter(f => !f.unten), ziele = oben.length ? oben : da;
  if(!ziele.length) return ev;
  const trifft = (z, n, wie) => { const v = ev.length; ev.push({t:'kann', auf:x.i, s:wie}); triff(K, x, z, Math.max(1, n), ev); return ev.slice(v).some(q => q.t === 'treffer' && q.auf === z.i && q.von === x.i) && z.hp > 0; };
  const reihum = (n, wie) => { ev.push({t:'kann', auf:x.i, s:wie}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, n-ab), ev)); return ev; };
  if(x.bann){ if(Math.random() < .5) nachahmen(K, x, ziele, trifft, reihum, kraft, ev); else trifft(zufall(ziele), kraft, "Empty Stare"); return ev; }
  const wund = x.wund||0; x.wund = 0;
  if(x.id === 'hecht' && x.gang){ // aus dem Schilf heraus holt er sich die Kaulquappe, sonst den schwächsten Frosch
    x.gang = 0; x.offen = K.runde+1; x.offenN = 5; if(K.quappe?.herz > 0) schnapp(K, x, ev); else trifft(schwaechste(ziele, null, 1)[0], kraft+6, "Out of the Reeds"); return ev;
  }
  if(x.fern !== undefined && K.quappe?.herz > 0){
    if(x.fern < 1){ schnapp(K, x, ev); return ev; }
    if(Math.random() < (x.boss ? .45 : .8)){ x.fern--; ev.push({t:'sagt', s:x.fern ? `${x.n} swims closer to the tadpole.` : `${x.n} has almost reached the tadpole!`}); return ev; }
  }
  if(x.id === 'stichling'){ trifft(zufall(ziele), kraft+2*(lebt(K,false).filter(g => g.id === 'stichling').length-1), "Spine Jab"); return ev; }
  if(x.id === 'blindfisch'){ const z = ziele.find(f => f.i === K.hall); trifft(z || zufall(ziele), kraft+(z ? 3 : 0), z ? "Follow the Sound" : "Blind Bite"); return ev; } // hört, wer zuletzt eine Fähigkeit benutzt hat
  if(x.id === 'aal'){ const z = zufall(ziele), n = ziele[(ziele.indexOf(z)+1)%ziele.length]; trifft(z, kraft-2, "Electric Shock"); if(n !== z && n.hp > 0){ ev.push({t:'sagt', s:`The shock jumps over to ${n.n}!`}); triffAlle(K, x, n, Math.ceil(kraft/2), ev); } return ev; }
  if(x.id === 'hecht'){ const w = Math.random(); if(w < .3){ x.gang = 1; x.unten = true; ev.push({t:'sagt', s:"The Old Pike vanishes into the reeds."}); return ev; } if(w < .5) return reihum(8, "Tail Slap"); trifft(zufall(ziele), kraft, "Pike Bite"); return ev; }
  if(x.id === 'stalker'){
    if(!x.haus && x.hp <= x.max/2){ x.haus = 1; x.ort = 'wand'; x.wut = true; x.bonus = 2; x.t += 3; ev.push({t:'sagt', s:"The witch’s house stands up, grabs him with its arms and hurls him to the ground!"}); K.roh = true; triff(K, null, x, 26, ev); K.roh = false; return ev; }
    x.ort = zufall(['dach','wand','tuer'].filter(o => o !== x.ort)); ev.push({t:'zeichne'});
    if(x.ort === 'dach') return reihum(x.wut ? 10 : 8, "Rooftop Leap");
    if(x.ort === 'wand'){ trifft(schwaechste(ziele, null, 1)[0], kraft+2, "Long Tongue"); return ev; }
    trifft(zufall(ziele), kraft-4, "Claw Swipe"); x.offen = K.runde+1; x.offenN = 7; if(x.hp) ev.push({t:'sagt', s:"He rears up. The crystal in his chest is exposed!"}); return ev;
  }
  const er = lebt(K,true).find(f => f.gast);
  if(x.id === 'rwels'){ if(Math.random() < .35){ reihum(6, "Undertow"); if(er?.hp > 0){ ev.push({t:'sagt', s:"The undertow nearly tears him off the rock!"}); triff(K, x, er, 9, ev); } return ev; } trifft(er && Math.random() < .4 ? er : zufall(ziele), kraft, "Giant Maw"); return ev; }
  if(x.id === 'raal'){ // umschlingt den Felsen, bis er genug eingesteckt hat
    if(x.wickel && wund >= 24){ x.wickel = 0; x.offen = K.runde+1; x.offenN = 4; ev.push({t:'sagt', s:"The Giant Eel lets go of the rock!"}); return ev; }
    if(x.wickel && er){ ev.push({t:'kann', auf:x.i, s:"Coil"}); triff(K, x, er, 13, ev); return ev; }
    if(er && Math.random() < .45){ x.wickel = 1; ev.push({t:'sagt', s:"The Giant Eel wraps itself around the rock and squeezes. Hit it hard and it will let go!"}); return ev; }
    if(Math.random() < .35) return reihum(8, "Electric Shock"); trifft(zufall(ziele), kraft, "Snake Bite"); return ev;
  }
  if(x.id === 'uralt'){
    if(wund >= 26 && Math.random() < .6){ ev.push({t:'sagt', s:"A hit in the eye! The Ancient Pike snaps at thin air."}); return ev; }
    const w = Math.random(); if(w < .3) return reihum(9, "Tidal Wave"); if(er && w < .62){ trifft(er, kraft+3, "Ancient Bite"); return ev; } trifft(zufall(ziele), kraft+2, "Ancient Bite"); return ev;
  }
  if(x.id === 'fmaus'){
    if(!K.ablenk && lebt(K,false).some(g => g.id === 'storch') && Math.random() < .4){ K.ablenk = x; ev.push({t:'kann', auf:x.i, s:"Distract"}); return ev; }
    trifft(zufall(ziele), kraft, "Nibble"); return ev;
  }
  if(x.id === 'storch'){ // hält höchstens zweimal pro Kampf einen Frosch im Schnabel, und nie den letzten
    const maus = lebt(K,false).find(g => g.id === 'fmaus'), haelt = lebt(K,true).some(f => f.halt > 0), w = Math.random();
    if(!x.happen && maus && x.hp < x.max/3 && !haelt){ x.happen = 1; maus.hp = 0; maus.weg = 1; ev.push({t:'kann', auf:x.i, s:"Tasty Morsel"}, {t:'sagt', s:"He snaps at the field mouse! She gets away, but her cheese stays in his beak."}, {t:'weg', auf:maus.i}); heile(x, 35, ev); return ev; }
    if(haelt){ if(w < .5) return reihum(8, "Wing Beat"); trifft(zufall(ziele), kraft-2, "Kick"); return ev; }
    const n = x.fang||0, darf = ziele.length > 1 && (n < 1 ? K.runde > 1 : n < 2 && x.hp < x.max/2 && K.runde > x.fangR+3);
    if(darf && w < .4){ const z = zufall(ziele); x.fang = n+1; x.fangR = K.runde; z.halt = 2; if(K.wache === z) K.wache = null; ev.push({t:'kann', auf:x.i, s:"Beak Catch"}, {t:'sagt', s:`Snap! ${z.n} is stuck in the beak.`}); return ev; }
    if(w < .68) return reihum(8, "Wing Beat");
    trifft(zufall(ziele), kraft+2, "Beak Strike"); return ev;
  }
  if(x.id === 'nebling') return neblingZug(K, x, ziele, trifft, reihum, kraft, ev);
  if(x.id === 'milbe'){ if(lebt(K,false).length < 5 && Math.random() < .35){ ruft(K, 'milbe', 1); const m = K.u.at(-1); m.hp = Math.ceil(m.max/2); ev.push({t:'sagt', s:"One mite turns into two!"}); return ev; } trifft(zufall(ziele), kraft, "Pinch"); return ev; }
  if(x.id === 'wespe'){ const z = ziele.find(f => f.stich > 0 && Math.random() < .6) || zufall(ziele); if(trifft(z, kraft+2*Math.min(3, z.stich||0), "Wasp Sting")) z.stich = (z.stich||0)+1; return ev; } // sticht am liebsten dorthin, wo es schon schmerzt
  if(x.id === 'wanze'){ trifft(zufall(ziele), kraft, "Shell Bash"); return ev; }
  if(x.id === 'schwest'){
    const w = Math.random();
    if(!x.finster && x.hp <= x.max/2){ x.finster = 1; x.wut = true; x.t += 4; x.bonus = 2; ev.push({t:'kann', auf:x.i, s:"Darkness"}, {t:'sagt', s:"Black smoke bursts from her wings. She is getting faster!"}); return ev; }
    if(K.traenke > 0 && (x.dieb||0) < 2 && w < .22){ x.dieb = (x.dieb||0)+1; K.traenke--; K.geklaut++; ev.push({t:'kann', auf:x.i, s:"Thieving Grab"}, {t:'sagt', s:"She steals a potion and drinks it all up!"}); heile(x, 25, ev); return ev; }
    if(w < .5) return reihum(x.finster ? 9 : 7, "Hail of Shards");
    trifft(w < .7 ? schwaechste(ziele, null, 1)[0] : zufall(ziele), kraft, "Black Wing"); return ev;
  }
  if(x.id === 'fleder'){
    const z = zufall(ziele); if(Math.random() < .25){ if(trifft(z, 2-ab, "Ultrasound")){ z.taub = 1; ev.push({t:'sagt', s:`${z.n}’s ears are ringing.`}); } return ev; }
    if(trifft(z, kraft, "Night Bite") || !z.hp) heile(x, 4, ev); return ev;
  }
  if(x.id === 'maulwurf'){ // gräbt sich ein und bricht im nächsten Zug unter einem Frosch hervor
    if(x.gang){ x.gang = 0; x.offen = K.runde+1; x.offenN = 4; trifft(zufall(ziele), kraft+4, "Breakthrough"); if(x.hp) ev.push({t:'sagt', s:"The light blinds the mole. It is weakened."}); return ev; }
    const w = Math.random(); if(w < .4){ x.gang = 1; x.unten = true; ev.push({t:'sagt', s:"The mole burrows into the ground."}); return ev; }
    if(w < .65){ const z = zufall(ziele), hatte = z.schild > 0 || z.weicht || z.flink > 0; z.schild = 0; z.weicht = false; z.flink = 0; trifft(z, kraft-5, "Shovel of Dirt"); if(hatte && z.hp) ev.push({t:'sagt', s:`The dirt knocks ${z.n}’s protection away.`}); return ev; }
    trifft(zufall(ziele), kraft, "Digging Claw"); return ev;
  }
  if(x.id === 'hspinne'){
    const freund = lebt(K,false).filter(g => g !== x && !g.schild && !g.unten); if(!x.kokon && freund.length && Math.random() < .4){ x.kokon = 1; const g = zufall(freund); g.schild = 14; ev.push({t:'kann', auf:x.i, s:"Cocoon"}, {t:'schild', auf:g.i}); return ev; }
    const frei = ziele.filter(() => !lebt(K,true).some(q => q.fest > 0)); if(frei.length > 1 && !(x.brand > 0) && Math.random() < .35){ const z = zufall(frei); if(trifft(z, 3-ab, "Sticky Thread")){ z.fest = 1; z.faden = 1; ev.push({t:'sagt', s:`${z.n} is stuck to the thread!`}); } return ev; }
    trifft(zufall(ziele), kraft, "Spider Bite"); return ev;
  }
  if(x.id === 'assel' || x.id === 'kassel'){
    if(x.id === 'kassel' && (x.schritte = (x.schritte||0)+1) > 3){ x.hp = 0; x.weg = 1; ev.push({t:'sagt', s:"The crystal woodlouse vanishes into a crack in the rock!"}); return ev; }
    if(ziele.length > 1 && Math.random() < .4){ ev.push({t:'kann', auf:x.i, s:"Ball Roll"}); zufall2(ziele).slice(0,2).forEach(z => triff(K, x, z, Math.max(1, kraft-1), ev)); return ev; }
    trifft(zufall(ziele), kraft, "Ram"); return ev;
  }
  if(x.id === 'kwurm'){ // die Kruste schluckt fast alles, bricht nach einigen Treffern und wächst nach zwei Runden nach
    const halb = x.hp <= x.max/2; x.kruste ??= 4;
    if(!x.kruste && K.runde > x.bloss){ x.kruste = halb ? 3 : 4; ev.push({t:'sagt', s:"New crystal grows over its skin with a crunch."}); }
    if(halb && !x.wut){ x.wut = true; x.bonus = 2; ev.push({t:'sagt', s:"The Crystal Worm roars. Dust trickles from the ceiling."}); }
    if(x.gang){ x.gang = 0; trifft(zufall(ziele), kraft+5+(halb && !x.bonus ? 2 : 0), "From the Depths"); return ev; }
    const w = Math.random(); if(w < .25){ x.gang = 1; x.unten = true; ev.push({t:'sagt', s:"The Crystal Worm drills into the rock. The ground shakes."}); return ev; }
    if(w < .55) return reihum(halb ? 8 : 6, "Rain of Shards");
    trifft(zufall(ziele), kraft, "Crystal Teeth"); return ev;
  }
  if(x.id === 'skoen'){
    if(!x.neue && x.hp <= x.max/2){ x.neue = 1; ruft(K, 'spiegel', 2-lebt(K,false).filter(g => g.id === 'spiegel').length); ev.push({t:'sagt', s:"She beats her wings, and new mirrors grow out of the ground!"}); return ev; }
    const w = Math.random(); if(w < .3) return reihum(6, "Glass Scream");
    if(w < .5){ const z = zufall(ziele); if(trifft(z, kraft-5, "Dazzling Light")){ z.taub = 1; ev.push({t:'sagt', s:`${z.n} sees nothing but sparks.`}); } return ev; }
    trifft(w < .75 ? schwaechste(ziele, null, 1)[0] : zufall(ziele), kraft, "Wings of Glass"); return ev;
  }
  if(x.id === 'dachs'){
    if(!x.wut && x.hp <= x.max/2){ x.wut = true; x.bonus = 3; ev.push({t:'sagt', s:"The badger growls. His eyes glow even brighter!"}); }
    const wild = Math.max(1, x.k + x.bonus - ab);
    if(Math.random() < .35){ ev.push({t:'kann', auf:x.i, s:"Earth Throw"}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6-ab), ev)); }
    else { ev.push({t:'kann', auf:x.i, s:"Paw Swipe"}); triff(K, x, zufall(ziele), wild, ev); }
    return ev;
  }
  if(x.id === 'reiher'){ // steht still wie ein Ast und stößt ohne Vorwarnung zu
    x.starr = false; const w = Math.random();
    if(w < .2){ x.starr = true; ev.push({t:'sagt', s:"The Grey Heron stands motionless in the water. Hits glance off him."}); return ev; }
    if(w < .5){ ev.push({t:'kann', auf:x.i, s:"Wing Beat"}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:"Beak Stab"}); triff(K, x, zufall(ziele), kraft+2, ev); return ev;
  }
  if(x.id === 'binse'){ // fesselt, aber nie zwei Frösche zugleich
    const w = Math.random(), frei = ziele.filter(f => !lebt(K,true).some(q => q.fest > 0));
    if(w < .35 && frei.length > 1){ const z = zufall(frei); ev.push({t:'kann', auf:x.i, s:"Reed Trap"}); triff(K, x, z, Math.max(1, 5-ab), ev); if(z.hp > 0 && ev.some(v => v.t === 'treffer' && v.auf === z.i)){ z.fest = 1; ev.push({t:'sagt', s:`Reeds wind themselves around ${z.n}!`}); } return ev; }
    if(w < .6){ ev.push({t:'kann', auf:x.i, s:"Net Throw"}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:"Sickle Slash"}); triff(K, x, zufall(ziele), kraft, ev); return ev;
  }
  if(x.id === 'moder'){ // trinkt zweimal von ihrem eigenen Gebräu
    if(x.hp <= x.max*[.6,.3][x.schluck||0]){ x.schluck = (x.schluck||0)+1; ev.push({t:'kann', auf:x.i, s:"The Aunties’ Potion"}); heile(x, 22, ev); return ev; }
    if(Math.random() < .4){ ev.push({t:'kann', auf:x.i, s:"Poison Brew"}); ziele.forEach(z => { const n = ev.length; triffAlle(K, x, z, Math.max(1, 4-ab), ev); if(z.hp > 0 && ev.slice(n).some(v => v.t === 'treffer' && v.auf === z.i)) z.gift = 2-ast(K.baum,'wurzel',2); }); return ev; }
    ev.push({t:'kann', auf:x.i, s:"Ladle Whack"}); triff(K, x, zufall(ziele), kraft, ev); return ev;
  }
  if(x.id === 'raune'){ // zweimal zerfließt sie in Trugbilder
    if(x.hp <= x.max*[.7,.35][x.trug||0]){ x.trug = (x.trug||0)+1; ruft(K, 'trug', 2-lebt(K,false).filter(g => g.id === 'trug').length); ev.push({t:'sagt', s:"Murmur dissolves into the mist. Which one is real?"}); return ev; }
    const w = Math.random(); if(w < .3 && ziele.length > 1){ const z = zufall(ziele); ev.push({t:'kann', auf:x.i, s:"Voices"}); triff(K, x, z, Math.max(1, 4-ab), ev); if(z.hp > 0 && ev.some(v => v.t === 'treffer' && v.auf === z.i)){ z.wirr = 1; ev.push({t:'sagt', s:`${z.n} hears voices that aren’t there.`}); } return ev; }
    if(w < .55){ ev.push({t:'kann', auf:x.i, s:"Murmuring"}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:"Mist Needle"}); triff(K, x, zufall(ziele), kraft, ev); return ev;
  }
  if(x.id === 'tausend'){ // mit jedem verlorenen Viertel öffnen sich mehr Augen
    const s = blickStufe(x), w = Math.random(); if(s > (x.augen||0)){ x.augen = s; ev.push({t:'sagt', s:['',"New eyes are opening!","Eyes are opening everywhere!","ALL THE EYES ARE LOOKING AT YOU."][s]}); }
    if(w < .3){ ev.push({t:'kann', auf:x.i, s:"A Thousand Gazes"}); for(let i=0;i<2+s;i++){ const z = lebt(K,true).filter(f => !f.unten); if(z.length) triff(K, x, zufall(z), Math.max(1, 5-ab), ev); } return ev; }
    if(w < .55){ ev.push({t:'kann', auf:x.i, s:"Stare"}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 6+s-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:"Antler Thrust"}); triff(K, x, zufall(ziele), kraft+s, ev); return ev;
  }
  if(x.id === 'wolf'){ // ab halbem Leben lösen sich einmal zwei Welpen aus ihm
    if(!x.welpen && x.hp <= x.max/2){
      x.welpen = true; ruft(K, 'welpe', 2);
      ev.push({t:'sagt', s:"His shadow tears open. Two pups leap out!"}); return ev;
    }
    const w = Math.random();
    if(w < .35){ ev.push({t:'kann', auf:x.i, s:"Shadow Leap"}); triff(K, x, schwaechste(ziele, null, 1)[0], kraft+2, ev); return ev; }
    if(w < .6){ ev.push({t:'kann', auf:x.i, s:"Night Howl"}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, 7-ab), ev)); return ev; }
    ev.push({t:'kann', auf:x.i, s:"Bite"}); triff(K, x, zufall(ziele), kraft, ev); return ev;
  }
  if(x.boss){
    const junge = lebt(K,false).filter(g => g !== x), w = Math.random();
    if(w < .2 && junge.some(j => !j.bonus)){ junge.forEach(j => j.bonus = 2); ev.push({t:'kann', auf:x.i, s:"Howl"}); return ev; }
    if(w < .5){ ev.push({t:'kann', auf:x.i, s:"Tail Whirl"}); ziele.forEach(z => triffAlle(K, x, z, Math.max(1, (x.id === 'wutfuchs' ? 7 : 5)-ab), ev)); return ev; }
    if(x.id === 'wutfuchs'){ // reißt Wunden, wenn der Biss sitzt
      ev.push({t:'kann', auf:x.i, s:"Tearing Bite"}); const z = zufall(ziele); triff(K, x, z, kraft, ev); const t = K.u[ev.find(v => v.t === 'treffer' && v.von === x.i)?.auf];
      if(t?.hp > 0 && Math.random() < .7){ t.blut = 3-ast(K.baum,'wurzel',2); ev.push({t:'sagt', s:`${t.n} is bleeding! A healing potion stops the wound.`}); }
      return ev;
    }
    ev.push({t:'kann', auf:x.i, s:"Bite"});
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
    else if(art === 'quell'){ const f = K.u.find(x => x.frosch && !x.hp); lebt(K,true).forEach(x => heile(x, 7, ev)); if(f){ frisch(f); f.hp = 7; ev.push({t:'sagt', s:`The rain wakes ${f.n}!`}); } }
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
const STUETZ = [{n:"Circle of Reeds", boss:'binse', wer:['egel','binse','egel'], ruf:"Aunty Rush is sharpening her sickle."}, {n:"Sunken Kitchen", boss:'moder', wer:['geist','moder','geist'], ruf:"Aunty Mould is stirring a cauldron bigger than she is."}, {n:"Hill of Voices", boss:'raune', wer:['raune'], ruf:"Aunty Murmur stands at the very top. And at the bottom. And behind you."}];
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
  {q:'blatt', nr:3, t:"A sprout grows from its head. It always points it to where the sun would be, up above."},
  {q:'augen', nr:12, t:"In the report it still had four eyes. The fifth one has not let you out of its sight since."},
  {q:'glut', nr:20, t:"A small flame burns on its head, even under water. The others warm themselves on it."},
  {q:'ton', nr:31, t:"It still sings. Nobody down here covers their ears any more."},
  {q:'stern', nr:8, t:"There is night inside its skin. It has never seen the sky and carries it around all the same."},
  {q:'moos', nr:17, t:"A garden grows on it. Tiny snails live there and pay no rent."},
  {q:'blase', nr:26, t:"It lives in its own bubble and waves to you from inside."},
  {q:'doppel', nr:22, t:"Two tails, two opinions. Most of the time it swims in circles."},
  {q:'horn', nr:35, t:"It drilled a hole in the cage door with its horn. For all the others."},
  {q:'schatten', nr:38, t:"Its shadow swims a little way behind it. It is just a bit too slow."}
];
// Seine Hütte: Stufen und Einrichtung. b: Bretter, s: Staub, z: Zutaten; ohne Preis ist es ein Andenken
const HUTTE = [null, {n:"Straw Shelter", b:10}, {n:"Wooden Hut", b:25, z:{harz:5}}, {n:"Cozy Den", b:50, s:500, z:{leuchtmoos:6}}];
const MOEBELPLATZ = {bett:"Bed", boden:"Floor", wand:"Wall", decke:"Ceiling", ding:"Favorite Thing"};
const MOEBELWARE = {
  nest:{p:'bett', n:"Moss Nest", b:2}, haengebett:{p:'bett', n:"Hammock", b:4}, teppich:{p:'boden', n:"Patchwork Rug", b:3}, moosteppich:{p:'boden', n:"Moss Rug", b:2, z:{leuchtmoos:2}},
  schild:{p:'wand', n:"His Old Sign"}, bild:{p:'wand', n:"Picture of You Both"}, muschelvorhang:{p:'wand', n:"Shell Curtain", b:2, z:{perle:1}},
  gluehlampe:{p:'decke', n:"Firefly Lamp", b:3}, mobile:{p:'decke', n:"Moon Mobile", b:3}, schloss:{p:'ding', n:"Open Cage Lock"}, napf:{p:'ding', n:"Food Bowl", b:1}, ball:{p:'ding', n:"Favorite Ball", b:1}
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
  tausch:  {wer:0, macht:0, gib:"4 of your most common ingredients", nimm:"2 rare ingredients"},
  moor:    {wer:0, macht:1, gib:"2 shadow threads", nimm:"3 tiles of moor"},
  rezept:  {wer:1, macht:2, gib:"a breath of frog magic (every frog loses 10 life for this trip)", nimm:"an unknown recipe"},
  traenke: {wer:1, macht:1, gib:"a drop of altar water", nimm:"two strong potions"},
  blick:   {wer:2, macht:1, gib:"a drop of altar water", nimm:"a clear view through all the mist"},
  kraft:   {wer:2, macht:2, gib:"a breath of frog magic (every frog loses 10 life for this trip)", nimm:"a magic crystal"}
};

/* ---------- Zutaten und Tränke ---------- */
const ZUTAT = { // schritt: Handgriff beim Brauen
  kraut:  {n:"Moonwort", wo:"meadow and weeds", schritt:'kraut'},
  pilz:   {n:"Forest Mushrooms", eins:"Forest Mushroom", wo:"meadow and weeds", schritt:'pilz'},
  sonne:  {n:"Sunwort", wo:"Meadow in the Great Oak, only by day", schritt:'kraut', p:24},
  tau:    {n:"Night Dew", wo:"Meadow in the Great Oak, only at night", schritt:'tropf', p:30},
  wermut: {n:"Wormwood", wo:"Weeds", schritt:'kraut', p:24},
  harz:   {n:"Resin", wo:"Tree stumps", schritt:'schmelz', p:24},
  beere:  {n:"Thornberries", eins:"Thornberry", wo:"Thorn bushes", schritt:'moerser', p:24},
  salz:   {n:"Rock Salt", wo:"old stones", schritt:'moerser', p:24},
  quell:  {n:"Spring Water", wo:"enchanted springs", schritt:'tropf', p:45, stufe:2},
  faden:  {n:"Shadow Threads", eins:"Shadow Thread", wo:"Shadow Creature", p:45, stufe:2},
  farn:   {n:"Fern Blossoms", eins:"Fern Blossom", wo:"at night on the meadow, very rare", schritt:'kraut'},
  splitter:   {n:"Crystal Shards", wo:"Crystal Cave: geodes, tracks and walls", schritt:'moerser', tief:1},
  leuchtmoos: {n:"Glowmoss", wo:"Crystal Cave: walls and bats", schritt:'kraut', tief:1},
  perle:      {n:"Cave Pearls", eins:"Cave Pearl", wo:"Crystal Cave, rare", schritt:'tropf', tief:1}
};
// z: Zutaten, p: Preis des Rezepts, ruf: ab diesem Ansehen verkauft es die Elster, kampf: im Kampf einsetzbar
const TRANK = {
  trank:   {n:"Healing Potion", z:{kraut:4,pilz:2}, kampf:1, farbe:'#e86a7c', txt:"+15 life for the weakest frog. Wakes all exhausted frogs at the altar."},
  gross:   {n:"Big Healing Potion", z:{kraut:4,sonne:2,quell:1}, kampf:1, farbe:'#ff8fa8', p:220, stufe:2, ruf:15, txt:"+30 life for the weakest frog."},
  baer:    {n:"Bear Potion", z:{beere:3,harz:2,pilz:2}, kampf:1, farbe:'#b5703f', p:140, ruf:0, txt:"Your team deals 2 more damage for 3 rounds."},
  rinde:   {n:"Bark Potion", z:{harz:3,salz:2,kraut:2}, kampf:1, farbe:'#9a7a52', p:140, ruf:0, txt:"Your team takes 2 less damage for 3 rounds."},
  queck:   {n:"Quickening Potion", z:{tau:3,beere:2,quell:1}, kampf:1, farbe:'#a9e4ee', p:300, stufe:2, ruf:35, txt:"All abilities are ready again at once."},
  nebel:   {n:"Mist Potion", z:{tau:2,wermut:3,faden:1}, kampf:1, farbe:'#b9b4cf', p:320, stufe:2, ruf:35, txt:"All enemies skip a turn. Doesn’t work on bosses."},
  locke:   {n:"Luring Elixir", z:{sonne:2,beere:2,wermut:1}, farbe:'#f2a65a', p:160, ruf:0, txt:"The next bait is ready at once and attracts rare frogs twice as often."},
  ernte:   {n:"Harvest Potion", z:{sonne:3,salz:1,kraut:2}, farbe:'#c9d65a', p:150, ruf:0, txt:"The next meadow gives double loot."},
  daemmer: {n:"Twilight Potion", z:{tau:2,sonne:2,faden:1}, farbe:'#8d62c9', p:240, stufe:2, ruf:15, txt:"Day turns to night at once, and night into a new morning."},
  glueck:  {n:"Luck Potion", z:{farn:1,quell:2,faden:2}, farbe:'#ffd36a', p:450, stufe:3, ruf:60, txt:"The next dungeon boss is sure to leave a magic crystal."},
  // Vogelfutter fürs Vogelhaus. futter: diese Art Ware bringt die Elster am nächsten Tag vor allem mit
  koerner: {n:"Seed Mix", z:{sonne:3,pilz:2}, futter:'deko', farbe:'#e2b75e', p:90, ruf:-20, txt:"The next day the magpie brings more decorations."},
  beeren:  {n:"Berry Dumplings", z:{beere:3,harz:1}, futter:'zutat', farbe:'#8f3a6a', p:90, ruf:-20, txt:"The next day the magpie brings more ingredients."},
  wurzel:  {n:"Root Feed", z:{wermut:3,salz:1}, futter:'boden', farbe:'#8d6a3f', p:110, ruf:0, txt:"The next day the magpie brings more ground for habitats."},
  krokant: {n:"Beetle Brittle", z:{harz:2,pilz:3}, futter:'koeder', farbe:'#4a9aa6', p:110, ruf:0, txt:"The next day the magpie brings more baits."},
  tinte:   {n:"Ink Cake", z:{tau:2,beere:2}, futter:'rezept', farbe:'#4a4f8f', p:180, stufe:2, ruf:10, txt:"The next day the magpie brings more recipes."},
  glitzer: {n:"Glitter Feed", z:{faden:2,quell:1}, futter:'glitzer', farbe:'#d6c7f5', p:260, stufe:2, ruf:25, txt:"The next day everything on offer is one step rarer."},
  honig:   {n:"Little Honey Cakes", z:{sonne:2,quell:1}, futter:'honig', farbe:'#f2b04a', p:120, ruf:-100, txt:"Raises your standing by 8. The next day the magpie is sure to come, and in a peaceful mood."},
  echo:    {n:"Echo Potion", z:{leuchtmoos:2,tau:2,faden:1}, kampf:1, farbe:'#8fe8ff', p:360, stufe:2, ruf:30, tief:1, txt:"The next ability works twice."},
  splitt:  {n:"Shard Potion", z:{splitter:3,salz:2,harz:1}, kampf:1, farbe:'#9f8af0', p:260, ruf:10, tief:1, txt:"For 4 rounds all attackers hurt themselves for 4."},
  leucht:  {n:"Glow Potion", z:{leuchtmoos:3,perle:1,sonne:2}, farbe:'#8dffc0', p:420, stufe:2, ruf:40, tief:1, txt:"The next spawn is three times as likely to bring a surprise."},
  // Kombinationstränke aus dem Kristallkessel: zwei fertige Tränke, beide Wirkungen in einem Zug
  moospanzer: {n:"Moss Armour", z:{}, von:['trank','rinde'], kampf:1, farbe:'#7fae58', txt:"+15 life for the weakest frog, and your team takes 2 less damage for 3 rounds."},
  baerenwut:  {n:"Bear’s Fury", z:{}, von:['baer','queck'], kampf:1, farbe:'#d2603a', txt:"Your team deals 2 more damage for 3 rounds, and all abilities are ready at once."},
  goldernte:  {n:"Golden Harvest", z:{}, von:['ernte','glueck'], farbe:'#ffc23a', txt:"The next meadow gives double loot, and the next dungeon boss is sure to leave a magic crystal."}
};
const REZEPT = Object.keys(TRANK).filter(k => !TRANK[k].von);
// Kessel: n Tränke auf einmal; der letzte mischt auch fertige Tränke
const KESSEL = [null, {n:"Old Cauldron", kann:1}, {n:"Copper Cauldron", kann:3, s:600, z:{harz:6,salz:6,quell:2}, t:"Brews up to 3 of the same potion at once."}, {n:"Crystal Cauldron", kann:5, s:2000, z:{splitter:12,leuchtmoos:8,perle:3}, t:"Brews up to 5 of the same potion at once and combines two finished potions into one."}];
// Rezepte und Zutaten sind ganz normale Waren der Elster
for(const k in TRANK) if(TRANK[k].p) WARE['r_'+k] = {tief:TRANK[k].tief, n:"Recipe: "+TRANK[k].n, p:TRANK[k].p, art:'rezept', stufe:TRANK[k].stufe, rezept:k, txt:TRANK[k].txt};
for(const k in ZUTAT) if(ZUTAT[k].p) WARE['z_'+k] = {n:'3 × '+ZUTAT[k].n, p:ZUTAT[k].p, art:'zutat', stufe:ZUTAT[k].stufe, zutat:k, txt:"For brewing in the cauldron."};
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
const lockt = (id,put) => FROSCH[id].sel !== "rare" || id === 'rusalka' && ['seerose','laterne'].every(d => put.some(x => x.id === d));

/* ---------- Köder ---------- */
const SICHER = 10; // spätestens beim zehnten Köder kommt eine seltene Art, sofern Platz ist
function anbiss(k, grid, frogs, pech, faktor=1){
  const W = WARE[k], da = Object.keys(FROSCH).filter(id => (W.h === 'k' ? HOEHLENART.includes(id) || TIEFENART.includes(id) : !FROSCH[id].nur && (!W.h || FROSCH[id].h === W.h)) && (frogs.includes(id) || platz(grid,frogs,FROSCH[id].h) > 0));
  if(W.h === 'k'){ const n = da.filter(id => HOEHLENART.includes(id)), t = da.filter(id => TIEFENART.includes(id)); return {id:!n.length ? null : zufall(t.length && Math.random() < W.r*faktor ? t : n), pech}; } // zählt nicht zum Pechschutz der seltenen Waldfrösche
  const selten = W.r ? da.filter(id => FROSCH[id].sel === "rare") : [], normal = da.filter(id => FROSCH[id].sel !== "rare");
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
const RUFSTUFE = ruf => ruf <= -50 ? "annoyed" : ruf < 0 ? "suspicious" : ruf === 0 ? "neutral" : ruf < 50 ? "friendly" : "trusting";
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
