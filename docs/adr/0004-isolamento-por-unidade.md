# 0004 - Cada unidade só enxerga a si mesma

Adrian definiu em 01/12/2026 que cada unidade (ex.: 6º GBM) gerencia apenas a própria escala: escalantes, comandantes e militares de uma unidade não acessam dados de outra. O isolamento é aplicado no banco (RLS por unidade), não só na interface, porque dados pessoais e de saúde estão em jogo (LGPD) e porque uma unidade não deve depender da boa vontade da tela para não ver a outra.

## Consequências

- O que cruza unidades passa por fluxos explícitos, feitos pelo administrador geral na v1: transferência de militar e cessão como militar de apoio (a unidade que recebe vê só o militar cedido, só durante a cessão). O pedido de apoio feito pelo próprio escalante, com aprovação da unidade cedente, fica para a v2 (ADR 0003).
- A herança de parâmetros da unidade superior e a árvore de unidades continuam, mas viram cópia de padrões, não acesso aos dados da outra unidade.
- O administrador geral é a única exceção ao isolamento: vê e altera tudo, em todas as unidades e com as permissões de qualquer papel, para resolver erros pela própria conta (decisão de Adrian em 01/12/2026). Cada ação dele é um evento no histórico com o nome dele, e ele entra com verificação em duas etapas.
- Tudo que puder ser configurado é configurado por unidade, partindo de um padrão da corporação.
