# 0018 · Configurações só com parâmetros; listas de registros na área Cadastros

Data: 2026-12-11 · Status: aceita (Adrian: "quero só parametrizações em configurações, nada além do que realmente deve ficar em parametrizações")

## Regra (vale para qualquer tela nova)
| Se é… | Vai para |
| --- | --- |
| Um valor, uma chave liga/desliga, um prazo, uma ordem de critérios ou uma trava, que muda como o app se comporta | **Configurações** |
| Uma lista de itens que se cria, edita e desativa (CRUD) | **Cadastros**; militares e afastamentos de cada militar ficam em **Efetivo** |
| Número, indicador ou acompanhamento | **Início** e **Relatórios** |
| Regra fixa do sistema, que ninguém muda (ex.: CID nunca guardado, exportação sempre com nome trocado por código, prefixo tipo + 3 dígitos) | Não aparece como ajuste; fica nas ADRs e, quando ajuda, como nota no lugar onde se usa |

## Decisão
**Configurações** tem 6 páginas, só com parâmetros (Turnos e ciclos e Jornada e descanso viraram uma página só, "Escala" (Configurações › Escala), que abre com as horas do mês porque elas são a base dos ciclos e do regime; Adrian, 11/12):
1. **Escala**, na ordem de dependência (o que alimenta o gráfico da divisão do mês vem antes dele; descanso e dobras logo depois dos ciclos; Adrian, 11/12):
   - **Horas do mês:** campos em cima, cada um no formato "Mínimo [144] horas · equivale a 6 dias" (mínimo, meta geral, máximo e meta condutor, esta com a chave do adicional) e, logo abaixo, a régua de horas em destaque, com frase-resumo, faixas abaixo do mínimo, faixa normal e hora extra, e marcas da meta geral e da meta condutor; atualiza enquanto se digita;
   - **Regime:** plantão (troca de serviço e duração), regime padrão (só com 1 ciclo; a lista mostra só os regimes da duração escolhida: 24h → 24x48, 24x72, 24x96; 12h → 12x36, 12x24x12x72, 12x12x12x72; ao trocar a duração, o regime passa ao padrão da nova duração com aviso) e distribuição (plantões fixos ou rotativos);
   - **Ciclos:** equilíbrio entre ciclos, divisão do mês (quantidade de ciclos e o gráfico, por último) e ciclos dos condutores com adicional (quando ligado; acompanham a divisão do mês com teto de 4, sem campo próprio; ADR 0019);
   - **Descanso e dobras:** limites (descanso mínimo, dobra, triplica, descanso após noturno, qualificação vencida, faixa de horas, meta geral, composição mínima: cada um não checa, alerta ou bloqueia), dobras a pedido e virada do mês (dois cartões com exemplo: tudo no mês em que começa, padrão, ou dividir pela hora real);
   - banco de horas; expediente (módulo); feriados (carga e rodízio padrão); sobreaviso (módulo, % e de que ciclo sai); escala extra (módulo; se a remunerada e a não remunerada contam na faixa); militar de apoio (módulo; as horas contam na unidade de origem por padrão).
   Em Configurações, os quadros não ficam lado a lado: cada um ocupa a largura toda, um embaixo do outro; dentro do quadro, os campos continuam em colunas.
2. **Gerador:** o que vale primeiro, rodízios e ordem de desempate por antiguidade.
3. **Quarto de hora** (módulo): horários, prazo de troca e prioridades.
4. **Pedidos e prazos:** prazos do ciclo (prévia, respostas, lembrete), prazo de preferências e impedimentos, prazo da permuta (módulo; padrão 24 h antes do plantão, confirmado por Adrian em 11/12) e regras do recesso (módulo).
5. **Avisos e documento:** canais, silêncio, mensagem do plantão, documento oficial e visto.
6. **Segurança e privacidade:** sessão, modo urgência, delegação, guarda de atestados e módulo Análises.

**Cadastros** é uma área nova do menu, entre Efetivo e Relatórios. Tem 9 abas, cada uma com "+ Novo", painel lateral e desativar em vez de apagar; as mudanças valem na hora:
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

Menu do escalante: Início, Escala, Quarto de hora, Pedidos, Efetivo, Cadastros, Relatórios, Configurações.

## Consequências
- Substitui a ADR 0017. As páginas Organização e Listas e as listas de Calendário e Perfis saem de Configurações.
- Saíram das telas as linhas que eram regra fixa, não ajuste: verificação em duas etapas, CID, quem vê o arquivo, proteção nas análises e prefixo.
- Endereços antigos levam à nova aba.
