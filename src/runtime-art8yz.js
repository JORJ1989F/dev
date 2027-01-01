
/* =====================================================================
   HEROES, ENEMIES AND GROUNDS IN EIGHTY ART STYLES: all in the same families,
   in the same order, each boss at the end of its style. This comes last.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
{
  const at = new Map(), fam = new Map(); ARTSTYLE.families.forEach((f, i) => f[1].forEach((k, j) => { at.set(k, i * 100 + j); fam.set(k, f[0]); }));
  const key = d => d.id.split('-')[1], foe = d => ['Heroes', 'Enemies', 'Ground'].indexOf(d.cat), boss = d => d.p && d.p.boss ? 1 : 0, mine = ADD.filter(d => d.style), rest = ADD.filter(d => !d.style); mine.forEach((d, i) => { d.fam = fam.get(key(d)); d.n9 = i; });
  mine.sort((a, b) => foe(a) - foe(b) || at.get(key(a)) - at.get(key(b)) || boss(a) - boss(b) || a.n9 - b.n9); for (const d of mine) delete d.n9; ADD.length = 0; for (const d of rest.concat(mine)) ADD.push(d);
}
