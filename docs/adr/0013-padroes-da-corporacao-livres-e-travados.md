# 0013 · Padrões da corporação: livres ou travados

Data: 2026-12-11 · Status: aceita (Adrian: "recomendado para todas as perguntas")

## Contexto
Tudo é configurável por unidade a partir de um padrão da corporação (ADRs 0004 e 0009). Com o CBMAP como base (ADR 0012), faltava dizer o que a corporação configura e o que nenhuma unidade pode mudar.

## Decisão
- (11/12/2026: a aba Corporação foi desfeita; cada item abaixo vive na aba do seu assunto, ADR 0014.) O administrador geral define:
  1. a estrutura oficial (ADR 0012);
  2. os padrões das unidades (regime com 1 ciclo, troca de serviço, faixa de horas, metas, quarto de horas, prazos da prévia, distribuição, descanso mínimo, plantões seguidos);
  3. os catálogos únicos (funções, postos e graduações, quadros, qualificações, tipos de afastamento com motivos, motivos de alteração, tipos de setor);
  4. o calendário comum (feriados nacionais e estaduais, datas da corporação, datas padrão do recesso);
  5. acesso e segurança (duas etapas para gestão, tempo de sessão, regras do modo urgência);
  6. dados e privacidade;
  7. o modelo oficial do documento da escala e da mensagem do plantão.
- Cada padrão é **livre** (a unidade pode mudar) ou **travado** (só a corporação muda). Por padrão vêm travados o descanso mínimo entre plantões e o máximo de plantões seguidos (limites de jornada) e tudo de LGPD; o resto vem livre. Na unidade, o ajuste travado aparece com cadeado e o valor da corporação.
- O **catálogo de funções** passa a ser da corporação (as 13 funções padrão); a unidade usa e só acrescenta, sem duplicar nomes. Assim os GBMs são comparados com o mesmo cálculo.
- As **datas do recesso** têm padrão da corporação (21 a 27/12 e 28/12 a 03/01), que a unidade ajusta a cada ano.
- O **prazo de guarda dos atestados** é da corporação, travado, com 5 anos no mínimo. **Nenhum CID ou diagnóstico é guardado** (corrige a ADR 0006).
- Mudar um padrão vale para as unidades que ainda estão no padrão, a partir do dia 1º do mês seguinte. Antes de salvar, o app mostra quantas unidades mudam. Travar um ajuste faz as unidades com valor próprio voltarem ao padrão.

## Valores confirmados (Adrian, 11/12/2026)
- Sessão encerra após 12h sem uso; modo urgência do administrador geral dura no máximo 24h, com motivo e aviso à unidade.
- O aniversário do CBMAP entra como data da corporação (data a confirmar com Adrian).
- Postos, graduações e quadros vêm da lista oficial do CBMAP, que Adrian confere; até lá valem os 13 postos (Coronel a Soldado) e os quadros QOEM, QOE, QOS, QP e Temporários do protótipo.

## Consequências
- Cada parâmetro guarda: valor da corporação, se é travado e, por unidade, o valor próprio (ou "no padrão"), tudo com vigência e histórico.
- As permissões dos perfis padrão continuam em Acessos (ADR 0008).
