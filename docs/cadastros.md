# Cadastros do EscalaMe

Especificação dos cadastros, definida com Adrian. Todo parâmetro tem padrão da corporação, pode ser mudado pelo escalante a qualquer momento com "vale a partir de" (sempre o dia 1º de um mês, para todos os ciclos do mês serem iguais; acessos, avisos e identificação valem na hora) e fica no histórico (ADR 0009). Regras gerais (ver ADR 0002): nada é apagado, só arquivado; todo cadastro guarda vigência (válido de / até) e histórico de alterações; campos com lista controlada são preferidos a texto livre, porque os dados serão usados em análise. `*` = obrigatório.

## Corporação (estrutura base, 11/12/2026, ADR 0012)

A estrutura oficial do CBMAP vem pré-carregada de `docs/dados/corporacao-cbmap.json`: Comandante-Geral, 7 categorias, 38 órgãos com divisões e o efetivo fixado (LC 180/2026). Campos de cada órgão: sigla*, nome*, categoria*, divisões, tem escala (sim/não), município e localidade (para os GBMs), vigência. COBOM, CSAU e 1º a 11º GBM vêm com "tem escala" e viram Unidades prontas; os GBMs têm superior = COP (Comando Operacional). Só o administrador geral altera a estrutura; cada alteração fica no histórico. Subunidades, setores, guarnições e funções de cada unidade continuam com o escalante (seção Unidade).

**Configurações da corporação (ADRs 0013 e 0018)**: só o administrador geral (seletor "Ajustes de: CBMAP · padrão"), os parâmetros nas páginas de Configurações e as listas nas abas de Cadastros. Padrões das unidades, cada um livre ou travado (travados por padrão: descanso mínimo entre plantões, máximo de plantões seguidos e LGPD); catálogos únicos; calendário comum (feriados nacionais e estaduais, datas da corporação, recesso padrão 21 a 27/12 e 28/12 a 03/01); acesso e segurança (duas etapas para gestão sempre, sessão expira após 12h sem uso, urgência do administrador geral com motivo, aviso à unidade e no máximo 24h); dados e privacidade (atestados guardados 5 anos no mínimo, sem CID, exportação pseudonimizada, indicadores com definição única); modelo do documento da escala (cabeçalho, brasão, assinaturas) e da mensagem do plantão. Mudança de padrão vale do dia 1º do mês seguinte para as unidades no padrão.

## Unidade (fechado em 2026-12-01)

O administrador geral só cria a unidade (nome, sigla, nível, unidade superior e o primeiro escalante). Todo o resto, inclusive a identificação completa, o organograma e os parâmetros, é preenchido e modificado pelo escalante, a quem cabe a execução e o gerenciamento do serviço (04/12/2026).

**Identificação**: nome completo*, sigla*, nível* (Comando, Batalhão/Grupamento; lista editável), unidade superior, subunidades (pelotões e postos avançados, cada uma com nome, município e seus setores de serviço), município*, endereço, coordenadas, área de atuação (municípios/bairros), telefone, e-mail institucional, brasão (opcional), situação (ativa/arquivada).

**Organograma (04/12/2026)**: montado no cadastro da unidade, com quantos níveis ela quiser. Cada nó: nome*, tipo* (subcomando, subunidade, seção, setor de serviço; lista editável), subordinado a*, responsável (militar), município e endereço (para subunidades em outro lugar), situação, vigência. Efetivo calculado pela lotação. Visões em árvore e em lista, exportação em PDF; mudar a quem um nó responde vale a partir de uma data e fica no histórico.

**Responsáveis**: comandante (militar; dá o visto conforme a unidade: por dia de serviço, por documento da escala e/ou no relatório mensal), escalantes (que também administram a unidade), delegações em vigor.

**Acesso**: cada unidade só enxerga a si mesma (ADR 0004). Só o administrador geral da corporação vê mais de uma unidade, e pode agir em todas, com qualquer papel, para corrigir erros (tudo registrado no histórico).

**Expediente**: dias e horários por dia da semana (padrão segunda a sexta, 08:00 às 14:00), feriados e pontos facultativos sem expediente, fim do expediente no ponto facultativo de meio dia (padrão 11:00), cota operacional por função (padrão 2 plantões de 24h por mês), folga pós-plantão (liga/desliga, quantidade de dias, padrão 1, e se conta só dias úteis), chefe de seção como escalante delegado (opcional).

