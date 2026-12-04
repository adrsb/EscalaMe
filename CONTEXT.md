# EscalaMe

Sistema de escala de serviço de militares do Corpo de Bombeiros Militar, organizado em torno da carga horária mensal de cada militar. Tudo que varia entre unidades (regimes, tipos de plantão, regras e contagem de horas) é parâmetro configurável por unidade, não regra fixa. Cada unidade gerencia só a si mesma: quem trabalha nela não vê as outras.

## Organização e pessoas

**Unidade**:
Uma organização bombeiro militar (ex.: 6º GBM) que tem sua própria escala, seus próprios parâmetros e sua própria gestão. O sistema comporta várias, isoladas entre si: escalantes, comandantes e militares de uma unidade só acessam a própria.
_Avoid_: Quartel (como termo genérico), OBM, setor

**Organograma**:
Estrutura completa da unidade, montada no cadastro dela: a unidade, os seus níveis (subcomando, subunidades como pelotões e postos avançados, seções) e, nas pontas, os setores de serviço. Cada nó tem tipo, a quem responde, responsável e efetivo, e o app o mostra em árvore. Os níveis e os nomes são configuráveis; mudanças valem a partir de uma data e ficam no histórico. Cada unidade vê o próprio; o administrador geral vê o de todas.
_Avoid_: Árvore (sozinho), estrutura, hierarquia (que é a de postos)

**Subunidade**:
Parte de uma unidade em outro lugar ou com efetivo próprio (pelotão, posto avançado), gerida pelos escalantes e pelo comandante da unidade. Na escala, aparece como um grupo de setores de serviço.
_Avoid_: Unidade (que é quem gerencia), destacamento

**Militar**:
Integrante da corporação que é escalado e cujas horas são contadas. Vê a escala inteira da unidade e as horas de todos da sua escala; o saldo do banco de horas e os motivos de impedimento continuam pessoais.
_Avoid_: Servidor, funcionário, bombeiro, usuário

**Função principal**:
Função de referência do militar, registrada na lotação (ex.: Condutor), que define a sua meta de horas. Ele pode ocupar outras funções para as quais esteja qualificado, mas a meta continua a da função principal.
_Avoid_: Perfil de serviço (termo antigo), categoria

**Qualificação**:
Capacidade cadastrável que permite ao militar exercer uma função (ex.: Condutor, Socorrista, Chefe de guarnição). Pode ter validade. Um militar tem uma função principal e várias qualificações.
_Avoid_: Habilitação, especialidade

**Curso**:
Formação (curso ou especialização) lançada avulsa no perfil de um militar, sem catálogo comum, porque os cursos variam muito. Não concede qualificação automaticamente.
_Avoid_: Capacitação, treinamento

**Setor de serviço**:
Lugar ou meio onde militares cumprem o serviço, em três categorias: **guarnição móvel** (viaturas e embarcações, ex.: ABT-12), **guarnição não móvel** (guarita, sala de rádio) e **administrativo** (seções que funcionam no expediente). Cadastrável por unidade, com suas funções e sua composição mínima.
_Avoid_: Posto (que é o posto hierárquico), viatura (como termo geral), guarnição (sozinha, como nome do setor)

**Viatura**:
Setor de serviço da categoria guarnição móvel que é um veículo.
_Avoid_: Carro, VTR (na interface)

**Função**:
Papel exercido por um militar num plantão, cadastrado por unidade (ex.: Comandante, Condutor, Chefe de linha, Socorrista, Auxiliar administrativo). Tem qualificações exigidas, posto ou graduação mínimo e a meta de horas mensal de quem a tem como função principal (ex.: Condutor, habilitação A a D, 180h), tudo configurável. A guarnição de um setor de serviço é uma lista ordenada de vagas, cada uma de uma função, ocupada por um militar por plantão, e cada vaga pode ser obrigatória (ex.: na ABT-05: Comandante, Auxiliar do comandante, Condutor, Chefe da 1ª linha, Auxiliar da 1ª linha, Chefe da 2ª linha, Auxiliar da 2ª linha).
_Avoid_: Posto (que é o posto hierárquico), cargo, vaga

**Guarnição**:
Conjunto de militares que ocupam as funções de um setor de serviço num plantão.
_Avoid_: Tripulação, equipe

