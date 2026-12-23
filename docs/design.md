# Guia de design do EscalaMe

Como as telas devem parecer e se comportar. Criado em 22/12/2026 a pedido de Adrian, a partir da Escala geral (tela 50), que é a tela de referência. Os valores ficam em `design/prototipos/kit/sistema.css` (medidas e componentes) e `design/prototipos/kit/kit.css` (cores). Este guia diz quando usar cada um.

Uma tela passa a seguir o guia quando carrega `kit/sistema.css` depois do `kit.css`. Isso acontece na revisão de cada tela, na ordem do menu. Desde 23/12/2026 todas as telas do menu seguem o guia; a 01 (entrada) mantém a identidade própria e a 18 (busca) segue as mesmas cores e tamanhos. Elas também carregam `kit/padrao.js`, por último, que cuida do que é igual em todas: lembrar os filtros, estados da tela e cabeçalho fixo das tabelas.

O lugar de cada coisa no app está nas ADRs 0018 e 0021; os princípios de experiência, na ADR 0010.

## 1. Princípios

1. **O normal fica quieto.** Dia completo é só número e oficial de dia. Cor, etiqueta e botão aparecem onde há algo a resolver.
2. **Uma informação, um lugar.** Se o número está na aba, não se repete no título.
3. **Cada cor tem um significado.** Nenhuma cor é enfeite, e nenhuma informação depende só da cor: há sempre texto ou ícone junto.
4. **Uma ação principal por área.** Ação que se repete em lista usa o botão suave.
5. **Mesma função, mesmo desenho** em todas as telas.
6. **O app sugere e avisa; o escalante decide.** Dá para desfazer dentro do prazo, e fica no histórico.

## 2. Cor

| Uso | Variável | Quando |
|---|---|---|
| Laranja | `--brasa`, `--brasa-t` (texto), `--brasa-s` (fundo suave) | ação, item selecionado, hoje e o degradê do resumo; nunca em gráfico, tipo de escala ou avatar |
| Vermelho | `--crit` | falta gente no operacional, hora acima do máximo, prazo que vence hoje ou amanhã |
| Âmbar | `--ambar`, `--ambar-t` | outro problema, ajuste que espera decisão, abaixo do mínimo, rascunho, feriado |
| Verde | `--ok` | completo, na faixa, em andamento |
| Rosa | `#c72f64` | emergência |
| Texto | `--tinta` principal, `--suave` apoio | `--fraco` só em traço e ícone desligado, nunca em texto |
| Fundo | `--fundo` página, `--cartao` card, `--cartao2` item dentro do card | |

- Cada tipo de escala tem a sua cor, usada só no quadradinho antes do nome (operacional, quarto de horas, sobreaviso, administrativa, remunerada, não remunerada).
- O ciclo aparece como fio de 3px no topo do dia, com "C1", "C2" no primeiro dia.
- Avatar com iniciais é neutro.
- O tema escuro é o principal. Cada pessoa escolhe Escuro, Claro ou Automático (segue o aparelho) no próprio menu; toda tela funciona nos dois.
- Contraste mínimo do texto: 4,5 para 1. Sem imagens de fogo.

## 3. Texto

Duas fontes: **Sora** em títulos e números de destaque, **Inter** no resto, com algarismos da mesma largura para alinhar em coluna.

| Tamanho | Variável | Uso |
|---|---|---|
| 28 | `--f6` | título da página |
| 24 | `--f5` | número ou nome de destaque do card |
| 18 | `--f4` | título do card |
| 15 | `--f3` | número do dia, subtítulo |
| 14 | `--fx` | texto das tabelas |
| 13 | `--f2` | texto, botão, filtro |
| 12 | `--f1` | apoio e etiqueta; nada menor que isso |

- Pesos: 400, 500 e 600.
- Maiúscula só no começo da frase. Não usar palavras inteiras em maiúsculas nem itálico decorativo.
- Frases curtas, com os termos do `CONTEXT.md` e a unidade junto do número (156h, 7 dias).

## 4. Espaço, cantos e alturas

- Espaços: 4, 8, 12, 16, 20 e 24 (`--e1` a `--e6`). Entre cards, 16. Dentro do card, 20 no computador e 16 no celular.
- Cantos: 6 em etiqueta (`--r1`), 10 em campo e item (`--r2`), 20 em card (`--r3`). Totalmente redondo só em botão de ação, seletor de visão e situação.
- Alturas: 36 em botão e campo (`--h2`), 32 em botão dentro de linha (`--h1`). No celular, 44 e 40.

## 5. Componentes

**Calendário de itens.** Quando a tela mostra só parte da escala, usa o desenho da Escala geral com etiquetas (`.cg9`, `.cw9`, `.ca9` e, no celular, `.cl9`, em `kit/sistema.css`): assunto em negrito e nome embaixo; vermelho grave, âmbar atenção, neutro quando confere; dia sem item apagado. A etiqueta abre o item, o dia abre a gaveta do dia.