**Comunicação**: link do grupo de WhatsApp da escala, e-mail de cópia dos avisos, fuso horário, mensagem do plantão (período coberto: ciclo inteiro por padrão, semana, próximos N dias ou próximo plantão; antecedência do envio em dias; hora do lembrete, padrão 20:00; o que incluir).

**Módulos (liga/desliga)**: distribuição por setor de serviço, sobreaviso, quarto de horas, preferências, impedimento antecipado, ciclos, expediente, escala extraordinária, permuta, cessão de plantão, banco de horas (pedido de apoio entre unidades: v2).

**Parâmetros da escala**: horas do mês iguais para todo militar do operacional (padrão: mínimo 144h, meta geral 156h, máximo 160h; acima do máximo é hora extra, com aviso; passar da meta alerta ou não, padrão alerta), condutor com adicional (liga/desliga, padrão ligado; meta condutor 180h com adicional; ciclos próprios que acompanham a divisão do mês com teto de 4, e cangas próprias; o condutor opta a cada mês), ciclos (quantidade de 1 a 5, todos do mesmo tamanho, cada um um bloco de dias corridos grande o bastante para caber a meta; quando o mês não divide por igual, ciclos vizinhos dividem dias, ex.: 31 dias em 5 ciclos = 1–7, 7–13, 13–19, 19–25, 25–31, e 30 dias = 1–7, 7–13, 13–19, 18–24, 24–30; sem ajuste manual do fim de cada ciclo; equilíbrio de militares entre ciclos por função, com diferença máxima configurável, padrão 1, e se alerta ou bloqueia), plantão (regime ou sem regime, tipo padrão, horário de troca, descanso mínimo), horas (fora da faixa, divisão proporcional da faixa quando o militar muda de unidade no mês, plantão que atravessa a virada do mês (padrão: tudo no mês em que começa; opção: dividir pela hora real, ex.: 16h no mês que termina e 8h no seguinte), saldo entre meses), efeito padrão de afastamentos e feriados, distribuição dos plantões (fixa pelo regime ou rotativa; padrão fixa; pode mudar a cada ciclo), rodízio de setores (liga/desliga, padrão desligado; setores participantes; frequência: plantão, ciclo ou mês), rodízio de fins de semana (liga/desliga, padrão desligado; incluir feriados; máximo de fins de semana seguidos), alocação no ciclo (padrão pelo regime ou flexível, por ciclo ou por militar; na flexível, dobra ou triplica com folga equivalente ou a sequência pedida pelo militar, sempre dentro da faixa e do descanso mínimo), compensação de horas em outro ciclo do mês (liga/desliga), sobreaviso (ciclo de origem, militares por dia, padrão 2, duração, padrão igual ao plantão, limite por militar no mês, padrão 4, prioridade ordenável: rodízio, menos sobreavisos, antiguidade, fração, tempo para responder ao acionamento, padrão 30 min, e para chegar ao quartel, padrão 60 min), escala extraordinária (se a remunerada e a não remunerada contam na faixa, padrão nenhuma; limite de horas extras por militar no mês, padrão 48h; forma de preencher a vaga (ordem de chegada, critérios no fim do prazo, misto, fila de rodízio ou sorteio; padrão misto, com vaga urgente a menos de 24h por ordem de chegada) e se o escalante confirma cada vaga (padrão sim); critérios de prioridade ordenáveis e com liga/desliga (menos horas extras por tipo e período, rodízio, antiguidade, mesma subunidade, sem desistência fora do prazo, ordem de inscrição, sorteio); regras separadas por tipo (padrão não); limite de vagas por militar no mês (padrão desligado); inscrição até 48h e desistência até 24h antes do plantão), quarto de horas (cada militar do dia fica 1 vez no diurno e 1 vez no noturno; durações, padrão diurno 08:00 às 00:00 e noturno 00:00 às 08:00, divididos igualmente entre os militares do dia; início do diurno, melhores horários, prioridade do quarto de horas com critérios ordenáveis e liga/desliga, adjunto do oficial, apoio externo), preferências e impedimentos antecipados (prazo, limite de dias de impedimento por mês), gerador (ponto de corte, ordem de prioridade), prazo de ajuste (padrão 10:00 do dia do serviço; limite das trocas de quarto de horas pelos militares, depois do qual as correções do escalante exigem justificativa), funções acumuláveis, visto do comandante (por dia de serviço, por documento da escala, no relatório mensal), emergência (modelos de escala de emergência, regras que viram alerta durante a baixa, folga compensatória após a retomada, destino das horas excedentes, se afastamentos podem ser suspensos na convocação), documento da escala (modelo, numeração do documento e do serviço, ativação, uniforme padrão, jornada, chefia do dia, determinações e orientações padrão).

