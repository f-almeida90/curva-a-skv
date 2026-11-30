/* Curva A – utilitários de data e quinzena (App de Contagem e Gestão) */
(function (g) {
  const MESES = ['JANEIRO','FEVEREIRO','MARÇO','ABRIL','MAIO','JUNHO','JULHO','AGOSTO','SETEMBRO','OUTUBRO','NOVEMBRO','DEZEMBRO'];
  const pad = n => String(n).padStart(2, '0');
  const iso = (a, m, d) => a + '-' + pad(m) + '-' + pad(d);
  const diasNoMes = (a, m) => new Date(a, m, 0).getDate();
  /** Quinzena de uma data ISO: 1ª = dias 1–15; 2ª = dia 16 ao fim do mês */
  function quinzena(dataIso) {
    const [a, m, d] = dataIso.split('-').map(Number);
    const q = d <= 15 ? 1 : 2, ini = q === 1 ? 1 : 16, fim = q === 1 ? 15 : diasNoMes(a, m);
    const dias = []; for (let i = ini; i <= fim; i++) dias.push(iso(a, m, i));
    return { ano: a, mes: m, q, dias, inicio: dias[0], fim: dias[dias.length - 1] };
  }
  function quinzenaAnterior(qz) {
    if (qz.q === 2) return quinzena(iso(qz.ano, qz.mes, 1));
    const a = qz.mes === 1 ? qz.ano - 1 : qz.ano, m = qz.mes === 1 ? 12 : qz.mes - 1;
    return quinzena(iso(a, m, 16));
  }
  function br(dataIso, curto) { if (!dataIso) return ''; const [a, m, d] = dataIso.split('-'); return d + '/' + m + '/' + (curto ? a.slice(2) : a); }
  g.CurvaDatas = { MESES, pad, iso, diasNoMes, quinzena, quinzenaAnterior, br };
})(typeof window !== 'undefined' ? window : globalThis);
