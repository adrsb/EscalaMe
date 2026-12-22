# Problemas da escala chegam à Caixa de entrada

Pedido e aprovado por Adrian em 22/12/2026: os problemas chegam "como se fossem mensagem do próprio sistema de escala", continuam na Escala geral e são resolvidos na Caixa de entrada.

- **Um lugar para decidir.** Furo, sobreaviso incompleto e vaga aberta entram na Caixa de entrada com o remetente **Sistema de escala**, na mesma lista dos pedidos, por ordem de prazo (o início do serviço).
- **A Escala geral mostra, a Caixa resolve.** A tabela Problemas e ajustes e a gaveta do dia têm só Analisar, que abre o item na Caixa. Voltar para a Geral devolve o mesmo mês e os mesmos filtros.
- **O problema abre por extenso**, no padrão do ADR 0022, com quem falta e por quê, quem pode cobrir (função, disponibilidade, descanso e horas), quem fica de serviço e a mesma causa em outros dias. Termina com **Escalar** (o indicado) e **Escolher outro**; não há Negar nem Devolver, porque ninguém pediu.
- **Divergência avisa, não impede**, como nos pedidos.
- **A mensagem sai sozinha** quando o problema é resolvido em qualquer tela, e fica em Decididos com quem resolveu e como.
- **Só o que pede ação.** Aviso informativo continua no sino. Troca de quarto de horas, recesso, confirmação de inscritos e opção de 180h ficam nas suas telas.

## Consequências

- Substitui a regra de 22/12 de manhã, "a Caixa recebe só pedidos de militares", e tira da Escala geral os botões que resolviam ali (Aplicar e Escalar).
- A mensagem não é uma cópia do problema: as duas telas leem a mesma lista calculada da escala, senão uma ficaria desatualizada.
- O app indica um militar para cada problema em ordem de data e conta o que já indicou, para não pôr a mesma pessoa em todos os dias e passar das horas.
- O número do menu soma pedidos e problemas; a Ordinária deixa de ter contador próprio.
- Custo aceito: resolver um furo a partir da Geral leva uma troca de tela.
- No protótipo, a escala do exemplo e os problemas estão em `kit/problemas.js`.
