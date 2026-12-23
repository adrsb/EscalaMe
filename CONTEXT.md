# EscalaMe

Escala de serviço dos militares do Corpo de Bombeiros Militar, organizada em torno das horas que cada militar cumpre no mês. Tudo que varia entre unidades é parâmetro da unidade, com padrão pronto (ADR 0009). Cada unidade só enxerga a si mesma (ADR 0004). Detalhes de campos e padrões ficam em `docs/cadastros.md`; aqui ficam só os termos.

## Organização e pessoas

**Corporação**:
A instituição inteira (CBMAP), com a estrutura oficial pré-carregada: categorias e órgãos definidos em lei. Só o administrador geral a altera.

**Padrão da corporação**:
Valor inicial de um ajuste para todas as unidades. É **livre** (a unidade pode mudar) ou **travado** (só a corporação muda).
_Avoid_: Configuração global, default

**Órgão**:
Peça da estrutura da corporação (ex.: DAG, COBOM, 1º GBM). O órgão que tem escala de serviço é uma Unidade.

**Unidade**:
Organização bombeiro militar com escala, parâmetros e gestão próprios (ex.: 6º GBM).
_Avoid_: Quartel, OBM, setor

**Organograma**:
Estrutura da unidade montada no cadastro dela, com níveis configuráveis (subcomando, subunidades, seções) e os setores de serviço nas pontas. Cada nó tem tipo, a quem responde, responsável e efetivo.
_Avoid_: Árvore, estrutura, hierarquia (que é a de postos)

**Subunidade**:
Parte da unidade em outro lugar ou com efetivo próprio (pelotão, posto avançado), gerida pela unidade.
_Avoid_: Destacamento

**Militar**:
Integrante da corporação que é escalado e tem as horas contadas. Vê a escala da unidade e as horas de todos da sua escala.
_Avoid_: Servidor, funcionário, bombeiro, usuário

**Setor de serviço**:
Onde o serviço é cumprido, em três categorias: **guarnição móvel** (viaturas, embarcações), **guarnição não móvel** (guarita, sala de rádio) e **administrativo**. O prefixo é o tipo + 3 dígitos (ex.: ABT-005, USB-021, AR-052).
_Avoid_: Posto, viatura (como termo geral)

**Função**:
Papel num plantão (ex.: Comandante, Condutor, Socorrista), com qualificações exigidas e posto mínimo. A que não exige qualificação é ocupada por antiguidade.
_Avoid_: Posto, cargo, vaga

**Guarnição principal**:
Guarnição de referência do militar, definida na lotação. A função dele em cada plantão sai da antiguidade ou da qualificação.
_Avoid_: Função principal, perfil de serviço, categoria

**Nível de responsabilidade**:
Ordem das funções sem qualificação numa guarnição, do comandante para baixo; o militar mais antigo ocupa a mais alta.
_Avoid_: Hierarquia da vaga, ordem do documento

**Guarnição**:
Lista ordenada de funções de um setor de serviço e os militares que as ocupam num plantão.
_Avoid_: Tripulação, equipe

**Composição mínima**:
Funções obrigatórias de um setor de serviço. Plantão abaixo dela gera alerta.
_Avoid_: Efetivo mínimo, lotação

**Acúmulo de funções**:
Um militar em duas funções acumuláveis no mesmo plantão; as horas contam uma vez.
_Avoid_: Dupla função, desvio de função

**Qualificação**:
O que uma função exige de quem a ocupa (ex.: carteira D e curso de condutor de veículos de emergência), podendo ter validade.
_Avoid_: Habilitação, especialidade

**Curso**:
Formação lançada avulsa no perfil do militar; não concede qualificação. O curso de condutor de veículos de emergência é qualificação, não curso avulso.
_Avoid_: Capacitação, treinamento

**Militar de apoio**:
Militar de outra unidade que compõe plantões desta, registrado pelo escalante pela matrícula. A unidade de origem decide se as horas contam para ele.
_Avoid_: Agregado, reforço

**Apoio externo**:
Função preenchida por gente de fora do sistema, sem identificar pessoas nem contar horas. No documento da escala aparece como "Reforço operacional".
_Avoid_: Militar de apoio

## Acesso

