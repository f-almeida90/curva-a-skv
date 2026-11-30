# Curva A · Skandi Vitória

Contagem diária do estoque do rancho (Curva A) em formato web, para celular e tablet (iOS e Android).

- **App de Contagem (celular):** https://f-almeida90.github.io/curva-a-skv/
- **Gestão (computador da comissaria):** https://f-almeida90.github.io/curva-a-skv/gestao/ — botão “Baixar” para usar offline
- Funciona offline depois do primeiro acesso ("Adicionar à Tela de Início").
- Os dados ficam somente no aparelho de quem conta. Este repositório contém apenas o código.

## Estrutura
| Caminho | Função |
|---|---|
| `index.html` | App de Contagem |
| `shared/itens.js` | Lista fixa de itens (alterar aqui e incrementar `VERSAO_LISTA`) |
| `shared/datas.js` | Utilitários de data e quinzena (1–15 / 16–fim) |
| `shared/parametros.js` | Consumo ideal semanal inicial e linha de cada item na planilha da empresa |
| `gestao/src.html` | Código-fonte da Gestão |
| `gestao/index.html` | Gestão gerada (arquivo único) — `python3 tools/build_gestao.py` |
| `sw.js` | Cache offline (alterar `VERSAO` a cada publicação) |

## Saídas
- `CurvaA_SKV_Contagem_AAAA-MM-DD.csv` — contagem do dia (separador `;`, vírgula decimal, UTF-8).

## Pasta da comissaria (Gestão)
```
<pasta escolhida>/
  CurvaA_SKV_Contagem_AAAA-MM-DD.csv   ← CSVs recebidos (raiz ou subpastas de 1 nível)
  _BD/
    CurvaA_SKV_BD.csv                  ← banco de dados (todas as contagens, contado × declarado)
    CurvaA_SKV_Parametros.csv          ← consumo ideal semanal por item
    CurvaA_SKV_Cabecalhos.csv          ← POB e último rancho por quinzena
    backup/                            ← 30 cópias mais recentes do BD
```
