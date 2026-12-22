# 0021 · Barra lateral pelos tipos de escala

Data: 2026-12-18 · Status: aceita (Adrian propôs a divisão por categorias; respondeu "recomendado para as perguntas e aplique"). Substitui a parte de menu da ADR 0020; a regra de lugar da 0018/0020 continua valendo.

## Contexto
O submenu de Escala misturava tipos de escala (Extraordinária, Administrativa, Sobreaviso), etapas do trabalho (Gerar, Prévia e divulgação, Documento) e ferramentas (Calendário, Dia de serviço, Ciclos), em até 3 níveis. Nomes se repetiam entre áreas (Calendário, Afastamentos) e a ordem dos tipos mudava entre Escala e Configurações.

## Decisão
Menu do escalante, no máximo 2 níveis na barra lateral:

- ~~Início~~ (removido por Adrian em 21/12: a Escala geral virou a tela inicial do escalante) e **Caixa de entrada** (tela única desde 22/12, com Para decidir e Decididos no card da lista), que fica logo depois de Geral, dentro do grupo Escala.
- Grupo **Escala**: Geral (todas as escalas e o quarto de horas num calendário) · Ordinária › Operacional · Quarto de horas · Sobreaviso · Administrativa · Extraordinária › Remunerada · Não remunerada · Emergência (desde 20/12) · Afastamentos.
- Grupo **Gestão**: Cadastros › Militares · Unidade e subunidades · Guarnições · Viaturas · Funções · Postos e quadros · Qualificações · Tipos e motivos de afastamento · Feriados e datas · Perfis de acesso; Relatórios › Geral · Periódico · Por militar · Horas e banco.
- Rodapé: **Configurações** › Pedidos e prazos · Escala (Geral, Ordinária, Extraordinária com a parte Emergência, Afastamentos, Montagem automática) · Avisos e documento · Segurança e privacidade; e o **avatar** com Meu perfil, Tema e Sair.

Regras:
- **Operacional** tem abas na própria página (Calendário, Dia de serviço, Ciclos e cangas): é um terceiro nível, então fica fora da barra, como as seções de Configurações (18/12). Gerar, Prévia e divulgação e Documento deixam de ser abas e viram as etapas Rascunho › Prévia enviada › Divulgada do Calendário; Versões, Alterações, Documento oficial, Exportar e Simular ficam no menu Mais. Essas telas abrem com um botão de voltar para Operacional.
- **Configurações › Ordinária** é uma página só, com as partes Operacional, Quarto de horas, Sobreaviso e Administrativa no índice da página. Emergência e Afastamentos ganham página de parâmetros.
- **Afastamentos** e **Impedimentos aprovados** são duas visões da mesma página. O organograma fica em Cadastros › Unidade e subunidades; Alterações fica na Escala ordinária.
- Uma **busca só** (telas, militares e ações, Ctrl+K). Contador só onde há algo a fazer: Caixa de entrada (pedidos e problemas da escala, desde 22/12, no lugar do contador da Ordinária) e Extraordinária (inscritos a confirmar).
- Mesmos nomes e mesma ordem dos tipos de escala na Escala e em Configurações.
- Celular: barra de baixo Geral, Caixa, Ordinária (Operacional), Quarto e Mais (desde 21/12); o Mais mostra os grupos Escala, Gestão, Ajustes e Você.
- Militar: Início, Caixa de entrada e Minha escala; o perfil fica no avatar.

