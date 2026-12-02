# 0004 - Cada unidade só enxerga a si mesma

Adrian definiu em 01/12/2026 que cada unidade (ex.: 6º GBM) gerencia apenas a própria escala: escalantes, comandantes e militares de uma unidade não acessam dados de outra. O isolamento é aplicado no banco (RLS por unidade), não só na interface, porque dados pessoais e de saúde estão em jogo (LGPD) e porque uma unidade não deve depender da boa vontade da tela para não ver a outra.

## Consequências

- O que cruza unidades passa por fluxos explícitos feitos pelos escalantes: transferência (o escalante de origem transfere e o de destino recebe) e militar de apoio (o escalante que recebe busca o militar pela matrícula e o registra na escala, vendo só posto, nome e matrícula; a unidade de origem é avisada e vê os plantões dele). O pedido de apoio com aprovação da unidade cedente fica para a v2 (ADR 0003).
- A herança de parâmetros da unidade superior e a árvore de unidades continuam, mas viram cópia de padrões, não acesso aos dados da outra unidade.
- O administrador geral é a única exceção ao isolamento: vê e altera tudo, em todas as unidades e com as permissões de qualquer papel, mas só atua em urgência ou emergência, para resolver erros pela própria conta; no dia a dia, o escalante faz tudo (decisões de Adrian em 01/12/2026). Cada ação dele é um evento no histórico com o nome dele, e ele entra com verificação em duas etapas.
- Tudo que puder ser configurado é configurado por unidade, partindo de um padrão da corporação.
