# Plano de implementação do EscalaMe

Base: [CONTEXT.md](../CONTEXT.md) (glossário), [docs/cadastros.md](cadastros.md) (modelo de dados), ADRs em `docs/adr/` e telas de referência em `design/telas/{desktop,mobile}/{claro,escuro}` (paleta laranja, tema escuro como principal, logo = mostrador de 24h com o ponteiro que gira até as 08:00, escrita "Escala" + "Me" em laranja; troca do plantão às 08:00). A revisão das telas é feita em protótipos navegáveis em `design/prototipos/` (página privada interativa); imagens e vídeos só quando pedidos.

Cada fase entrega algo utilizável de ponta a ponta (fatias verticais) e termina com um PR revisado por Adrian. Regras de negócio (horas, regras de escala, gerador, quarto de hora, permuta, cota operacional) vivem em módulos TypeScript puros, escritos com testes primeiro (Vitest). Fluxos principais têm testes de ponta a ponta (Playwright). Não há MVP: todas as fases compõem a v1 (ADR 0003). Tudo que puder ser configurado é configurado por unidade, a partir de um padrão da corporação.

## Fase 0 · Fundações
- Next.js (App Router, TypeScript), Tailwind com os tokens da paleta laranja (escuro como tema principal, e claro), Framer Motion.
- Projeto Supabase (plano gratuito): Postgres, autenticação, armazenamento de anexos, RLS por unidade e perfil de acesso; cada unidade só enxerga a si mesma (ADR 0004).
- Acesso por permissões (ADR 0008): quatro perfis padrão (administrador geral, com acesso total a todas as unidades, só para urgência e emergência, auditado; escalante, que também administra a unidade; comandante; militar), perfis próprios da unidade, permissão avulsa com prazo, delegação com data de fim; pedidos do escalante aprovados pelo comandante.
- Login por matrícula e senha com entrar e primeiro acesso na mesma página (painel que desliza); convite por e-mail; "manter conectado neste aparelho"; esqueci a senha com link para o e-mail cadastrado; antes de entrar a tela mostra só a corporação, nunca a unidade; verificação em duas etapas obrigatória para quem tem permissão de gestão (ADR 0008).
- Registro de eventos imutável (gatilhos) e vigência desde a primeira tabela (ADR 0002); expurgo de anexos sensíveis após o prazo de guarda (ADR 0006).
- App instalável (PWA), notificações web, leitura sem internet e fila de envio (ADR 0005).
- Casca do app: menu lateral, barra superior, paleta de comandos, tema claro, escuro e alto contraste, celular com barra inferior; acessibilidade WCAG AA.
- Deploy na Vercel (Hobby) e CI com testes no GitHub.

## Fase 1 · Cadastros e implantação
- Organograma completo da unidade no cadastro (níveis configuráveis, responsável e efetivo por nó, árvore e lista, tela 43).
- Catálogo da corporação (administrador geral): postos e graduações, quadros, qualificações, tipos de afastamento, motivos, unidades.
- Unidade: subunidades, parâmetros versionados com padrão da corporação, cópia entre unidades, módulos liga/desliga, regras de troca, expediente e cota operacional.
- Setores de serviço com guarnição (funções ordenadas), modelos de setor, indisponibilidades.
- Faixa de horas da unidade (igual para todos) e catálogo de funções com meta de horas mensal, tipos de plantão, regimes, modelos de regras prontos (24x96 como padrão de 1 ciclo, 24x72, 24x48, expediente), feriados (pré-carga por IBGE + confirmação) com rodízio opcional por feriado e opção do militar, recessos (Natal, Ano-Novo...) com preferência do militar em ordem e prioridade configurável quando lota (padrão: antiguidade), operações, modelos de escala de emergência.
- Militares: cadastro completo, importação de militares e da escala atual por planilha com prévia de erros, qualificações, cursos, transferência.
- Assistente de implantação em 5 passos a partir de modelos prontos (GBM 24x96 com 1 ciclo, GBM com 2 ciclos, Expediente, Posto avançado), opções avançadas em "Mais opções" e unidade de demonstração com dados fictícios (ADR 0010).

