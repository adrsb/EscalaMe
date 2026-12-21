# 0018 · Configurações só com parâmetros; listas de registros na área Cadastros

Data: 2026-12-11 · Status: aceita (Adrian: "quero só parametrizações em configurações, nada além do que realmente deve ficar em parametrizações")

## Regra (vale para qualquer tela nova)
| Se é… | Vai para |
| --- | --- |
| Um valor, uma chave liga/desliga, um prazo, uma ordem de critérios ou uma trava, que muda como o app se comporta | **Configurações** |
| Uma lista de itens que se cria, edita e desativa (CRUD) | **Cadastros**, inclusive militares (ADR 0020; antes ficavam em Efetivo) |
| Número, indicador ou acompanhamento | **Escala geral** e **Relatórios** (o escalante não tem mais Início desde 21/12) |
| Regra fixa do sistema, que ninguém muda (ex.: CID nunca guardado, exportação sempre com nome trocado por código, prefixo tipo + 3 dígitos) | Não aparece como ajuste; fica nas ADRs e, quando ajuda, como nota no lugar onde se usa |

## Decisão
**Configurações** tem 10 páginas, só com parâmetros. As cinco primeiras formam o grupo **Escalas**, uma aba por tipo de escala e uma aba Geral para o que vale para todos (Adrian, 11/12, "pode aplicar"; antes era uma página só, "Escala"). A barra lateral mostra Escalas como uma categoria que abre e fecha, com Montagem automática dentro dela; Quarto de horas, Pedidos e prazos, Avisos e documento e Segurança e privacidade ficam soltos (Adrian, 11/12).

**Escalas**
1. **Geral:** limites de segurança, que valem entre quaisquer serviços de qualquer escala, para que um plantão extraordinário ou a cota do administrativo não passe por cima do descanso de um plantão ordinário (descanso mínimo entre serviços, dobra, triplica, descanso após noturno, qualificação vencida: cada um não checa, alerta ou bloqueia; e liberar um bloqueio com motivo; Adrian, 11/12, "pode aplicar"); virada do mês (dois cartões com exemplo: tudo no mês em que começa, padrão, ou dividir pela hora real); banco de horas; feriados (carga e rodízio padrão); militar de apoio (módulo; as horas contam na unidade de origem por padrão).
2. **Ordinária** (operacional), na ordem de dependência (o que alimenta o gráfico da divisão do mês vem antes dele):
   - **Horas do mês:** campos em cima, a linha "Como a meta fecha" (calculada: 6 plantões de 24h + 1 serviço de 12h), cada um no formato "Mínimo [144] horas · equivale a 6 dias" (mínimo, meta geral, máximo e meta condutor, esta com a chave do adicional) e, logo abaixo, a régua de horas em destaque, com frase-resumo, faixas abaixo do mínimo, faixa normal e hora extra, e marcas da meta geral e da meta condutor; atualiza enquanto se digita; logo abaixo, os alertas da faixa de horas e da meta geral (não checa, alerta ou bloqueia);
   - **Regime:** um cartão "Plantão e regime" e um cartão "Distribuição" (Adrian, 11/12, "recomendado").
     - A duração vem primeiro e filtra os regimes: 24h → 24x48, 24x72, 24x96; 12h → 12x36, 12x24x12x72, 12x12x12x72. Ao trocar a duração, o regime passa ao padrão da nova duração, com aviso.
     - A troca de serviço mostra uma linha de 48h com a frase "Plantão das HH:00 às HH:00 do dia seguinte".
     - Cada regime é um cartão com a régua da sequência, quantos plantões e horas dá no mês e um selo: dentro da faixa, pode passar do máximo, sempre passa do máximo ou pode ficar abaixo do mínimo. O app avisa, não bloqueia.
     - O cartão Personalizado monta a sequência tocando nos blocos de folga (de 12 em 12h) e acrescentando ou tirando pares serviço e folga.
     - Uma faixa do mês de "Vale a partir de" mostra a sequência dia a dia, com a frase de horas do mês.
     - Com mais de 1 ciclo, o regime padrão fica apagado, com a nota de que a alocação é feita dentro de cada ciclo.
     - Distribuição: dois cartões, Fixos ou Rotativos, e um exemplo de dois meses montado a partir dos ajustes. Nos rotativos, o dia de fim de semana que muda fica marcado.
   - **Ciclos:** equilíbrio entre ciclos, divisão do mês (quantidade de ciclos e o gráfico, por último) e ciclos dos condutores com adicional (quando ligado; acompanham a divisão do mês com teto de 4, sem campo próprio, numa linha dentro do quadro da divisão; ADR 0019). O gráfico da divisão mostra, abaixo dos ciclos de todos, a faixa "Condutor optante" com os ciclos próprios do condutor;
   - **Descanso e dobras** (depois de Ciclos): dobra ou triplica a pedido, com folga equivalente; quando ligado, o máximo de dobras a pedido por ciclo (padrão 2) e se o descanso da dobra pode passar para os plantões seguintes (o escalante decide; padrão não).
   - **Guarnição:** composição mínima (não checa, alerta ou bloqueia).
