# 0003 - V1 completa, sem MVP nem v2

Adrian decidiu em 01/12/2026 que tudo o que foi definido entra na primeira versão: não haverá MVP nem lista de "fica para a v2". Isso inclui o que antes estava fora do escopo (escala extra remunerada e não remunerada, permuta proposta pelo militar, banco de horas entre meses) e as 39 sugestões da revisão de design (regras de fadiga, simulação, app instalável com avisos e uso sem internet, painel de análises, delegação, verificação em duas etapas, importação por planilha, entre outras).

## Consequências

- A entrega continua em fases (fatias verticais revisadas uma a uma), mas nenhuma fase é "opcional": a v1 só está pronta quando todas estiverem.
- O caminho até o primeiro uso real numa unidade fica mais longo. O risco é compensado pela ordem das fases: a escala manual e o gerador vêm antes dos módulos de borda.
- Exceções decididas por Adrian em 01/12/2026: **aplicativo nativo** e **pedido de apoio entre unidades** ficam para a v2. Em 03/12/2026 Adrian tirou do projeto, em qualquer versão, o **livro do plantão** e o **registro de chegada por QR code**: o app trata só do que é escala. Na v1, o militar de apoio continua existindo, registrado na escala pelo escalante da unidade que recebe. A passagem de serviço e o cumprimento, gerados pelo app e corrigidos pelo escalante, continuam na v1.
- Itens que dependem de serviço pago ou de outro sistema (envio automático por WhatsApp, ocorrências, aplicativo nativo) só entram de forma compatível com a ADR 0001 (stack gratuita); cada um tem sua decisão registrada no CONTEXT.md ou em ADR própria.
