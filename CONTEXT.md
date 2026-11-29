# EscalaMe

Sistema de escala de serviço de militares do Corpo de Bombeiros Militar, organizado em torno da carga horária mensal de cada militar. Tudo que varia entre unidades (regimes, tipos de plantão, regras e contagem de horas) é parâmetro, não regra fixa.

## Organização e pessoas

**Unidade**:
Uma organização bombeiro militar (quartel, OBM, pelotão) que tem sua própria escala e suas próprias configurações. O sistema comporta várias.
_Avoid_: Quartel (como termo genérico), OBM, setor

**Militar**:
Integrante da corporação que é escalado e cujas horas são contadas.
_Avoid_: Servidor, funcionário, bombeiro, usuário

**Administrador**:
Perfil que define os parâmetros (regimes, tipos de plantão, cargas, regras).
_Avoid_: Admin, gestor

**Escalante**:
Perfil que monta e publica a escala de uma unidade.
_Avoid_: Escalador, gestor de escala

## Escala e horas

**Escala**:
O conjunto de plantões de uma unidade num mês.
_Avoid_: Grade, calendário, agenda

**Plantão**:
Um período de serviço com início e fim, ao qual militares são atribuídos.
_Avoid_: Turno, serviço (no sentido de período)

**Tipo de plantão**:
Modelo configurável de plantão (duração, horário de início), usado para criar plantões.
_Avoid_: Modelo, template

**Regime**:
Padrão cíclico de trabalho e folga (ex.: 24x72, 12x36, expediente). É opcional por unidade: uma unidade pode trabalhar sem regime fixo.
_Avoid_: Escala (no sentido de 24x72), jornada

**Carga horária mensal**:
Total de horas que um militar deve cumprir no mês.
_Avoid_: Meta, jornada mensal, horas devidas

**Saldo**:
Diferença entre as horas cumpridas e a carga horária mensal do militar no mês (positivo = excedente, negativo = falta).
_Avoid_: Banco de horas (até que se decida se o saldo transita entre meses)

**Afastamento**:
Período em que o militar não pode ser escalado (férias, licença, dispensa, curso, missão). Abate proporcionalmente a carga horária mensal, segundo regra configurável.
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