3. **Extraordinária** (módulo; o termo "escala extra" passou a "escala extraordinária"):
   - se a remunerada e a não remunerada contam na faixa do mês (padrão: nenhuma conta; o escalante muda em cada plantão);
   - limite de horas extras por militar no mês (padrão 48h, somando as duas; acima disso a inscrição é bloqueada);
   - como a vaga é preenchida: ordem de chegada, critérios no fim do prazo, misto, fila de rodízio (quem recusa vai para o fim) ou sorteio registrado; padrão **misto** (com antecedência, pelos critérios; vaga urgente, aberta a menos de 24h do plantão, por ordem de chegada) com **o escalante confirmando cada vaga** sobre a lista já ordenada (Adrian, 11/12, "C + D");
   - quem tem prioridade: critérios que se ligam, desligam e arrastam. "Menos horas extras" mostra a escolha no nome (ex.: "Menos horas extras · remuneradas · no trimestre") e escolhe o tipo (todas, remuneradas ou não remuneradas) e o período (mês, trimestre ou ano) e pode aparecer mais de uma vez. Padrão ligado: menos horas extras no mês, menos no ano, antiguidade, ordem de inscrição e sorteio; desligados: rodízio (quem não pegou extra no mês anterior), mesma subunidade do setor da vaga e sem desistência fora do prazo nos últimos 3 meses;
   - regra fixa, que não aparece como ajuste: ter a qualificação da função da vaga, respeitar os limites de segurança e o limite do mês, não estar afastado; quem desiste é substituído pelo próximo da lista;
   - a mesma regra para remunerada e não remunerada, com a opção de separar por tipo;
   - limite de vagas por militar no mês (desligado por padrão);
   - o aviso aos aptos quando a vaga abre fica em Avisos e documento, e quem pode abrir vaga é a permissão "Abrir vaga extraordinária" em Perfis de acesso;
   - prazos: inscrição até 48h antes e desistência até 24h antes do plantão (depois disso, só com substituto).
4. **Administrativa** (módulo Expediente): dias e horário (padrão: segunda a sexta, 08:00–14:00), fim do expediente no ponto facultativo de meio dia (padrão 11:00; o operacional segue 24h), cota operacional (padrão: 2 plantões de 24h por mês) e folga depois do plantão. A cota entra sempre no ciclo do militar, onde faltar gente (padrão) ou num setor fixo. Regra fixa, mostrada como nota: as horas do expediente não entram na faixa do operacional (só os plantões da cota) e feriado ou ponto facultativo é dia sem expediente.
5. **Sobreaviso** (módulo): quem fica (duração, padrão igual ao plantão; militares por dia, padrão 2; limite por militar no mês, padrão 4; prioridade por critérios com liga/desliga e ordem: rodízio, menos sobreavisos no mês, antiguidade), fração das horas que conta (o acionado conta inteiro), de qual ciclo sai, tempo para responder (padrão 30 min) e para chegar ao quartel (padrão 60 min). Regra fixa: quem não responde é substituído pelo próximo e fica registrado; o descanso depois do acionamento segue os limites de segurança.

Em Configurações, os quadros não ficam lado a lado: cada um ocupa a largura toda, um embaixo do outro; dentro do quadro, os campos continuam em colunas.

