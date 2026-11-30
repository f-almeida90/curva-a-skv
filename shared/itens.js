/* Curva A – Skandi Vitória · lista fixa de itens
 * Ordem e paginação idênticas ao formulário original.
 * Para alterar a lista: editar aqui e incrementar VERSAO_LISTA.
 */
(function (g) {
  const VERSAO_LISTA = 2;

  // Cada item: [nome, unidade, aviso?, {cod?, padrao?}]
  //  cod    = código fixo (usado quando o item é inserido no meio da lista, para não renumerar os demais)
  //  padrao = valor já preenchido no app (ex.: itens sem estoque a bordo)
  // pagina = página do formulário impresso em que o grupo aparece
  const GRUPOS = [
    { id: 'AGU', nome: 'ÁGUA / BEBIDAS', pagina: 1, itens: [
      ['Água Mineral Com Gás 510 mL', 'UN'],
      ['Água Mineral Sem Gás 1,5 L', 'UN'],
      ['Água Mineral Galão 20 L', 'UN'],
      ['Coca Cola 2,250 L - PET', 'UN'],
      ['Coca Cola Zero 2,250 L - PET', 'UN'],
      ['Coca Cola Lata 350 Ml', 'UN', '', { cod: 'AGU-07', padrao: 0 }],
      ['Coca Cola Zero Lata 350 Ml', 'UN', '', { cod: 'AGU-08', padrao: 0 }],
      ['Leite Longa Vida Integral 1 L', 'UN'],
    ]},
    { id: 'SEC', nome: 'SECOS - ITENS ESSENCIAIS', pagina: 1, itens: [
      ['Arroz Branco Agulhinha Tipo 1 5 Kg', 'UN'],
      ['Arroz Integral 1 Kg', 'UN'],
      ['Farinha De Mandioca Crua 1 kg', 'UN'],
      ['Farinha De Trigo 1 kg', 'UN'],
      ['Feijão Carioca 1 kg', 'UN'],
      ['Feijão Preto Tipo I', 'UN'],
      ['Margarina Com Sal 15 Kg', 'UN'],
      ['Mistura p/ Preparo de pão francês', 'UN'],
      ['Óleo De Soja 900 mL', 'UN'],
      ['Sal Refinado 1 kg', 'UN'],
      ['Açúcar Refinado 1 Kg', 'UN'],
      ['Massa Espaguete C/ Ovos 500 g', 'UN'],
      ['Café Em Grãos 1 Kg - Somar todas as marcas, lançar como 1kg', 'UN', 'Somar todas as marcas e lançar como pacotes de 1 kg'],
      ['Café Em Pó 500 g - Somar todas marcas, lançar como 500 g', 'UN', 'Somar todas as marcas e lançar como pacotes de 500 g'],
      ['Polvilho Azedo 500 g', 'UN'],
      ['Reforçador Para Pão 500 g', 'UN'],
      ['Azeite De Oliva Extra Virgem 500 mL', 'UN'],
      ['Aveia Em Flocos Finos 150 g', 'UN'],
      ['Aveia Em Flocos Grosso 170 g', 'UN'],
      ['Achocolatado Nescau 370 g', 'UN'],
      ['Leite Em Pó Integral 400 g', 'UN'],
      ['Extrato De Tomate 4,1 Kg', 'UN'],
      ['Fermento Biológico Seco 500 g', 'UN'],
      ['Fermento Em Pó Químico 100 g', 'UN'],
      ['Creme de leite 200 g', 'UN'],
      ['Leite Condensado 395 g', 'UN'],
    ]},
    { id: 'HOR', nome: 'HORTIFRUTI', pagina: 2, itens: [
      ['Banana Prata', 'KG'],
      ['Laranja Pêra', 'KG'],
      ['Maçã Nacional Fuji', 'KG'],
      ['Mamão Formosa', 'KG'],
      ['Batata Inglesa', 'KG'],
      ['Cebola', 'KG'],
      ['Cenoura', 'KG'],
      ['Alho CONGELADO', 'KG'],
      ['Tomate Salada', 'KG'],
      ['Ovo Branco Cx C/ 1 Dz', 'CX'],
    ]},
    { id: 'PRO', nome: 'PROTEÍNAS', pagina: 2, itens: [
      ['Coxão Mole', 'KG'],
      ['Filé Mignon', 'KG'],
      ['Picanha Bovina', 'KG'],
      ['Camarão VG Limpo', 'KG'],
      ['Filé De Linguado', 'KG'],
      ['Filé De Peixe Salmão', 'KG'],
      ['Peito De Frango C/ Osso', 'KG'],
    ]},
    { id: 'CON', nome: 'CONGELADOS', pagina: 2, itens: [
      ['Batata Palito Congelada', 'KG'],
      ['Polpas Sabores Diversos', 'PCT'],
    ]},
    { id: 'FRI', nome: 'FRIOS / LATICÍNIOS', pagina: 2, itens: [
      ['Bacon Manta Defumado', 'KG'],
      ['Presunto cozido s/capa', 'KG'],
      ['Queijo Minas Frescal', 'KG'],
      ['Queijo Mussarela', 'KG'],
    ]},
    { id: 'LIM', nome: 'LIMPEZA / DESCARTÁVEIS', pagina: 3, itens: [
      ['Amaciante Gl 20 L', 'UN'],
      ['Detergente Líquido Para Lavagem De Roupas 20 L', 'UN'],
      ['Sabonete Un 85 g (Somar todas as marcas)', 'UN', 'Somar todas as marcas'],
      ['Creme Dental Un 50 g', 'UN'],
      ['Detergente Para Lavagem Manual De Louças', 'UN'],
      ['Carvão Vegetal Pct 3 Kg', 'PCT'],
      ['Copo Descartável 200 mL Pct C/ 100', 'UN'],
      ['Guardanapo 20 / 23 Cm Pct C/ 50', 'UN'],
      ['Papel Higiênico Pct C/ 4', 'UN'],
    ]},
  ];

  const ITENS = [];
  GRUPOS.forEach(gr => {
    let seq = 0;
    gr.itens = gr.itens.map(it => {
      const x = it[3] || {};
      const o = {
        codigo: x.cod || (gr.id + '-' + String(++seq).padStart(2, '0')),
        nome: it[0], unidade: it[1], aviso: it[2] || '',
        grupo: gr.id, grupoNome: gr.nome,
        padrao: x.padrao === undefined ? null : x.padrao,
      };
      ITENS.push(o);
      return o;
    });
  });

  g.CURVA_A = { VERSAO_LISTA, GRUPOS, ITENS, NAVIO: 'SKANDI VITÓRIA', EMPRESA: 'uniflex' };
})(typeof window !== 'undefined' ? window : globalThis);