**Acúmulo de funções**:
Um militar ocupar duas funções no mesmo plantão (ex.: Adjunto do oficial e Condutor do AR). Só é permitido entre funções que a unidade marcou como acumuláveis; as horas contam uma vez.
_Avoid_: Dupla função, desvio de função

**Composição mínima**:
Conjunto das funções obrigatórias de um setor de serviço, opcionalmente com um número mínimo de funções preenchidas. A composição ideal é todas as funções preenchidas. Plantão abaixo da mínima gera alerta.
_Avoid_: Efetivo mínimo, lotação

**Militar de apoio**:
Militar de outra unidade cadastrada (ex.: equipe Amapá Verde, apoio operacional) cedido para compor plantões de uma unidade. A unidade de origem decide se essas horas contam para a carga dele. O escalante da unidade que recebe o registra direto na escala, buscando pela matrícula (vê só posto, nome e matrícula); a unidade de origem é avisada e vê os plantões dele. O pedido de apoio com aprovação da unidade cedente é da v2.
_Avoid_: Servidor de apoio, agregado, reforço

**Pedido de apoio**:
Pedido do escalante de uma unidade a outra unidade por militares para um período (por função ou qualificação). O escalante ou comandante da unidade cedente aprova e escolhe quem vai; a unidade que pede só vê o militar cedido, e só durante a cessão. Fica para a v2 (ADR 0003).
_Avoid_: Empréstimo, requisição

**Apoio externo**:
Função de um plantão preenchida por gente de fora do sistema, registrada pelo escalante só como função (no documento da escala aparece como "Reforço operacional"), sem identificar pessoas e sem carga horária. Entra no quarto de hora se o escalante definir.
_Avoid_: Militar de apoio (que é cadastrado e pode contar horas)

**Preferência**:
Pedido registrado pelo militar no próprio perfil sobre como gostaria de ser escalado: dias, dobra, triplica, sequência de serviço e folga (ex.: 2 e 2, 3 e 2), função e dias mínimos de folga entre plantões (1 a 4). Vale até o prazo da unidade. É uma sugestão ao escalante e ao gerador, que tentam atendê-la e a marcam como atendida ou não; nunca uma regra. O dia em que o militar prefere folgar se chama **preferência de folga**: não precisa de motivo nem de aprovação, e o gerador tenta atendê-la mas pode escalá-lo se faltar gente (diferente do impedimento antecipado, que bloqueia).
_Avoid_: Pedido, restrição, disponibilidade, "prefiro não"

**Impedimento antecipado**:
Dia em que o militar pede para não ser escalado, com motivo, antes da geração do ciclo e dentro do prazo da unidade. Depois de aprovado pelo escalante, vira regra rígida para o gerador. Tem limite de dias por mês configurável por unidade.
_Avoid_: Indisponibilidade, folga, afastamento (que é lançado pelo escalante e abate carga)

**Perfil de acesso**:
Pacote de permissões, não uma pessoa nem um cargo único (ADR 0008). Há quatro perfis padrão, que não podem ser apagados: administrador geral, escalante, comandante e militar. A unidade pode criar perfis próprios a partir de um padrão (ex.: auxiliar de escala). Cada perfil pode ter quantas pessoas forem necessárias (vários escalantes, comandante e subcomandante no perfil de comandante, mais de um administrador geral), e todo cadastrado tem o perfil militar, com os próprios plantões e a mesma visão de horas dos colegas da sua escala.
_Avoid_: Usuário, cargo, papel individual

**Permissão**:
Uma ação do app que alguém pode fazer (gerar escala, divulgar, aprovar permuta, corrigir cumprimento, dar visto, cadastrar militar, ver horas…). Chega à pessoa por um perfil de acesso ou como permissão avulsa, com prazo opcional. Ninguém concede permissão que não tem, ninguém aprova o próprio pedido, e toda concessão fica no histórico.
_Avoid_: Direito, privilégio, acesso (sozinho)

