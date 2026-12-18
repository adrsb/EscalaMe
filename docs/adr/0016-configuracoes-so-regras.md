# 0016 · Configurações só com regras e listas de opções

Data: 2026-12-11 · Status: substituída pela ADR 0017 (Configurações em 7 páginas) · antes: aceita (Adrian: "quero realmente apenas configurações por categoria e separado"; recomendação aceita)

## Regra
- **Configurações** guarda regras e listas de opções, ou seja, como o app funciona.
- **Cadastros** de coisas reais ficam na área do seu assunto:
  - unidades, subunidades, seções, setores, guarnições e viaturas na área Organização;
  - militares e afastamentos em Efetivo.
- **Números de gestão** ficam em Início, Organização e Relatórios.

## Decisão
- Configurações tem 17 abas em 4 grupos:
  - **Catálogos:** Postos e quadros (com a ordem de antiguidade), Funções e metas, Qualificações, Afastamentos, Tipos de viatura (com tipos de setor e o padrão do prefixo).
  - **Escala:** Ciclos e regime, Jornada e horas, Gerador, Quarto de horas, Calendário, Expediente, Pedidos (com os motivos de alteração).
  - **Comunicação:** Documentos, Avisos.
  - **Sistema:** Acesso e segurança, Dados e privacidade, Implantação.
- A área **Organização** tem 4 abas:
  - Visão geral (tela 48);
  - Estrutura (órgãos para o administrador geral, unidade, subunidades e seções, setores);
  - Guarnições (vagas em ordem);
  - Viaturas (frota).
  Cada aba tem lista, "+ Novo" e painel lateral; desativar em vez de apagar. As viaturas são cadastradas em Organização, ligadas às guarnições; só os tipos de viatura ficam em Configurações.
- Continuam valendo:
  - a camada da corporação (livre ou travado) e a da unidade;
  - o "vale a partir do mês" para regras;
  - Desfazer e Salvar;
  - o histórico.
  Cadastros valem na hora.

## Consequências
Substitui a lista de abas da ADR 0014 e o "Configurações › Organização" da ADR 0015.
