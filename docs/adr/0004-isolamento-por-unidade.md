# 0004 - Cada unidade só enxerga a si mesma

Adrian definiu em 01/12/2026 que cada unidade (ex.: 6º GBM) gerencia apenas a própria escala: escalantes, comandantes e militares de uma unidade não acessam dados de outra. O isolamento é aplicado no banco (RLS por unidade), não só na interface, porque dados pessoais e de saúde estão em jogo (LGPD) e porque uma unidade não deve depender da boa vontade da tela para não ver a outra.

## Consequências

- O que cruza unidades passa por fluxos explícitos com aprovação: pedido de apoio (a unidade que pede vê só o militar cedido, só durante a cessão) e transferência de militar.
- A herança de parâmetros da unidade superior e a árvore de unidades continuam, mas viram cópia de padrões, não acesso aos dados da outra unidade.
- Tudo que puder ser configurado é configurado por unidade, partindo de um padrão da corporação.