**Administrador geral**:
Perfil de acesso da corporação, o único que enxerga mais de uma unidade: cria unidades (só nome, sigla, unidade superior e primeiro escalante; o resto, inclusive o organograma, fica com o escalante) e mantém o catálogo comum (postos e graduações, qualificações, tipos de afastamento). Tem acesso e permissão de todos os papéis em todas as unidades, mas só atua em urgência ou emergência (ex.: corrigir um erro que o escalante não consegue); no dia a dia, o escalante faz tudo na unidade; cada ação dele fica no histórico com o nome dele, como qualquer outra. Pode haver mais de um administrador geral.
_Avoid_: Superadmin, administrador da corporação

**Escalante**:
Perfil de acesso que administra uma unidade: define os parâmetros dela, cadastra militares e setores de serviço, e gera, ajusta, divulga a escala e aprova permutas e impedimentos. Pode haver vários escalantes, e cada unidade tem pelo menos um. Os pedidos do próprio escalante (permuta, impedimento, recesso, escala extra) vão para o comandante aprovar. Pode delegar o papel a outro militar da unidade por um período com data de fim.
_Avoid_: Escalador, gestor de escala, administrador da unidade (papel que foi unido ao de escalante)

**Comandante**:
Perfil de acesso de quem comanda a unidade, normalmente o comandante e o subcomandante (a unidade pode incluir outros). Vê tudo dela, dá o visto e aprova os pedidos do próprio escalante; o visto de qualquer um deles vale (na v2, também aprovam pedidos de apoio de outras unidades).
_Avoid_: Chefe, gestor

**Visto**:
Aprovação do comandante, com assinatura eletrônica. Cada unidade escolhe quando ele é dado: por dia de serviço, por documento da escala (cada divulgação ou retificação) e/ou no relatório mensal.
_Avoid_: Homologação, aprovação (sozinho)

**Delegação**:
Cessão temporária do papel de escalante a outro militar da unidade, com início, fim automático e registro no histórico.
_Avoid_: Substituição (que é de militar num plantão), procuração

## Escala e horas

**Escala**:
O conjunto de plantões de uma unidade num mês.
_Avoid_: Grade, calendário, agenda

**Geração**:
Uma execução do gerador de escala, guardada no histórico com o resultado que produziu. Qualquer geração anterior pode ser restaurada.
_Avoid_: Versão, rascunho

**Prévia**:
Versão da escala enviada aos militares (no app e no grupo da escala) com antecedência, para que cada um confirme seus plantões ou aponte impedimento antes da divulgação.
_Avoid_: Rascunho (que ninguém além do escalante vê), pré-escala

**Confirmação**:
Resposta do militar a uma prévia, por plantão: confirmado, impedimento (com motivo) ou sem resposta.
_Avoid_: Ciência, aceite

**Divulgação**:
Ato do escalante que torna oficial uma versão da escala e dispara os avisos. Toda mudança posterior é uma alteração com motivo. Depois dela, gerar de novo só alcança plantões além do prazo mínimo da unidade (padrão 72h) e nunca os já confirmados.
_Avoid_: Publicação, fechamento

**Documento da escala**:
Versão oficial e assinável da escala de um período (um ou mais dias), no modelo da unidade: número do documento e, para cada dia, número do serviço, ativação, uniforme, jornada, chefia do dia, guarnições por setor de serviço (função, militar e matrícula), determinações e orientações e permutas do dia. Recebe o visto do comandante quando a unidade o exige.
_Avoid_: Boletim, ordem de serviço

**Número do serviço**:
Número de cada dia de serviço no documento da escala. Por padrão é o dia do ano (ex.: 02/12 é o serviço nº 336), configurável por unidade.
_Avoid_: Número do plantão, sequência

**Retificação**:
Nova versão de um documento da escala já divulgado, numerada (Retificada 1, 2...), gerada quando uma alteração muda o documento. A versão anterior continua no histórico. Também é retificação a correção do cumprimento ou da passagem de serviço feita pelo escalante depois do prazo de ajuste, com justificativa.
_Avoid_: Errata, correção

**Ajuste manual**:
Alteração feita pelo escalante numa escala gerada. Ao gerar de novo, o escalante escolhe manter os ajustes manuais intactos ou refazer do início.
_Avoid_: Edição, correção

