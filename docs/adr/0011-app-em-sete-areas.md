# 0011 · App em 7 áreas, não em dezenas de páginas

Data: 2026-12-10 · Status: aceita (Adrian: "vamos fazer isso")

## Contexto
A prévia tinha mais de 40 telas, cada uma uma página. Adrian pediu menos páginas e mais intuição: uma aba para a escala com todo o CRUD da escala, uma para o quarto de hora, uma só para configurações, e assim por diante.

## Decisão
- Escalante tem 8 áreas no menu (ADR 0018, 11/12/2026): Início, Escala, Quarto de hora, Caixa de entrada, Efetivo, Cadastros, Relatórios, Configurações. Cadastros = listas de registros (CRUD); Configurações = só parâmetros; a visão da unidade está em Relatórios › Unidade e organograma.
  - Escala tem abas internas: Calendário, Dia de serviço (passagem, mensagem do plantão, cobrir furo), Gerar (gerações, versões, por que, simular), Prévia e divulgação, Sobreaviso, Escala extraordinária, Documento (documento do dia, exportar).
  - Caixa de entrada (antes "Pedidos", renomeada por Adrian em 11/12/2026) é uma caixa única (permutas, impedimentos, folgas do banco de horas, recesso), com aprovar e recusar na própria linha.
  - Configurações tem um submenu por assunto, aberto dentro da própria barra lateral (sem segunda coluna), com as 10 páginas de parâmetros da ADR 0018 (grupo Escalas, uma aba por tipo, e grupo Funcionamento); Cadastros tem o mesmo submenu. Só ajustes, sem informação gerencial (Adrian, 10/12/2026).
- Militar tem 4 áreas: Início, Minha escala, Meus pedidos, Perfil.
- Mesmo padrão em todas as áreas: a lista, grade ou calendário ocupa a tela; criar e editar abrem um painel lateral; ações na própria linha com Desfazer; "+ Novo" sempre no mesmo lugar; busca e comandos com Ctrl+K ou "/".
- No celular: barra de baixo com Início, Escala, Quarto, Caixa e Mais.

## Consequências
As telas numeradas continuam existindo como peças de cada área (o número serve para o spec), mas o usuário navega por área e aba, nunca por número.