**Perfil de acesso**:
Pacote de permissões (ADR 0008). Há quatro padrões que não podem ser apagados: administrador geral, escalante, comandante e militar. Cada perfil pode ter várias pessoas.
_Avoid_: Usuário, cargo, papel individual

**Permissão**:
Uma ação do app que alguém pode fazer. Chega por um perfil ou de forma avulsa, com prazo opcional. Ninguém concede o que não tem nem aprova o próprio pedido.
_Avoid_: Direito, privilégio

**Administrador geral**:
Perfil da corporação que cria unidades e mantém o catálogo comum. Vê todas as unidades, mas só atua em urgência ou emergência.
_Avoid_: Superadmin

**Escalante**:
Perfil que faz a execução e o gerenciamento da unidade: cadastros, parâmetros, escala e aprovações. Os pedidos do próprio escalante vão ao comandante.
_Avoid_: Escalador, gestor de escala, administrador da unidade

**Comandante**:
Perfil de quem comanda a unidade (comandante e subcomandante). Dá o visto e aprova os pedidos do escalante.
_Avoid_: Chefe, gestor

**Visto**:
Aprovação eletrônica do comandante, por dia de serviço, por documento da escala ou no relatório mensal, conforme a unidade.
_Avoid_: Homologação

**Delegação**:
Cessão do papel de escalante a outro militar por um período, com fim automático.
_Avoid_: Substituição, procuração

## Escala

**Escala geral**:
Todas as escalas e o quarto de horas do mês num calendário só, uma cor por tipo.

**Quem pode cobrir**:
Quantos militares de cada função sobram num dia para cobrir uma falta: os da função fora da equipe de serviço, da equipe que descansa, do sobreaviso e dos afastados. O período mostra o pior dia; com 1 ou nenhum, um atestado vira furo.
_Avoid_: Reserva, efetivo disponível

**Equilíbrio**:
Como os serviços pesados (fins de semana, feriados e dobras) estão divididos entre os militares no período, mostrado como a menor e a maior quantidade por militar, sem índice.
_Avoid_: Índice de justiça

**Operacional**:
Parte da escala ordinária com as guarnições de 24h; o lugar onde a escala do mês é gerada, revisada e divulgada.

**Escala**:
Conjunto de plantões de uma unidade num mês.
_Avoid_: Grade, calendário, agenda

**Ciclo**:
Divisão do mês em 1 a 5 blocos iguais de dias corridos para gerar e divulgar a escala, do tamanho que caiba a meta (com 5 ciclos, 7 dias cada); quando o mês não divide por igual, ciclos vizinhos dividem dias (sobreposição). Os condutores com adicional têm ciclos próprios. Cada militar pertence a um ciclo, e os ciclos têm o mesmo número de militares por função.
_Avoid_: Período, quinzena

**Canga de ciclo**:
Par de militares equivalentes de ciclos diferentes, que podem trocar de ciclo entre si. O militar pode ficar sem canga.
_Avoid_: Par, dupla, espelho

**Ciclo único mensal**:
Forma de escala de um militar sem canga cujos plantões se espalham pelo mês inteiro, em vez de ficarem dentro de um ciclo. O escalante decide quem faz.
_Avoid_: Escala corrida, avulso

**Regime**:
Sequência de blocos de trabalho e folga que se repete (ex.: 24x72, 12x12x12x72). Só existe regime padrão com 1 ciclo no mês (padrão 24x96); com 2 ou mais ciclos, o militar cumpre as horas nos dias do seu ciclo.
_Avoid_: Escala (no sentido de 24x72), jornada

**Alocação no ciclo**:
Como as horas do militar se encaixam no ciclo: **padrão** (pelo regime) ou **flexível** (dobra ou triplica com **folga equivalente**, ex.: 2 e 2, ou 3 e 2 a pedido).
_Avoid_: Descanso proporcional, escala corrida

**Distribuição dos plantões**:
**Fixa** (padrão: a mesma sequência, ciclo após ciclo) ou **rotativa** (o gerador troca só os fins de semana e feriados de cada um a cada ciclo, para dividir por igual).
_Avoid_: Plantão fixo (sozinho)

