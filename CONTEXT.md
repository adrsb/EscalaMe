# EscalaMe

Sistema de escala de serviço de militares do Corpo de Bombeiros Militar, organizado em torno da carga horária mensal de cada militar. Tudo que varia entre unidades (regimes, tipos de plantão, regras e contagem de horas) é parâmetro, não regra fixa.

## Organização e pessoas

**Unidade**:
Uma organização bombeiro militar (quartel, OBM, pelotão) que tem sua própria escala e suas próprias configurações. O sistema comporta várias.
_Avoid_: Quartel (como termo genérico), OBM, setor

**Militar**:
Integrante da corporação que é escalado e cujas horas são contadas.
_Avoid_: Servidor, funcionário, bombeiro, usuário

**Perfil de serviço**:
Categoria configurável de militar (ex.: Operação, Condutor, Administrativo) que define a carga horária mensal. Não confundir com perfil de acesso.
_Avoid_: Perfil (sozinho), categoria, função

**Qualificação**:
Capacidade cadastrável que permite ao militar exercer uma função (ex.: Condutor, Socorrista, Chefe de guarnição). Pode ter validade e pode ser concedida por um curso. Um militar tem um perfil de serviço e várias qualificações.
_Avoid_: Habilitação, especialidade

**Curso**:
Formação registrada no perfil do militar (curso ou especialização), que pode conceder qualificações.
_Avoid_: Capacitação, treinamento

**Setor de serviço**:
Lugar ou meio onde militares cumprem o plantão: uma viatura (ABT-12), a guarita, a sala de rádio. Cadastrável por unidade, com suas funções e sua composição mínima.
_Avoid_: Posto (que é o posto hierárquico), viatura (como termo geral), guarnição

**Viatura**:
Tipo de setor de serviço que é um veículo.
_Avoid_: Carro, VTR (na interface)

**Função**:
Papel dentro de um setor de serviço (ex.: condutor da ABT-12, sentinela da guarita), que exige uma ou mais qualificações.
_Avoid_: Cargo, posição

**Composição mínima**:
Regra de um setor de serviço: quantidade mínima de militares e funções obrigatórias por plantão. Plantão abaixo dela gera alerta. A distribuição por setor é opcional por unidade.
_Avoid_: Efetivo mínimo, lotação

**Militar de apoio**:
Militar de outra unidade cadastrada (ex.: equipe Amapá Verde, apoio operacional) cedido para compor plantões de uma unidade. A unidade de origem decide se essas horas contam para a carga dele.
_Avoid_: Servidor de apoio, agregado, reforço

**Apoio externo**:
Função de um plantão preenchida por gente de fora do sistema (ex.: "Apoio operacional"), registrada só como função, sem identificar pessoas e sem carga horária.
_Avoid_: Militar de apoio (que é cadastrado e pode contar horas)

**Preferência**:
Pedido do militar sobre como gostaria de ser escalado (ex.: dia de trabalho, dobra, triplica, função em que prefere atuar), registrado até o prazo da unidade. É uma sugestão ao escalante, que a marca como atendida ou não; nunca uma regra.
_Avoid_: Pedido, restrição, disponibilidade

**Administrador**:
Perfil de acesso que define os parâmetros (regimes, tipos de plantão, cargas, regras) e cadastra militares.
_Avoid_: Admin, gestor

**Escalante**:
Perfil de acesso que monta a escala de uma unidade, cadastra militares e decide se um feriado abate a carga horária mensal.
_Avoid_: Escalador, gestor de escala

## Escala e horas

**Escala**:
O conjunto de plantões de uma unidade num mês.
_Avoid_: Grade, calendário, agenda

**Geração**:
Uma execução do gerador de escala, guardada no histórico com o resultado que produziu. Qualquer geração anterior pode ser restaurada.
_Avoid_: Versão, rascunho

**Ajuste manual**:
Alteração feita pelo escalante numa escala gerada. Ao gerar de novo, o escalante escolhe manter os ajustes manuais ou refazer do início.
_Avoid_: Edição, correção

**Ciclo**:
Subdivisão do mês usada pela unidade para gerar e divulgar a escala: 1 ciclo mensal, ou 2, 3 ou 4 ciclos de tamanhos quase iguais (ex.: 15 e 16 dias num mês de 31). Cada militar pertence a um ciclo e deve cumprir nele pelo menos o mínimo da carga horária mensal; o escalante pode movê-lo de ciclo para completar ou compensar horas.
_Avoid_: Período, quinzena, semana