## Consequências
- Links antigos (#escala/…, #quarto, #relatorios/men…) levam ao lugar novo.
- Tela nova 50 (Escala geral), 51 (Relatório por militar) e 52 (Horas e banco).
- Na Caixa de entrada (Adrian, 22/12): o mesmo card de período e filtros da Escala geral e, abaixo, o resumo no desenho do Dias completos (quatro blocos por onde começar: Primeiro prazo, Falta gente, Com divergência e Maior espera; o que ficou fora do período é um link no pé da lista), com uma linha de filtros (De, Tipo, Situação, Função e busca de militar) e ordem pelo cabeçalho da tabela; em Decididos, Resultado no lugar de Situação. O calendário tem o desenho da Escala geral, mas só com os itens a decidir (Adrian, 22/12). Entra o que um militar pediu e que depende do sim ou não do escalante (permuta ou cessão, impedimento e folga do banco) e, desde 22/12 (ADR 0023), os problemas da escala como mensagens do Sistema de escala; o número de vagas a confirmar aparece em Extraordinária. Sem visões salvas.

## Dia de serviço e filtros da Escala geral (18/12)
> A parte do Dia de serviço foi revista em 22/12: ver "Operacional no guia de design", no fim desta ADR.

Adrian aprovou ("recomendado") a revisão da aba **Operacional › Dia de serviço** (tela 20, que substitui a antiga Passagem):
- Seletor de dia com setas e faixa da semana, abrindo em hoje, e "Ver no Calendário"; os mesmos dados do Calendário.
- Linha do dia: Véspera (mensagem 20:00) › Passagem 08:00 › Diurno › Noturno › Fechamento.
- Passagem: "Todos presentes" com um toque e depois só as exceções (atrasou com horário, faltou). O adjunto do oficial marca; o escalante corrige.
- Falta vira furo na hora, com a gaveta "quem cobre" (até 160h primeiro). **A tela 19 (Quem pode cobrir) deixa de existir.**
- Cartões do quarto de horas (diurno e noturno, troca pendente, prazo 10:00) e do sobreaviso (quem, acionamento, código da ocorrência).
- **Mensagem do plantão vira gaveta** desta tela (prévia do WhatsApp, Copiar, Abrir no WhatsApp; lembrete às 20:00; envio manual). **A tela 21 deixa de existir.**
- Fechar o dia mostra só as exceções; dia passado fica com cadeado, e corrigir pede motivo. Atraso só é registrado (desconto opcional em Configurações › Ordinária).

Filtros da **Escala › Geral** (tela 50), com Adrian (18/12):
- Botões por categoria, iguais ao menu, que são legenda e filtro juntos, com a contagem de dias do mês: Ordinária (Operacional, Quarto de horas, Sobreaviso, Administrativa), Extraordinária (Remunerada, Não remunerada), Emergência, Afastamentos. Tocar na categoria liga ou desliga todas as partes.
- **Emergência é um tipo como os outros e pode ser escondida** (Adrian respondeu "não" a deixá-la sempre visível). Os dias com emergência ganham a cor dela; a ordinária continua valendo (ADR 0007, 22/12).
- **Afastamentos** é uma camada (quem está fora em cada dia), desligada por padrão.
- Guarnição, função e "Destacar militar" (marca os dias de plantão, sobreaviso e extraordinária dele); "Só problemas"; o app lembra a última combinação e "Limpar" volta a tudo.

## Escala geral como painel (20/12)
Adrian pediu menos texto e mais painel na Escala › Geral:
- O topo vira **cinco cards com gráfico**: cobertura (anel com % de dias sem ajuste), furos na ordinária (número e barras por dia; tocar liga "Só problemas"), extraordinária (vagas preenchidas em barra), horas dos militares (abaixo de 144h, na faixa, acima de 160h em barra empilhada) e pendências que mexem na escala (atalho para a Caixa).
- Filtros: **Ordinária e Extraordinária em listas suspensas lado a lado** (caixas de marcar com contagem, Todas e Nenhuma); **Emergência e Afastamentos como caixas de marcar** ao lado; depois guarnição, função, destacar militar, Só problemas e Limpar.
- **Navegação** por mês (setas, mês e ano), **Ano** (12 mini-calendários coloridos pela situação; tocar abre o mês) e **Período** (de–até, em lista agrupada por ciclo), com o botão Hoje. Meses passados aparecem fechados; o próximo, em rascunho; os seguintes, "ainda não gerada" (só feriados e afastamentos).
- **Destaque por ciclo**: faixa dos ciclos do mês acima do calendário (e a dos condutores com adicional), barra colorida no alto de cada dia e fundo levemente tingido pela cor do ciclo; dia compartilhado leva as duas cores.
- **Gaveta do dia**: uma seção por escala (Operacional por guarnição e vaga, Quarto de horas diurno e noturno, Sobreaviso, Administrativa, Extraordinária com inscritos e vagas abertas, Emergência, Afastamentos), recolhida com uma linha de resumo e aberta quando há problema; "Expandir tudo", **"Ampliar"** (gaveta larga em duas colunas) e **Abrir/Resolver** em cada seção, que leva à página da escala.

## Emergência dentro da Extraordinária e calendário mais limpo (20/12)
Adrian decidiu que **a escala de emergência é um tipo de escala extraordinária**, em todo o projeto:
- Barra lateral: Extraordinária › Remunerada · Não remunerada · Emergência (tela 42); o item Emergência separado deixou de existir (links antigos levam ao lugar novo).
- Configurações › Escala › Extraordinária é uma página com duas partes no índice: "Remunerada e não remunerada" e "Emergência" (quem aciona, convocação, horas).
- Escala geral: a lista suspensa Extraordinária tem Remunerada, Não remunerada e Emergência; Afastamentos fica como caixa de marcar.

Topo da Escala geral com **seis cards**: cobertura, furos na ordinária (com sobreaviso e quarto), etapa da escala (e a do mês seguinte), horas dos militares, extraordinária (vagas e dias de emergência) e afastamentos (por tipo e quem está fora hoje).

Calendário (propostas aprovadas):
- **Compacto** (padrão): a célula mostra uma barrinha por escala, em vermelho quando há problema, e escreve só o problema; **Detalhado** mostra todas as linhas. O app lembra a escolha.
- **Resumo da semana** numa coluna à direita (furos, ajustes, extraordinárias, emergência), que abre a visão Semana.
- **Visão Semana**: uma linha por escala e sete colunas, com nomes e detalhes de cada dia.
- O mapa de calor fica só na visão Ano.
- Dias passados esmaecidos com cadeado; feriado vira uma marca no canto (o nome aparece ao apontar e no dia aberto).
- No celular, a Escala geral abre na visão Semana; o card "Etapa da escala" leva a Gerar quando o mês está em rascunho (Adrian, 20/12, "recomendado").

## Card do calendário mais limpo (20/12, Adrian)
- Compacto/Detalhado fica no canto superior direito do card, separado da navegação por tempo.
- Sai a linha de informação abaixo da navegação; a informação vai para um card próprio abaixo do calendário, **Próximos ajustes** (título que conclui, etapa da escala e a lista dos próximos problemas com Resolver).
- Filtros de **guarnição e função só dentro do dia aberto** (filtram as vagas da Operacional); na página ficam Ordinária, Extraordinária, Afastamentos, Destacar militar e Só problemas.
- Legenda com a cor de cada tipo: Operacional, Quarto de horas, Sobreaviso, Administrativa, Extraordinária remunerada, Extraordinária não remunerada, Emergência, Afastamentos e Problemas (mais Hoje e Feriado).
- A cor do ciclo é só a faixa no topo de cada dia (sem fundo tingido).
- No Detalhado, o dia mostra só o nome de cada escala, em vermelho quando há problema; os detalhes ficam no dia aberto. No Compacto, só as barrinhas.
- Problema = barrinha ou nome com **contorno vermelho**, mantendo a cor do tipo, para não depender só da cor (Adrian, 20/12, "sim").
- Navegação ganhou **Ciclo** (Semana · Ciclo · Mês · Ano · Período): mostra só os dias do ciclo escolhido (mês, ano e ciclo), as setas passam para o ciclo anterior ou o próximo, mesmo virando o mês, e os cards do topo acompanham o ciclo (Adrian, 20/12).
- O primeiro card passou a ser **Dias completos** (Adrian, 21/12, opção "Dias completos"): conta os dias do período sem nenhuma escala precisando de ajuste. O **quarto de horas não entra na conta**, porque não é escala propriamente dita; troca pendente do quarto continua marcada no calendário e no Dia de serviço. O gráfico ganhou destaque (anel maior, ocupa duas colunas, com uma faixa de um quadradinho por dia do período). Tocar no card leva ao último card.
- O último card virou **Ajustes do período**: lista todos os ajustes do período escolhido (semana, ciclo, mês, ano ou período), dia a dia, sem o quarto de horas, e o número de dias bate com o card Dias completos. Dias passados aparecem apagados, com cadeado e botão Ver; o próximo ajuste fica destacado.
- O card Furos na ordinária foi **juntado ao Dias completos** (Adrian, 21/12), que adotou o estilo do card de Ciclos do Início: fundo escuro com brilho laranja, título com o período em destaque e **um bloco por ciclo do período** (situação, datas, furos e ajustes, dias com furo que abrem o dia, barra de dias completos e marca de hoje). Na visão Ano os blocos viram meses (só os que pedem ajuste e o atual). O painel ficou com cinco cards.
- Exemplo com **dois ciclos** em dezembro (01–16 e 16–31), igual ao Início. A **etapa de cada ciclo** (Rascunho › Prévia › Divulgada, com o prazo, e Fechada) entrou no bloco do ciclo dentro do card Dias completos, e o card Etapa da escala saiu: o painel ficou com quatro cards (Adrian, 21/12; ele preferiu não criar um card novo).
- **Período e filtros no topo da página** (Adrian, 21/12): navegação (Semana · Ciclo · Mês · Ano · Período) e filtros (Ordinária, Extraordinária, Afastamentos, Destacar militar, Só problemas) saíram do card Todas as escalas e valem para a página toda; os filtros de tipo também mudam a conta de Dias completos e os ajustes. Compacto/Detalhado continua no calendário.
- **Cada card filtra o card do fim da página** (Adrian, 21/12, "recomendado"): o bloco de um ciclo mostra só os ajustes daquele ciclo; Horas dos militares lista quem está abaixo de 144h ou acima de 160h; Extraordinária lista as escalas extraordinárias e de emergência com as vagas; Afastamentos lista quem fica fora no período. Sem card escolhido, o card do fim mostra todos os ajustes do período.
- Os **quadrinhos dos dias** saíram da faixa única e foram para dentro do bloco de cada ciclo, com o número do dia (Adrian, 21/12). Cores: dia completo na cor do ciclo (a mesma faixa do calendário), furo em vermelho, outro ajuste em âmbar, não gerado em cinza tracejado, dias passados apagados e hoje com contorno laranja; o dia dividido entre dois ciclos aparece nos dois, com uma marca no canto. Tocar no quadrinho abre o dia. No celular, um ciclo por linha.
- **Ordem da página** (Adrian, 21/12): card Dias completos no topo, na largura toda; logo abaixo a barra de período e filtros; depois uma linha com **cinco cards** (Horas dos militares, Extraordinária, Afastamentos, **Pendências** da Caixa de entrada por tipo e **Sobreaviso** com dias completos e acionamentos); depois o calendário e por último o card que lista o que o card escolhido filtra.
- **Tocar no bloco de um ciclo filtra a página** por ele (o card do fim mostra só os ajustes do ciclo e o calendário apaga os dias de fora); tocar de novo no ciclo selecionado tira o filtro. Os quadrinhos dos dias continuam abrindo o dia.
- **Revisão da Escala geral de 21/12** (Adrian, "aplicar"; regra de storytelling removida): o filtro de ciclo vale para a página toda; títulos curtos e sem linhas "Depois:"; "ajuste" no lugar de "problema" ("Só ajustes", contorno vermelho = pede ajuste); faixa de ciclos acima do calendário removida e a faixa dos condutores só aparece pelo botão "Ciclos dos condutores" no card do topo; legenda recolhida e só com os tipos ligados; anel colorido por limite (verde a partir de 90%, âmbar a partir de 70%, vermelho abaixo); quadrinhos completos na cor forte do ciclo; cada ajuste traz a sugestão do app com o botão **Aplicar** e ajustes da mesma causa se agrupam com "Aplicar nos N"; barra de período e filtros fixa ao rolar e, no celular, atrás do botão Filtros; Destacar militar virou busca; atalhos ← → (período) e H (hoje); no computador, calendário em 2/3 e ajustes em 1/3, ligados (tocar na data do ajuste destaca o dia); cards de baixo mais baixos (número, barra e uma linha); calendário compacto por exceção (✓ no dia completo, só o que precisa de atenção escrito); coluna da semana removida e quarto de horas fora de toda conta. Emergência com ciclo suspenso: ver ADR 0007.
- **Quatro cards de indicadores** (Adrian, 21/12, "concordo"; substitui os cinco): **Horas dos militares** (quantos estão fora da faixa, régua 144 · 156 · 160, a lista mostra quanto falta ou sobra), **Quem pode cobrir** (militares que sobram por função no pior dia, fora quem está de serviço, descansando, de sobreaviso ou afastado; com 1 avisa que um atestado vira furo), **Equilíbrio** (fins de semana, feriados e dobras por militar, mostrado como "de X a Y" em vez de índice; o noturno ficou de fora porque no plantão de 24h todos fazem a noite; sugere permuta quando a diferença passa de 1) e **Pedidos que mudam a escala** (era Pendências; só os pedidos da Caixa que mexem na escala, com botão para a Caixa). Saíram Extraordinária e Sobreaviso (vaga aberta e sobreaviso incompleto já estão nos ajustes e no card do topo; acionamentos ficam em Relatórios) e Afastamentos como contagem (entra em Quem pode cobrir). Quatro numa linha no computador, 2 × 2 no celular, todos seguindo período e ciclo.
- **Card de ajustes com filtros próprios** (Adrian, 21/12): tipo de escala (com a quantidade), motivo (férias, licença, curso, vaga aberta, sobreaviso incompleto), função, quando (próximos ou passados) e ordem (data ou mais urgente), só com as opções que existem no período, e Limpar. Valem só para esse card, por cima dos filtros da página; o título mostra "N de M dias com ajuste".
- **Gaveta do dia sempre ampliada e em uma coluna** (Adrian, 21/12): o botão Ampliar saiu. A largura serve para mais informação por linha: nome e posto, função, horário, horas do militar no mês contra a faixa 144 a 160 e marcas de dobra e de permuta pedida. No topo, "O que fazer neste dia" com a sugestão do app e Aplicar; cada escala mostra no título o preenchido (ex.: "Equipe 3 · 1 furo") e abre sozinha quando pede ajuste. No celular a gaveta ocupa a tela.
- **Sem tela Início para o escalante** (Adrian, 21/12): a Escala geral é a tela inicial depois do login e o menu começa no grupo Escala com Geral, **Caixa de entrada** (logo depois de Geral), Ordinária, Extraordinária e Afastamentos. Links antigos para o Início abrem a Geral. A tela 03 (painel do escalante) foi apagada; o que já existia na Geral cobre os ciclos do período, furos, pendências, horas fora da faixa e o dia mais frágil. O militar mantém o Início dele (tela 04).
- **O que existia só no Início foi realocado** (Adrian, 21/12, "recomendado"): **risco de fadiga** vai só para Relatórios (por enquanto em Relatórios › Geral, lugar final a definir); **comparar ciclos** (os últimos 5, gráfico ou tabela) em Relatórios › Periódico; **modo TV do quartel** como botão no topo da Escala geral (tela cheia, com todas as escalas do dia, sai com Esc; mudou em 22/12); **histórico do dia** como card no Dia de serviço; **projeção das horas** no card Horas dos militares da Geral, que passa a contar quem vai fechar o mês fora da faixa.

- **Comparar ciclos também com outros exercícios** (Adrian, 21/12): em Relatórios › Periódico o card tem dois modos, "Ciclos em sequência" (os últimos 5) e "Mesmo ciclo em outros anos" (ex.: ciclo 1 de janeiro em 2025, 2026 e 2027), em gráfico ou tabela. Anos sem dado ou ainda por acontecer aparecem tracejados e "sem dados"; quando o número de ciclos do mês mudou entre os anos, a comparação passa a ser pelo mês inteiro.
- **Círculo do dia na Escala geral** (Adrian, 21/12, "recomendado"), inspirado no círculo do Calendário da Ordinária: um círculo por dia, verde no que está preenchido, a parte que falta na cor da escala com a vaga e, no meio, quantas vagas faltam (✓ quando completo). Conta as vagas das escalas ligadas nos filtros (operacional, sobreaviso, administrativa, extraordinárias); quarto de horas e afastamentos ficam fora do círculo, como marcas ao lado. Ciclo suspenso pela emergência = círculo rosa tracejado; escala não gerada = cinza pontilhado; rascunho mais claro; dias passados apagados com cadeado. Ao passar o mouse, o resumo ("16 de 17 vagas · falta socorrista na USB-021"). Menor no modo Detalhado, também na visão Semana e na lista do celular; a visão Ano mantém os quadrinhos. Atualiza na hora ao Aplicar uma sugestão e ao mudar os filtros.
- **Ordinária com 2 ciclos em dezembro** (Adrian, 21/12, "recomendado"): o Calendário da Ordinária › Operacional segue a mesma divisão da Escala geral (dezembro e janeiro: ciclo 1 de 01 a 16 e ciclo 2 de 16 a 31, dia 16 compartilhado). A faixa mostra os dois ciclos com a etapa de cada um; tocar num ciclo leva as etapas (Rascunho › Prévia enviada › Divulgada) e os botões Enviar prévia e Divulgar para esse ciclo.

## Operacional no guia de design (22/12)
Adrian aprovou ("aplique") a revisão das três abas de Ordinária › Operacional.

> No mesmo dia as abas e o botão Mais saíram: ver ADR 0024. Vale daqui o conteúdo de cada parte.

- **Uma fonte de dados.** Calendário e Dia de serviço usam a mesma escala da Escala geral e da Caixa de entrada; mudar em uma aparece em todas.
- **Calendário é onde se mexe na escala.** Mesmo card de período e filtros da Geral (Guarnição, Função, Só problemas, Buscar militar) e resumo com vagas cobertas, vagas abertas, militares fora da faixa e a etapa de cada ciclo. O botão principal é Enviar prévia ou Divulgar; vaga aberta avisa, não impede. Abre em **Por vaga** (arrastar troca dois plantões da mesma função); depois Por militar (dias e horas) e Por dia (calendário). No celular, Por dia e Por militar.
- **Vaga aberta se resolve só na Caixa de entrada** (ADR 0023): Analisar leva até lá e volta com os mesmos filtros. Escalar e cobrir saem do Calendário e do Dia de serviço.
- **Dia de serviço sem marcação de presença.** Saem Presente, Atrasou, Faltou, Todos presentes, Fechar o dia e a linha do dia: o cumprimento já sai da escala e o dia encerra sozinho. Fica um **Corrigir** por militar (faltou, chegou atrasado, saiu antes). Falta abre a vaga na Caixa. Dia encerrado pede motivo.
- **Oficial de dia e adjunto do oficial no topo**, antes das guarnições; "Equipe N" só com equipes fixas.
- **Ciclos e cangas**: militares por guarnição nos dois ciclos (condutores à parte) e as cangas em tabela, com guarnição e busca. Quem ficou sem par aparece no pé.
