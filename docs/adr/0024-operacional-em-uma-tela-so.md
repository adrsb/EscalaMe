# Operacional em uma tela só

Pedido de Adrian em 22/12/2026 ("está meio confuso a organização... não está intuitivo") e aprovado no mesmo dia ("aplique"). O Operacional tinha três abas (Calendário, Dia de serviço, Ciclos e cangas) e um botão Mais com seis itens sem relação entre si.

- **Sem abas e sem Mais.** A tela tem três partes: escolher o período, ver a situação e mexer na escala.
- **Dia é um período**, ao lado de Semana, Ciclo, Mês e Ano. Mostra o antigo Dia de serviço, inteiro, com os afastados. Tocar num dia do calendário leva para lá, no lugar da gaveta. Hoje e dias passados têm Corrigir; dias futuros, Trocar. No celular a tela abre em Dia. Os cards seguem o padrão da Geral desde 22/12: resumo com faltas, mudanças e afastados (motivo e até quando); Quem está de serviço com oficial de dia e adjunto lado a lado e uma tabela por guarnição (Guarita e Rádio juntas), com horas no mês, folga antes do plantão e WhatsApp de cada um. Em Hoje, a Mensagem de amanhã é um botão no topo. Quarto de horas e sobreaviso (com o acionamento) ficam só nas telas deles (Adrian, 22/12).
- **As visões** da escala são Por vaga, Por militar e Calendário ("Por dia" saiu, para não confundir com o período Dia).
- **Histórico** junta Alterações e Versões e abre em gaveta, sem sair da tela (Adrian, 22/12: abrir outra tela confundia): começa no período da tela, tem os mesmos filtros (tipo, guarnição, função, feito por e busca de militar) e mostra tudo em tabela. Fechar devolve a tela como estava. Cada mudança abre em Analisar e, no prazo, pode ser desfeita (ADR 0026). **Exportar** também abre em gaveta, com o período e os filtros da tela (Adrian, 22/12), e junta o Documento oficial, a Grade do período, a Planilha e o CSV: prévia do arquivo, avisos, opções e a tabela de versões e exportações. Com filtro, o PDF sai como extrato, sem versão nem visto. São os dois botões fixos do topo. O Modo TV fica no topo da Escala geral, só no computador, e mostra o serviço de hoje de todas as escalas; os afastados aparecem sem o motivo, porque o painel fica à vista de todos (Adrian, 22/12).
- **Gerar fica no bloco do ciclo**: Gerar quando não foi gerado e a geração já abriu (30 dias antes do mês), Gerar de novo no rascunho, nada depois da prévia. O botão laranja é sempre o próximo passo: Enviar prévia ou Divulgar.
- **Os cards seguem os da Escala geral** (Adrian, 22/12): resumo com um bloco largo por ciclo e, abaixo, Horas dos militares e Vagas abertas. No card Escala, as três visões pintam o dia como o calendário da Geral.
- **Gerar é o primeiro botão do topo** e abre em gaveta, com a comparação de gerações dentro de Conferir; Simular mudança saiu (Adrian, 23/12; ADR 0027). Ciclos e cangas foi a primeira etapa de Gerar até 23/12; agora é dado do cadastro do militar (ADR 0027).

## Consequências

- Substitui, na ADR 0021, as abas do Operacional e o menu Mais; o que ela diz sobre o conteúdo de cada parte continua valendo.
- A tela 20 deixa de existir no protótipo: virou `kit/dia.js`, usado pela 05.
