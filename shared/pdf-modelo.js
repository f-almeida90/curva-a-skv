/* Curva A – geração do PDF no modelo original (uso: App de Contagem e Gestão)
 * Requer window.jspdf (jsPDF UMD) e window.CURVA_A (itens.js).
 */
(function (g) {
  const MESES = ['JANEIRO','FEVEREIRO','MARÇO','ABRIL','MAIO','JUNHO','JULHO','AGOSTO','SETEMBRO','OUTUBRO','NOVEMBRO','DEZEMBRO'];
  const NAVY = [31, 56, 100], LIGHT = [220, 230, 241], GRID = [150, 150, 150], RED = [220, 30, 30];

  function pad(n) { return String(n).padStart(2, '0'); }
  function iso(a, m, d) { return a + '-' + pad(m) + '-' + pad(d); }
  function diasNoMes(a, m) { return new Date(a, m, 0).getDate(); }

  /** Quinzena de uma data ISO: {ano, mes, q, dias:[iso...], inicio, fim} */
  function quinzena(dataIso) {
    const [a, m, d] = dataIso.split('-').map(Number);
    const q = d <= 15 ? 1 : 2;
    const ini = q === 1 ? 1 : 16, fim = q === 1 ? 15 : diasNoMes(a, m);
    const dias = [];
    for (let i = ini; i <= fim; i++) dias.push(iso(a, m, i));
    return { ano: a, mes: m, q, dias, inicio: dias[0], fim: dias[dias.length - 1] };
  }
  /** Quinzena anterior à informada */
  function quinzenaAnterior(qz) {
    if (qz.q === 2) return quinzena(iso(qz.ano, qz.mes, 1));
    const a = qz.mes === 1 ? qz.ano - 1 : qz.ano, m = qz.mes === 1 ? 12 : qz.mes - 1;
    return quinzena(iso(a, m, 16));
  }
  function br(dataIso, curto) {
    if (!dataIso) return '';
    const [a, m, d] = dataIso.split('-');
    return d + '/' + m + '/' + (curto ? a.slice(2) : a);
  }
  function num(v) {
    if (v === null || v === undefined || v === '' || Number.isNaN(v)) return '';
    const r = Math.round(Number(v) * 100) / 100;
    return String(r).replace('.', ',');
  }
  function nomeArquivo(qz, ateIso, ext) {
    return 'CurvaA_SKV_' + qz.ano + '-' + pad(qz.mes) + '_Q' + qz.q + '_ate_' + ateIso + '.' + ext;
  }

  /**
   * opts = {
   *   dataRef: 'YYYY-MM-DD'  (define a quinzena e o "até")
   *   mediaPob, ultimoRanchoIso,
   *   valor(codigo, dataIso) -> number|null|'NC'
   *   anterior(codigo) -> number|null     (Contagem anterior)
   *   atual(codigo) -> number|null        (Contagem atual)
   * }
   */
  function gerar(opts) {
    const { jsPDF } = g.jspdf;
    const C = g.CURVA_A;
    const qz = quinzena(opts.dataRef);
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    doc.setProperties({ title: 'Curva A - ' + C.NAVIO + ' - ' + MESES[qz.mes - 1] + ' Q' + qz.q });

    const M = 8, W = 297 - 2 * M;
    const wItem = 74, wUni = 10, wAnt = 13, wAtu = 15;
    const n = qz.dias.length;
    const wDia = (W - wItem - wUni - wAnt - wAtu) / n;
    const xs = [M, M + wItem, M + wItem + wUni];
    let x = M + wItem + wUni + wAnt;
    const xDias = qz.dias.map((_, i) => x + i * wDia);
    const xAtu = x + n * wDia;
    const RH = 4.7; // altura de linha

    function cell(x0, y0, w, h, opt) {
      opt = opt || {};
      if (opt.fill) { doc.setFillColor(...opt.fill); doc.rect(x0, y0, w, h, 'F'); }
      doc.setDrawColor(...GRID); doc.setLineWidth(0.15); doc.rect(x0, y0, w, h);
      if (opt.text !== undefined && opt.text !== '') {
        doc.setFont('helvetica', opt.bold ? 'bold' : 'normal');
        doc.setFontSize(opt.size || 6.5);
        doc.setTextColor(...(opt.color || [20, 20, 20]));
        const align = opt.align || 'left';
        const tx = align === 'center' ? x0 + w / 2 : align === 'right' ? x0 + w - 1 : x0 + 1.2;
        doc.text(String(opt.text), tx, y0 + h / 2, { align, baseline: 'middle', maxWidth: w - 1.5 });
      }
    }

    function linhaGrupo(y, gr) {
      cell(M, y, wItem + wUni, RH, { fill: NAVY, text: gr.nome, color: [255, 255, 255], align: 'center', size: 6.5 });
      cell(xs[2], y, wAnt, RH, { fill: LIGHT });
      xDias.forEach(xd => cell(xd, y, wDia, RH));
      cell(xAtu, y, wAtu, RH, { fill: LIGHT });
      return y + RH;
    }
    function linhaItem(y, it) {
      cell(M, y, wItem, RH, { text: it.nome, bold: true, size: 5.9 });
      cell(xs[1], y, wUni, RH, { text: it.unidade, align: 'center', size: 6 });
      cell(xs[2], y, wAnt, RH, { fill: LIGHT, text: num(opts.anterior(it.codigo)), align: 'center' });
      qz.dias.forEach((d, i) => {
        if (d > opts.dataRef) { cell(xDias[i], y, wDia, RH); return; }
        const v = opts.valor(it.codigo, d);
        cell(xDias[i], y, wDia, RH, { text: v === 'NC' ? 'NC' : num(v), align: 'center' });
      });
      cell(xAtu, y, wAtu, RH, { fill: LIGHT, text: num(opts.atual(it.codigo)), align: 'center' });
      return y + RH;
    }

    // ---------- Página 1: cabeçalho ----------
    let y = 12;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(30, 80, 160);
    doc.text(C.EMPRESA, M, y);
    doc.setFontSize(12); doc.setTextColor(31, 56, 100);
    doc.text('CURVA A - ' + C.NAVIO, xDias[Math.floor(n * 0.55)], y, { align: 'center' });
    y += 3;
    // linha POB / MÊS / ÚLTIMO RANCHO
    const H1 = 6;
    cell(M, y, wItem, H1, { fill: LIGHT, text: 'Média de POB:', bold: true, align: 'center', size: 8, color: NAVY });
    const xMes = xDias[2];
    cell(xs[1], y, xMes - xs[1], H1, { text: opts.mediaPob === undefined || opts.mediaPob === null ? '' : String(opts.mediaPob), bold: true, align: 'center', size: 7 });
    const xMesV = xDias[4], xUlt = xDias[6], xUltV = xDias[11];
    cell(xMes, y, xMesV - xMes, H1, { fill: LIGHT, text: 'MÊS:', bold: true, align: 'center', size: 8, color: NAVY });
    cell(xMesV, y, xUlt - xMesV, H1, { fill: LIGHT, text: MESES[qz.mes - 1], bold: true, align: 'center', size: 8, color: RED });
    cell(xUlt, y, xUltV - xUlt, H1, { fill: LIGHT, text: 'ÚLTIMO RANCHO CONTABILIZADO:', bold: true, align: 'center', size: 7.5, color: NAVY });
    cell(xUltV, y, xAtu + wAtu - xUltV, H1, { text: br(opts.ultimoRanchoIso, true), bold: true, size: 6.5 });
    y += H1;
    // bloco de cabeçalho da grade (3 linhas)
    const yH = y, HH = 5.2;
    cell(M, yH, wItem, HH * 3, { fill: NAVY });
    cell(xs[1], yH, wUni, HH * 3, { fill: NAVY, text: 'UNI', color: [255, 255, 255], align: 'center', size: 7 });
    cell(xs[2], yH, wAnt, HH * 3, { fill: LIGHT });
    doc.setFont('helvetica', 'normal'); doc.setFontSize(3.6); doc.setTextColor(...NAVY);
    doc.text(['CONTAGEM', 'ANTERIOR'], xs[2] + wAnt / 2, yH + 2.6, { align: 'center' });
    const xCDfim = xDias[Math.min(4, n)] ;
    cell(xDias[0], yH, xCDfim - xDias[0], HH, { fill: NAVY, text: 'Contagem Diária/Data Atual:', color: [255, 255, 255], align: 'center', size: 6.5 });
    cell(xCDfim, yH, xAtu + wAtu - xCDfim, HH);
    qz.dias.forEach((d, i) => {
      cell(xDias[i], yH + HH, wDia, HH, { fill: NAVY, text: 'Data:', color: [255, 255, 255], align: 'center', size: 6.5 });
      cell(xDias[i], yH + 2 * HH, wDia, HH, { text: br(d, true), bold: true, align: 'center', size: 5.2 });
    });
    cell(xAtu, yH + HH, wAtu, HH, { fill: NAVY, text: 'Data:', color: [255, 255, 255], align: 'center', size: 6.5 });
    cell(xAtu, yH + 2 * HH, wAtu, HH, { fill: LIGHT, text: 'CONTAGEM ATUAL', bold: true, align: 'center', size: 3.6 });
    y = yH + 3 * HH;

    // ---------- Grupos por página (paginação do original) ----------
    let paginaAtual = 1;
    C.GRUPOS.forEach(gr => {
      if (gr.pagina !== paginaAtual) { doc.addPage(); paginaAtual = gr.pagina; y = 14; }
      y = linhaGrupo(y, gr);
      gr.itens.forEach(it => { y = linhaItem(y, it); });
    });
    return { doc, nome: nomeArquivo(qz, opts.dataRef, 'pdf'), quinzena: qz };
  }

  g.CurvaPDF = { gerar, quinzena, quinzenaAnterior, br, num, nomeArquivo, MESES, iso, pad };
})(window);