**Fora do grupo Escalas**
6. **Montagem automática** (antes "Gerador"; dentro do grupo Escalas na barra lateral; Adrian, 11/12): o que vale primeiro, em linguagem simples, cada regra com uma linha de exemplo e um quadro de exemplo que muda com a ordem (composição mínima x preferência do militar); rodízios; desempate por antiguidade.
7. **Quarto de horas** (módulo): horários, prazo de troca e prioridades.
8. **Pedidos e prazos:** prazos do ciclo (prévia, respostas, lembrete), prazo de preferências e impedimentos, prazo da permuta (módulo; padrão 24 h antes do plantão, confirmado por Adrian em 11/12) e regras do recesso (módulo).
9. **Avisos e documento:** canais, silêncio, mensagem do plantão, documento oficial e visto.
10. **Segurança e privacidade:** sessão, modo urgência, delegação, guarda de atestados e módulo Análises.

**Cadastros** é uma área do menu, no grupo Gestão com Relatórios (ADR 0020). Tem 10 abas (Militares é a primeira, desde 12/12), cada uma com "+ Novo", painel lateral e desativar em vez de apagar; as mudanças valem na hora:
- Estrutura: órgãos (administrador geral), unidades, subunidades e seções, setores.
- Guarnições.
- Viaturas: frota, tipos de viatura e de setor.
- Funções, marcando as de condutor (podem optar pelo adicional; ADR 0019).
- Postos e quadros.
- Qualificações.
- Afastamentos e motivos: tipos de afastamento e motivos de alteração.
- Calendário: feriados, datas da corporação, semanas de recesso e operações.
- Perfis de acesso: permissões de cada perfil, quem tem cada perfil e permissões avulsas.

Nas duas áreas, o administrador geral escolhe no topo se mexe no padrão da corporação ou numa unidade. O escalante vê só a própria unidade.

Menu do escalante (ADR 0020, 12/12): Início, Caixa de entrada; Operação: Escala, Quarto de horas, Afastamentos; Gestão: Cadastros, Relatórios; Configurações no rodapé.

## Consequências
- Substitui a ADR 0017. As páginas Organização e Listas e as listas de Calendário e Perfis saem de Configurações.
- Saíram das telas as linhas que eram regra fixa, não ajuste: verificação em duas etapas, CID, quem vê o arquivo, proteção nas análises e prefixo.
- Endereços antigos levam à nova aba.


Campos de horário em Configurações: campo de hora de 24h com mini relógio (metade do dia em destaque), botões de meia em meia hora e digitação direta (Adrian, 11/12).

Padrões das telas de Escalas (revisão de 11/12, Adrian "recomendado", itens 1 a 25):
- Frase-resumo no topo de cada tela, com a conclusão das regras; cada trecho leva à seção.
- Título do quadro some quando é igual ao da seção.
- Regras fixas ficam num selo "Regras fixas" que abre a lista, nunca em parágrafo.
- Ao salvar uma mudança que vale por mês, o painel "Antes de salvar" mostra o impacto (ex.: militares fora da nova faixa) e pede um motivo opcional, guardado no histórico.
- Prévia visual junto do ajuste: linha do tempo do descanso mínimo (Geral), régua de horas arrastável com campos para ajuste fino (Ordinária), desenho das dobras, mini fluxo em cada forma de preencher a vaga, exemplo vivo de quem fica com a vaga, linha do tempo dos prazos da extraordinária, faixa da semana do expediente, linha do tempo do acionamento do sobreaviso, botão "Ver o efeito numa simulação" na Montagem automática.
- Geral: dobra e triplica viram uma linha só, "Plantões seguidos"; banco de horas desligado esconde limite e prazo; feriados num quadro só.
- Ordinária: com mais de 1 ciclo, o regime padrão fica recolhido numa linha que abre ao tocar.
- Extraordinária: critérios ligados primeiro, desligados em "Mais critérios"; tipo e período de horas extras num selo que abre a escolha.
- Contagem de militares por função em cada ciclo não entra em Configurações (é acompanhamento; fica na Escala do ciclo).
