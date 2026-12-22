# 0002 - Histórico imutável, vigência e camada de análise

## Contexto

Todos os dados do EscalaMe serão usados para análise e ciência de dados. Uma escala que é simplesmente sobrescrita a cada ajuste perde a informação mais valiosa: o que foi planejado, o que mudou, por quê e o que de fato aconteceu.

## Decisão

- **Alterações são eventos imutáveis.** Gerar, ajustar, substituir, trocar quarto de horas, lançar afastamento: cada ação grava um registro com antes, depois, autor, momento e motivo. O estado atual é derivado desses registros, e nenhum registro é apagado.
- **Previsto, escalado e cumprido** são guardados separadamente para cada atribuição de plantão. O cumprimento é gerado pelo app a partir da escala e corrigido só pelo escalante, a qualquer momento (depois do prazo de ajuste, com justificativa e como retificação que preserva o valor anterior), com horário real só quando difere do previsto.
- **Motivos padronizados** (lista configurável) acompanham substituições, trocas, ajustes manuais e preferências não atendidas, além do texto livre.
- **Vigência** (válido de / até) em posto, unidade, ciclo, guarnição principal, qualificação e parâmetros da unidade.
- **Camada de análise separada**: tabelas de fatos e dimensões derivadas do banco operacional, exportáveis em CSV/Parquet e acessíveis por um usuário somente leitura. Exportações saem com o militar pseudonimizado por padrão.

## Consequências

- O banco cresce mais rápido; o limite gratuito do Supabase (500 MB) deve ser acompanhado, e a camada de análise pode ser exportada para fora do banco.
- Toda tela que altera a escala precisa pedir um motivo, o que acrescenta um passo para o escalante.
- Dados pessoais completos (inclusive endereço) exigem controle de acesso por perfil e pseudonimização nas exportações (LGPD).
