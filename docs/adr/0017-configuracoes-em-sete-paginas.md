# 0017 · Configurações em 7 páginas, no padrão de mercado

Data: 2026-12-11 · Status: substituída pela ADR 0018 (Configurações só com parâmetros; área Cadastros) · antes: aceita (Adrian: "analise no mercado… vamos deixar profissional… não quero coisas desnecessárias"; respondeu "recomendado" às 4 perguntas)

## Contexto
As ADRs 0014 a 0016 chegaram a 17 abas e a um módulo Organização separado, com coisas que não são ajuste. Comparamos com sistemas de escala profissionais: UKG TeleStaff, Vector Scheduling e Aladtec, feitos para bombeiros, além de Deputy, When I Work, Shiftbase e Agendrix. O que eles têm em comum:
- de 6 a 9 categorias, cada uma com seções;
- a estrutura (locais, setores, equipes) dentro das configurações, como "setup";
- regras juntas;
- tipos e códigos em listas;
- nenhum número de gestão;
- padrão central ajustado por local.

## Decisão
Configurações tem **7 páginas**. Cada página tem seções, navegação por âncora no topo e um botão Histórico:
1. **Organização:**
   - Estrutura: órgãos, que só o administrador geral vê, unidades, subunidades e seções, e setores.
   - Guarnições, com as vagas em ordem e o módulo Militar de apoio.
   - Viaturas, com a frota.
2. **Turnos e ciclos:** ciclos e regime (divisão do mês, regime, equilíbrio, plantão e troca de serviço, distribuição, prazos do ciclo), expediente (módulo), quarto de horas inteiro (módulo) e calendário (feriados, datas da corporação, recesso, operações).
3. **Regras da escala:** jornada e horas (faixa, banco de horas), descanso e limites, gerador (o que vale primeiro e rodízios), sobreaviso (módulo) e escala extra (módulo; se a extra remunerada e a não remunerada contam na faixa do mês, padrão de cada tipo, mudável no plantão).
4. **Ausências e pedidos:** tipos de afastamento, preferências e impedimentos, permutas e cessões (módulo), recesso (módulo) e motivos das alterações.
5. **Listas:** postos e quadros (com a antiguidade), funções e metas, qualificações, viaturas e setores (tipos, prefixo).
6. **Avisos e documentos:** canais e silêncio, mensagem do plantão e documento oficial (cabeçalho, brasão, assinaturas, visto).
7. **Acesso e dados:** perfis e permissões (com a delegação), segurança, privacidade (atestados, CID nunca guardado) e dados para análise (módulo Análises).

Cada módulo é ligado ou desligado no cabeçalho da sua seção. Desligado, a seção mostra só um aviso e o módulo some do app. A mudança vale a partir do mês escolhido.

### O que saiu
- **Módulo Organização no menu:** a tela 48 virou Relatórios › Unidade e organograma, com indicadores, efetivo x mínimo, contatos e organograma. O militar continua vendo Perfil › Minha unidade.
- **Página Implantação:**
  - Os módulos foram para o cabeçalho de cada seção.
  - A importação da planilha de militares foi para Efetivo.
  - O modelo da unidade, a unidade de treino e "pronto para usar" foram para o primeiro acesso.
  - "Voltar tudo ao padrão" foi retirado; cada linha tem "padrão".
- **Alternância "Ver como":** virou o seletor de escopo "Ajustes de: CBMAP · padrão | unidade". O seletor é só do administrador geral; o escalante vê só a própria unidade.
- **Relógio de histórico em cada linha:** virou um botão Histórico por página. O histórico completo está em Relatórios.
- **Busca dentro das configurações:** a busca geral (Ctrl+K) já cobre.
- **"Quem tem cada perfil":** foi para a ficha do militar em Efetivo; a página Acesso fica só com a matriz.
- **Exportações:** ficam em Relatórios. As regras de proteção (nome trocado por código, quem vê dados pessoais) continuam em Acesso e dados.

### O que continua
- A camada da corporação (livre ou travado, ADR 0013) e a da unidade.
- O "vale a partir do mês" para regras.
- Desfazer e Salvar, com o resumo do impacto antes de salvar.
- Cadastros valem na hora.

## Consequências
- Substitui as listas de abas das ADRs 0014 e 0016 e a área Organização da ADR 0015.
- O escalante volta a ter 7 áreas no menu (ADR 0011).
- Endereços antigos (#config/qh, #organizacao/est…) levam à nova página.