**Equipes fixas**:
Escolha do mês em que as mesmas pessoas trabalham sempre juntas. Só é possível quando a divisão do ciclo em equipes iguais cabe na faixa de horas; sem ela, cada plantão é montado com quem está disponível.
_Avoid_: ala, turma

**Rodízio de fim de semana**:
Opção que reparte sábados e domingos por igual, com máximo de fins de semana seguidos.
_Avoid_: Escala de fim de semana

**Rodízio de setor**:
Opção em que o militar alterna entre setores de serviço a cada plantão, ciclo ou mês.
_Avoid_: Alternar viaturas (critério do quarto de horas)

**Plantão**:
Período de serviço com início e fim (padrão 08:00 → 08:00).
_Avoid_: Turno, serviço

**Plantão avulso**:
Plantão criado fora do regime.
_Avoid_: Plantão extra

**Tipo de plantão**:
Modelo de duração e horário usado para criar plantões.
_Avoid_: Template

**Dobra / Triplica**:
Dois ou três plantões seguidos do mesmo militar.
_Avoid_: Plantão duplo, emenda

**Geração**:
Uma execução do gerador, guardada e restaurável.
_Avoid_: Versão, rascunho

**Montagem automática**:
A página de Configurações com o que o gerador considera primeiro ao montar a escala do ciclo (ordem de prioridades, rodízios, desempate). O motor continua se chamando gerador.
_Avoid_: Gerador (como nome da página)

**Ajuste manual**:
Mudança do escalante numa escala gerada, que pode ser mantida ao gerar de novo.
_Avoid_: Edição, correção

**Regra de escala**:
Condição que a escala respeita (descanso, dobra, faixa, composição, qualificação). Cada uma alerta ou bloqueia, conforme a unidade.
_Avoid_: Restrição, validação

**Prévia**:
Escala enviada aos militares antes da divulgação para confirmação.
_Avoid_: Pré-escala

**Confirmação**:
Resposta do militar à prévia, por plantão: confirmado, impedimento ou sem resposta.
_Avoid_: Ciência, aceite

**Divulgação**:
Ato que torna a escala oficial e dispara os avisos. Depois dela, toda mudança tem motivo.
_Avoid_: Publicação, fechamento

**Documento da escala**:
Escala oficial de um período no modelo da unidade, com número do serviço, guarnições e determinações.
_Avoid_: Boletim, ordem de serviço

**Número do serviço**:
Número de cada dia de serviço no documento (padrão: dia do ano).
_Avoid_: Número do plantão

**Retificação**:
Nova versão numerada de um documento da escala já divulgado.
_Avoid_: Errata

**Motivo**:
Razão escolhida de uma lista, exigida em substituições, trocas e ajustes.
_Avoid_: Justificativa (texto livre complementar)

**Histórico de alterações**:
Registro de cada mudança: quem, quando, o quê e por quê.
_Avoid_: Log, auditoria

## Turnos

**Quarto de horas**:
Turno de vigilância revezado entre os escalados quando não há sentinela, em duas partes: diurno e noturno. Cada militar do dia fica uma vez no diurno e uma vez no noturno. Não soma horas.
_Avoid_: Ronda, turno de guarda, quarto de hora (Adrian, 18/12: o termo da tropa é "quarto de horas")

**Melhores horários**:
Ordem dos quartos do melhor para o pior, definida pela unidade.
_Avoid_: Horário nobre

**Prioridade do quarto de horas**:
Critérios ordenáveis, que ligam e desligam, que decidem quem fica com os melhores horários.
_Avoid_: Ordem de antiguidade

**Oficial de dia**:
Militar mais antigo do dia, que chefia o plantão; vem antes das guarnições na escala. Pode acumular outra função do plantão (ex.: condutor de ABT). Não é perfil de acesso.
_Avoid_: Chefe de socorro, chefe do dia

**Adjunto do oficial**:
Militar responsável pelo plantão do dia, ajudando o oficial de dia. Não é perfil de acesso.
_Avoid_: Xerife, xerife do dia, chefe do dia

**Prazo de ajuste**:
Horário até o qual os militares do dia trocam o quarto de horas sem autorização (padrão 10:00). Depois dele, correções do escalante exigem justificativa.
_Avoid_: Fechamento do dia