**Calendário**: marcadores de operação (ex.: Operação Verão) por período.

**Funcionalidades**: árvore de unidades com resumo (efetivo, setores, ciclo atual); copiar parâmetros de outra unidade; herdar parâmetros da unidade superior; histórico de parâmetros com data de início de validade (mudança não afeta escalas fechadas); arquivar em vez de excluir.

## Setor de serviço e funções (fechado em 2026-12-01)

**Identificação**: nome*, prefixo*, categoria* (guarnição móvel, guarnição não móvel, administrativo), tipo* (viatura, embarcação, guarita, sala de rádio, seção administrativa, apoio externo; lista editável), natureza operacional (combate a incêndio, resgate, APH, salvamento aquático, administrativo, guarda; lista editável), unidade*, situação (ativo/baixado/arquivado).

**Viatura/embarcação**: placa, marca e modelo, ano de fabricação, nº de patrimônio, data de entrada em serviço, capacidade de tripulantes.

**Funcionamento**: horário (24h ou janela e dias), tipo de plantão padrão, prioridade de preenchimento no gerador, se é posto de guarda (gera quarto de horas).

**Indisponibilidades**: início, fim, motivo (lista: manutenção, sem efetivo, sinistro, cedida a operação), observação.

**Funcionalidades**: modelos de setor, duplicar setor, painel da frota (disponível/baixado e motivo), histórico de composição com vigência, guarnição exibida como quadro de vagas na tela da escala.


Cada setor tem uma **guarnição** formada por **funções individuais e ordenadas**, uma vaga por militar. Exemplo, ABT-005: 1. Comandante, 2. Auxiliar do comandante, 3. Condutor, 4. Chefe da 1ª linha, 5. Auxiliar da 1ª linha, 6. Chefe da 2ª linha, 7. Auxiliar da 2ª linha.

**Função (catálogo da corporação, ADR 0013; a unidade acrescenta)**: nome*, sigla, qualificações exigidas (todas/qualquer), posto ou graduação mínimo (e máximo, opcional), nível de responsabilidade (só para função sem qualificação: define quem a ocupa por antiguidade), função de condutor (sim/não: quem tem a qualificação dela pode optar pelo adicional; ADR 0019), faixa própria opcional (se não usar a faixa da unidade), participação padrão em sobreaviso e quarto de horas, cota operacional (se for do expediente), entra no quarto de horas, aceita militar de apoio, aceita apoio externo. Catálogo padrão (08/12/2026): condutor de ABT, condutor de AR, condutor de USB, condutor de lancha, condutor de moto aquática, condutor de motocicleta, comandante da guarnição, socorrista, resgateiro, chefe da 1ª linha, auxiliar da 1ª linha, chefe da 2ª linha e auxiliar da 2ª linha; o escalante cria função nova digitando o nome ao montar a guarnição (sem nomes duplicados). Prefixo do setor no padrão tipo + 3 dígitos (ex.: ABT-005, USB-021, AR-052).

**Exigências (22/12/2026, ADR 0025)**: condutor de AR, carteira B e curso de condutor de veículos de emergência; condutor de USB, carteira C e o mesmo curso; condutor de ABT, carteira D e o mesmo curso. Carteira D vale para C e B; C vale para B. Na escala de emergência o curso é dispensado e a carteira continua obrigatória. Condutor de lancha, moto aquática e motocicleta: qualificação de mesmo nome. Socorrista, resgateiro e as demais não exigem qualificação: seguem a antiguidade e trocam entre si, com aviso ao escalante.

