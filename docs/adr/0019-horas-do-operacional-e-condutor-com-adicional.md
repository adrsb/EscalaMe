# 0019 · Horas do operacional e condutor com adicional em ciclos próprios

Data: 2026-12-11 · Status: aceita (Adrian, 11/12). Substitui a meta por função (decisão de 04/12).

## Contexto
Até aqui cada função tinha uma meta de horas no catálogo (ex.: condutor 180h), e a faixa da unidade ia de 140h a 160h. Adrian definiu o padrão real do CBMAP.

## Decisão
- **Todo militar do operacional:** mínimo 144h (6 dias de 24h), meta geral 156h (6,5 dias), máximo 160h. Acima do máximo é hora extra. Os três valores são parâmetros (Configurações › Escala, primeira seção), com esses padrões.
- **Condutor com adicional:** o condutor pode optar pela **meta condutor**, de 180h (7,5 dias), e recebe a mais por isso. A opção é feita **a cada mês**, até o prazo das preferências (Adrian, 11/12, "recomendado"). Quem opta tem **ciclos próprios**, que acompanham a divisão do mês com teto de 4 (com 1 a 4 ciclos, o mesmo número; com 5, ficam 4 blocos iguais de dias corridos, com a mesma regra de sobreposição; Adrian, 11/12), e **cangas próprias**, separados dos ciclos dos demais militares. Quem não opta segue os ciclos de todos, com as horas normais e sem o adicional.
- A meta deixa de ser por função: o catálogo de funções só marca quais funções são de condutor (podem optar pelo adicional).
- **Tamanho do ciclo:** todos os ciclos do mês têm o mesmo tamanho, o bastante para caber a meta (com meta de 156h, pelo menos 7 dias; para o condutor com 180h, pelo menos 8). Quando o mês não divide por igual, ciclos vizinhos dividem dias, e nesses dias trabalham militares dos dois ciclos; as horas contam no ciclo de cada militar.
- A configuração mostra um gráfico só, no mês escolhido em "Vale a partir de" (dias da semana e feriados marcados), com botões 31, 30, 29 e 28 para simular outros tamanhos; um ciclo por linha: cheio é serviço, riscado é folga (Adrian, 11/12).

## Consequências
- O gerador trabalha com dois conjuntos de ciclos quando há condutores optantes, e o equilíbrio de militares por guarnição vale dentro de cada conjunto.
- 156h não fecham só com plantões de 24h (6 dão 144h, 7 dão 168h): o gerador completa a meta com 6 plantões de 24h e 1 de 12h (Adrian, 11/12, "recomendado"). O app avisa, sem bloquear, quando o regime escolhido passa do máximo ou fica abaixo do mínimo em algum mês.
- Em aberto com o Adrian: se a opção do condutor vale por mês (recomendado) ou por ano.
