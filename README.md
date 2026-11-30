# Curva A · Skandi Vitória

Contagem diária do estoque do rancho (Curva A) em formato web, para celular e tablet (iOS e Android).

- **App de Contagem:** https://f-almeida90.github.io/curva-a-skv/
- Funciona offline depois do primeiro acesso ("Adicionar à Tela de Início").
- Os dados ficam somente no aparelho de quem conta. Este repositório contém apenas o código.

## Estrutura
| Caminho | Função |
|---|---|
| `index.html` | App de Contagem |
| `shared/itens.js` | Lista fixa de itens (alterar aqui e incrementar `VERSAO_LISTA`) |
| `shared/pdf-modelo.js` | Geração do PDF no modelo original da empresa |
| `sw.js` | Cache offline (alterar `VERSAO` a cada publicação) |

## Saídas
- `CurvaA_SKV_Contagem_AAAA-MM-DD.csv` — contagem do dia (separador `;`, vírgula decimal, UTF-8).
- `CurvaA_SKV_AAAA-MM_Qn_ate_AAAA-MM-DD.pdf` — modelo da empresa (só quando o aparelho contou toda a quinzena).