**Sobreaviso**:
Militares à disposição fora do quartel. Contam uma fração das horas; se acionados, contam inteiro.
_Avoid_: Prontidão, reserva

**Expediente**:
Serviço administrativo em dias úteis (padrão: segunda a sexta, 08:00 às 14:00). O operacional funciona 24 horas.
_Avoid_: Horário de trabalho

**Cota operacional**:
Plantões operacionais mínimos por mês dos militares do expediente.
_Avoid_: Escala obrigatória

**Folga pós-plantão**:
Dias de expediente dispensados logo após um plantão operacional.
_Avoid_: Folga compensatória

**Escala ordinária**:
Serviço regular que compõe a carga horária mensal.
Reúne quatro partes: **Operacional** (as guarnições do dia a dia), **Quarto de horas**, **Sobreaviso** e **Administrativa**.
_Avoid_: Escala normal

**Escala extraordinária**:
Serviço além da ordinária, de três tipos: **remunerada** e **não remunerada** (com vagas e candidaturas) e **emergência** (convocação, sem cancelar as outras escalas).
_Avoid_: Escala extra, Hora extra (como nome da escala)

**Conta para a carga**:
Se as horas de um serviço extra entram no saldo.

## Horas

**Carga horária mensal**:
Faixa de horas igual para todo militar do operacional (padrão: mínimo 144h, meta geral 156h, máximo 160h). Acima do máximo é **hora extra**.
_Avoid_: Jornada mensal, horas devidas

**Meta de horas**:
Alvo de horas do mês, o mesmo para todo militar do operacional (padrão 156h, 6,5 dias de 24h); o gerador mira nela.
_Avoid_: Faixa da função, meta da função

**Condutor com adicional**:
Condutor que optou pela meta condutor (padrão 180h no mês, 7,5 dias) e recebe a mais por isso; tem ciclos próprios, que acompanham a divisão do mês com teto de 4, e cangas próprias, separados dos demais militares.
_Avoid_: Condutor extra, motorista

**Saldo**:
Horas cumpridas no mês frente à carga. Zera a cada mês, salvo com banco de horas.
_Avoid_: Crédito de horas

**Banco de horas**:
Saldo que passa de um mês para o outro, com limite e prazo para compensar.
_Avoid_: Saldo acumulado

## Disponibilidade e mudanças

**Preferência**:
Pedido do militar sobre como gostaria de ser escalado. Sugestão, nunca regra. Escolhe guarnições em ordem, nunca função. O dia em que prefere folgar é a **preferência de folga**.
_Avoid_: Restrição, disponibilidade, "prefiro não"

**Impedimento antecipado**:
Dia em que o militar não pode ser escalado, com motivo. Aprovado, vira regra rígida.
_Avoid_: Indisponibilidade, folga

**Afastamento**:
Período em que o militar não pode ser escalado, de um tipo e motivo do catálogo único da corporação (férias, licença para tratamento de saúde, curso...). Na escala aparece só como "afastado".
_Avoid_: Ausência, falta

**Feriado**:
Data que pode gerar folga (feriado, ponto facultativo ou data da corporação), com rodízio opcional decidido pelo escalante (desligado por padrão). O militar não escolhe se trabalha em feriados.

**Recesso**:
Semana de folga nas festas de fim de ano: a semana do Natal ou a semana do Ano-Novo. O militar diz em qual semana prefere trabalhar (Natal, Ano-Novo ou indiferente) e folga na outra. É preferência, não garantia; quando lota, decidem os critérios da unidade.
_Avoid_: Férias, dispensa

**Operação**:
Marcador de período com demanda especial (ex.: Operação Verão).
_Avoid_: Evento, campanha

**Substituição**:
Troca do militar de um plantão por outro, lançada pelo escalante.
_Avoid_: Permuta, troca

**Permuta**:
Troca recíproca de plantões entre dois militares: um propõe, o outro aceita e o escalante aprova.
_Avoid_: Troca (sozinho)

**Cessão de plantão**:
Passagem de um plantão a outro militar sem contrapartida.
_Avoid_: Doação, cobertura

**Plantão passado**:
Plantão já terminado, que só aceita substituição e afastamento, com justificativa.
_Avoid_: Escala fechada

