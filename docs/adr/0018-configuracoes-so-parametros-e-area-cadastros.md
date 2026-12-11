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
1. **Escala**, nesta ordem:
   - horas do mês: campos em cima, cada um no formato "Mínimo [144] horas · equivale a 6 dias" (mínimo, meta geral, máximo e meta condutor, esta com a chave do adicional; alerta acima da meta) e, logo abaixo, a régua de horas em destaque, com frase-resumo ("cada militar cumpre entre 6 e 6⅔ plantões; a meta é 6½"), faixas abaixo do mínimo, faixa normal e hora extra, e marcas da meta e do condutor; atualiza enquanto se digita;
   - virada do mês, em quadro próprio: plantão que atravessa a virada do mês, em dois cartões com exemplo (tudo no mês em que começa, padrão, ou dividir pela hora real);
   - ciclos e regime: ciclos no mês (1 a 5 blocos iguais de dias corridos, com dias divididos entre ciclos vizinhos quando o mês não divide por igual; sem ajuste do fim), regime padrão, equilíbrio, dobra a pedido, troca de serviço e duração, plantões fixos ou rotativos;
   - condutores com adicional (módulo; 1 a 4 ciclos próprios; ADR 0019);
   - descanso e limites;
   - banco de horas;
   - expediente (módulo);
   - feriados (carga e rodízio padrão);
   - sobreaviso (módulo, % e de que ciclo sai);
   - escala extra (módulo; se a remunerada e a não remunerada contam na faixa);
   - militar de apoio (módulo; as horas contam na unidade de origem por padrão, confirmado por Adrian em 11/12).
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
