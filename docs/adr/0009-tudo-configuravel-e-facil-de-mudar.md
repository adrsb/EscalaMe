# 0009 - Tudo configurável, com padrão pronto e fácil de mudar

Adrian reforçou em 03/12/2026 que tudo no EscalaMe deve ser maleável, de fácil adaptação ou alteração, e que o escalante decide se adota cada forma de trabalhar (alocação no ciclo padrão ou flexível, com dobra ou triplica e folga equivalente, rodízio entre setores, plantões fixos ou rotativos, rodízio de fins de semana).

## Decisão

- Toda regra ou modo de trabalhar é um parâmetro da unidade, com um padrão da corporação já preenchido. Nada exige configuração para começar.
- Cada parâmetro pode ser ligado, desligado ou alterado pelo escalante a qualquer momento, com "vale a partir de" sempre no dia 1º de um mês (Adrian, 11/12/2026): todos os ciclos do mês seguem as mesmas regras, por isonomia, e nunca muda a regra no meio de um mês. Acessos, avisos e dados de identificação valem na hora, porque não mexem na escala. A mudança nunca reescreve plantões passados nem a escala já divulgada sem uma nova divulgação.
- Opções novas que mudam o jeito de distribuir (rodízios, alocação flexível) vêm desligadas, porque mudam a rotina da tropa. O escalante as liga quando quiser.
- Antes de salvar, o escalante pode simular o efeito no próximo ciclo (tela 26) e sempre pode voltar ao padrão da corporação.
- Toda mudança de parâmetro fica no histórico, com quem mudou, quando, valor anterior e novo (ADR 0002).

## Consequências

- Parâmetros são guardados como dados versionados por unidade, não como código. O gerador lê a versão vigente no ciclo que está gerando.
- As telas de configuração mostram o padrão, o valor da unidade e desde quando vale.
- Cada nova regra de negócio entra no catálogo de parâmetros com padrão, efeito no gerador e explicação para o "por que aqui" (tela 39).