**Passagem de serviço**:
Troca do plantão. O app registra quem assume a partir da escala.
_Avoid_: Rendição, troca de turno

**Dia de serviço**:
O plantão de um dia na Escala ordinária, no período Dia do Operacional: oficial de dia, adjunto do oficial, guarnições, quarto de horas, sobreaviso e mensagem do plantão, numa página só. Encerra sozinho às 08:00 do dia seguinte.
_Avoid_: Tela de passagem, livro do plantão

**Cumprimento**:
Registro de que o militar cumpriu o plantão (sim, não ou parcial). Gerado pela escala; ninguém marca presença. O escalante corrige só quem faltou, atrasou ou saiu antes.
_Avoid_: Ponto, frequência, presença

**Aviso de alteração**:
Notificação ao militar quando um plantão dele muda (app, e-mail, calendário, WhatsApp).
_Avoid_: Alerta (que é sobre regra violada)

**Pedido**:
Solicitação do militar que o escalante decide: permuta, cessão, impedimento antecipado, folga pelo banco de horas ou opção de 180h fora do prazo. Todos chegam à Caixa de entrada, já checados pelo app. Recesso é preferência, não pedido: quem decide é o critério do gerador.
_Avoid_: Requerimento, solicitação

**Caixa de entrada**:
Tudo que espera uma decisão do escalante, numa lista só: os pedidos dos militares, já checados pelo app, e os problemas da escala, enviados pelo **Sistema de escala**. Troca de quarto de horas, confirmação de inscritos nas vagas e recesso ficam nas suas próprias telas.
Uma tela só, com duas listas: **Para decidir** e **Decididos**.
_Avoid_: Pendências, Histórico (como nome das listas)

**Sistema de escala**:
O remetente das mensagens que o próprio app envia à Caixa de entrada quando falta gente: furo, sobreaviso incompleto ou vaga aberta. Aviso que não pede ação vai para o sino.
_Avoid_: Robô, bot, notificação

**Problema**:
Falta de gente na escala: furo, sobreaviso incompleto ou vaga aberta. Aparece na Escala geral e na Caixa de entrada, e é resolvido escalando alguém.
_Avoid_: Pendência, pedido

**Resolvido**:
Situação de um problema que deixou de existir, em qualquer tela; em Decididos fica quem resolveu e como.
_Avoid_: Aprovado (que é de pedido)

**Disputa**:
Dois pedidos que não cabem juntos (mesmo dia, mesma função); o critério da unidade diz qual fica.
_Avoid_: Conflito

**Analisar**:
Abrir o pedido ou o problema por extenso para decidir. Nada é decidido sem isso, nem em lote.
_Avoid_: Aprovar na linha, aprovar em lote

**Divergência**:
Checagem do pedido que não confere (descanso, horas, cobertura, prazo, limite do mês). Não impede aprovar: gera um aviso antes de confirmar e fica registrada na decisão.
_Avoid_: Atenção, não fecha

**Negar**:
Decisão contrária a um pedido, sempre com motivo.
_Avoid_: Recusar (que é a resposta do militar a uma permuta), reprovar

**Devolver**:
Resposta a um pedido que não é aprovar nem negar: volta ao militar para propor outro dia.
_Avoid_: Reprovar

**Saída**:
Alternativa que o app calcula para um pedido com divergência (outro dia, outro militar); o escalante escolhe e propõe ao militar.
_Avoid_: Sugestão automática, correção
_Avoid_: Pedidos (nome antigo da área), pendências (que são problemas da escala)

**Furo**:
Vaga obrigatória de um plantão sem militar.
_Avoid_: Buraco, falta (que é do militar)

**Relatório mensal**:
Documento do mês para o comando, com horas, faltas, permutas e afastamentos.
_Avoid_: Boletim, resumo

## Emergência (ADR 0007)

**Escala de emergência**:
Tipo de escala extraordinária (ao lado da remunerada e da não remunerada), gerada de um modelo pronto (Adrian, 20/12). Soma às outras escalas e não cancela nenhuma; quem está de plantão não é convocado.
_Avoid_: Plano de chamada, baixa do ciclo, suspensão do ciclo

**Convocação**:
Chamada urgente dos militares para a escala de emergência, com "ciente" e "me apresentei".
_Avoid_: Recolhimento
