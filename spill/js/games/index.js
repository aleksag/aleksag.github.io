// Game registry. One entry per game; the implementation lives in ./<id>.js and is lazy-loaded.
// controls: 1B = one button per player · 2B = left/right buttons · DR = drag/pointer · TB = turn-based shared board
// ready: set to true once ./<id>.js exists (menu shows "snart" otherwise).
const g = (id, name, controls, roundsToWin, tint, howTo, music = 'calm') =>
  ({ id, name, controls, orientation: 'landscape', roundsToWin, tint, howTo, music, ready: false });

export const GAMES = [
  g('sumo', 'Bollebryting', '1B', 3, '#ffd9a8', 'Trykk for å stange! Dytt den andre ut av ringen.', 'frantic'),
  g('airhockey', 'Lufthockey', 'DR', 2, '#cfe8ff', 'Dra klubba di rundt og skyt pucken i det andre målet. Først til 3 mål tar runden.', 'frantic'),
  g('kake', 'Siste kake', '1B', 3, '#ffd6e7', 'Vent til gjøkuret kimer – trykk så fort du kan! Trykker du for tidlig, mister du runden.', 'calm'),
  g('tictactoe', 'Kryss & Bolle', 'TB', 3, '#e8e0ff', 'Trykk på en rute. Tre på rad vinner!', 'calm'),
  g('pingpong', 'Bordtennis', 'DR', 2, '#d6f5dc', 'Dra racketen opp og ned på din halvdel. Først til 7 poeng tar runden.', 'frantic'),
  g('orm', 'Ormekamp', '2B', 3, '#d6f5dc', 'Sving til venstre og høyre. Ikke kjør på sporet!', 'frantic'),
  g('checkers', 'Damspill', 'TB', 1, '#f3e1c7', 'Trykk på en brikke, så på ruten den skal til. Du må ta når du kan!'),
  g('slott', 'Slottskrig', '1B', 2, '#e8e0ff', 'Hold inne for å lade, slipp for å kaste kålhodet. Treff det andre slottet!'),
  g('stjerne', 'Stjernekast', '1B', 2, '#d6f5dc', 'Trykk for å kaste stjerner. Kutt flest bambusstengler på tid!', 'frantic'),
  g('muldvarp', 'Muldvarpjakt', 'DR', 2, '#e9d5bd', 'Trykk på muldvarpene i din egen hage. Gull gir ekstra poeng!', 'frantic'),
  g('kniv', 'Knivkast', '1B', 2, '#ffd9a8', 'Trykk for å kaste kniven i stokken. Treffer du en annen kniv, taper du!'),
  g('krabbe', 'Krabbevolley', '1B', 3, '#ffe9a8', 'Trykk for å hoppe og slå ballen over nettet.', 'frantic'),
  g('drone', 'Dronekamp', '1B', 2, '#cfe8ff', 'Hold for å fyre opp dronen – den skyter av seg selv. Tre treff og du er ute!', 'frantic'),
  g('mynt', 'Myntregn', '2B', 2, '#fff2a8', 'Gå til venstre og høyre. Fang mynter, unngå ambolter!', 'frantic'),
  g('fyrverkeri', 'Fyrverkeri', '1B', 3, '#ffd6e7', 'Trykk for å sende fyrverkeriet videre før lunta brenner opp!', 'frantic'),
  g('kurv', 'Kurvkast', '1B', 2, '#ffd9a8', 'Trykk for å hoppe, trykk igjen for å kaste. Flest kurver på 30 sekunder!', 'frantic'),
  g('straff', 'Straffespark', '1B', 1, '#d6f5dc', 'Skytter: trykk når sikten er riktig. Keeper: trykk for å stupe. Fem spark hver.'),
  g('flipper', 'Duell-flipper', '1B', 2, '#e8e0ff', 'Trykk for å slå flipperne dine. Få ballen forbi den andre!', 'frantic'),
  g('fiske', 'Fiskefeide', '1B', 2, '#cfe8ff', 'Trykk for å dra opp fisken når den napper. Flest fisk vinner!'),
  g('stjernefangst', 'Stjernefangst', '1B', 2, '#e8e0ff', 'Trykk for å slippe tauet og fange stjerner i luften.'),
  g('bilrace', 'Bilrace', '1B', 2, '#ffd6d6', 'Hold for å svinge, slipp for å kjøre rett fram. Tre runder!', 'frantic'),
  g('bowling', 'Bowling', '1B', 1, '#cfe8ff', 'Trykk for å stoppe sikten, trykk igjen for kraft. Fem omganger.'),
  g('kanon', 'Kanonbåter', 'DR', 2, '#cfe8ff', 'Dra båten din opp og ned. Ikke la kanonkulene slippe forbi!', 'frantic'),
  g('tyv', 'Grønnsakstyven', '2B', 2, '#d6f5dc', 'Tyven stjeler gulrøtter, hunden vokter. Bytt roller hver runde!'),
  g('ko', 'Kø-kaos', '1B', 2, '#ffe9a8', 'Trykk for å sende kyllingen over veien. Flest kyllinger over vinner!', 'frantic'),
  g('minigolf', 'Minigolf', 'DR', 1, '#d6f5dc', 'Dra bakover og slipp for å slå. Færrest slag på seks hull vinner.'),
  g('bue', 'Bueskyting', '1B', 1, '#ffd9a8', 'Trykk for å sikte og skyte. Pass på vinden! Fem piler hver.'),
  g('robot', 'Robotring', '1B', 2, '#e0e0f0', 'Trykk for å dashe og sage av den andre roboten.', 'frantic'),
  g('pirajaflukt', 'Pirajaflukt', '1B', 2, '#cfe8ff', 'Hamre på knappen for å svømme over elva. Stopper du, tar pirajaen deg!', 'frantic'),
  g('muserace', 'Muserace', '1B', 2, '#ffe9a8', 'Hamre for å løpe, og trykk i riktig øyeblikk for å hoppe over hindre.', 'frantic'),
  g('disko', 'Diskoduell', '2B', 1, '#ffd6e7', 'Trykk venstre eller høyre i takt med pilene!', 'frantic'),
  g('frosk', 'Froskeslaget', '1B', 2, '#d6f5dc', 'Trykk for å skyte ut tunga og fange fluer. Stjel fluene til den andre!'),
  g('tank', 'Tanksduell', '2B', 3, '#e9e4c7', 'Sving til venstre og høyre. Skuddene spretter i veggene!', 'frantic'),
];
export const byId = (id) => GAMES.find((x) => x.id === id);

export const CONTROL_LABEL = { '1B': '1 knapp', '2B': '2 knapper', DR: 'Dra', TB: 'Brett' };
export const KEY_HINT = {
  '1B': ['Trykk på venstre halvdel · eller Mellomrom', 'Trykk på høyre halvdel · eller Enter'],
  '2B': ['Trykk venstre/høyre på din halvdel · eller A / D', 'Trykk venstre/høyre på din halvdel · eller ← / →'],
  DR: ['Dra på din halvdel · eller W A S D + Mellomrom', 'Dra på din halvdel · eller piltaster + Enter'],
  TB: ['Trykk på brettet · eller W A S D + Mellomrom', 'Trykk på brettet · eller piltaster + Enter'],
};
export const SOLO_HINT = {
  '1B': 'Trykk hvor som helst på skjermen · eller Mellomrom / Enter',
  '2B': 'Trykk til venstre eller høyre på skjermen · eller A / D, eller piltastene',
  DR: 'Dra på din halvdel (til venstre) · eller piltaster / WASD + Mellomrom',
  TB: 'Trykk på brettet · eller piltaster / WASD + Mellomrom',
};