**Canga de ciclo**:
Par de militares equivalentes (mesma função e qualificações) de ciclos diferentes, que o escalante pode trocar de ciclo entre si sem quebrar a composição mínima.
_Avoid_: Par, dupla, espelho

**Sobreaviso**:
Escala de militares do mesmo ciclo que ficam à disposição fora do quartel. As horas contam por uma fração configurável (padrão: não contam); se acionado, as horas trabalhadas contam inteiras.
_Avoid_: Prontidão, reserva

**Quarto de hora**:
Turno de vigilância dentro de um plantão, revezado entre os militares escalados quando não há sentinela. Há quartos diurnos e noturnos (o diurno normalmente maior), totalmente configuráveis. Não soma à carga horária mensal.
_Avoid_: Ronda, escala de quarto, turno de guarda

**Xerife do dia**:
Militar responsável pelo plantão do dia. Qualquer escalado pode trocar o quarto de hora, desde que o xerife do dia autorize.
_Avoid_: Chefe do dia, comandante da guarda

**Plantão**:
Um período de serviço com início e fim, ao qual militares são atribuídos.
_Avoid_: Turno, serviço (no sentido de período)

**Plantão avulso**:
Plantão criado individualmente pelo escalante, fora de um regime. Existe tanto em unidades com regime quanto sem.
_Avoid_: Plantão extra (que é outra coisa: escala extra)

**Dobra / Triplica**:
Dois ou três plantões consecutivos cumpridos pelo mesmo militar.
_Avoid_: Plantão duplo, emenda

**Substituição**:
Troca do militar atribuído a um plantão por outro. É uma das poucas alterações permitidas num plantão já passado.
_Avoid_: Permuta, troca (até definir se o militar pode propor)

**Plantão passado**:
Plantão cujo período já terminou. Fica travado: só aceita substituição e lançamento de afastamento por atestado médico, feitos pelo escalante ou administrador, com justificativa obrigatória.
_Avoid_: Escala fechada, plantão encerrado

**Histórico de alterações**:
Registro de toda mudança na escala: quem mudou, quando, o quê e, em plantão passado, a justificativa.
_Avoid_: Log, auditoria (na interface)

**Aviso de alteração**:
Notificação ao militar quando um plantão dele muda: no app, por e-mail, por WhatsApp e no calendário pessoal.
_Avoid_: Notificação genérica, alerta (que é sobre regra violada)

**Tipo de plantão**:
Modelo configurável de plantão (duração, horário de início), usado para criar plantões.
_Avoid_: Modelo, template

**Regime**:
Padrão cíclico de trabalho e folga (ex.: 24x72, 12x36, expediente). É opcional por unidade: uma unidade pode trabalhar sem regime fixo.
_Avoid_: Escala (no sentido de 24x72), jornada

**Carga horária mensal**:
Faixa de horas (mínimo e máximo) que um militar deve cumprir no mês, definida pelo seu perfil de serviço, com exceção possível por militar. Dividida proporcionalmente quando o militar muda de unidade no mês.
_Avoid_: Meta, jornada mensal, horas devidas

**Saldo**:
Situação das horas cumpridas no mês em relação à carga horária mensal. Por padrão zera a cada mês e fica registrado; transitar entre meses é configurável por unidade.
_Avoid_: Banco de horas (exceto quando a unidade ativar a transição entre meses)

**Feriado**:
Data do calendário da unidade (feriado ou ponto facultativo). O escalante decide, em cada um, se abate a carga horária mensal.
_Avoid_: Folga

**Afastamento**:
Período em que o militar não pode ser escalado (férias, licença, dispensa, curso, missão). Abate proporcionalmente a carga horária mensal somente se o escalante decidir, em cada afastamento.
_Avoid_: Ausência, falta, indisponibilidade

## Natureza do serviço

**Escala ordinária**:
Serviço regular que compõe a carga horária mensal.
_Avoid_: Escala normal, escala principal

**Escala extra**:
Serviço além da escala ordinária. Pode ser **remunerada** ou **não remunerada**.
_Avoid_: Hora extra (como nome da escala), serviço adicional

**Conta para a carga**:
Indica se as horas de um serviço extra entram no cálculo do saldo. Configurável; por padrão a escala extra não remunerada conta.
