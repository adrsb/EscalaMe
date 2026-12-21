# 0007 - Baixa do ciclo em emergência: suspender, não apagar

Em emergências ou estado de emergência na localidade, o ciclo ordinário é interrompido (proposta em 01/12/2026, aprovada por Adrian em 10/12/2026). Decidimos que a baixa do ciclo **suspende** os plantões ordinários do período em vez de apagá-los ou reescrevê-los, e que uma **escala de emergência** gerada de um modelo pronto passa a valer até o encerramento.

## Por quê

- O histórico continua fiel (ADR 0002): dá para ver o que estava previsto, o que foi suspenso e o que foi cumprido na emergência.
- A retomada fica simples: o gerador parte dos plantões suspensos para "continuar de onde parou" ou recalcular o resto do mês.
- Em emergência não há tempo de montar escala: o modelo pronto gera em segundos.

## Consequências

- Quem pode acionar: o escalante; se ele não puder, o comandante ou o administrador geral (urgência). Exige motivo e, se houver, o número do decreto.
- Durante a baixa, as regras escolhidas pela unidade viram alerta em vez de bloqueio (ex.: descanso mínimo, dobra), com tudo registrado.
- Afastamentos (férias, licença) só são suspensos se o escalante decidir na convocação; os dias suspensos voltam ao militar.
- As horas da emergência contam inteiras, marcadas com a emergência para o relatório e para a análise; o excedente vai ao banco de horas ou ao relatório de horas extras.
- Cada baixa gera retificação do documento da escala, aviso urgente a todos e um relatório da emergência para o comando.
- **A suspensão é escolha do escalante** (Adrian, 21/12): ao acionar a emergência (tela 42), o campo "Ciclo normal nesses dias" tem duas opções, **Manter a escala normal** (padrão) e **Suspender o ciclo**. Mantida, a escala de emergência corre junto da ordinária e nada é suspenso. Suspenso, os dias da emergência aparecem na Escala geral com um quadrinho próprio rosa "ciclo suspenso", ficam fora da conta de dias completos e o dia do calendário ganha a etiqueta **Emergência**.
