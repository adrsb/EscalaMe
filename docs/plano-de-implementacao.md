# Plano de implementação do EscalaMe

Base: [CONTEXT.md](../CONTEXT.md) (glossário), [docs/cadastros.md](cadastros.md) (modelo de dados), ADRs em `docs/adr/`, identidade visual "Brasa" (design system publicado) e telas de referência na pasta `design/` do projeto.

Cada fase entrega algo utilizável de ponta a ponta (fatias verticais) e termina com um PR revisado por Adrian. Regras de negócio (horas, alertas, gerador, quarto de hora) vivem em módulos TypeScript puros, escritos com testes primeiro (Vitest). Fluxos principais têm testes de ponta a ponta (Playwright).

## Fase 0 · Fundações
- Next.js (App Router, TypeScript), Tailwind com os tokens Brasa (claro e escuro), Framer Motion.
- Projeto Supabase (plano gratuito): Postgres, autenticação, armazenamento de anexos, segurança por linha (RLS) por unidade e perfil de acesso.
- Login por matrícula e senha; convite por e-mail; tela "Giroflex" e primeiro acesso.
- Registro de eventos imutável (tabela de alterações gravada por gatilhos) e vigência (válido de/até) desde a primeira tabela (ADR 0002).
- Casca do app: menu lateral, barra superior, tema, celular.
- Deploy na Vercel (Hobby) e CI com testes no GitHub.

## Fase 1 · Cadastros
- Catálogo da corporação: postos e graduações, quadros, qualificações, tipos de afastamento, motivos, antiguidade.
- Unidades em árvore, parâmetros versionados, herança e cópia entre unidades, módulos liga/desliga.
- Setores de serviço com guarnição (funções ordenadas), modelos de setor, indisponibilidades.
- Perfis de serviço, tipos de plantão, regimes, feriados (pré-carga por código IBGE + confirmação), operações.
- Militares: cadastro completo, importação por planilha com prévia de erros, qualificações, cursos, funções que pode exercer, transferência.

## Fase 2 · Escala manual
- Ciclos do mês, plantões e atribuições; grade militar × dia e quadro de guarnição por setor.
- Motor de regras: horas (totais, noturnas, que contam), faixa do perfil, composição mínima, descanso, qualificação vencida, afastamentos. Alertas que não bloqueiam.
- Rascunho salvo, ajustes manuais marcados, cangas e troca de ciclo.

## Fase 3 · Gerador
- Gerador por ciclo com a ordem de prioridade acordada (regras rígidas › composição › faixa › equilíbrio › preferências); entrega com alertas quando não fecha.
- Gerar de novo mantendo ajustes ou refazendo, a partir do ponto de corte; histórico de gerações com comparação e restauração; métricas de cada geração.
- Decisão técnica do algoritmo (heurística própria x biblioteca de otimização) registrada em ADR no início da fase.

## Fase 4 · Prévia, divulgação e avisos
- Prévia com prazo, confirmação por plantão, lembrete configurável, painel de respostas.
- Divulgação oficial; alterações posteriores exigem motivo.
- Avisos no app, e-mail, calendário pessoal (link ICS) e botão de WhatsApp com mensagem pronta para o grupo.

## Fase 5 · Dia a dia
- Afastamentos e atestados (inclusive retroativos) com anexo e substituto.
- Substituições, pedidos de impedimento, plantões passados travados.
- Cumprimento confirmado pelo xerife do dia ou escalante.
- Preferências do militar por mês, com prazo e registro de atendimento.

## Fase 6 · Sobreaviso e quarto de hora
- Sobreaviso por ciclo (mesmo, anterior ou seguinte), fração de horas, acionamentos com tempo de resposta.
- Quarto de hora diurno e noturno, prioridades configuráveis, xerife do dia, trocas autorizadas.

## Fase 7 · Saídas e histórico
- Exportação por período em PDF, planilha e CSV; ficha do militar em PDF.
- Tela de histórico de alterações com filtros.

## Fase 8 · Camada de análise
- Tabelas de fatos e dimensões, exportação CSV/Parquet, usuário somente leitura, pseudonimização.
- Indicadores: equidade de horas, noturnas e fins de semana, dobras, cobertura da composição, absenteísmo, substituições, antecedência das alterações, preferências atendidas, tempo de resposta do sobreaviso.

## Escopo
Não há MVP nem v2 (ADR 0003): todas as fases compõem a v1, inclusive escala extra, permuta proposta pelo militar e banco de horas entre meses. As fases novas que vierem da revisão de design serão acrescentadas aqui.

## Riscos
- **Gerador**: é a parte mais difícil; começa simples e melhora com as métricas de geração.
- **Limites gratuitos**: Supabase 500 MB e pausa após ~7 dias sem uso; e-mail com limite diário. Acompanhar e, se preciso, exportar a camada de análise para fora do banco.
- **LGPD**: dados pessoais completos exigem RLS rigoroso e exportações pseudonimizadas.
