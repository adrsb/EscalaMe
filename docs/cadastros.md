# Cadastros do EscalaMe

Especificação dos cadastros, definida com Adrian. Regras gerais (ver ADR 0002): nada é apagado, só arquivado; todo cadastro guarda vigência (válido de / até) e histórico de alterações; campos com lista controlada são preferidos a texto livre, porque os dados serão usados em análise. `*` = obrigatório.

## Unidade (fechado em 2026-12-01)

**Identificação**: nome completo*, sigla*, nível* (Comando, Batalhão/Grupamento, Companhia, Pelotão, Posto avançado; lista editável), unidade superior, município*, endereço, coordenadas, área de atuação (municípios/bairros), telefone, e-mail institucional, brasão (opcional), situação (ativa/arquivada).

**Responsáveis**: comandante (militar; assina o PDF), administradores da unidade, escalantes.

**Comunicação**: link do grupo de WhatsApp da escala, e-mail de cópia dos avisos, fuso horário.

**Módulos (liga/desliga)**: distribuição por setor de serviço, sobreaviso, quarto de hora, preferências, ciclos.

**Parâmetros da escala**: ciclos (quantidade e divisão dos dias), plantão (regime ou sem regime, tipo padrão, horário de troca, descanso mínimo), horas (fora da faixa, plantão que vira o mês, saldo entre meses), efeito padrão de afastamentos e feriados, sobreaviso (ciclo de origem, militares por dia, duração, fração), quarto de hora (durações, início do diurno, prioridade, xerife do dia, apoio externo), preferências (prazo, limites), gerador (ponto de corte, ordem de prioridade).

**Calendário**: marcadores de operação (ex.: Operação Verão) por período.

**Funcionalidades**: árvore de unidades com resumo (efetivo, setores, ciclo atual); copiar parâmetros de outra unidade; herdar parâmetros da unidade superior; histórico de parâmetros com data de início de validade (mudança não afeta escalas fechadas); arquivar em vez de excluir.

## Setor de serviço e funções (em discussão)

Cada setor tem uma **guarnição** formada por **funções individuais e ordenadas**, uma vaga por militar. Exemplo, ABT-05: 1. Comandante, 2. Auxiliar do comandante, 3. Condutor, 4. Chefe da 1ª linha, 5. Auxiliar da 1ª linha, 6. Chefe da 2ª linha, 7. Auxiliar da 2ª linha.

**Função**: nome*, sigla, ordem na guarnição*, qualificações exigidas (todas/qualquer), posto ou graduação mínimo (e máximo, opcional), obrigatória (sim/não), entra no quarto de hora, aceita militar de apoio, aceita apoio externo.

**Composição**: mínima = funções obrigatórias (+ número mínimo de funções preenchidas, opcional); ideal = todas as funções.
