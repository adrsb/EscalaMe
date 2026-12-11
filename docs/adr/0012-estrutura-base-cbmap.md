# 0012 · Estrutura base = organograma oficial do CBMAP

Data: 2026-12-11 · Status: aceita (Adrian: "implante o organograma completo a base do sistema. será o que iremos utilizar")

## Contexto
O app nasceu genérico (qualquer corporação, unidades criadas uma a uma). Adrian vai usar o EscalaMe no Corpo de Bombeiros Militar do Amapá (CBMAP) e pediu que o organograma oficial seja a base do sistema.

## Decisão
- O sistema já vem com a estrutura da corporação pré-carregada a partir de `docs/dados/corporacao-cbmap.json` (fonte: organograma do portal do CBMAP; base legal LC estadual 180/2026, arts. 14 e 15): Comandante-Geral, 7 categorias (Direção-Geral, Direção Setorial, Assessoramento, Apoio, Execução, Correição, Vinculados) e 38 órgãos com suas divisões, mais o efetivo fixado (oficiais 301, especialistas 186, saúde 94, praças 1.690).
- Órgãos com escala de serviço já vêm marcados: COBOM, CSAU e os 11 GBMs (1º a 11º, com município e localidade). Cada um vira uma Unidade pronta para receber o primeiro escalante.
- A estrutura da corporação fica em Configurações › Corporação. Só o administrador geral altera (criar, extinguir, renomear ou marcar "tem escala"), porque mudanças vêm de lei ou ato do Comando; tudo fica no histórico com vigência.
- O que existe dentro de cada unidade (subunidades, setores de serviço, guarnições e funções) continua sendo montado pelo escalante em Configurações › Unidade, como já decidido.

## Respostas de Adrian (11/12/2026, "recomendado")
- COBOM e CSAU têm escala no app (funcionam 24h).
- Os 11 GBMs ficam subordinados ao Comando Operacional (COP) na árvore, para o COP ver todos juntos nos relatórios.
- Macapaba (10º GBM) e Fazendinha (4º GBM) são localidades do município de Macapá.
- Só esses 13 órgãos têm escala; outro órgão pode ser marcado depois pelo administrador geral.

## Consequências
- O cadastro de Unidade deixa de começar do zero: o administrador geral só indica o primeiro escalante de cada unidade com escala.
- Relatórios e dados de gestão podem agregar por categoria e por órgão da estrutura oficial.
- Outra corporação continua possível no futuro trocando o arquivo de estrutura, mas o CBMAP é o padrão.
