# EscalaMe: documento de requisitos do produto

| | |
|---|---|
| Versão | 1.0, proposta para aprovação |
| Data | 23/12/2026 |
| Responsável pelo produto | Adrian |
| Próximos documentos | `ProductDesign.md` (como se usa), `Architecture.md` (como se constrói), `Agents.md` (como os agentes trabalham no código) |

Este documento diz **o que** o EscalaMe precisa fazer, **para quem**, **por quê** e **como saber que funcionou**. Telas ficam no documento de design e tecnologia fica no de arquitetura.

Ele foi planejado do zero. As definições anteriores do projeto não foram usadas como limite; as diferenças estão no [Anexo A](#anexo-a-o-que-muda-em-relação-às-definições-anteriores). Enquanto esta versão não for aprovada, o que já está decidido no repositório continua valendo.

**Como ler as afirmações.** Fato tem fonte. O que ainda precisa ser conferido aparece como hipótese (H1, H2...) na [seção 13](#13-hipóteses-a-validar). O que depende de decisão aparece como D1, D2... na [seção 14](#14-decisões-em-aberto). Números de regra (horas, prazos) são valores iniciais propostos, e não norma da corporação.

## 1. Resumo

O EscalaMe monta, divulga e mantém a escala de serviço de unidades de bombeiros militares. Ele entrega três coisas que a planilha não entrega:

1. **Cobertura:** nenhum plantão começa com vaga obrigatória vazia sem que alguém saiba antes e tenha opções para resolver.
2. **Justiça que se pode conferir:** qualquer militar vê por que foi escalado e como os serviços pesados foram divididos.
3. **Uma versão só da verdade:** a escala oficial, quem mudou, quando e por quê.

Aposta central: **o app calcula e explica; a pessoa responsável decide.** O app nunca muda uma escala divulgada sozinho.

A entrega é em três versões, com piloto em uma unidade antes da expansão. Cada passagem depende de resultado medido, não de data.

## 2. Problema

### 2.1 O que acontece hoje

Segundo o responsável pelo produto, a escala é feita à mão, com planilhas e grupos de WhatsApp (H1). Isso gera quatro problemas:

| Problema | Quem sente | Consequência |
|---|---|---|
| Conferir horas, descanso, qualificação e guarnição mínima ao mesmo tempo | Escalante | Horas de trabalho repetitivo e erro que só aparece no dia |
| Mudança combinada em mensagem | Todos | Duas versões da escala; ninguém sabe qual vale |
| Critério que não fica visível | Militar | Sensação de favorecimento, reclamação e desgaste do escalante |
| Histórico espalhado | Comandante | Difícil responder a uma contestação ou justificar pedido de efetivo |

### 2.2 A causa mais funda: horas dependem de vagas e efetivo

A média de horas de uma unidade não é escolhida em uma configuração. Ela resulta de uma conta:

> **horas médias por militar = vagas do dia × dias do mês × 24 ÷ militares disponíveis**

Exemplo com 9 vagas de 24h e 45 militares, sem ninguém afastado:

| Mês | Média por militar |
|---|---|
| 28 dias | 134,4h |
| 30 dias | 144h |
| 31 dias | 148,8h |

Nessa unidade, uma meta de 156h para todos não fecha em mês nenhum, a menos que haja mais vagas ou menos gente. E com 15% do efetivo afastado, manter a média em 144h em um mês de 31 dias pede cerca de 55 militares.

**Conclusão para o produto:** antes de montar a escala, o app mostra se as regras cabem no efetivo. Sem isso, qualquer gerador parece errado, porque recebeu um pedido impossível.

### 2.3 Por que agora

- **A regra de jornada pode mudar.** O PL 5967/2023 foi aprovado na Câmara em 29/04/2026. O texto prevê jornada normal de 144h por mês, limite de 192h em escalas de 24h, crédito em banco de horas do que passar de 144h e contagem em dobro em domingos e feriados [1]. O último andamento encontrado no Senado é de 08/06/2026, aguardando relator na CCJ [2]. **Não é lei**, mas o produto precisa aceitar a mudança sem ser refeito.
- **A lei atual já fala em limite.** A Lei 14.751/2023, art. 18, XXIII, garante carga horária com duração máxima definida na legislação do estado, com ressalva para situações excepcionais [3]. A norma aplicável no Amapá precisa ser confirmada (H2).
- **O escopo está claro.** O levantamento do projeto, feito a partir do organograma oficial, aponta 13 órgãos com escala de serviço e efetivo fixado de 2.271 militares.

### 2.4 Quanto o ciclo de trabalho pesa

Média mensal de cada regime contínuo, considerando o mês médio de 730h:

| Regime | Horas por mês | Frente a 144h | Frente a 192h |
|---|---|---|---|
| 24x96 | 146h | passa pouco | dentro |
| 24x72 | 182,5h | passa | dentro |
| 24x48 | 243h | passa | passa |

## 3. Objetivos e medidas de sucesso

**Medida principal:** percentual de vagas obrigatórias com militar apto **48 horas antes** do início do plantão. Ela junta cobertura e antecedência, que é o que o quartel precisa.

| # | Objetivo | Medida | Meta no fim do piloto |
|---|---|---|---|
| O1 | Plantão coberto | Vagas obrigatórias preenchidas 48h antes | ≥ 98% |
| O2 | Menos trabalho para escalar | Tempo ativo do escalante, de gerar até divulgar | metade do tempo medido antes do piloto |
| O3 | Escala estável | Plantões alterados depois da divulgação | queda de 30% frente ao mês anterior ao piloto |
| O4 | Divisão justa | Diferença entre quem mais e quem menos pegou fins de semana e feriados, no mesmo grupo de função, em 6 meses | até 2 plantões |
| O5 | Militar informado | Militares que abriram a escala em até 24h da divulgação | ≥ 90% |
| O6 | Confiança | Militares que concordam com "entendo por que fui escalado" | ≥ 70% |
| O7 | Uso real | Alterações feitas no app, sobre todas as alterações do mês | ≥ 95% |

**Medidas de proteção**, que não podem piorar enquanto as outras melhoram:

- plantões com menos descanso que o mínimo;
- pedidos sem resposta no prazo;
- acessos indevidos a dado de saúde (meta: zero);
- militares que só ficam sabendo de uma mudança no dia.

O tempo do escalante, as alterações e os furos serão medidos **durante um mês antes do piloto**. Sem essa medição, O2 e O3 não podem ser avaliados.

## 4. Usuários

| Papel | O que precisa resolver | Como usa | Sucesso para ele |
|---|---|---|---|
| **Escalante** | Fechar o mês sem furo e responder pedidos sem virar refém do telefone | Computador para montar, celular para resolver | "Fechei o mês em uma manhã e sei explicar cada escolha" |
| **Militar** | Saber quando trabalha, planejar a vida e pedir mudança | Quase sempre no celular, muitas vezes com sinal ruim | "Vi, entendi e resolvi em um minuto" |
| **Comandante** | Garantir prontidão e responder pela unidade | Consultas rápidas e relatório do mês | "Sei onde falta gente e posso provar" |
| **Oficial de dia** | Conduzir o plantão de hoje | Celular, no quartel | "Sei quem está aqui, quem falta e quem posso chamar" |
| **Gestor da corporação** | Manter regras e catálogos comuns e comparar unidades | Computador, eventual | "Mudei a regra uma vez e valeu para todas" |

**Oficial de dia** é uma função do plantão, não um cadastro de acesso: quem está nela ganha as ações do dia e as perde quando o plantão termina.

### Situações que o produto precisa atender

1. *Quando o mês se aproxima*, o escalante quer uma proposta completa e explicada, para gastar tempo só no que é difícil.
2. *Quando alguém apresenta atestado de madrugada*, o oficial de dia quer uma lista de quem pode vir, em ordem justa, para cobrir a vaga sem ligar para vinte pessoas.
3. *Quando surge um compromisso*, o militar quer achar uma troca que funcione, para não depender de favor.
4. *Quando alguém reclama*, o escalante quer mostrar os números e o critério, para encerrar o assunto com fatos.
5. *Quando a regra muda*, o gestor quer trocar a regra a partir de uma data, sem alterar meses já fechados.

## 5. Princípios de produto

Em caso de conflito, vale o que vem primeiro.

1. **Segurança antes de conveniência.** Vaga com exigência legal nunca é preenchida por quem não tem a qualificação.
2. **Verdade antes de aparência.** Se falta gente, o app mostra a falta. Ele não esconde o problema nem inventa solução.
3. **A pessoa decide.** Toda sugestão tem motivo e alternativa.
4. **Justiça visível.** Critério usado é critério mostrado.
5. **Padrão pronto, poucas opções.** Um ajuste só existe se unidades diferentes precisam mesmo de valores diferentes.
6. **Celular primeiro para o militar.** As tarefas dele cabem em uma mão.
7. **Dado mínimo.** Não coletar o que não será usado em uma decisão.

## 6. Escopo

### 6.1 Dentro

Efetivo e qualificações, regras de escala, montagem da escala ordinária, divulgação, documento oficial, afastamentos, trocas, sobreaviso, turnos de vigilância (quarto de horas), serviço extraordinário, convocação em emergência, horas e banco de horas, relatórios e histórico.

### 6.2 Fora

| Fora | Motivo |
|---|---|
| Cálculo de folha ou de valor em reais | Pertence ao sistema de pagamento; o EscalaMe fornece as horas conferidas |
| Ponto eletrônico, biometria e localização | Coleta dado sensível e muda a relação com a tropa; o plantão é confirmado pela escala, corrigindo só as exceções |
| Registro de ocorrências, livro do plantão, viaturas e equipamentos | São outros sistemas; aqui só interessa se a viatura precisa de guarnição |
| Processo disciplinar | O app registra o fato (falta), não a apuração |
| Prontuário, diagnóstico ou CID | Não é necessário para escalar |
| Escala montada por IA generativa | O cálculo precisa ser repetível e explicável |
| Bate-papo interno | O grupo que já existe cumpre esse papel; o app manda a informação oficial |

## 7. Conceitos

| Termo | Significado neste produto |
|---|---|
| **Unidade** | Órgão com escala própria |
| **Posto de serviço** | Lugar a guarnecer: viatura, embarcação, guarita, rádio |
| **Vaga** | Um lugar em um posto de serviço, em um dia, com função e exigências; pode ser obrigatória ou de reforço |
| **Plantão** | Período de serviço de um militar em uma vaga |
| **Período de escala** | Intervalo gerado e divulgado de uma vez. Padrão: o mês, que pode ser dividido em ciclos |
| **Padrão de rotação** | Sequência de serviço e folga que se repete, como 24x96 |
| **Conjunto de regras** | Limites, prazos e prioridades com data de início e fim |
| **Furo** | Vaga obrigatória sem militar apto |
| **Permuta / cessão** | Troca de plantões entre dois militares / entrega de um plantão sem outro em troca |
| **Sobreaviso** | Militar à disposição fora do quartel |
| **Quarto de horas** | Turno de vigilância revezado entre quem está de plantão |
| **Antiguidade** | Precedência entre militares, usada como critério quando a regra mandar |

## 8. Como a escala funciona

### 8.1 Estados

```mermaid
stateDiagram-v2
    [*] --> Rascunho
    Rascunho --> Prévia: escalante envia
    Prévia --> Rascunho: escalante recolhe
    Prévia --> Divulgada: escalante divulga
    Divulgada --> EmServiço: começa o período
    EmServiço --> Conferência: termina o período
    Conferência --> Fechada: escalante confere, comandante dá visto
    Fechada --> Conferência: reabertura com motivo
```

- **Rascunho:** só escalante e comandante veem.
- **Prévia:** militares veem com a marca "pode mudar" e apontam problema.
- **Divulgada:** é a escala oficial. Cada mudança vira uma nova versão, com autor, motivo e aviso a quem foi afetado.
- **Fechada:** as horas do período não mudam. Correção exige reabrir, com motivo e novo visto.

### 8.2 Calendário padrão

Dias antes do início do período. Todos são ajustáveis por unidade.

| Quando | O que acontece |
|---|---|
| 25 dias | Lembrete para informar preferências e dias em que não pode |
| 20 dias | Fecha o prazo dos pedidos |
| 18 dias | Escalante vê a conta de capacidade e gera o rascunho |
| 12 dias | Prévia para os militares |
| 9 dias | Fecha o prazo de resposta à prévia |
| **7 dias** | **Divulgação** |
| 5 dias depois do fim | Conferência e visto |

Silêncio não é concordância. Quem não respondeu aparece como "sem resposta", e isso não impede a divulgação.

### 8.3 Peso das regras

Tratar toda regra como aviso deixa passar o que é grave. Tratar toda regra como bloqueio trava o quartel. Por isso cada regra tem um peso:

| Peso | O que acontece | Regras iniciais |
|---|---|---|
| **Impede** | Não salva | Falta de qualificação obrigatória, militar afastado, dois serviços no mesmo horário |
| **Exige justificativa** | Salva com motivo; o comandante é avisado | Descanso abaixo do mínimo, segundo plantão de 24h seguido, horas acima do limite |
| **Avisa** | Salva e mostra a consequência | Horas abaixo da faixa, preferência não atendida, divisão desigual |

A corporação define o peso mínimo de cada regra. A unidade pode endurecer, mas não afrouxar.

Sobre o plantão seguido: uma revisão do sindicato internacional de bombeiros não encontrou prova de que plantões de 24h sejam melhores ou piores que outros para a saúde, mas cita um estudo com 458 bombeiros em que os de turnos de 48h tiveram bem mais sonolência em serviço que os de 24h [4]. A evidência não sustenta uma proibição geral, e sim cuidado e registro.

### 8.4 Ordem do que o gerador protege

1. Vagas obrigatórias com gente qualificada.
2. Descanso e limite de horas.
3. Horas equilibradas entre militares comparáveis.
4. Fins de semana, feriados e noites pesadas divididos por igual ao longo dos meses.
5. Preferências.
6. Rotina estável, com poucas mudanças em relação ao padrão de rotação.

Se não houver solução completa, o gerador entrega a melhor escala possível **com os furos à mostra**, o motivo de cada um e o que resolveria.

## 9. Requisitos funcionais

**Versão:** V1 é o piloto, V2 completa a operação e V3 leva à corporação inteira (ver [seção 11](#11-entrega)). Os critérios de aceite completos dos requisitos críticos estão na [seção 9.12](#912-critérios-de-aceite-dos-requisitos-críticos).

### 9.1 Acesso e papéis

| ID | Requisito | Versão |
|---|---|---|
| RF-001 | Entrar com matrícula e senha criada no primeiro acesso, depois de confirmar o e-mail ou celular cadastrado | V1 |
| RF-002 | Exigir segunda etapa de quem administra escala, efetivo ou regras | V1 |
| RF-003 | Separar papéis: militar, escalante, comandante e gestor da corporação. Uma pessoa pode ter mais de um | V1 |
| RF-004 | Passar o papel de escalante a um substituto por período, com fim automático | V1 |
| RF-005 | Impedir que alguém decida o próprio pedido; o do escalante vai ao comandante | V1 |
| RF-006 | Restringir cada unidade aos próprios dados; acesso do gestor a uma unidade fica registrado e visível para ela | V1 |

### 9.2 Efetivo e estrutura

| ID | Requisito | Versão |
|---|---|---|
| RF-010 | Cadastrar militares com posto, dados de antiguidade, unidade, funções que exerce e contato | V1 |
| RF-011 | Importar o efetivo por planilha, mostrando os erros por linha antes de gravar | V1 |
| RF-012 | Controlar qualificações com validade e avisar 60, 30 e 7 dias antes de vencer | V1 |
| RF-013 | Cadastrar postos de serviço e suas vagas, obrigatórias e de reforço, com dias e horários em que funcionam | V1 |
| RF-014 | Tirar um posto de serviço de operação por período, liberando a guarnição e mostrando quem ficou disponível | V1 |
| RF-015 | Mover militar entre unidades a partir de uma data, sem perder o histórico | V2 |
| RF-016 | Receber militar emprestado por outra unidade, com a origem ciente e as horas somadas em um lugar só | V3 |

### 9.3 Regras

| ID | Requisito | Versão |
|---|---|---|
| RF-020 | Manter conjuntos de regras com data de início; mudança nunca altera período já fechado | V1 |
| RF-021 | Oferecer modelos prontos, para que uma unidade comece respondendo no máximo 10 perguntas | V1 |
| RF-022 | Definir na corporação o padrão e o peso mínimo de cada regra; a unidade só muda o que for permitido | V1 |
| RF-023 | Simular uma regra nova sobre um período real e comparar cobertura, horas e furos antes de adotar | V2 |
| RF-024 | Mostrar a origem de cada regra: norma, decisão da corporação ou escolha da unidade | V1 |

### 9.4 Montagem da escala

| ID | Requisito | Versão |
|---|---|---|
| RF-030 | Mostrar a **conta de capacidade** antes de gerar: vagas, efetivo disponível, média de horas e se as regras cabem | V1 |
| RF-031 | Gerar a escala do período seguindo a seção 8.4 | V1 |
| RF-032 | Explicar cada escolha em linguagem comum e dizer por que outro militar não entrou | V1 |
| RF-033 | Fixar plantões e gerar só o restante | V1 |
| RF-034 | Trocar, mover e preencher vagas à mão, vendo na hora o efeito em descanso, horas e cobertura | V1 |
| RF-035 | Guardar versões do rascunho, comparar duas e voltar a uma anterior | V1 |
| RF-036 | Usar equipes que trabalham sempre juntas ou montar cada plantão com quem está disponível, por escolha da unidade | V1 |
| RF-037 | Dividir o mês em ciclos iguais, com militares equivalentes que podem trocar de ciclo entre si | V2 |
| RF-038 | Montar o expediente administrativo e combiná-lo com plantões operacionais | V2 |

### 9.5 Prévia, divulgação e consulta

| ID | Requisito | Versão |
|---|---|---|
| RF-040 | Enviar a prévia e recolher resposta de cada militar: sem problema ou não posso, com motivo | V1 |
| RF-041 | Divulgar, travando a versão oficial e avisando todos | V1 |
| RF-042 | Mostrar ao militar o próximo plantão, a escala dele e quem trabalha com ele | V1 |
| RF-043 | Gerar o documento oficial em PDF, numerado, com as mudanças em relação à versão anterior | V1 |
| RF-044 | Assinar a escala no calendário do celular por link pessoal que pode ser cancelado | V1 |
| RF-045 | Abrir a última escala vista mesmo sem internet, com a hora da atualização | V1 |
| RF-046 | Gerar mensagem pronta para o grupo da unidade, sem dado pessoal além de nome de guerra e vaga | V1 |

### 9.6 Mudanças e pedidos

| ID | Requisito | Versão |
|---|---|---|
| RF-050 | Reunir em um lugar só o que espera decisão, ordenado pelo prazo e pelo risco para o plantão | V1 |
| RF-051 | Lançar afastamento com tipo e período, mostrando na hora os plantões que ficam descobertos | V1 |
| RF-052 | Sugerir quem pode cobrir um furo, em ordem justa e com o motivo da ordem | V1 |
| RF-053 | Propor permuta ou cessão: o app só mostra colegas e dias que passam nas regras que impedem | V1 |
| RF-054 | Conferir a troca e entregá-la ao escalante com o resultado de cada regra; ele aprova, nega com motivo ou devolve | V1 |
| RF-055 | Pedir dispensa de um dia, antes e depois da divulgação, com regras próprias para cada caso | V1 |
| RF-056 | Informar preferências; o militar vê depois quantas foram atendidas e por que as outras não | V1 |
| RF-057 | Desfazer uma mudança dentro do prazo, sem apagar o registro | V1 |
| RF-058 | Escalar a decisão ao comandante quando o prazo estiver perto de vencer | V2 |
| RF-059 | Oferecer um furo a todos os aptos ao mesmo tempo, com prazo e critério conhecidos | V2 |

### 9.7 O dia do plantão

| ID | Requisito | Versão |
|---|---|---|
| RF-060 | Mostrar ao oficial de dia quem está de serviço, quem falta e quem pode ser chamado | V1 |
| RF-061 | Registrar só as exceções: falta, atraso, saída antecipada e substituição | V1 |
| RF-062 | Distribuir o quarto de horas entre os militares do plantão, com rodízio dos piores horários | V2 |
| RF-063 | Permitir troca de quarto de horas entre colegas até um horário limite | V2 |

### 9.8 Sobreaviso, extraordinário e emergência

| ID | Requisito | Versão |
|---|---|---|
| RF-070 | Escalar sobreaviso sem ferir o descanso do plantão seguinte | V2 |
| RF-071 | Acionar o sobreaviso, registrar ciência, chegada e horas trabalhadas | V2 |
| RF-072 | Abrir vaga extraordinária, receber inscrições e escolher por critério publicado antes | V2 |
| RF-073 | Limitar horas extraordinárias por militar e por mês | V2 |
| RF-074 | Convocar em emergência: escolher quem é apto, avisar por mais de um canal e acompanhar ciência e chegada | V2 |
| RF-075 | Recompor a escala dos dias seguintes depois de uma emergência, propondo quem deve descansar | V2 |

### 9.9 Horas

| ID | Requisito | Versão |
|---|---|---|
| RF-080 | Manter um extrato de horas por militar: cada lançamento tem origem, regra aplicada e data | V1 |
| RF-081 | Separar horas ordinárias, extraordinárias, de sobreaviso e de afastamento | V1 |
| RF-082 | Ajustar o limite proporcionalmente nos meses com afastamento | V1 |
| RF-083 | Mostrar previsto e cumprido, com projeção até o fim do período | V1 |
| RF-084 | Manter banco de horas com crédito, uso, prazo e saldo; peso especial de domingo e feriado é uma regra com data | V2 |
| RF-085 | Exportar as horas conferidas para o setor de pessoal | V2 |

### 9.10 Justiça e relatórios

| ID | Requisito | Versão |
|---|---|---|
| RF-090 | Mostrar a divisão de fins de semana, feriados e plantões seguidos por grupo de função, em 1, 3, 6 e 12 meses | V1 |
| RF-091 | Mostrar ao militar os próprios números ao lado da média do grupo dele | V1 |
| RF-092 | Gerar o relatório mensal do comandante: cobertura, furos, horas, mudanças e afastamentos somados | V1 |
| RF-093 | Estimar quantos militares faltam para cumprir as regras, por função | V2 |
| RF-094 | Comparar unidades por indicador, sem expor militares | V3 |

### 9.11 Avisos e histórico

| ID | Requisito | Versão |
|---|---|---|
| RF-100 | Avisar no app e por e-mail; mudança em até 48h do plantão pede ciência | V1 |
| RF-101 | Mostrar ao escalante quem ainda não tomou ciência | V1 |
| RF-102 | Respeitar horário de silêncio, exceto em convocação e mudança do plantão de hoje ou amanhã | V1 |
| RF-103 | Registrar toda mudança com autor, hora, antes, depois e motivo, sem edição nem exclusão pelo app | V1 |
| RF-104 | Permitir que cada militar veja o histórico do que mudou na escala dele | V1 |

### 9.12 Critérios de aceite dos requisitos críticos

**RF-030, conta de capacidade**
- Dado que há 9 vagas de 24h por dia, 45 militares e 30 dias, quando o escalante abre a montagem, então vê média de 144h.
- Dado que a regra exige mínimo de 156h, quando a conta mostra 144h, então o app diz que não cabe e indica o que mudaria o resultado (vagas, efetivo ou limite).

**RF-031, gerar**
- Dado um conjunto de regras e efetivo válidos, quando gera duas vezes com os mesmos dados, então recebe a mesma escala.
- Dado que não há condutor habilitado em 13/12, quando gera, então a vaga fica aberta, com o motivo e quem estaria habilitado se não estivesse afastado ou em descanso.
- Nenhuma escala gerada contém violação de peso "impede".
- Plantões fixados pelo escalante permanecem iguais.

**RF-051 e RF-052, afastamento e cobertura**
- Dado que um militar tem três plantões no período, quando o afastamento é lançado, então os três aparecem como descobertos antes de confirmar.
- Quando o escalante abre um furo, então vê primeiro quem passa em todas as regras, com horas e descanso de cada um.
- O tipo de afastamento aparece só para quem precisa dele; para os colegas aparece "afastado".

**RF-053 e RF-054, troca**
- Dado que um colega não tem a qualificação da vaga, quando procuro troca, então ele não aparece como opção.
- Dado que os dois aceitaram, quando o escalante ainda não decidiu, então a escala oficial continua igual para todos.
- Dado que a situação mudou depois do aceite, quando o escalante aprova, então as regras são conferidas de novo antes de valer.
- Quando é negado, então o motivo chega aos dois.

**RF-041, divulgar**
- Dado que há furo, quando o escalante divulga, então precisa confirmar ciência dos furos e eles ficam registrados na versão.
- Depois de divulgar, toda mudança cria versão nova e avisa só os afetados.
- Duas pessoas alterando a mesma vaga ao mesmo tempo: a segunda é avisada e não sobrescreve a primeira.

**RF-020, regra com data**
- Dado um limite novo a partir de 01/03, quando consulto fevereiro, então as horas seguem o limite antigo.

**RF-103, histórico**
- Dada qualquer alteração em escala, regra, afastamento ou permissão, então existe um registro com autor, hora, antes, depois e motivo.
- Nenhum papel, inclusive o gestor, consegue apagar um registro pelo app.

## 10. Requisitos de qualidade

| ID | Tema | Requisito |
|---|---|---|
| RQ-01 | Rapidez | Tela principal utilizável em até 2,5s para 75% dos acessos, em celular comum com 4G |
| RQ-02 | Geração | Escala de 31 dias para 120 militares em até 60s; se passar, continua em segundo plano e avisa |
| RQ-03 | Disponibilidade | 99,5% por mês, fora de manutenção avisada |
| RQ-04 | Recuperação | Perder no máximo 1 hora de dados e voltar em até 8 horas; restauração testada a cada três meses |
| RQ-05 | Contingência | Cada unidade recebe, a cada divulgação e mudança, o PDF dos próximos 7 dias; o quartel funciona um dia sem o sistema |
| RQ-06 | Avisos | 95% entregues ao canal em até 5 minutos |
| RQ-07 | Acessibilidade | WCAG 2.2, nível AA; nenhuma informação só por cor |
| RQ-08 | Aparelhos | Telas a partir de 360px, nas duas últimas versões de Chrome, Safari, Edge e Firefox |
| RQ-09 | Facilidade | 8 em cada 10 militares acham o próximo plantão e propõem uma troca sem ajuda, no primeiro uso |
| RQ-10 | Tamanho | 13 unidades, 2.300 militares e 5 anos de histórico, sem mudar as metas acima |
| RQ-11 | Correção | Todas as regras que impedem têm teste automático; horas conferem com cálculo independente |
| RQ-12 | Portabilidade | Todos os dados da corporação exportáveis em formato aberto, sem depender do fornecedor |
| RQ-13 | Datas | Horário do Amapá; plantão que cruza meia-noite, mês ou ano contado corretamente |

### Privacidade e segurança

A LGPD não se aplica ao tratamento feito *exclusivamente* para segurança pública (art. 4º, III). Gestão de escala é também gestão de pessoal, então **o produto segue a LGPD por completo**, até haver parecer em contrário (H3).

| Dado | Quem vê | Regra |
|---|---|---|
| Nome de guerra, posto, vaga | Militares da unidade | Necessário para o serviço |
| Horas e plantões | O próprio, escalante, comandante | Colegas veem médias do grupo; abrir as horas individuais depende da D3 |
| Telefone | Escalante e oficial de dia | Colega vê só se o dono permitir |
| Tipo de afastamento | O próprio, escalante, comandante | Saúde é dado sensível (art. 5º, II); colegas veem "afastado" |
| Diagnóstico, CID, laudo | Ninguém | O app não recebe |
| Motivo de pedido pessoal | O próprio e quem decide | Não aparece em relatório |

- A base legal provável é obrigação legal e execução de atribuição pública (arts. 7º, 11 e 23). Consentimento não deve ser a base entre chefia e subordinado.
- Consulta a dado de saúde de outra pessoa fica registrada.
- Cada militar consegue ver e pedir correção dos próprios dados.
- Exigências antes do piloto: encarregado de dados indicado, relatório de impacto feito, prazo de guarda definido e plano de resposta a incidente.
- A escala de uma unidade revela onde há pouca gente. Por isso ela nunca fica pública na internet.

## 11. Entrega

Tudo o que está na seção 6.1 faz parte do produto. A divisão em versões reduz risco: a base precisa funcionar em um quartel antes de crescer.

### Etapa 0: validar antes de construir

- Confirmar as normas de jornada, sobreaviso, extraordinário e permuta.
- Medir por um mês o tempo do escalante, os furos e as mudanças.
- Refazer dois meses reais no papel com as regras propostas.
- Testar os protótipos com 2 escalantes, 1 comandante e 8 militares.

**Passa quando:** as regras têm aprovação escrita e os dois meses fecham, ou se sabe por que não fecham.

### V1: escala confiável, em uma unidade

Efetivo, regras, capacidade, geração, prévia, divulgação, minha escala, afastamentos, trocas, horas, histórico e relatório mensal.

O primeiro mês roda **em paralelo** com o método atual, que continua oficial. No segundo, o EscalaMe passa a ser o oficial.

**Passa quando:** há dois meses oficiais seguidos, O1 e O7 na meta, nenhum erro de hora sem explicação e o comandante recomenda expandir.

### V2: operação completa

Sobreaviso, quarto de horas, extraordinário, emergência, banco de horas, ciclos, expediente e simulação de regras, em até 3 unidades com realidades diferentes.

**Passa quando:** O2 a O6 estão na meta por três meses e uma unidade nova começa a usar em até 5 dias úteis.

### V3: corporação

Todas as unidades, empréstimo de militares, indicadores comparados e integração com o sistema de pessoal, se existir.

### Quando parar

Se depois de dois meses oficiais menos de 80% das mudanças passarem pelo app, a expansão para. Primeiro se descobre o motivo com quem deixou de usar.

## 12. Riscos

| Risco | Chance | Efeito | Resposta |
|---|---|---|---|
| Regra real diferente da escrita no app | Alta | Alto | Etapa 0 com meses reais; regras com origem e aprovação |
| Efetivo não comporta as regras | Alta | Alto | Conta de capacidade e estimativa de falta de gente |
| Mudanças continuarem no WhatsApp | Alta | Alto | Só a escala do app é oficial; mensagem sempre aponta para ela |
| Militar achar que o app é injusto | Média | Alto | Critérios publicados, explicação por escolha, canal de contestação |
| Escalante se sentir substituído | Média | Alto | Ele ajusta e decide; participa das regras desde a etapa 0 |
| Mudança na lei de jornada | Média | Alto | Regras com data e simulação |
| Vazamento de dado pessoal ou de saúde | Baixa | Muito alto | Dado mínimo, acesso por unidade, registro de consulta |
| Serviço gratuito sem cópia de segurança ou com pausa | Média | Alto | RQ-03 e RQ-04 mandam na escolha; se o plano gratuito não cumprir, há custo ou a exigência muda por decisão escrita |
| Produto depender de uma pessoa só | Alta | Alto | Dono institucional, substituto treinado e documentação |
| Falta de autorização oficial | Média | Muito alto | Ato da corporação antes de o app virar a escala oficial |

## 13. Hipóteses a validar

| # | Hipótese | Como validar |
|---|---|---|
| H1 | A escala é feita em planilha e WhatsApp na maioria das unidades | Conversa com escalantes de 3 unidades |
| H2 | Os limites de 144h a 160h refletem uma norma ou costume aceito no Amapá | Pedir ao setor de pessoal a norma escrita |
| H3 | A LGPD se aplica por completo | Parecer do jurídico ou do encarregado de dados |
| H4 | Os militares têm celular com internet e aceitam usar | Pergunta rápida na unidade piloto |
| H5 | Mostrar o critério reduz reclamação | Contar contestações antes e depois |
| H6 | A maioria das trocas segue a mesma função | Medir no mês anterior ao piloto |
| H7 | A média de 9 vagas para 45 militares representa uma unidade real | Conferir com o efetivo do piloto |

## 14. Decisões em aberto

| # | Pergunta | Recomendação | Decide |
|---|---|---|---|
| D1 | Horas fechadas por mês ou por trimestre? | Limite por mês e equilíbrio por trimestre. O mês de 28 dias e o de 31 não dão a mesma média | Corporação |
| D2 | O que fazer com 156h, que não fecha só com plantões de 24h? | Usar uma faixa, e não um número exato. Seis plantões dão 144h e sete dão 168h | Corporação |
| D3 | O militar vê as horas de cada colega? | Sim, dentro do mesmo grupo de função: a escala já é visível e isso evita suspeita | Comando e jurídico |
| D4 | Troca simples pode ser aprovada sozinha? | Não no piloto. Rever com dados: se quase nenhuma troca regular for negada, permitir por escolha da unidade | Adrian |
| D5 | Quem assina a escala como oficial? | O comandante dá visto no período e nas mudanças que exigem justificativa | Corporação |
| D6 | Qual é a unidade piloto? | Uma com 40 a 60 militares, escalante interessado e guarnição de mais de um tipo | Comando |
| D7 | O condutor pode optar por mais horas com adicional? | Tratar como regra com data, só depois de confirmar a norma e o efeito no descanso | Corporação |
| D8 | O orçamento pode ser maior que zero? | Sim, se for preciso para cumprir cópia de segurança e disponibilidade | Adrian e corporação |

## 15. Fontes

1. [Agência Câmara: Câmara aprova projeto que regulamenta a jornada de policiais e bombeiros militares, 29/04/2026](https://www.camara.leg.br/noticias/1267719-camara-aprova-projeto-que-regulamenta-a-jornada-de-trabalho-de-policiais-e-bombeiros-militares)
2. [Senado Federal: andamento do PL 5967/2023](https://www25.senado.leg.br/web/atividade/materias/-/materia/173896), página como estava em 11/12/2026
3. [Lei 14.751/2023, Lei Orgânica Nacional das PMs e dos CBMs](https://planalto.gov.br/ccivil_03/_Ato2023-2026/2023/Lei/L14751.htm)
4. [IAFF: Shift Work and Firefighters, julho de 2026](https://www.iaff.org/wp-content/uploads/2026/08/ShiftWorkandFirefighters_July_2026.pdf)
5. [Lei 13.709/2018, LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
6. [TCP Software: o que órgãos de segurança pública devem buscar em um sistema de escala](https://tcpsoftware.com/wp-content/uploads/2026/07/What-Public-Safety-Agencies-Should-Look-for-in-Employee-Scheduling-Software.pdf), material de fornecedor, usado para comparar funções
7. [FireRescue1: como comprar um sistema de escala](https://www.firerescue1.com/fire-products/crew-scheduling-software/articles/how-to-buy-crew-scheduling-software-FtjRdE3wPt5I7LW1)
8. Estrutura da corporação: `docs/dados/corporacao-cbmap.json`, feita a partir do organograma oficial

## Anexo A: o que muda em relação às definições anteriores

| Tema | Definição anterior | Proposta | Por quê |
|---|---|---|---|
| Entrega | Tudo na V1, sem piloto medido | Três versões com condição de passagem | Erro na base aparece em um quartel, não em treze |
| Meta de horas | 156h para todos | Faixa, com conta de capacidade | A média vem de vagas e efetivo |
| Período das contas | Fecha no mês | Limite no mês, equilíbrio no trimestre | Meses têm tamanhos diferentes |
| Regras | Avisam ou bloqueiam, conforme a unidade | Três pesos, com mínimo da corporação | O grave não depende da escolha de cada unidade |
| Configuração | Tudo configurável | Só o que varia de verdade entre unidades | Menos erro e começo mais rápido |
| Ciclos | Estrutura central da escala | Opção da unidade, na V2 | Nem toda unidade precisa, e a base fica simples |
| Divulgação | Prévia 7 dias antes | Divulgação 7 dias antes, prévia 12 | O militar recebe a escala final com uma semana |
| Horas dos colegas | Todos da unidade veem | Mesmo grupo de função, a confirmar | Basta para conferir justiça e expõe menos |
| Custo | Zero | Zero se cumprir segurança e recuperação | Dado oficial não pode ficar sem cópia |

Continua igual: o escalante decide, o pedido é analisado um a um, a unidade só vê os próprios dados, o histórico não se apaga, o diagnóstico não é guardado e não existe livro do plantão nem ponto eletrônico.