## Fase 2 · Escala manual
- Ciclos do mês, plantões e atribuições; grade militar × dia e quadro de guarnição por setor; escala de expediente.
- Motor de regras: horas (totais, noturnas, que contam), faixa de horas da unidade, meta da função, composição mínima, descanso, regras de fadiga (dobra, seguidos, descanso após noturno), qualificação vencida, afastamentos, cota operacional, folga pós-plantão. Cada regra alerta ou bloqueia conforme a unidade; liberação com motivo.
- Rascunho salvo, ajustes manuais marcados, desfazer e refazer, versões do rascunho, cangas e troca de ciclo.
- Simulação "e se" antes de aplicar uma mudança.

## Fase 3 · Gerador
- Antes de começar: teste de uso com cinco militares e dois escalantes no protótipo, com tarefas reais; o que travar volta para simplificação (ADR 0010).
- Equilíbrio entre ciclos: mesma quantidade de militares por função em cada ciclo (diferença máxima configurável), checado na lotação, nas transferências, nos afastamentos e nas mudanças de ciclo, com sugestão de canga.
- Gerador por ciclo com a ordem de prioridade acordada (regras rígidas › impedimentos antecipados › composição › faixa › cota operacional › recessos (preferência + antiguidade) › equilíbrio e rodízio de feriados › preferências); entrega com alertas quando não fecha.
- Modos de distribuição configuráveis pelo escalante (ADR 0009): plantões fixos pelo regime ou rotativos, rodízio de setores, rodízio de fins de semana e alocação no ciclo (padrão pelo regime ou flexível, com dobra ou triplica e folga equivalente), compensação de horas em outro ciclo, todos desligáveis e com simulação antes de valer.
- Gerar de novo mantendo ajustes ou refazendo, a partir do ponto de corte; depois da divulgação, só além do prazo mínimo (padrão 72h) e nunca sobre plantões confirmados.
- Histórico de gerações com comparação e restauração; métricas de cada geração; explicação de por que cada militar ficou em cada plantão.
- Decisão técnica do algoritmo (heurística própria x biblioteca de otimização) registrada em ADR no início da fase.

## Fase 4 · Prévia, divulgação e avisos
- Preferências e impedimentos antecipados do mês, com prazo e limite (tela de disponibilidade).
- Prévia com prazo, confirmação por plantão, lembrete configurável, painel de respostas.
- Divulgação oficial com confirmação de leitura; alterações posteriores exigem motivo.
- Avisos no app (também fechado), e-mail, calendário pessoal (ICS para Google e Apple) e mensagem pronta do plantão para o WhatsApp com lembrete ao escalante; preferências de aviso por militar.

