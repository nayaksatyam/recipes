// Illustrations, drawn in SVG. <div data-art="bowl"> is filled with ART.bowl().
const ART = (() => {
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const at = (x, y, r, k, body) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${body}</g>`;
  const egg = `<path d="M-72-8C-78-52-34-70 2-62 40-74 78-40 70-4 82 34 46 66 8 58-30 74-76 42-72-8Z" fill="#fffdf6" stroke="#e9d9bd" stroke-width="4"/><circle cx="2" cy="-2" r="29" fill="#ff9d0a"/><path d="M-15-8A19 19 0 0 1 0-21" fill="none" stroke="#ffe0a0" stroke-width="6" stroke-linecap="round"/>`;
  const ring = `<circle r="11" fill="#d9efb0" stroke="#3f8f35" stroke-width="7"/>`;
  const nut = `<path d="M-10 0A10 9 0 0 1 10 0Z" fill="#d99a4e" stroke="#a96a2a" stroke-width="2"/>`;
  const flake = `<path d="M-6-3 3-6 7 2-2 6Z" fill="#c4281a"/>`;
  const beef = `<path d="M-58-10C-36-34-14 4 10-16 30-32 48-20 60-8 50 20 26 10 8 24-14 38-44 26-58-10Z" fill="#8a4030"/><path d="M-46-6C-26-18-8 12 14-4 30-14 42-10 50-4" fill="none" stroke="#e6b7a0" stroke-width="7" stroke-linecap="round"/>`;
  const sprout = `<path d="M-46 10C-20-16 10 18 40-6" fill="none" stroke="#cfc3a2" stroke-width="13" stroke-linecap="round"/><path d="M-46 10C-20-16 10 18 40-6" fill="none" stroke="#fffbea" stroke-width="9" stroke-linecap="round"/><ellipse cx="44" cy="-9" rx="13" ry="9" fill="#f0cf4a" stroke="#b9962a" stroke-width="2"/>`;
  const lemon = `<circle r="58" fill="#f4d400" stroke="#2b1410" stroke-width="4"/><circle r="49" fill="#fffbe0"/>` +
    [0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a})" d="M0-7 18-38Q0-52-18-38Z" fill="#ffe95c"/>`).join('');
  const chili = `<path d="M-90 6C-50-34 40-34 104 26 40 20-20 44-90 6Z" fill="#c4281a"/><path d="M-86 4C-104 0-112-12-126-14" fill="none" stroke="#2f7d3b" stroke-width="12" stroke-linecap="round"/><path d="M-50-8C-10-22 30-14 58 2" fill="none" stroke="#f0806c" stroke-width="7" stroke-linecap="round"/>`;
  const scallion = `<path d="M-150 0H20" stroke="#fffdf0" stroke-width="26" stroke-linecap="round"/><path d="M-60 0H40" stroke="#b9dd86" stroke-width="26"/><path d="M30-4C80-10 120-44 180-50M30 4C90 6 130 22 190 14" fill="none" stroke="#2f7d3b" stroke-width="18" stroke-linecap="round"/><path d="M-160 0l-22-12M-162 2h-26M-160 5l-20 13" stroke="#fffdf0" stroke-width="4" stroke-linecap="round"/>`;

  const noodles = (R, n, cx, cy, flat, w, r) => {
    let o = '';
    for (let i = 0; i < n; i++) {
      const a = r() * 6.28, b = a + 1.7 + r() * 2.6, q = () => ((r() - .5) * R * 1.5).toFixed(0);
      const X = t => (Math.cos(t) * R).toFixed(0), Y = t => (Math.sin(t) * R).toFixed(0);
      const d = `M${X(a)} ${Y(a)}C${q()} ${q()} ${q()} ${q()} ${X(b)} ${Y(b)}`;
      const c = ['#f6dfae', '#efcf94', '#e5bc78', '#fae9c4'][i % 4];
      o += `<path d="${d}" stroke="#a8743a" stroke-width="${w + 4}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/>`;
    }
    return `<g transform="translate(${cx} ${cy}) scale(1 ${flat})" fill="none" stroke-linecap="round">${o}</g>`;
  };
  const svg = (w, h, label, b) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${b}</svg>`;

  const bowl = () => {
    const r = rng(77);
    let bits = '';
    [[150, 215, 20], [440, 400, -30], [170, 400, 60], [330, 470, 10], [300, 130, -12]].forEach(p => bits += at(...p, 1.05, beef));
    [[120, 310, 40], [400, 150, -20], [250, 440, -50], [470, 300, 80]].forEach(p => bits += at(...p, 1, sprout));
    bits += at(235, 270, -10, 1.15, egg) + at(375, 315, 70, 1.1, egg);
    const scatter = (n, s, k) => { for (let i = 0; i < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 215; bits += at((300 + Math.cos(a) * d).toFixed(0), (300 + Math.sin(a) * d).toFixed(0), (r() * 360).toFixed(0), k, s); } };
    scatter(24, ring, .95); scatter(26, nut, 1); scatter(44, flake, .9);
    return svg(600, 600, 'Bowl of rice noodles with beef, two eggs, green onions, peanuts and chili flakes',
      `<circle cx="300" cy="300" r="294" fill="#2b1410"/><circle cx="300" cy="300" r="276" fill="#fff"/><circle cx="300" cy="300" r="252" fill="#5a2a18"/><clipPath id="b"><circle cx="300" cy="300" r="250"/></clipPath><g clip-path="url(#b)">${noodles(250, 64, 300, 300, 1, 15, r)}${bits}</g>`);
  };
  const table = () => svg(760, 560, 'Eggs, green onion, chili, lemon, noodles and bean sprouts', 
    `<circle cx="385" cy="300" r="172" fill="#2b1410"/><circle cx="385" cy="300" r="156" fill="#5a2a18"/><clipPath id="t"><circle cx="385" cy="300" r="154"/></clipPath><g clip-path="url(#t)">${noodles(154, 46, 385, 300, 1, 13, rng(31))}</g>` +
    at(395, 295, 10, 1.25, egg) + at(205, 112, -10, 1, scallion) + at(600, 110, 28, 1.05, chili) + at(645, 300, 0, 1.25, lemon) +
    at(110, 270, -20, 1.2, egg) + at(130, 450, 24, 1.3, beef) + at(610, 470, -12, 1.3, sprout) + at(560, 505, 14, 1.2, sprout) +
    [[245, 490], [285, 520], [205, 525], [50, 370], [735, 205]].map(p => at(...p, 0, 1.3, ring)).join('') +
    [[430, 60], [455, 88], [715, 420], [30, 190]].map((p, i) => at(...p, i * 50, 1.6, nut)).join(''));

  const layer = (label, b) => svg(480, 170, label, b);
  const layers = {
    eggs: () => layer('Two eggs on a plate', `<ellipse cx="240" cy="98" rx="200" ry="58" fill="#8f1a10"/><ellipse cx="240" cy="88" rx="200" ry="58" fill="#fff"/><ellipse cx="240" cy="88" rx="158" ry="42" fill="#f3e6d8"/><g transform="translate(168 86) scale(1.05 .55)">${egg}</g><g transform="translate(314 88) scale(1.05 .55)">${egg}</g>`),
    sprouts: () => { const r = rng(9); let b = ''; for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = Math.sqrt(r()); b += at((240 + Math.cos(a) * d * 150).toFixed(0), (86 + Math.sin(a) * d * 36).toFixed(0), (r() * 50 - 25).toFixed(0), .95, sprout); } return layer('Bean sprouts', b); },
    sauce: () => layer('Sauce', `<path d="M60 84C70 30 190 44 250 34 330 22 424 44 420 88 416 130 330 118 300 140 262 158 236 126 190 130 120 138 52 128 60 84Z" fill="#3a170d"/><path d="M110 78C140 54 200 62 244 54" fill="none" stroke="#8d4a2c" stroke-width="9" stroke-linecap="round"/>`),
    noodles: () => layer('Rice noodles, beef and green onions in the pot', `<path d="M36 74V104C36 176 444 176 444 104V74Z" fill="#2b1410"/><ellipse cx="240" cy="74" rx="204" ry="62" fill="#2b1410"/><clipPath id="n"><ellipse cx="240" cy="74" rx="190" ry="54"/></clipPath><g clip-path="url(#n)">${noodles(190, 48, 240, 74, .29, 14, rng(55))}${at(150, 66, 10, .8, beef)}${at(300, 90, -14, .8, beef)}${at(320, 48, 20, .7, beef)}${[[210, 48], [230, 96], [110, 88], [380, 74], [265, 66]].map(p => at(...p, 0, .8, ring)).join('')}</g>`)
  };
  return { bowl, table, ...layers };
})();
const drawArt = () => document.querySelectorAll('[data-art]').forEach(e => { if (!e.firstChild) e.innerHTML = ART[e.dataset.art](); });
