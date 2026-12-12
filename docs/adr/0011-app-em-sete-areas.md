# 0011 · App em 7 áreas, não em dezenas de páginas

Data: 2026-12-10 · Status: aceita (Adrian: "vamos fazer isso")

## Contexto
A prévia tinha mais de 40 telas, cada uma uma página. Adrian pediu menos páginas e mais intuição: uma aba para a escala com todo o CRUD da escala, uma para o quarto de hora, uma só para configurações, e assim por diante.

## Decisão
- Escalante tem 8 áreas no menu (ADR 0018, 11/12/2026; ordem de Adrian em 12/12): Início, Caixa de entrada, Escala, Quarto de hora, Efetivo, Cadastros, Relatórios, Configurações. Cadastros = listas de registros (CRUD); Configurações = só parâmetros; a visão da unidade está em Relatórios › Unidade e organograma.
  - Escala tem abas internas: Calendário, Dia de serviço (passagem, mensagem do plantão, cobrir furo), Gerar (gerações, versões, por que, simular), Prévia e divulgação, Sobreaviso, Escala extraordinária, Documento (documento do dia, exportar).
  - Caixa de entrada (antes "Pedidos", renomeada por Adrian em 11/12/2026; refeita em 12/12) reúne tudo que espera uma decisão do escalante: permutas e cessões, impedimentos antecipados, impedimentos respondidos na prévia, folgas do banco de horas, vagas da escala extraordinária para confirmar, opção de condutor de 180h fora do prazo e recesso em disputa. Furos ficam em Início › Pendências; aviso sem decisão vai para o sino. Abas Pendentes e Decididos (quem decidiu, quando e o motivo). A lista é agrupada pelo prazo (vencido, hoje, esta semana, próximas semanas, lote de impedimentos do mês seguinte) com contagem colorida; cada item tem um selo (pode aprovar, atenção, não fecha) e o motivo principal escrito; pedidos que disputam o mesmo dia aparecem juntos, com o critério que decide e um botão para aplicá-lo. A gaveta mostra o antes e o depois, as horas (144, 156, 160) e a guarnição, com Aprovar, Recusar com motivo (lista curta, vira dado) e Devolver para ajuste (permuta e prévia). No computador: seleção em lote e atalhos (setas, A, R, X, Enter). No celular não há deslizar para aprovar; ficam os botões e o Desfazer. Prazo vencido avisa escalante e comandante e nada é aprovado sozinho. Devolvido para ajuste sem resposta em 48h encerra sozinho, com aviso; o comandante vê Decididos só para consulta (Adrian, 12/12). As telas 22 (permutas) e 37 (impedimentos) foram absorvidas; o calendário de janeiro virou "Ver janeiro no mês".
  - Configurações tem um submenu por assunto, aberto dentro da própria barra lateral (sem segunda coluna), com as 10 páginas de parâmetros da ADR 0018 (grupo Escalas, uma aba por tipo, e grupo Funcionamento); Cadastros tem o mesmo submenu. Só ajustes, sem informação gerencial (Adrian, 10/12/2026).
- Militar tem 4 áreas: Início, Minha escala, Meus pedidos, Perfil.
- Mesmo padrão em todas as áreas: a lista, grade ou calendário ocupa a tela; criar e editar abrem um painel lateral; ações na própria linha com Desfazer; "+ Novo" sempre no mesmo lugar; busca e comandos com Ctrl+K ou "/".
- No celular: barra de baixo com Início, Caixa, Escala, Quarto e Mais.

## Consequências
As telas numeradas continuam existindo como peças de cada área (o número serve para o spec), mas o usuário navega por área e aba, nunca por número.