**Vaga na guarnição**: setor*, função*, ordem*, obrigatória (sim/não).

**Composição**: mínima = funções obrigatórias (+ número mínimo de funções preenchidas, opcional); ideal = todas as funções.

## Militar (fechado em 2026-12-01)

**Identificação**: matrícula*, nome completo*, nome de guerra*, posto ou graduação* (com histórico de promoções e datas), quadro (lista editável), nº de classificação no curso de formação, data de inclusão, foto (opcional).

**Dados pessoais (só escalantes da unidade e administrador geral)**: data de nascimento, sexo, escolaridade e formação, endereço completo (bairro e município em campos separados), e-mail*, celular*, contato de emergência.

**Lotação (com vigência)**: unidade*, ciclo, canga, escala de quem está sem canga (normal, dentro do ciclo, ou ciclo único mensal; padrão normal), guarnição principal* (com exceção individual de faixa; a função sai da antiguidade ou da qualificação), perfis de acesso* (o militar sempre; os demais se somam), permissões avulsas (com prazo opcional), situação (ativo, afastado, transferido, agregado, inativo), militar de apoio (registrado na escala pelo escalante que recebe: origem, período, horas contam na origem).

**Capacidades**: qualificações (obtenção, validade, documento), cursos avulsos (nome, instituição, carga horária, ano, documento), funções que pode exercer (calculadas por qualificação e posto, com liberação/bloqueio manual).

**Preferências (por mês)**: sequência de serviço e folga (dias seguidos de serviço de 1 até o limite da regra de fadiga, padrão 3; dias de folga de 1 a 6; ou sem preferência), guarnições preferidas em ordem (o militar escolhe guarnição, não função), observação; sem escolha de dias da semana; registro de atendida ou não.

**Histórico calculado**: horas por mês e ciclo, plantões noturnos, fins de semana e feriados, dobras, substituições feitas e recebidas, afastamentos, preferências atendidas.

**Funcionalidades**: importação por planilha com prévia de erros, convite e reenvio por e-mail, transferência mantendo o cadastro (o escalante de origem transfere e o de destino recebe), ficha em PDF, exportação pseudonimizada.

## Feriados (pré-carga)

Nacionais (incluindo móveis: Carnaval, Sexta-feira Santa, Corpus Christi), estaduais e municipais são pré-carregados a cada ano pelo município (código IBGE) de cada unidade, a partir de fontes abertas (ex.: conjunto de dados feriados-brasil, feriadosapi.com). Também entram as demais datas que geram folga: pontos facultativos dos decretos federal, estadual e municipal e as datas da corporação, que o administrador geral mantém no catálogo e valem para todas as unidades. O escalante confirma a lista do ano antes de valer, porque feriados municipais mudam por lei local; uma lei nova no meio do ano vira pendência para o escalante confirmar a data; ponto facultativo de meio período vale só para o expediente (o operacional segue 24h); pode acrescentar, editar ou desativar qualquer data. Em cada feriado, liga ou não o rodízio (desligado por padrão); o militar não escolhe se trabalha em feriados.

**Recessos**: nome* (semana do Natal e semana do Ano-Novo), início* e fim* com padrão da corporação (21 a 27/12 e 28/12 a 03/01), ajustados pela unidade a cada ano; na semana de recesso o militar fica sem plantão e o gerador compensa as horas no resto do mês para manter a faixa; militares de recesso ao mesmo tempo (número ou % do efetivo, padrão por função), prazo de escolha, critérios de prioridade quando lota (ordenáveis e liga/desliga; padrão: antiguidade, depois rodízio do ano anterior). Escolha do militar (preferência, não garantia): semana em que prefere trabalhar (Natal, Ano-Novo ou indiferente), data da escolha, semana concedida e critério que decidiu. Quem escolhe indiferente completa a semana que tiver vaga.

## Catálogo da corporação (fechado em 2026-12-01)