**Ciclo**:
Subdivisão do mês usada pela unidade para gerar e divulgar a escala: 1 ciclo mensal, ou 2, 3 ou 4 ciclos de tamanhos quase iguais (ex.: 15 e 16 dias num mês de 31). Cada militar pertence a um ciclo e deve cumprir nele pelo menos o mínimo da carga horária mensal. Os ciclos têm quantidades equivalentes de militares, função por função (ex.: o mesmo número de condutores em cada ciclo), para que nenhum dia fique sem a composição mínima; o app avisa ou bloqueia, conforme a unidade, quando uma lotação, transferência, afastamento ou mudança de ciclo desequilibra os ciclos, e sugere a canga que corrige; o escalante pode movê-lo de ciclo para completar ou compensar horas, por exemplo quando ele passou dias fora em escala extra, apoio operacional em outra localidade ou afastamento.
_Avoid_: Período, quinzena, semana

**Baixa do ciclo**:
Interrupção do ciclo ordinário por emergência ou estado de emergência na localidade. Os plantões ordinários do período ficam suspensos (não apagados), a escala de emergência passa a valer e, no fim, a escala é retomada: do ponto em que parou ou recalculada para o resto do mês, com folga compensatória mínima configurável.
_Avoid_: Cancelamento da escala, suspensão (sozinho)

**Escala de emergência**:
Escala que vale durante a baixa do ciclo, gerada na hora a partir de um modelo pronto da unidade (ex.: prontidão total, revezamento 12x12, duas turmas de 24h). As horas contam inteiras e ficam marcadas com a emergência; o que passar da faixa vai para o banco de horas ou para o relatório de horas extras, conforme a unidade.
_Avoid_: Escala extra (que é voluntária), plano de chamada

**Convocação**:
Chamada urgente dos militares para a escala de emergência, inclusive de folga e, se o escalante decidir, de férias ou licença (o afastamento é suspenso e os dias voltam depois, com registro). Cada militar responde no app "ciente" e "me apresentei", e o escalante acompanha quem respondeu.
_Avoid_: Recolhimento, aquartelamento (que é um dos modelos de escala de emergência)

**Canga de ciclo**:
Par de militares equivalentes (mesma função e qualificações) de ciclos diferentes, que o escalante pode trocar de ciclo entre si sem quebrar a composição mínima.
_Avoid_: Par, dupla, espelho

**Sobreaviso**:
Escala de militares que ficam à disposição fora do quartel. Por padrão vêm do mesmo ciclo; o escalante pode definir que venham do ciclo anterior ou seguinte. As horas contam por uma fração configurável (padrão: não contam); se acionado, as horas trabalhadas contam inteiras.
_Avoid_: Prontidão, reserva

**Quarto de hora**:
Turno de vigilância dentro de um plantão, revezado entre os escalados quando não há sentinela. Quartos diurnos e noturnos têm durações próprias (ex.: 10h às 12h e 00h à 1h), e a distribuição segue a prioridade do quarto de hora. Não soma à carga horária mensal.
_Avoid_: Ronda, escala de quarto, turno de guarda

**Melhores horários**:
Ordem dos quartos do melhor para o pior, definida pela unidade (padrão: o primeiro diurno e os quartos da ponta da noite são os melhores; os da madrugada, 02h às 04h, os piores). É o que a prioridade do quarto de hora distribui.
_Avoid_: Horário nobre, quarto bom

**Prioridade do quarto de hora**:
Lista ordenada de critérios, que o escalante liga, desliga e reordena, para decidir quem fica com os melhores horários. Critérios disponíveis: quem está de dobra ou triplica, antiguidade, quem pegou o pior quarto no plantão anterior, alternar entre viaturas (militares da mesma viatura não ficam em quartos seguidos), menos quartos no ciclo e o turno fixo do xerife do dia. O app mostra o critério que definiu cada quarto.
_Avoid_: Ordem de antiguidade (que é só um dos critérios)

**Xerife do dia**:
Militar responsável pelo plantão do dia, indicado na escala. Pode entrar ou não no quarto de hora, ou só num turno escolhido (ex.: 06h às 08h). Não é perfil de acesso nem tem permissão especial no app: no app, é um militar como os outros.
_Avoid_: Chefe do dia, comandante da guarda

**Plantão**:
Um período de serviço com início e fim, ao qual militares são atribuídos.
_Avoid_: Turno, serviço (no sentido de período)