**Quem está de serviço** (`lista9`, `kit/plantao.js`). Oficial de dia, adjunto do oficial e depois as guarnições, sempre nessa ordem. Quem acumula aparece nas duas linhas com "Também". A linha tem um botão neutro só; vaga aberta tem contorno tracejado e Analisar.

No período Dia (`kit/dia.js`), o oficial de dia (leve destaque) e o adjunto ficam lado a lado (`.cm20`), acima de uma tabela agrupada por guarnição (`.sv20`): militar, função, horas no mês com régua e folga antes do plantão (âmbar abaixo de 24h). Ordenar por horas desfaz os grupos e leva a guarnição para a função. Dado normal não ganha legenda; só o que foge da regra. Em tela estreita cada militar vira um bloco. Quarto de horas e sobreaviso não se repetem aqui; o Histórico abre em gaveta (`kit/historico.js`), com o mesmo período e filtros da tela e uma tabela: quando, tipo, plantão, militar, mudança, motivo e feito por. Consulta que não pede edição abre em gaveta, não em outra tela.

**Uma navegação por vez** (ADR 0024). Tela sem abas próprias: o que muda é o período e a visão. Nada de botão Mais: ação tem nome e fica junto do que ela muda. `UI.comDia=1` liga o período Dia em `nav9`.

**Grade por vaga** (tela 05). Uma linha por vaga, uma coluna por dia. Nome em fundo neutro, sem cor por equipe; ponto claro onde alguém mudou; vaga aberta tracejada em vermelho.

**Card.** Título à esquerda, uma linha de apoio embaixo e ações à direita (`.ch8`). Só um card por página pode ter o fundo em degradê: o do resumo principal, logo depois dos filtros (`resumo9`, `.rs9`): anel (só com percentual, parte de um total ou tempo que resta), número com o período em laranja, apoio e blocos à direita com o que importa naquela tela: na Escala geral, um por ciclo; na Caixa de entrada, primeiro prazo, falta gente, divergência e maior espera; no Operacional, o mesmo bloco de ciclo da Geral (`.cy9`), com as ações do ciclo dentro dele. Os indicadores vêm logo abaixo, em dois cards lado a lado (`.kp9`/`.kc9`): rótulo, número grande com apoio, figura e uma nota. **Dias.** Um dia tem a mesma pintura em qualquer visão (calendário, grade por vaga, linha por militar): faixa do ciclo no topo, contorno laranja hoje, lilás no fim de semana, âmbar no feriado, etiqueta rosa Emergência (só na Geral), etiqueta vermelha com ponto na vaga aberta. A legenda fica recolhida no pé do card.

**Card de número.** Nome do indicador, número de destaque com a explicação logo ao lado, e uma barra ou lista curta. O card inteiro é clicável e leva ao detalhe.

**Filtros.** Primeiro card da página, preso no topo ao rolar.
- Primeira linha: período à esquerda, visões à direita. "Limpar filtros" aparece ao lado de "Hoje" só quando há filtro.
- Depois, uma linha por assunto (na Escala geral, Dias e Militares), com o rótulo à esquerda e colunas iguais na largura toda.
- Botão: nome à esquerda; opção marcada e seta à direita. Uma opção marcada mostra o nome; várias, a quantidade.
- Nada marcado significa todos. Cada opção mostra quantos dias ou militares ela traz.
- Filtro não muda o percentual do mês.
- O app lembra os últimos filtros de cada tela (`boot({lembra:1})`); o período sempre volta para hoje.
- Só os filtros que servem àquela tela. `UI.soDia=1` deixa o período só por dia (Quarto de horas).
- Busca de militar sugere nomes ao digitar, sem depender de acento.
- Telas novas usam `kit/filtro.js` (`barra9`, `nav9` para o período, `filtro9`, `busca9`) e as classes `9` do `sistema.css`; a Escala geral mantém os seus, com o mesmo desenho.

**Calendário.** Número do dia, oficial de dia à direita e, embaixo, a etiqueta do que falta. Hoje tem contorno laranja. Clicar abre a gaveta do dia.

**Tabela.** Para lista que se compara ou ordena. Linhas separadas por fio, cabeçalho em 12 que ordena ao clicar (`th9`) e fica preso ao rolar no computador, coluna de ação por último à direita. No celular cada militar ocupa duas linhas (`.tg9.dl9`): nome e ação na primeira, o resto na segunda. O motivo aparece inteiro na linha; a cor fica no ponto e no nome da situação (`.tb9t`, `.si9`).

**Abas dentro do card.** Para separar assuntos da mesma lista, com a quantidade no nome (Problemas · 7).

**Botões.** Principal: laranja cheio (`br`), um por área. Suave: fundo laranja claro (`tn`), para ação que se repete em linhas. Neutro: só contorno, para abrir ou voltar. O nome é o verbo do que acontece (Aplicar, Escalar Melo, Analisar).