- **Postos e graduações**: nome, sigla, ordem hierárquica, círculo, se é oficial.
- **Quadros**: nome, sigla.
- **Qualificações**: nome, sigla, categoria, se tem validade, prazo padrão, se exige documento. Já vêm no catálogo a carteira de motorista (B, C, D; a maior vale para a menor) e o curso de condutor de veículos de emergência.
- **Tipos de afastamento** (04/12/2026: qualquer tipo, inclusive curso): nome*, sigla, categoria (saúde, férias e licenças, capacitação, serviço, outros), motivos* (lista própria de cada tipo, ex.: curso › formação, especialização, instrução; atestado › doença do militar, acompanhamento de familiar), se exige documento, se abate por padrão, se aceita lançamento retroativo, situação (ativo/arquivado).
- **Sem duplicação** (vale para todo o catálogo): nome único por cadastro, comparado sem maiúsculas, acentos e espaços; ao digitar, o app mostra os parecidos antes de criar; nada é apagado, só arquivado; dois itens repetidos podem ser unidos, e os lançamentos antigos passam para o que fica, com registro no histórico. As unidades usam o catálogo e não criam cópias locais; se faltar um tipo ou motivo, pedem a quem tem a permissão de manter o catálogo.
- **Motivos**: por tipo de alteração (substituição, permuta, ajuste manual, preferência não atendida, baixa de viatura).

## Perfis e permissões (03/12/2026, ADR 0008)

**Permissão (lista do sistema)**: código, nome, grupo (escala, pessoas, aprovações, configurações, relatórios), se é de gestão (exige verificação em duas etapas), descrição.

**Perfil de acesso**: nome*, descrição, origem (padrão da corporação ou criado pela unidade, com o perfil de onde foi copiado), unidade (vazio nos padrões), permissões*, situação (ativo/arquivado), quem criou e quando. Os quatro padrões (administrador geral, escalante, comandante, militar) não podem ser apagados; o administrador geral ajusta as permissões deles.

**Concessão**: pessoa*, unidade*, perfil ou permissão avulsa*, início*, fim (opcional; termina sozinha), motivo, quem concedeu. Ninguém concede o que não tem; a retirada também fica no histórico.

**Travas**: ninguém aprova o próprio pedido (os do escalante vão para o comandante); pelo menos um administrador geral na corporação e um escalante por unidade.

## Por unidade (fechado em 2026-12-01)

- **Horas**: mínimo, meta e máximo são os mesmos para todo militar do operacional (ver Parâmetros da escala); se o militar tiver a qualificação de condutor, pode optar, a cada mês, pelo adicional (até 180h, em ciclos próprios; ADR 0019).
- **Tipos de plantão**: nome, sigla, início, duração, faixa considerada noturna, cor.
- **Regimes**: nome, sequência livre de blocos trabalho/folga em horas que se repete (ex.: 24x24, 24x72, 12x36, 12x12x12x72), horário de início do primeiro bloco, data de início. Nenhum regime vem fixo no app; os comuns vêm só como modelo editável. Padrão sugerido para unidade com 1 ciclo no mês: 24x96 (04/12/2026).
- **Operações**: nome, período, unidades, observação.

## Lançamento de afastamento (fechado em 2026-12-01)

Militar, tipo, início, fim, abate a carga (decisão do escalante), documento, justificativa, quem lançou, quando lançou, substituto em cada plantão afetado.

## Antiguidade (fechado em 2026-12-01)

Ordem padrão: posto ou graduação, depois data da promoção, depois número de classificação no curso de formação. A ordem dos critérios é configurável pelo administrador geral.

# Registros da operação

## Ciclo de vida da escala

Rascunho (só o escalante vê) → **Prévia** (enviada aos militares para confirmação, com prazo) → **Divulgada** (oficial; dispara avisos) → em andamento → encerrada. Mudanças após a divulgação são alterações com motivo e contam nos indicadores de instabilidade.

## Plantão

Unidade, ciclo, data, início e fim, tipo de plantão, setor de serviço (opcional), natureza (ordinária, extra remunerada, extra não remunerada), origem (gerador, regime, avulso), adjunto do oficial, operação, situação. Calculados: dia da semana, fim de semana, feriado, horas noturnas.

## Atribuição

Plantão, função, militar, tipo de ocupante (unidade, apoio, apoio externo). Três momentos: previsto (geração), escalado (versão divulgada), cumprido (sim/não/parcial, horário real se diferente, quem confirmou, quando). Confirmação do militar na prévia (confirmado / impedimento com motivo / sem resposta, e quando respondeu). Origem (gerador, ajuste manual, substituição), motivo, justificativa, anexo. Calculados: horas totais, noturnas, fim de semana/feriado, que contam na carga, descanso antes do plantão, posição na sequência (dobra/triplica).

