# 0020 · Menu em grupos: Operação e Gestão; a área Efetivo deixa de existir

Data: 2026-12-12 · Status: aceita; a parte de menu foi substituída pela ADR 0021 (18/12) (Adrian: "gostei da ideia de operações... a parte de cadastro ou CRUD do efetivo deve ficar em cadastro"; "a única coisa que não gostei é juntar cadastros com configurações. O demais, pode aplicar")

## Contexto
O menu tinha 8 áreas em fila (Início, Caixa de entrada, Escala, Quarto de horas, Efetivo, Cadastros, Relatórios, Configurações). Adrian não via um padrão: Efetivo misturava cadastro de militares (CRUD), horas, afastamentos e banco de horas.

## Decisão
Regra de lugar, completa (amplia a ADR 0018):

| Se é… | Vai para |
| --- | --- |
| O que acontece no dia a dia (escala, quarto de horas, afastamentos e impedimentos) | **Operação** |
| Quem e o que existe (militares e as listas de apoio) | **Cadastros** |
| Regras (valor, chave, prazo, ordem, trava) | **Configurações** |
| Números e acompanhamento | **Início** e **Relatórios** |

Menu do escalante, em grupos:
- Topo, sem título: **Início**, **Caixa de entrada**.
- **Operação:** **Escala**, **Quarto de horas**, **Afastamentos**.
- **Gestão:** **Cadastros**, **Relatórios**.
- Rodapé, sozinho: **Configurações** (Cadastros e Configurações ficam separados, a pedido de Adrian).

Mudanças:
- **Afastamentos** é área nova, com abas Afastamentos (linha do mês com os furos, quem está fora em cada dia, lançar, voltou antes, cancelar) e Impedimentos (os aprovados: antes da escala o gerador evitou; depois da divulgação vira furo). O pedido ainda sem decisão continua na Caixa de entrada. O resumo "por tipo no mês" saiu: número vai para Relatórios.
- **Cadastros › Militares** é a primeira aba de Cadastros: cadastrar (da unidade ou militar de apoio, por matrícula), importar planilha, convite, situação (disponível, afastado, de apoio, convite enviado). A lista não mostra horas.
- **Ficha do militar** abre por cima de qualquer área ao tocar no nome: dados, horas do mês, editar, transferir, desativar (o histórico fica), banco de horas (extrato), mudar de ciclo e lançar afastamento.
- **Banco de horas:** o extrato de cada um fica na ficha; os saldos de todos vão para Relatórios; a folga pedida chega pela Caixa de entrada; as regras ficam em Configurações.
- **Ciclos e cangas** passa a ser aba de Escala (balança ciclo 1 x ciclo 2 por função e os pares de canga, com Trocar e Desfazer).
- As abas de Escala seguem a ordem das regras: Calendário, Dia de serviço, Gerar, Ciclos e cangas, Prévia e divulgação, Documento, Emergência, Extraordinária, Administrativa, Sobreaviso. Quarto de horas continua área própria.
- **Administrativa** (tela 49, Adrian 16/12, "recomendado"): grade militar x dia do mês com expediente, plantão da cota, folga depois do plantão, afastado e dias sem expediente ou com meio dia; cota operacional de cada um (pontos de cumprida/faltando) com "Escalar" no dia em que falta gente no ciclo do militar; atalho para as regras em Configurações › Administrativa. Some quando o módulo Expediente está desligado. A ficha do militar segue abrindo por cima (sem botão de tela cheia) e, no Mais do celular, Configurações fica sob o título Ajustes.
- Abas (Adrian 17/12, "faça isso para todas as abas no computador para manter o padrão"): no computador, toda área com duas ou mais abas mostra as abas como submenu na barra lateral, com a atual marcada, e não há fileira de abas no topo; abas com sub-abas (Dia de serviço, Gerar, Documento) abrem e fecham dentro do submenu; com a barra recolhida, o submenu flutua ao passar o mouse no ícone. No celular, as abas ficam numa faixa que rola no topo e as sub-abas logo abaixo. As seções dentro de uma página de Configurações não vão para a barra lateral: a barra de seções no topo da página é um índice, não abas, e um terceiro nível deixaria o menu longo demais (Adrian, 18/12, "recomendado").
- **Escala › Calendário** (tela 05, Adrian 18/12, "recomendado" para 18 itens): seletor de mês com setas (e de ciclo, quando a unidade tem mais de um); visões Mês (padrão no computador), Por vaga e Por militar, e no celular abre em Por dia; tocar num dia abre a gaveta com guarnições, quarto de horas e sobreaviso. Cor por equipe e vermelho só para problema; nome de guerra no computador, posto e nome completo ao passar o mouse; fins de semana, feriados e hoje marcados; afastamento aparece riscado com ícone; marcas de descanso curto, qualificação vencida, militar de apoio, troca manual e permuta; dias compartilhados e ciclos dos condutores com adicional na faixa do mês. Tocar num militar abre a gaveta com a régua de horas (144 · 156 · 160), Trocar por, Tirar do plantão, Ver ficha e Desfazer; no computador dá para arrastar e soltar entre vagas da mesma função. Tocar num furo mostra quem pode cobrir com as horas que ficariam. Filtros por setor (inclusive Guarita e Rádio), função e "só problemas", e busca por militar. Etapas Rascunho › Prévia enviada › Divulgada; o botão principal segue a etapa (Cobrir furos, Enviar prévia, Divulgar) e Gerar sai do topo (fica na aba Gerar e no mês ainda não gerado). Dia passado tem cadeado e editar pede motivo (correção registrada). Versões, Exportar e Simular ficam no menu Mais; a dica sai do quadro de resumo e vira uma linha abaixo da grade.
- Celular: barra de baixo Início, Caixa, Escala, Quarto, Mais; o Mais mostra os títulos dos grupos.
- Escala administrativa: o chefe da seção pode pedir a troca do dia da cota de um militar da seção; o pedido vai para a Caixa de entrada como os demais.
- Militar: Início, Caixa de entrada (os pedidos dele; antes "Meus pedidos"), Minha escala, Perfil.

## Consequências
- A área Efetivo deixa de existir; links antigos levam para Cadastros › Militares ou para Afastamentos.
- Toda tela nova escolhe o lugar pela tabela acima.