**Cumprimento**:
Registro de que o militar cumpriu o plantão (sim, não ou parcial), com horário real quando diferente do previsto. O app o gera a partir da escala e o monitora; só o escalante corrige faltas e atrasos, a qualquer momento e sem assinatura. Depois do prazo de ajuste, cada correção exige justificativa e vira uma retificação no histórico; se o relatório do mês já tinha visto, ele volta para novo visto. Distingue o plantão previsto (gerado), o escalado (divulgado) e o cumprido.
_Avoid_: Ponto, frequência, presença

**Passagem de serviço**:
Troca do plantão (padrão 08:00). O app registra quem assume a partir da escala; o escalante lança só o que afeta a escala (atrasos e faltas) a qualquer momento; estado de viaturas e equipamentos não entra, sem assinatura (depois do prazo de ajuste, com justificativa e como retificação).
_Avoid_: Rendição, troca de turno

**Prazo de ajuste**:
Horário limite, configurável por unidade, até o qual qualquer militar daquele dia de serviço troca o quarto de hora, sem autorização de ninguém (padrão: 10:00 do dia do serviço). Depois dele, o plantão vira plantão passado: o escalante ainda corrige passagem de serviço e cumprimento, mas cada correção exige justificativa e fica registrada como retificação.
_Avoid_: Fechamento do dia, prazo de assinatura

**Motivo**:
Razão padronizada, escolhida de uma lista configurável, que acompanha toda substituição, troca, ajuste manual e preferência não atendida.
_Avoid_: Justificativa (que é o texto livre complementar)

**Operação**:
Marcador de período com demanda especial (ex.: Operação Verão, carnaval, eleições) aplicado ao calendário da unidade.
_Avoid_: Evento, campanha

**Plantão avulso**:
Plantão criado individualmente pelo escalante, fora de um regime. Existe tanto em unidades com regime quanto sem.
_Avoid_: Plantão extra (que é outra coisa: escala extra)

**Dobra / Triplica**:
Dois ou três plantões consecutivos cumpridos pelo mesmo militar.
_Avoid_: Plantão duplo, emenda

**Alocação no ciclo**:
Como o escalante encaixa as horas do mês de um militar dentro do ciclo dele, escolhida por ciclo ou por militar. **Padrão**: segue o regime da unidade (24x96 por padrão com 1 ciclo; ou outro, como 12x12x12x72). **Flexível**: o escalante junta plantões em dobra ou triplica e dá a **folga equivalente** depois (ex.: 2 dias de serviço e 2 de folga), ou outra sequência que o militar pediu como preferência (ex.: 3 e 2). Vale enquanto o mês fechar dentro da faixa de horas e o descanso mínimo for respeitado. Com 1 ciclo sobra espaço para folgas longas; com 2 ou 3 ciclos o militar cumpre as horas nos dias do seu ciclo (ex.: 15 ou 16 dias), por isso a alocação flexível ajuda. Nunca é obrigatória.
_Avoid_: Descanso proporcional, escala corrida

**Substituição**:
Troca do militar atribuído a um plantão por outro, com documento anexável. É uma das poucas alterações permitidas num plantão já passado.
_Avoid_: Permuta e cessão (que são propostas pelos militares)

**Permuta**:
Troca recíproca de plantões entre dois militares: um propõe, o outro aceita e o escalante aprova. As regras (aprovação, antecedência, limite por ciclo, mesma função ou setor) são configuráveis por unidade.
_Avoid_: Troca (sozinho), substituição

**Cessão de plantão**:
Passagem de um plantão de um militar a outro, sem contrapartida: as horas mudam de dono. Segue as mesmas regras e aprovações da permuta e pode ser desligada por unidade.
_Avoid_: Doação, cobertura

**Plantão passado**:
Plantão cujo período já terminou. Fica travado: só aceita substituição e lançamento de afastamento por atestado médico (ambos com documento anexável), feitos pelo escalante, com justificativa obrigatória.
_Avoid_: Escala fechada, plantão encerrado

**Histórico de alterações**:
Registro de toda mudança na escala: quem mudou, quando, o quê e, em plantão passado, a justificativa.
_Avoid_: Log, auditoria (na interface)

