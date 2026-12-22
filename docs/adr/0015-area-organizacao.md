# 0015 · Área Organização para consultar; Configurações só com cadastros

Data: 2026-12-11 · Status: substituída pela ADR 0017 (Configurações em 7 páginas) · antes: aceita (Adrian: "há dados administrativos e gerenciais que não devem aparecer em configurações... quero apenas o CRUD de cada categoria"; respostas recomendadas)

## Decisão
- O menu do escalante ganha a área **Organização** (8 áreas: Início, Escala, Quarto de horas, Caixa de entrada, Efetivo, Organização, Relatórios, Configurações). Ela é só para consultar e acompanhar (tela 48):
  - título com a conclusão (ex.: falta de condutor, viaturas em serviço);
  - indicadores do mês (cobertura, equidade, absenteísmo);
  - efetivo por guarnição e condutores contra o mínimo necessário;
  - comando e contatos;
  - viaturas;
  - guarnições do dia;
  - estrutura da unidade com o efetivo de cada nó;
  - a corporação, com as unidades com escala e o organograma oficial pesquisável.
  - "Editar estrutura" leva ao cadastro em Configurações.
- Quem vê: administrador geral, comandante e escalante. O militar vê só a ficha da própria unidade (comando, contatos e guarnições de hoje), em Perfil › Minha unidade. A ficha completa de outra unidade fica com o administrador geral e o comando dela (ADR 0004).
- **Configurações › Organização** fica só com cadastros, sem números nem gestão. Cada categoria tem uma lista, "+ Novo", editar no painel lateral e desativar:
  - órgãos da corporação (só o administrador geral);
  - unidades (o escalante vê só a sua);
  - subunidades e seções;
  - setores de serviço;
  - guarnições, com as vagas em ordem e as obrigatórias;
  - tipos de setor.
  A hierarquia é escolhida no campo "pertence a"; o desenho em árvore fica na área Organização.
- Unidade, órgão ou setor com histórico é **desativado**, nunca apagado. Só se apaga o que nunca foi usado. Não se desativa um nó que ainda tem outros abaixo dele.

## Atualização
Pela ADR 0016, os cadastros (estrutura, guarnições, viaturas) saíram de Configurações e ficam em abas da própria área Organização.

## Consequências
Muda a ADR 0011 (7 para 8 áreas) e a aba Organização da ADR 0014.
