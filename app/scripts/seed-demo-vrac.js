// Historique de démo pour les captures simulateur (stèle, MES GANGS) — barème recopié de src/domain/scoring.ts.
// Usage : node scripts/seed-demo-vrac.js > vrac.json (voir sim-seed.sh). Outil de vérification, jamais importé par l'app.
let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
const score = c => c === 0 ? 0 : c <= 7 ? c : c <= 10 ? c*2 : c <= 13 ? c*3 : c <= 15 ? c*4 : 80;
const pick = () => { const r = rnd(); return r < .78 ? 1+Math.floor(rnd()*7) : r < .95 ? 8+Math.floor(rnd()*3) : r < .995 ? 11+Math.floor(rnd()*3) : 14; };
const players = {0:{id:0,prenom:'Eric'},1:{id:1,prenom:'Damien'},2:{id:2,prenom:'Pierre'},3:{id:3,prenom:'Bruno'}};
function game(i, ts, lieu) {
  const rounds = []; const tot = [0,0,0,0];
  while (Math.max(...tot) < 100) {
    const w = Math.floor(rnd()*4); const cc = {};
    for (const p of [0,1,2,3]) { cc[p] = p === w ? 0 : pick(); tot[p] += score(cc[p]); }
    rounds.push({cardCounts: cc});
  }
  return {id:`demo-${i}`, leagueId:'demo', archivedAt: ts, players, rounds, status:'terminee', gofCount: Math.floor(rnd()*3), lieu};
}
const d = (y,m,dd,h) => new Date(y,m-1,dd,h).getTime();
const parties = [
  game(1, d(2026,7,8,21), 'Chez Damien'), game(2, d(2026,7,8,22), 'Chez Damien'), game(3, d(2026,7,8,23), 'Chez Damien'),
  game(4, d(2026,8,11,20), 'Chez Pierre'), game(5, d(2026,8,11,21), 'Chez Pierre'), game(6, d(2026,8,11,22), 'Chez Pierre'), game(7, d(2026,8,11,23), 'Chez Pierre'),
];
process.stdout.write(JSON.stringify({schemaVersion:1, parties}));