**Aviso de alteração**:
Notificação ao militar quando um plantão dele muda: no app (também com o app fechado), por e-mail, no calendário pessoal e por WhatsApp (mensagem pronta para o grupo da escala, com lembrete ao escalante na hora configurada; o período que a mensagem cobre é configurável: o ciclo inteiro (padrão), a semana, os próximos N dias ou o próximo plantão, e o escalante escolhe com quantos dias de antecedência ela sai). O militar escolhe quais avisos recebe e o horário de silêncio. A divulgação registra quem já leu.
_Avoid_: Notificação genérica, alerta (que é sobre regra violada)

**Regra de escala**:
Condição que a escala deve respeitar (descanso mínimo, dobra, plantões seguidos, descanso após noturno, faixa de horas, composição mínima, qualificação válida). Cada unidade escolhe se cada regra só alerta ou bloqueia. Um bloqueio pode ser liberado pelo escalante com motivo, e a liberação fica no histórico.
_Avoid_: Restrição, validação

**Tipo de plantão**:
Modelo configurável de plantão (duração, horário de início), usado para criar plantões.
_Avoid_: Modelo, template

**Regime**:
Padrão cíclico de trabalho e folga, montado pelo escalante como uma sequência livre de blocos em horas que se repete (ex.: 24x24, 24x48, 24x72, 12x36, 12x12x12x72, expediente). Não há lista fixa de regimes: cada unidade cadastra os seus. Padrão quando a unidade usa 1 ciclo no mês: 24x96 (04/12/2026). É opcional por unidade: uma unidade pode trabalhar sem regime fixo.
_Avoid_: Escala (no sentido de 24x72), jornada

**Distribuição dos plantões**:
Como o gerador reparte os plantões entre os militares, escolhida pelo escalante por unidade e por ciclo. **Fixa**: cada militar segue o seu regime nos mesmos dias, ciclo após ciclo. **Rotativa**: os dias mudam de um ciclo para outro, e o gerador distribui respeitando as regras, a faixa de horas e as preferências. Padrão: fixa.
_Avoid_: Escala corrida, plantão fixo (sozinho)

**Rodízio de fim de semana**:
Opção, ligada ou não pelo escalante, em que o gerador reparte sábados e domingos (e, se quiser, feriados) de forma equilibrada, com um máximo de fins de semana seguidos por militar. Faz mais diferença na distribuição rotativa.
_Avoid_: Escala de fim de semana

**Rodízio de setor**:
Opção, ligada ou não pelo escalante, em que o militar alterna entre setores de serviço (ex.: ABT-12, UR-03, sala de rádio) a cada plantão, ciclo ou mês, sempre em funções para as quais é qualificado e mantendo a composição mínima. O escalante escolhe quais setores entram e a frequência.
_Avoid_: Alternar viaturas (que é um critério do quarto de hora)

**Carga horária mensal**:
Faixa de horas (mínimo e máximo) que todo militar da unidade deve cumprir no mês, a mesma para todos por padrão (ex.: 140h a 160h), com exceção possível por militar. Acima do máximo, as horas contam como hora extra e o app avisa. Cada função tem ainda uma **meta de horas**, o alvo de atendimento de quem a tem como função principal, que pode ficar acima do máximo (ex.: condutor, meta de 180h, ou seja, 20h extras por mês como objetivo); passar da meta gera alerta ou bloqueio, conforme a unidade (padrão: alerta). Dividida proporcionalmente quando o militar muda de unidade no mês. Um plantão que vira o mês conta, por padrão, inteiro no mês em que começou (ex.: entra em 31/08 e sai em 01/09, todas as horas contam em agosto); a unidade pode configurar para dividir pelas horas reais de cada mês.
_Avoid_: Meta, jornada mensal, horas devidas

**Saldo**:
Situação das horas cumpridas no mês em relação à carga horária mensal. Por padrão zera a cada mês e fica registrado; transitar entre meses é configurável por unidade (banco de horas).
_Avoid_: Banco de horas (exceto quando a unidade ativar a transição entre meses)

**Banco de horas**:
Saldo que passa de um mês para o outro quando a unidade ativa, com limite (ex.: 48h) e prazo para compensar (ex.: 3 meses). O militar vê o extrato.
_Avoid_: Saldo acumulado, crédito de horas

