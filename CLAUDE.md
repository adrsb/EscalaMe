# EscalaMe

## Agent skills

### Issue tracker

Issues e specs ficam no GitHub Issues de adrsb/EscalaMe (via `gh`). See `docs/agents/issue-tracker.md`.

### Triage labels

Usa os cinco rótulos padrão: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: um `CONTEXT.md` e `docs/adr/` na raiz do repositório. See `docs/agents/domain.md`.

### Guia de design

Cores, texto, espaços, componentes e conferência de cada tela em `docs/design.md`; tela de referência: 50. Ler antes de criar ou revisar uma tela.

## Princípios de interface (Adrian, 10/12/2026)

- Aplicação profissional: padrão de produto comercial, consistente em todas as telas.
- O mais intuitivo e fácil de usar possível.
- Visual, mas limpo: extremamente bonito e sofisticado.
- Nada desnecessário ou redundante; cada área mostra só o que é dela.
- Regra fixa de lugar (ADR 0018): valor, chave liga/desliga, prazo, ordem de critérios ou trava → Configurações; lista de itens com criar/editar/desativar → Cadastros (inclusive militares); o que acontece no dia a dia (escalas, quarto de horas, afastamentos) → grupo Escala (ADR 0021); números e acompanhamento → Escala geral e Relatórios (o escalante não tem mais tela Início; Adrian, 21/12); regra fixa do sistema não vira ajuste.
- Sempre que ajudar, gráficos ou diagramas apropriados, sem prejudicar a intuição e a facilidade de uso.
- Decidir um pedido (ADR 0022, Adrian, 22/12): na lista só Analisar; o pedido abre por extenso e termina com Aprovar, Negar e Devolver; nada em lote; divergência avisa, não impede.
- Problemas da escala (ADR 0023, Adrian, 22/12): furo, sobreaviso incompleto e vaga aberta chegam à Caixa de entrada como mensagens do Sistema de escala; a Escala geral mostra e leva para lá com Analisar.
- Sem regra de storytelling (Adrian, 21/12): títulos e textos de apoio só quando ajudam; em cada tela vale o que for melhor para o uso.
