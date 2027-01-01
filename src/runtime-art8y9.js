
/* =====================================================================
   HEROES IN EIGHTY ART STYLES: the families. This comes after every hero.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
/* families: styles that look alike sit side by side in the Library */
ARTSTYLE.families = [
  ['Pixels and screens', 'pixel handheld voxel lowpoly glitch term holo heat'],
  ['Comics and street art', 'pop manga noir hose kawaii graffiti stencil tattoo'],
  ['Drawing and painting', 'sketch crayon chalk water oil points inkwash scratch'],
  ['Prints and paper', 'woodcut ukiyo engrave riso news paper origami quill card'],
  ['Cloth and thread', 'stitch knit felt string sequin fur denim tartan tiedye'],
  ['Toys and sweets', 'clay foil jelly ginger beads bricks bubble'],
  ['Carved and built', 'marble wood ice sand china wicker topiary'],
  ['Metal and machines', 'chrome brass scrap wire enamel circuit blueprint'],
  ['Old world and modern art', 'glass mosaic greek page cave folk deco bauhaus cubist psyche'],
  ['Light and elements', 'neon synth galaxy lava flame shadow contour']
].map(f => [f[0], f[1].split(' ')]);
{
  const at = new Map(), fam = new Map(); ARTSTYLE.families.forEach((f, i) => f[1].forEach((k, j) => { at.set(k, i * 100 + j); fam.set(k, f[0]); }));
  const mine = ADD.filter(d => d.style), rest = ADD.filter(d => !d.style), key = d => d.id.split('-')[1]; mine.forEach((d, i) => { d.fam = fam.get(key(d)); d.n9 = i; });
  mine.sort((a, b) => at.get(key(a)) - at.get(key(b)) || a.n9 - b.n9); for (const d of mine) delete d.n9; ADD.length = 0; for (const d of rest.concat(mine)) ADD.push(d);
}