## Fase 5 · Dia a dia
- Painel do escalante configurável (faixa com os ciclos do mês e a situação de cada um, e o detalhe do ciclo por fase, caixas de pendência por tipo, atenção agora, hoje e próximos 6 dias com prévia ao passar o mouse, agora no plantão, projeção das horas até o fim do mês, blocos opcionais e visões salvas; composição por 7 dias, ciclo ou mês inteiro, com ciclos anteriores e rascunho do próximo em somente leitura; furos previstos, risco de fadiga, comparar ciclos, convocação automática para cobrir furo, modo TV do quartel e histórico do dia), com as telas 44 Dia de serviço e 45 Pendências; e painel do militar; blocos recolhíveis, visão automática por horário, estados de carregando e erro ao salvar, contagem −1 nas caixas, modo teste com usuários e regras de cor, tipo e acessibilidade (histórias 207–212); storytelling: manchete da noite, títulos com a conclusão, linha "Depois" em cada pendência, progresso do dia com previsão e anotações nos gráficos (histórias 213–216).
- Tela inicial do militar (tela 04): frase do topo em uma linha conforme a situação (serviço, folga, sobreaviso, afastado) com aviso 10 min antes do quarto de hora, fila de pendências com ação no próprio cartão e prazo relativo com cor (linha fina quando tudo em dia), Minha escala em calendário mensal (faixas dos ciclos, situação por dia, seletor Eu/Comigo/Unidade, painel do dia com permuta e vaga aberta, agenda de 7 dias no celular, assinatura na agenda do celular), projeção das horas frente à faixa e à meta (enxuta: frase, régua e números), sobreaviso no calendário com convocação no painel do dia (histórias 190 e 217–234; tela visual com storytelling: linha do tempo do plantão, anel de contagem, pendências desenhadas por tipo, números em selos).
- Busca rápida do escalante (tela 18): Ctrl+K ou / em qualquer tela, verbo + nome executa direto, prévia visual da consequência (furos e quem cobre, permuta, equilíbrio dos ciclos, horas, postos do dia), estado vazio com o que pede atenção hoje e buscas recentes; ações que mudam a escala abrem o formulário preenchido, convocação sai na hora; o militar tem a mesma busca limitada ao que pode ver (histórias 237–238).
- Exportar escala (tela 16): linha do tempo desde a última exportação, período tocando no mês, formatos com miniatura, prévia ao vivo com páginas/abas/linhas, aviso de furo e rascunho com marca d'água, nomes trocados por códigos na planilha e no CSV, histórico de exportações; PDF oficial gerado automaticamente na divulgação e a cada mudança, com versões no Histórico; o militar baixa em PDF só os próprios plantões (histórias 239–241).
- Setores de serviço (tela 13): vagas obrigatórias por dia x habilitados por dia por função com gargalo, guarnição como quadro de vagas ordenadas editável, vigência da mudança (próximo ciclo ou já), baixar/reativar setor, funcionamento e dados da viatura; função nova digitada na guarnição e catálogo padrão de funções (histórias 245–246).
- Telas refeitas no padrão novo (lote 1): afastamentos em linha do tempo com furos (12), permutas conferidas pelo app (22), preferências com ritmo, funções, recesso e impedimentos (23), leitura da escala divulgada com lembretes (36), histórico com antes/depois e retroativas (15), perfil do militar com ampulheta de horas (11), lista com equilíbrio entre ciclos (10), parede do ano do militar (35) (histórias 247–254). Base visual comum em design/prototipos/kit.
- Telas refeitas no padrão novo (lote 2): comparar gerações (07), mapa de calor de impedimentos (37), sobreaviso com acionamento (08), relógio de 24h do quarto de hora (09), candidatos para cobrir vaga (19), passagem de serviço (20), escala extra por menos horas extras (28) (histórias 255–261).
- Telas refeitas no padrão novo (lote 3): banco de horas (30), expediente com cota (27), matriz de perfis e permissões avulsas (31), organograma em constelação (43), parâmetros com efeito no mês (14), funil do gerador (39), linha do tempo do rascunho (40) (histórias 262–268).
- Telas refeitas no padrão novo (lote 4): relatório mensal em cascata (24), documento oficial com retificação (41), simulação antes e depois (26), regras alerta/bloqueia com liberações (25), implantação em 5 passos com planilha (34), gerar escala com etapas (06), escala do ciclo com anéis por dia e furos (05), análises com previsão (33) (histórias 269–276). Todas as telas da prévia estão no padrão novo, exceto a 29 (v2).
- Barra lateral expansível em todas as telas (kit/lateral.css + kit/lateral.js): trilho de ícones fechado, painel com grupos, contadores e busca aberto; botão e tecla "["; estado lembrado; aberta por padrão a partir de 1280px (história 277).
- App em 7 áreas (ADR 0011): shell design/previa/app.html com menu expansível, abas internas por área, "+ Novo" por área, Ctrl+K, ver no celular, troca escalante/militar; telas encaixadas com ?em=1; nova tela 46 Pedidos (caixa única) (histórias 278–280).
- Feriados e recesso (tela 38): faixa do ano por tipo, datas novas a confirmar, rodízio por data com fila do ano anterior, desativar data, semanas do recesso frente ao limite com respostas e prazo, efeito padrão; lei nova no meio do ano vira pendência; limite do recesso por função; ponto facultativo de meio período só no expediente (histórias 242–244).
- Mensagem do plantão (tela 21, história 235) e Avisos e aplicativo do militar (tela 32, história 236).
- Quem pode cobrir, afastamentos e atestados (inclusive retroativos) com anexo e substituto; acesso restrito ao arquivo e ao CID.
- Substituições, pedidos de impedimento, plantões passados travados.
- Permuta e cessão de plantão: pedido do militar, aceite do colega, aprovação do escalante com checagem das regras.
- Passagem de serviço e cumprimento gerados pelo app a partir da escala e monitorados, sem assinatura; o escalante corrige atrasos e faltas a qualquer momento (viaturas e equipamentos não entram); depois do prazo de ajuste (padrão 10:00 do dia do serviço) cada correção exige justificativa, vira retificação no histórico e devolve o relatório mensal para novo visto quando ele já tinha visto.
- Banco de horas com extrato para o militar; histórico pessoal do militar.