**Gaveta.** Detalhe sem sair da página. Toda gaveta do projeto abre expandida, até 1120px (Adrian, 22/12: ele chama de hover); no celular ocupa a tela. Campos em duas colunas, botões do tamanho do texto. Lista de informações vira tabela (`.tb9t.tg9`), com uma coluna por informação; em tela estreita cada linha é um bloco com o nome da coluna à esquerda. Se a gaveta tem filtro, é o mesmo da tela: período e uma linha de listas (`barra9`), sem mexer nos filtros da página: `abreFiltro9(html)`, em `kit/filtro.js`, já faz isso (exemplos: Histórico e Exportar). Um item aberto dentro dela troca o conteúdo da mesma gaveta e tem Voltar no rodapé: uma gaveta nunca abre sobre outra. Quem analisa uma fila tem Anterior e Próximo no topo (`fila8d`, também nas setas do teclado), e decidir leva ao próximo. Fechar ou seguir com texto escrito avisa antes de perder. O que tem problema já vem aberto. Quem falta aparece com contorno tracejado, a sugestão e o motivo dela. Os botões ficam presos no rodapé (`.rg9`).

**Decisão** (ADR 0022; referência: tela 46). Onde alguém decide um pedido, a linha da lista tem só **Analisar**, neutro. Ele abre a gaveta (`abre8d(html)`), em duas colunas:
- esquerda: situação, militares e função, dias, motivo, prazo, mensagem, anexo, o que muda na escala e nas horas, decisões anteriores;
- direita: o que o app conferiu, com a divergência primeiro (`chk8d`), alternativas com Propor, quem fica de serviço e outros pedidos nos mesmos dias;
- rodapé: sempre Aprovar, Negar e Devolver (`pe8d`), com Enviar ao comandante como link. Negar pede motivo (`negar8d`).

Divergência não impede: Aprovar abre o aviso com o problema e "Aprovar mesmo assim" (`aviso8d`). Cor: verde confere, âmbar atenção, vermelho grave. Sem aprovação na lista nem em lote. Arquivos: `kit/decisao.js` e `kit/decisao.css`.

**Estados.** Toda tela tem carregando (contorno dos cards), vazio, erro com Tentar de novo, sem internet (faixa no topo; o que já abriu continua visível) e salvo (aviso com Desfazer).

**Configurações** (tela 47). Um assunto por vez: busca e índice à esquerda, com o valor em uso embaixo do nome e um ponto no que mudou sem salvar; no celular, uma lista de escolha. O erro na barra de salvar leva ao campo.

**Quarto de horas** (tela 09). Relógio de 24 horas e tabela dos mesmos horários. A conta é uma só, em `kit/quarto.js`, usada também no Modo TV e no Exportar.

**Relatórios** (telas 24, 33, 51 e 52). Contas numa fonte só, `kit/relat.js`: horas, banco, cobertura e ficha de cada militar (`mes9`, `saldo9`, `cob9`, `ficha9`). Assim o mesmo número aparece igual em todas as telas.

**Montagem de uma tela** (`kit/filtro.js`). `card9` (card com título e ações), `nb9` (bloco do resumo), `si9` (situação), `pb9` (progresso), `rg9` (régua de horas), `ord9` (ordenação) e `cfg9` (leva ao ajuste em Configurações). Tela nova usa esses, sem desenho próprio.

**Cadastros** (tela 47). Uma tabela por lista, com Editar na linha e o botão de criar embaixo. Catálogo da corporação fica em etiquetas, com Pedir inclusão.

**Militar** (telas 04, 23, 30, 32, 35 e 48). Início responde três perguntas: quando trabalho, o que preciso responder e como estão as minhas horas. O calendário só tem cor nos dias dele.

**Vazio.** Diz o estado e o próximo passo ("Tudo completo neste período. O próximo problema é em 13/12").

**Gráfico.** Só quando compara melhor que o número. Barra empilhada para partes, anel para percentual, sempre com o valor escrito.

## 6. Comportamento

- Aplicar acontece na hora e deixa Desfazer. Confirmação só para o que não volta atrás.
- Toda sugestão diz o porquê.
- Foco do teclado visível; Esc fecha lista e gaveta. Com a gaveta aberta o Tab fica dentro dela, e ao fechar o foco volta para o botão que a abriu.
- Alvo de toque: pelo menos 24px no computador e 44px nas ações principais do celular.
- Animação curta e só para mostrar mudança; some quando o aparelho pede menos movimento.

## 7. Celular

- Para o militar, o celular vem primeiro; o menu de baixo tem ícone e nome.
- Abre na visão Semana. O que precisa de decisão vem antes do calendário.
- Filtros recolhidos no botão "Filtros", que mostra quantos estão ativos; abertos, em duas colunas.
- Dia completo ocupa uma linha; só o que foge do normal é detalhado.
- Nada corta nem rola para o lado em 390px.

## 8. Conferência antes de entregar uma tela

1. Uma ação principal por área?
2. Só os tamanhos, espaços e cantos do guia?
3. Alguma informação repetida?
4. Funciona em 1366, 1440 e 390px, no escuro e no claro?
5. Contraste de 4,5 para 1 em todo texto?
6. Dá para usar só com o teclado?
7. Carregando, vazio, erro e sem internet foram vistos?
