// Artes do display Fini: o mesmo desenho gera o impresso (arte-final) e o conteúdo animado das placas de LED.
(function () {
  const PINK = '#FE2E7A', ESC = '#C70E55', CLARO = '#FF6FA9', AMAR = '#FFE41A';
  const NOMES = ['beijo1', 'beijo2', 'dentadura1', 'dentadura2', 'dentadura3', 'amora1', 'amora2', 'amora3', 'minhoca1',
    'dentaduras80', 'minhocas80', 'beijos80', 'amoras80', 'bananas80', 'ursinhos80', 'pilha-dentaduras', 'pilha-minhocas', 'pilha-beijos', 'pilha-amoras'];
  const I = {};
  const SAB = {
    dentaduras: { cor: '#19A9E5', esc: '#0B78B4', nome: 'DENTADURA', pac: 'dentaduras80', pilha: 'pilha-dentaduras', balas: ['dentadura1', 'dentadura3', 'dentadura2'] },
    minhocas: { cor: '#8A1FA0', esc: '#5E0F73', nome: 'MINHOCA', pac: 'minhocas80', pilha: 'pilha-minhocas', balas: ['minhoca1', 'minhoca1', 'minhoca1'] },
    beijos: { cor: '#FF5FA8', esc: '#D61A73', nome: 'BEIJO', pac: 'beijos80', pilha: 'pilha-beijos', balas: ['beijo1', 'beijo2', 'beijo1'] },
    amoras: { cor: '#E01232', esc: '#98061F', nome: 'AMORA', pac: 'amoras80', pilha: 'pilha-amoras', balas: ['amora1', 'amora2', 'amora3'] }
  };
  function carrega(base) {
    base = base || 'assets/led/';
    const img = (n, u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { I[n] = i; ok(); }; i.onerror = no; i.src = u; });
    const f = new FontFace('Titan One', 'url(' + base + 'TitanOne-Regular.ttf)');
    return Promise.all([f.load().then(x => document.fonts.add(x)), img('fini', base + 'fini.svg'), ...NOMES.map(n => img(n, base + n + '.webp'))]);
  }
  const rnd = s => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const mola = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 - Math.pow(2, -9 * p) * Math.cos(p * 11);
  const suave = p => { p = lim(p, 0, 1); return p * p * (3 - 2 * p); };

  function fundo(c, w, h, cor, luz, cy) {
    c.fillStyle = cor; c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w / 2, h * (cy || .28), 0, w / 2, h * (cy || .28), Math.max(w, h) * .55);
    g.addColorStop(0, luz || 'rgba(255,150,195,.75)'); g.addColorStop(1, 'rgba(255,150,195,0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  function brilho(c, x, y, r, a) {
    c.save(); c.translate(x, y); c.globalAlpha = a == null ? .95 : a; c.fillStyle = '#fff'; c.beginPath();
    for (let k = 0; k < 4; k++) { const t = k * Math.PI / 2; c.lineTo(Math.cos(t) * r, Math.sin(t) * r); c.quadraticCurveTo(0, 0, Math.cos(t + Math.PI / 2) * r, Math.sin(t + Math.PI / 2) * r); }
    c.fill(); c.restore();
  }
  // letra gorda da campanha, cada uma com o seu balanço
  function letras(c, txt, cx, y, larg, o) {
    o = o || {}; c.save();
    let f = o.tam || 200; c.font = f + 'px "Titan One"'; let m = c.measureText(txt).width + (txt.length - 1) * f * .015;
    if (larg) { f *= larg / m; c.font = f + 'px "Titan One"'; }
    if (o.max && f > o.max) { f = o.max; c.font = f + 'px "Titan One"'; }
    const ls = [...txt], ws = ls.map(l => c.measureText(l).width + f * .015); const tot = ws.reduce((a, b) => a + b, 0);
    let x = cx - tot / 2; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
    ls.forEach((l, i) => {
      const p = o.ent == null ? 1 : mola(lim(o.ent * (1 + ls.length * .12) - i * .12, 0, 1));
      if (l !== ' ' && p > 0) {
        c.save(); c.translate(x + ws[i] / 2, y + Math.sin(i * 2.3 + 1 + (o.t || 0) * 3) * f * .025); c.rotate(Math.sin(i * 1.9 + .6) * .05 + Math.sin((o.t || 0) * 2.4 + i) * .015); c.scale(p, p);
        const g = c.createLinearGradient(0, -f * .75, 0, f * .05);
        if (o.amarelo) { g.addColorStop(0, '#FFF36A'); g.addColorStop(.55, AMAR); g.addColorStop(1, '#FFB300'); } else { g.addColorStop(0, '#fff'); g.addColorStop(.7, '#fff'); g.addColorStop(1, '#FFDCE9'); }
        c.shadowColor = 'rgba(90,0,45,.32)'; c.shadowBlur = f * .07; c.shadowOffsetY = f * .045;
        if (o.cont) { c.strokeStyle = o.cont; c.lineWidth = f * .16; c.strokeText(l, 0, 0); c.shadowColor = 'transparent'; }
        c.fillStyle = g; c.fillText(l, 0, 0); c.shadowColor = 'transparent';
        c.restore();
      }
      x += ws[i];
    });
    c.restore(); return f;
  }
  function imagem(c, n, cx, cy, larg, ang, o) {
    const i = I[n], k = larg / (i.naturalWidth || i.width), h = (i.naturalHeight || i.height) * k; o = o || {};
    c.save(); c.translate(cx, cy); c.rotate(ang || 0); const s = o.esc == null ? 1 : o.esc; c.scale(s, s); if (o.alfa != null) c.globalAlpha = o.alfa;
    if (!o.seca) { c.shadowColor = 'rgba(80,0,40,.38)'; c.shadowBlur = larg * .07; c.shadowOffsetY = larg * .045; }
    c.drawImage(i, -larg / 2, -h / 2, larg, h); c.restore(); return h;
  }
  function logo(c, cx, cy, larg, esc, ang) { imagem(c, 'fini', cx, cy, larg, ang || 0, { esc: esc }); }
  function onda(c, w, h, y, amp, cor, fase) {
    c.fillStyle = cor; c.beginPath(); c.moveTo(0, h); c.lineTo(0, y);
    for (let x = 0; x <= w + 4; x += 4) c.lineTo(x, y + Math.sin(x / w * Math.PI * 2 * .62 + fase) * amp); c.lineTo(w, h); c.closePath(); c.fill();
  }
  function pilha(c, n, w, h, y, amp, fase, des) {
    onda(c, w, h, y - w * .075, amp, CLARO, fase + .35); onda(c, w, h, y - w * .03, amp, ESC, fase + .15);
    c.save(); c.beginPath(); c.moveTo(0, h); c.lineTo(0, y);
    for (let x = 0; x <= w + 4; x += 4) c.lineTo(x, y + Math.sin(x / w * Math.PI * 2 * .62 + fase) * amp); c.lineTo(w, h); c.closePath(); c.clip();
    const L = Math.max(w * 1.02, h - y + amp * 2), i = I[n]; c.drawImage(i, (w - L) / 2, y - amp - (des || 0), L, L);
    const g = c.createLinearGradient(0, y - amp, 0, y + w * .22); g.addColorStop(0, 'rgba(90,0,40,.45)'); g.addColorStop(1, 'rgba(90,0,40,0)'); c.fillStyle = g; c.fillRect(0, y - amp, w, w * .35); c.restore();
  }

  // ---------------------------------------------------------------- IMPRESSO
  function lateral(c, w, h, sabor) {
    const s = SAB[sabor]; fundo(c, w, h, PINK);
    [[.12, .035, .03], [.88, .075, .045], [.08, .30, .035], [.93, .345, .03], [.1, .62, .03], [.92, .58, .04], [.5, .025, .02]].forEach(b => brilho(c, w * b[0], h * b[1], w * b[2]));
    letras(c, 'QUAL É', w / 2, h * .135, w * .74); letras(c, 'A SUA', w / 2, h * .205, w * .74, { max: w * .28 });
    logo(c, w * .43, h * .305, w * .68, 1, -.03); letras(c, '?', w * .865, h * .335, 0, { tam: w * .33, amarelo: 1 });
    pilha(c, s.pilha, w, h, h * .80, w * .05, .4);
    imagem(c, s.pac, w * .5, h * .62, w * .70, -.10);
    const b = s.balas;
    if (sabor === 'minhocas') { imagem(c, b[0], w * .03, h * .70, w * .34, -.5); imagem(c, b[0], w * .99, h * .455, w * .30, 2.7); }
    else { imagem(c, b[0], w * .09, h * .455, w * .27, -.35); imagem(c, b[1], w * .92, h * .505, w * .25, .5); imagem(c, b[2], w * .10, h * .755, w * .28, .3); imagem(c, b[0], w * .90, h * .75, w * .22, -.6); }
  }
  // faixa contínua da testeira: lado | frente | lado (frente = largura da face frontal em fração)
  function testeira(c, w, h, frente) {
    c.fillStyle = PINK; c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * frente * .55); g.addColorStop(0, 'rgba(255,150,195,.8)'); g.addColorStop(1, 'rgba(255,150,195,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const a = w * (1 - frente) / 2;
    if (frente < .45) { // módulo: logo na frente, pergunta nos lados
      logo(c, w / 2, h * .5, h * 1.52, 1);
      imagem(c, 'dentadura1', a + h * .30, h * .70, h * .62, -.25); imagem(c, 'beijo2', w - a - h * .32, h * .66, h * .50, .25);
      brilho(c, a + h * .36, h * .26, h * .09); brilho(c, w - a - h * .28, h * .24, h * .07);
      [a / 2, w - a / 2].forEach(x => { letras(c, 'QUAL É', x, h * .47, 0, { tam: h * .36 }); letras(c, 'A SUA?', x, h * .86, 0, { tam: h * .40, amarelo: 1 }); });
    } else { // ilha: pergunta inteira na frente, logo nos lados
      letras(c, 'QUAL É A SUA', w * .5 - h * .98, h * .66, 0, { tam: h * .44 }); logo(c, w * .5 + h * 1.42, h * .5, h * 1.4, 1); letras(c, '?', w * .5 + h * 2.32, h * .74, 0, { tam: h * .66, amarelo: 1 });
      [a / 2, w - a / 2].forEach((x, i) => { logo(c, x, h * .5, h * 1.45, 1); imagem(c, i ? 'amora1' : 'dentadura3', x - h * .98, h * .62, h * .46, -.2); imagem(c, i ? 'beijo1' : 'beijo2', x + h * .98, h * .56, h * .42, .25); });
    }
  }
  function verso(c, w, h) { // dois painéis: a emenda fica em 50%, entre a pergunta e a embalagem
    const s = SAB.beijos; fundo(c, w, h, PINK);
    [[.12, .05, .03], [.88, .09, .045], [.08, .33, .035], [.93, .37, .03], [.92, .60, .04]].forEach(b => brilho(c, w * b[0], h * b[1], w * b[2]));
    letras(c, 'QUAL É', w / 2, h * .165, w * .80); letras(c, 'A SUA', w / 2, h * .245, w * .80, { max: w * .30 });
    logo(c, w * .43, h * .365, w * .72, 1, -.03); letras(c, '?', w * .88, h * .395, 0, { tam: w * .34, amarelo: 1 });
    pilha(c, s.pilha, w, h, h * .85, w * .05, .4);
    imagem(c, s.pac, w * .5, h * .70, w * .66, -.06);
    imagem(c, 'beijo1', w * .09, h * .60, w * .24, -.35); imagem(c, 'beijo2', w * .92, h * .66, w * .22, .5); imagem(c, 'beijo1', w * .10, h * .81, w * .24, .3);
  }
  function limpa(c, x, y, rx, ry, cor) { // abre uma área lisa atrás do nome do sabor
    c.save(); c.translate(x, y); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, cor); g.addColorStop(.72, cor); g.addColorStop(1, cor + '00'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
  }
  function versoTesteira(c, w, h) { c.fillStyle = PINK; c.fillRect(0, 0, w, h); logo(c, w / 2, h / 2, h * 1.5, 1); }
  function regua(c, w, h) {
    c.fillStyle = PINK; c.fillRect(0, 0, w, h); logo(c, w / 2, h * .5, h * 1.45, 1);
    c.fillStyle = AMAR; c.fillRect(0, h * .93, w, h * .07);
  }

  // ---------------------------------------------------------------- display de meia altura e campanhas de exemplo
  function lateralBaixa(c, w, h, sabor) {
    const s = SAB[sabor]; fundo(c, w, h, PINK);
    [[.06, .24, .035], [.70, .24, .035], [.50, .05, .02], [.08, .52, .035]].forEach(b => brilho(c, w * b[0], h * b[1], w * b[2]));
    letras(c, 'QUAL É A SUA', w / 2, h * .135, w * .84);
    pilha(c, s.pilha, w, h, h * .80, w * .04, .4);
    imagem(c, s.pac, w * .72, h * .61, w * .44, .09);
    logo(c, w * .29, h * .33, w * .46, 1, -.04); letras(c, '?', w * .27, h * .66, 0, { tam: w * .40, amarelo: 1 });
    imagem(c, s.balas[0], w * .88, h * .27, w * .20, .4);
  }
  function versoBaixo(c, w, h) {
    const s = SAB.beijos; fundo(c, w, h, PINK); letras(c, 'QUAL É A SUA', w / 2, h * .17, w * .84); logo(c, w * .42, h * .43, w * .64, 1, -.03); letras(c, '?', w * .84, h * .52, 0, { tam: w * .36, amarelo: 1 }); pilha(c, s.pilha, w, h, h * .72, w * .05, .4);
  }
  const CAMP = { aulas: { cor: '#19A9E5', l1: 'LEVA NA', l2: 'MOCHILA', pac: ['ursinhos80', 'minhocas80'], pilha: 'pilha-minhocas', b: ['minhoca1', 'dentadura1'] }, pascoa: { cor: '#8A1FA0', l1: 'PÁSCOA', l2: 'COM FINI', pac: ['amoras80', 'beijos80'], pilha: 'pilha-beijos', b: ['beijo1', 'amora1'] } };
  function campLateral(c, w, h, id) {
    const s = CAMP[id]; fundo(c, w, h, s.cor, 'rgba(255,255,255,.32)');
    [[.12, .035, .03], [.88, .03, .045], [.06, .33, .035], [.94, .36, .03]].forEach(b => brilho(c, w * b[0], h * b[1], w * b[2]));
    letras(c, s.l1, w / 2, h * .125, w * .78, { max: w * .25 }); letras(c, s.l2, w / 2, h * .205, w * .86, { amarelo: 1 });
    logo(c, w * .5, h * .315, w * .74, 1, -.03); pilha(c, s.pilha, w, h, h * .82, w * .05, .4);
    imagem(c, s.pac[0], w * .34, h * .56, w * .56, -.13); imagem(c, s.pac[1], w * .66, h * .655, w * .56, .10);
    imagem(c, s.b[0], w * .88, h * .46, w * .24, .5); imagem(c, s.b[1], w * .12, h * .755, w * .24, .3);
  }
  function campTesteira(c, w, h, id) {
    const s = CAMP[id], fr = 47.5 / 138.6, a = w * (1 - fr) / 2; c.fillStyle = s.cor; c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * fr * .55); g.addColorStop(0, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    logo(c, w / 2, h * .5, h * 1.52, 1); imagem(c, s.b[0], a + h * .32, h * .66, h * .56, -.25); imagem(c, s.b[1], w - a - h * .32, h * .62, h * .52, .25);
    [a / 2, w - a / 2].forEach(x => { letras(c, s.l1, x, h * .47, 0, { tam: h * .34 }); letras(c, s.l2, x, h * .85, 0, { tam: h * .36, amarelo: 1 }); });
  }
  function campRegua(c, w, h, id) { c.fillStyle = CAMP[id].cor; c.fillRect(0, 0, w, h); logo(c, w / 2, h * .5, h * 1.45, 1); c.fillStyle = AMAR; c.fillRect(0, h * .93, w, h * .07); }

  // ---------------------------------------------------------------- LED (roteiro de 14 s em laço, testeira e laterais sincronizadas)
  const DUR = 14, CENAS = [[0, 4, 'pergunta'], [4, 6, 'dentaduras'], [6, 8, 'minhocas'], [8, 10, 'beijos'], [10, 12, 'amoras'], [12, 14, 'todas']];
  const QUADROS = [2.6, 5.3, 7.3, 9.3, 11.3, 13.4];
  function chuva(c, w, h, t, lista, n, tam, vel, alfa) {
    for (let i = 0; i < n; i++) { const k = lista[i % lista.length], x = rnd(i + 3) * w, v = (.6 + rnd(i + 9) * .8) * vel, H = h + tam * 3, y = ((rnd(i + 21) * H + t * v * H) % H) - tam * 1.5; imagem(c, k, x, y, tam * (.7 + rnd(i + 5) * .6), rnd(i) * 6 + t * (rnd(i + 2) - .5) * 1.6, { alfa: alfa, seca: 1 }); }
  }
  function cortina(c, w, h, p, cor, pinta) { // a cena nova abre em círculo
    if (p >= 1) return pinta(); c.save(); c.beginPath(); c.arc(w / 2, h * .55, Math.hypot(w, h) * .62 * suave(p), 0, 7); c.clip(); pinta(); c.restore();
  }
  function cenaLateral(c, w, h, t, u, id) {
    if (id === 'pergunta') {
      fundo(c, w, h, PINK); chuva(c, w, h, t, ['beijo1', 'dentadura1', 'amora1', 'beijo2', 'dentadura3', 'amora3'], 12, w * .2, .09, 1);
      const g = c.createRadialGradient(w / 2, h * .42, 0, w / 2, h * .42, h * .38); g.addColorStop(0, 'rgba(254,46,122,.9)'); g.addColorStop(.6, 'rgba(254,46,122,.7)'); g.addColorStop(1, 'rgba(254,46,122,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      letras(c, 'QUAL É', w / 2, h * .28, w * .86, { ent: u / .7, t: t }); letras(c, 'A SUA', w / 2, h * .365, w * .86, { max: w * .30, ent: (u - .35) / .7, t: t });
      logo(c, w * .5, h * .49, w * .86, mola((u - .8) / .7) * (1 + Math.sin(t * 4) * .015), -.03); letras(c, '?', w * .5, h * .70, 0, { tam: w * .62, amarelo: 1, ent: (u - 1.2) / .6, t: t }); return;
    }
    if (id === 'todas') {
      fundo(c, w, h, '#FFD900', 'rgba(255,250,190,.9)'); letras(c, 'TODAS!', w / 2, h * .17, w * .84, { ent: u / .6, t: t, cont: '#FE2E7A' });
      [['amoras80', .31, .39, -.12], ['beijos80', .69, .42, .11], ['minhocas80', .31, .66, .08], ['dentaduras80', .68, .69, -.07]].forEach((p, i) => { const e = mola((u - .15 - i * .12) / .7); imagem(c, p[0], w * p[1], h * p[2] - (1 - e) * h * .9, w * .53, p[3] + Math.sin(t * 3 + i) * .02); });
      logo(c, w / 2, h * .925, w * .50, mola((u - .7) / .5)); return;
    }
    const s = SAB[id]; fundo(c, w, h, s.cor, 'rgba(255,255,255,.35)', .5); chuva(c, w, h, t, s.balas, id === 'minhocas' ? 7 : 11, w * .26, .16, 1);
    const e = mola(u / .8); imagem(c, s.pac, w * .5, h * .57 - (1 - e) * h * .8, w * .84, -.07 + Math.sin(t * 3.2) * .03, {});
    limpa(c, w / 2, h * .185, w * .75, h * .085, s.cor);
    letras(c, s.nome + '?', w / 2, h * .20, w * .88, { max: w * .30, amarelo: 1, cont: s.esc, ent: (u - .15) / .6, t: t }); logo(c, w / 2, h * .92, w * .48, 1);
  }
  function cenaTesteira(c, w, h, t, u, id, frente) {
    const a = w * (1 - frente) / 2, cent = frente > .45 ? [w / 2 - h * 2, w / 2, w / 2 + h * 2] : [w / 2];
    const lados = [a / 2, w - a / 2];
    if (id === 'pergunta') {
      c.fillStyle = PINK; c.fillRect(0, 0, w, h); chuva(c, w, h, t * .7, ['beijo1', 'dentadura1', 'amora1', 'beijo2'], Math.round(w / h * 1.6), h * .34, .2, .95);
      if (frente > .45) { c.fillStyle = 'rgba(254,46,122,.78)'; c.fillRect(a, 0, w - 2 * a, h); letras(c, 'QUAL É A SUA', w / 2 - h * 1.0, h * .67, 0, { tam: h * .47, ent: u / .8, t: t }); logo(c, w / 2 + h * 1.62, h * .5, h * 1.45, mola((u - .6) / .6)); letras(c, '?', w / 2 + h * 2.55, h * .76, 0, { tam: h * .7, amarelo: 1, ent: (u - 1) / .5, t: t }); lados.forEach(x => logo(c, x, h / 2, h * 1.5, 1)); }
      else { logo(c, w / 2, h * .5, h * 1.6, 1 + Math.sin(t * 4) * .03); lados.forEach(x => { c.fillStyle = 'rgba(254,46,122,.78)'; c.fillRect(x - a / 2, 0, a, h); letras(c, 'QUAL É', x, h * .46, 0, { tam: h * .40, ent: u / .7, t: t }); letras(c, 'A SUA?', x, h * .90, 0, { tam: h * .43, amarelo: 1, ent: (u - .35) / .7, t: t }); }); } return;
    }
    if (id === 'todas') { c.fillStyle = '#FFD900'; c.fillRect(0, 0, w, h); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFE94A'); g.addColorStop(1, '#FFC400'); c.fillStyle = g; c.fillRect(0, 0, w, h); chuva(c, w, h, t, ['beijo1', 'dentadura1', 'amora1', 'beijo2', 'dentadura3'], Math.round(w / h * 2), h * .36, .35, 1); cent.forEach(x => logo(c, x, h / 2, h * 1.6, mola(u / .5))); lados.forEach(x => letras(c, 'TODAS!', x, h * .70, 0, { tam: h * .50, cont: '#FE2E7A', ent: u / .6, t: t })); return; }
    const s = SAB[id]; c.fillStyle = s.cor; c.fillRect(0, 0, w, h); const passo = h * 1.05, d = (t * h * .9) % (passo * 3);
    for (let x = -passo * 3, i = 0; x < w + passo * 3; x += passo, i++) imagem(c, s.balas[i % 3], x + d, h * (.5 + Math.sin(i * 1.7 + t * 2) * .16), h * .62, Math.sin(i * 2 + t) * .5, { seca: 1 });
    const F = frente > .45 ? w - 2 * a : 0;
    const ilha = frente > .45, lg = w * frente * (ilha ? .62 : .90); limpa(c, w / 2, h * .5, lg * .66, h * 1.1, s.cor);
    c.font = '200px "Titan One"'; const f = Math.min(h * .64, 200 * lg / (c.measureText(s.nome + '?').width * 1.03)); letras(c, s.nome + '?', w / 2, h * .5 + f * .34, lg, { max: h * .64, amarelo: 1, cont: s.esc, ent: u / .5, t: t });
    lados.forEach(x => logo(c, x, h / 2, h * 1.5, 1));
  }
  function led(c, w, h, t, tipo, frente) {
    t = ((t % DUR) + DUR) % DUR; const k = CENAS.findIndex(x => t >= x[0] && t < x[1]), ce = CENAS[k], an = CENAS[(k + CENAS.length - 1) % CENAS.length], u = t - ce[0];
    const f = (id, uu) => tipo === 'lateral' ? cenaLateral(c, w, h, t, uu, id) : cenaTesteira(c, w, h, t, uu, id, frente || .343);
    if (u < .45) { f(an[2], 9); cortina(c, w, h, u / .45, 0, () => f(ce[2], u)); } else f(ce[2], u);
  }
  // imagem normal: a mesma arte do impresso, parada. É o que a placa mostra ao religar.
  function normal(c, w, h, tipo, frente) { tipo === 'lateral' ? lateral(c, w, h, 'dentaduras') : testeira(c, w, h, frente || .343); }
  // demonstração de 18 s: filme, desliga, religa na imagem normal, filme segue
  const DEMO = { dur: 18, desliga: 8, liga: 10.4, filme: 14.4 };
  function religa(c, w, h, u, tipo, frente) { // os módulos acendem em sequência, já com a imagem normal
    c.fillStyle = '#000'; c.fillRect(0, 0, w, h); const n = tipo === 'lateral' ? 7 : Math.round(w / h / 2); c.save(); c.beginPath();
    for (let i = 0; i < n; i++) if (u > i * .07) tipo === 'lateral' ? c.rect(0, h * i / n, w, h / n + 1) : c.rect(w * i / n, 0, w / n + 1, h);
    c.clip(); normal(c, w, h, tipo, frente); c.fillStyle = 'rgba(0,0,0,' + lim(.75 - u * 1.1, 0, .75) + ')'; c.fillRect(0, 0, w, h); c.restore();
  }
  function demo(c, w, h, t, tipo, frente) {
    t = ((t % DEMO.dur) + DEMO.dur) % DEMO.dur;
    if (t < DEMO.desliga) return led(c, w, h, t, tipo, frente);
    if (t < DEMO.liga) { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); return 'desligada'; }
    if (t < DEMO.filme) { religa(c, w, h, t - DEMO.liga, tipo, frente); return 'religou'; }
    const u = t - DEMO.filme; if (u < .45) { normal(c, w, h, tipo, frente); cortina(c, w, h, u / .45, 0, () => tipo === 'lateral' ? cenaLateral(c, w, h, 12 + u, u, 'todas') : cenaTesteira(c, w, h, 12 + u, u, 'todas', frente || .343)); return; }
    tipo === 'lateral' ? cenaLateral(c, w, h, 12 + u, u, 'todas') : cenaTesteira(c, w, h, 12 + u, u, 'todas', frente || .343);
  }
  window.Arte = { lateralBaixa, versoBaixo, campLateral, campTesteira, campRegua, normal, religa, demo, DEMO, carrega, lateral, testeira, verso, versoTesteira, regua, led, DUR, QUADROS, CENAS, SAB, I };
})();