## Substituição

Atribuição original, substituto, motivo, quem lançou, quando, antecedência em horas até o início do plantão.

## Prévia e confirmação (fechado em 2026-12-01)

Prazos configuráveis por unidade. Padrão: prévia sai 7 dias antes do início do ciclo; militar tem 48h para responder; lembrete automático antes do fim do prazo (padrão 12h, configurável). Sem resposta = "sem resposta" com alerta ao escalante; não bloqueia a divulgação.

## Pedido de impedimento (após a divulgação)

Militar avisa impedimento pelo app; vira pedido para o escalante: atribuição, motivo, descrição, anexo, quando pediu, antecedência, situação (aberto, aprovado, negado, devolvido), quem resolveu, quando, substituto.

## Item da Caixa de entrada (12/12/2026)

Todo item que pede decisão do escalante (permuta, cessão, impedimento antecipado, impedimento na prévia, folga pelo banco): tipo, quem pediu, outro militar (se houver), dias, prazo para decidir, resultado das checagens no momento da decisão, disputa (se houver) e critério aplicado, divergências aceitas na aprovação, situação (pendente, aprovado, negado, devolvido), motivo da negativa (lista: cobertura da guarnição, descanso, horas, fora do prazo, limite do mês, critério de desempate, outro) e mensagem, quem decidiu, quando, tempo de resposta. Prazo vencido sem decisão: avisa escalante e comandante; nunca aprova sozinho. Devolvido para ajuste sem resposta do militar em 48h: encerra sozinho, com aviso aos envolvidos (Adrian, 12/12). O comandante vê a aba Decididos só para consulta. Também guardar: proposta de saída enviada (qual das calculadas), inversão de critério com motivo, encaminhamento ao comandante com nota, e se o militar aceitou a proposta (sem resposta em 48h, encerra). Origem do item (22/12): militar ou Sistema de escala. No item do sistema: tipo (furo, sobreaviso incompleto, vaga aberta), dia, escala, função e guarnição, quem falta e a causa, quando o app percebeu, militares indicados com as checagens, quem foi escalado, se era o indicado, divergências aceitas, quem resolveu, quando e em que tela. Caixa de entrada do comandante: só pedidos encaminhados e pedidos do escalante.

## Geração

Número, unidade, ciclo, período, modo (manter ajustes / refazer), quem, quando, duração, retrato dos parâmetros e versão do gerador, restaurada de (se for restauração). Resultado: nº de atribuições, alertas por tipo, % preferências atendidas, % cobertura da composição mínima, dispersão de horas, nº de ajustes manuais posteriores.

## Sobreaviso

Dia, militar, ciclo de origem, duração, fração, confirmação na prévia. Acionamento: hora do chamado, quem acionou, chegada, liberação, motivo, código da ocorrência (outro sistema), horas computadas.

## Quarto de horas

Plantão, faixa horária, diurno/noturno, militar ou apoio externo, critério que definiu a vaga, origem (gerado/troca). Troca: de quem, para quem, quem registrou (qualquer militar do dia de serviço), quando.

## Preferência

Militar, mês, itens pedidos (sequência de serviço e folga, função, observação), quando pediu; por item: atendida ou não e motivo.

## Aviso

Destinatário, tipo (prévia, divulgação, alteração, lembrete), canal (app, e-mail, WhatsApp, calendário), enviado em, aberto em.

## Relatório mensal

Unidade, mês, cobertura por setor, horas por militar frente à faixa e à meta, horas extras, faltas e atrasos, permutas, afastamentos (atestado aparece só como "atestado", sem dados de saúde), equidade; gerado no dia 1, assinado pelo escalante, visto do comandante se a unidade exigir, retificações e novo visto quando o cumprimento é corrigido.

**Dados guardados para análise (11/12)**: em cada vaga extraordinária, cada inscrição com data e hora, a posição de cada inscrito e o critério que decidiu; em cada acionamento de sobreaviso, a hora do acionamento, da resposta e da chegada, mais o código da ocorrência; em cada mudança de configuração, o motivo opcional informado ao salvar.