**Feriado**:
Data do calendário da unidade que pode gerar folga: feriado nacional, estadual ou municipal, ponto facultativo ou data da corporação (ex.: aniversário da corporação). Todos vêm pré-carregados. Por padrão não altera a escala nem a carga; o efeito é configurável. O escalante decide, em cada feriado, se haverá rodízio (ex.: Natal, Ano-Novo, Carnaval); não é obrigatório. Com rodízio, o gerador prioriza quem não trabalhou na mesma data no ano anterior, mas antes respeita a opção de cada militar para aquela data ("quero trabalhar" ou "prefiro folgar"), e o escalante pode ajustar.
_Avoid_: Folga

**Recesso**:
Período de folga em torno de datas festivas, cadastrado pelo escalante (ex.: recesso de Natal, 24 a 26/12, e recesso de Ano-Novo, 31/12 a 02/01), com quantos militares podem estar de recesso ao mesmo tempo. Cada militar indica o recesso que prefere, em ordem, até o prazo. A escolha é uma preferência, não uma garantia: quando um recesso lota, quem fica com ele é decidido pelos critérios de prioridade que o escalante ordena, liga e desliga (padrão: antiguidade, depois rodízio, isto é, quem não teve aquele recesso no ano anterior). Quem fica de fora recebe o próximo recesso da sua lista, e o app mostra o critério que decidiu. Se os dias de recesso abatem a carga é configurável.
_Avoid_: Férias, dispensa

**Afastamento**:
Período em que o militar não pode ser escalado. Qualquer tipo é cadastrável (férias, licenças, atestado, dispensa, curso, missão, apoio operacional…), cada um com os seus motivos, num catálogo único da corporação: não há tipo nem motivo repetido, para que os dados possam ser comparados entre unidades. Abate proporcionalmente a carga horária mensal somente se o escalante decidir, em cada afastamento.
_Avoid_: Ausência, falta, indisponibilidade

**Relatório mensal**:
Documento do mês de uma unidade para o comando (cobertura, horas por militar, faltas e atrasos, permutas, afastamentos, equidade), assinado pelo escalante e com visto do comandante, se a unidade o exigir no relatório. Atestados aparecem só como "atestado", sem dados de saúde.
_Avoid_: Boletim (que é a publicação oficial da corporação), resumo

## Natureza do serviço

**Escala ordinária**:
Serviço regular que compõe a carga horária mensal.
_Avoid_: Escala normal, escala principal

**Expediente**:
Serviço administrativo da unidade em dias úteis, com dias e horários fixos configuráveis por unidade (padrão: segunda a sexta, 08:00 às 14:00, sem expediente em feriados e pontos facultativos). As horas contam inteiras na carga, pela função principal do militar (ex.: Auxiliar administrativo). É organizado pelo escalante, que pode delegá-lo ao chefe da seção. O serviço operacional não tem expediente: funciona 24 horas, todos os dias.
_Avoid_: Administrativo (como nome da escala), horário de trabalho

**Cota operacional**:
Número mínimo de plantões operacionais por mês que os militares do expediente devem tirar (padrão: 2 de 24h), configurável por unidade e por função. O gerador os escala só até cumprir a cota, em rodízio entre eles.
_Avoid_: Escala obrigatória, plantão administrativo

**Folga pós-plantão**:
Dias de expediente, logo depois de um plantão operacional, em que o militar do expediente não vai ao expediente e não tem essas horas cobradas. Configurável por unidade: liga/desliga e quantidade de dias (padrão 1, podendo ser mais), e se conta só dias úteis.
_Avoid_: Dispensa, folga compensatória

**Escala extra**:
Serviço além da escala ordinária. Pode ser **remunerada** ou **não remunerada**. O escalante abre vagas, os militares se candidatam e a escolha segue o rodízio de quem tem menos horas extras no mês. Tem limite mensal de horas por militar, e as regras de escala valem somando ordinária e extra. A remunerada gera o relatório de horas por militar para pagamento (sem valores).
_Avoid_: Hora extra (como nome da escala), serviço adicional

**Conta para a carga**:
Indica se as horas de um serviço extra entram no cálculo do saldo. Configurável; por padrão a escala extra não remunerada conta.
