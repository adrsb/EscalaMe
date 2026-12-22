# Decidir só depois de analisar

Aprovado por Adrian em 22/12/2026 ("perfeito, mantenha esse como padrão"), a partir da Caixa de entrada (tela 46).

Quem decide um pedido precisa ver o pedido inteiro antes. Por isso:

- **A lista não decide.** Cada linha tem só **Analisar**. Não há Aprovar na linha, seleção em lote nem "aprovar os que podem".
- **O pedido abre por extenso**, em gaveta larga: militares e função, dias, motivo, mensagem, anexo, prazo, o que muda na escala e nas horas, tudo que o app conferiu, alternativas, quem fica de serviço, outros pedidos nos mesmos dias e decisões anteriores do militar.
- **Sempre as mesmas três decisões**: Aprovar, Negar (com motivo) e Devolver. Enviar ao comandante fica como ação secundária.
- **Divergência avisa, não impede.** Se alguma checagem não confere, Aprovar mostra um aviso com o problema e pede confirmação. A divergência fica registrada na decisão.
- Na **disputa**, escolher fora do critério continua exigindo motivo escrito.

Vale para todo lugar em que alguém decide um pedido, inclusive a Caixa de entrada do comandante. Não vale para o que o militar responde ao colega (permuta) nem para a confirmação das vagas da extraordinária, em que os inscritos já aparecem todos na tela.

## Consequências

- Uma regra de escala configurada para **bloquear** continua bloqueando o gerador e a edição manual da escala. Na análise de um pedido ela aparece como divergência grave, em vermelho, e a confirmação do escalante é a liberação, registrada no histórico.
- Substitui, no ADR 0011, o Aprovar na linha, a seleção em lote, os atalhos de decisão e o selo "em lote".
- Os estados de um pedido são três: **Tudo confere**, **Divergência** e **Disputa** (antes: pode aprovar, atenção, não fecha).
- Custo aceito: decidir muitos pedidos simples leva mais toques.
- No protótipo, o padrão está em `kit/decisao.js` e `kit/decisao.css`.
