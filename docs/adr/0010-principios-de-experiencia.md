# 0010 - Princípios de experiência: configurável, mas pronto para usar

Adrian aprovou em 04/12/2026 a proposta para deixar o EscalaMe completamente intuitivo. O app é muito configurável (ADR 0009), e o risco é virar um painel de opções que ninguém entende. A regra é: ninguém precisa configurar nada para começar, e cada pessoa vê só o que precisa, na hora em que precisa.

## Princípios

1. **Começar pronto.** A implantação guiada (tela 34) cria a unidade em cinco passos a partir de um modelo pronto (ex.: "GBM 24x96 com 1 ciclo", "GBM com 2 ciclos", "Expediente", "Posto avançado"). Todo parâmetro mostra o padrão e tem "voltar ao padrão". As opções avançadas (rodízios, alocação flexível, critérios do quarto de horas, permissões avulsas) ficam em "Mais opções", fechadas por padrão. Há uma unidade de demonstração com dados fictícios para testar sem medo.
2. **Uma tela inicial por perfil, que diz o que fazer agora.** Militar: próximo plantão, horas frente à faixa e à meta, e um único botão para a próxima pendência (confirmar a prévia, indicar o recesso, responder uma permuta). Escalante: lista do que precisa de atenção, em ordem de gravidade (furos, pedidos para aprovar, militares fora da faixa, prazos), cada item com a ação que resolve. Comandante: o que espera o visto.
3. **Explicar sempre o porquê.** Todo alerta diz o motivo e já traz a sugestão de solução (ex.: "Falta condutor em 04/12. Sugestão: Sd BM Pires, qualificado, 132h no mês"). O "por que aqui" (tela 39) está em qualquer plantão. Mudar uma regra mostra o efeito na simulação antes de salvar.
4. **Nunca ter medo de errar.** Tudo pode ser desfeito: gerações e versões restauráveis, histórico de cada mudança, "desfazer" logo após cada ação. Confirmação só para o que não volta atrás (divulgar a escala, enviar avisos).
5. **A língua da tropa.** Textos com os termos do CONTEXT.md, frases curtas, sem jargão de sistema; números sempre com a unidade (h, dias).
6. **Celular primeiro.** Ações principais ao alcance do polegar, avisos que abrem direto na tela certa, poucas palavras; no computador, busca rápida e paleta de comandos (tela 18).
7. **Testar com gente de verdade.** Antes da Fase 3, cinco militares e dois escalantes fazem tarefas reais no protótipo (ex.: "troque seu quarto de horas", "gere o ciclo 2", "aprove esta permuta"). Cada tarefa que travar ou levar mais de dois minutos volta para simplificação, e o teste se repete antes da divulgação da primeira escala real.

## Consequências

- Cada tela nova passa por uma lista de verificação: qual é a ação principal, o que fica em "Mais opções", que alerta pode aparecer e qual solução ele sugere.
- Os modelos prontos e a unidade de demonstração entram na Fase 1, não no fim.
- As métricas de sucesso do PRD ganham tempo para concluir as tarefas do teste e a taxa de conclusão sem ajuda.