## Fase 6 · Sobreaviso, quarto de hora e escala extra
- Sobreaviso por ciclo (mesmo, anterior ou seguinte), fração de horas, acionamentos com tempo de resposta.
- Quarto de hora diurno e noturno, melhores horários definidos pela unidade e prioridade configurável (dobra ou triplica, antiguidade, pior quarto no plantão anterior, alternar entre viaturas, menos quartos no ciclo; ordem e liga/desliga), adjunto do oficial no revezamento, trocas feitas por qualquer militar do dia de serviço até o prazo de ajuste, sem autorização.
- Baixa do ciclo em emergência (ADR 0007): acionamento rápido, escala de emergência por modelo, convocação com "ciente" e "me apresentei", regras como alerta, retomada do ciclo com folga compensatória, relatório da emergência.
- Escala extra remunerada e não remunerada: vagas, candidaturas, rodízio, limite mensal, relatório de horas para pagamento.
- Militar de apoio registrado na escala pelo escalante que recebe (busca por matrícula, só posto, nome e matrícula), com aviso à unidade de origem; apoio externo como "Reforço operacional".

## Fase 7 · Saídas e histórico
- Exportação por período em PDF, planilha e CSV; ficha do militar em PDF; documento oficial da escala no modelo da unidade (modelo do 6º GBM recebido em 01/12/2026): número do documento, serviço nº, ativação, uniforme, jornada, chefia do dia, guarnições, determinações, permutas do dia, retificações numeradas e visto do comandante configurável (por dia, por documento ou no relatório).
- Relatório mensal para o comando, gerado no dia 1, com assinatura do escalante e visto do comandante, se a unidade o exigir.
- Tela de histórico de alterações com filtros.

## Fase 8 · Camada de análise
- Tabelas de fatos e dimensões, exportação CSV/Parquet, API de leitura, usuário somente leitura, pseudonimização.
- Painel de análises: cobertura por setor, pontualidade, faltas, permutas, equidade no ano (noturnos, fins de semana, feriados), dobras, absenteísmo, antecedência das alterações, preferências atendidas, tempo de resposta do sobreaviso, previsão de déficit a partir de férias, cursos e afastamentos.

## Escopo
Tudo acima é v1 (ADR 0003). Ficam para a v2, por decisão de Adrian: aplicativo nativo e pedido de apoio entre unidades. Livro do plantão e registro de chegada por QR code saíram do projeto (03/12/2026).

## Riscos
- **Tamanho da v1**: sem MVP, o primeiro uso real numa unidade vem só no fim. As fases 0 a 3 podem ser testadas com a unidade de demonstração antes disso.
- **Gerador**: é a parte mais difícil, agora com cota operacional, impedimentos e rodízio de feriados; começa simples e melhora com as métricas de geração.
- **Limites gratuitos**: Supabase 500 MB e pausa após ~7 dias sem uso; e-mail com limite diário. Acompanhar e, se preciso, exportar a camada de análise para fora do banco.
- **LGPD**: dados pessoais e de saúde exigem RLS rigoroso, acesso restrito a atestados, expurgo de anexos e exportações pseudonimizadas.
