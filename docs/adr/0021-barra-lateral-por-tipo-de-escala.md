# 0021 · Barra lateral pelos tipos de escala

Data: 2026-12-18 · Status: aceita (Adrian propôs a divisão por categorias; respondeu "recomendado para as perguntas e aplique"). Substitui a parte de menu da ADR 0020; a regra de lugar da 0018/0020 continua valendo.

## Contexto
O submenu de Escala misturava tipos de escala (Extraordinária, Administrativa, Sobreaviso), etapas do trabalho (Gerar, Prévia e divulgação, Documento) e ferramentas (Calendário, Dia de serviço, Ciclos), em até 3 níveis. Nomes se repetiam entre áreas (Calendário, Afastamentos) e a ordem dos tipos mudava entre Escala e Configurações.

## Decisão
Menu do escalante, no máximo 2 níveis na barra lateral:

- **Início** (painéis) e **Caixa de entrada** › Pendências · Histórico.
- Grupo **Escala**: Geral (todas as escalas e o quarto de horas num calendário) · Ordinária › Operacional · Quarto de horas · Sobreaviso · Administrativa · Extraordinária › Remunerada · Não remunerada · Emergência · Afastamentos.
- Grupo **Gestão**: Cadastros › Militares · Unidade e subunidades · Guarnições · Viaturas · Funções · Postos e quadros · Qualificações · Tipos e motivos de afastamento · Feriados e datas · Perfis de acesso; Relatórios › Geral · Periódico · Por militar · Horas e banco.
- Rodapé: **Configurações** › Pedidos e prazos · Escala (Geral, Ordinária, Extraordinária, Emergência, Afastamentos, Montagem automática) · Avisos e documento · Segurança e privacidade; e o **avatar** com Meu perfil, Tema e Sair.

Regras:
- **Operacional** tem abas na própria página (Calendário, Dia de serviço, Ciclos e cangas): é um terceiro nível, então fica fora da barra, como as seções de Configurações (18/12). Gerar, Prévia e divulgação e Documento deixam de ser abas e viram as etapas Rascunho › Prévia enviada › Divulgada do Calendário; Versões, Alterações, Documento oficial, Exportar e Simular ficam no menu Mais. Essas telas abrem com um botão de voltar para Operacional.
- **Configurações › Ordinária** é uma página só, com as partes Operacional, Quarto de horas, Sobreaviso e Administrativa no índice da página. Emergência e Afastamentos ganham página de parâmetros.
- **Afastamentos** e **Impedimentos aprovados** são duas visões da mesma página. O organograma fica em Cadastros › Unidade e subunidades; Alterações fica na Escala ordinária.
- Uma **busca só** (telas, militares e ações, Ctrl+K). Contador só onde há algo a fazer (Caixa de entrada e furos da Ordinária).
- Mesmos nomes e mesma ordem dos tipos de escala na Escala e em Configurações.
- Celular: barra de baixo Início, Caixa, Escala (Operacional), Quarto e Mais; o Mais mostra os grupos Escala, Gestão, Ajustes e Você.
- Militar: Início, Caixa de entrada e Minha escala; o perfil fica no avatar.

## Consequências
- Links antigos (#escala/…, #quarto, #relatorios/men…) levam ao lugar novo.
- Tela nova 50 (Escala geral), 51 (Relatório por militar) e 52 (Horas e banco).
- Na Caixa de entrada: filtros que se combinam com contador (tipo, prazo, situação), busca por nome ou matrícula, ordenação (prazo, mais antigos, militar, tipo) e visões salvas; no Histórico, período, decisão, quem decidiu e tipo.
