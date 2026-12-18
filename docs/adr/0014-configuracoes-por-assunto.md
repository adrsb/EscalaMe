# 0014 · Configurações por assunto, com a camada da corporação dentro de cada aba

Data: 2026-12-11 · Status: substituída pela ADR 0017 (Configurações em 7 páginas) · antes: aceita (Adrian: "analise todas as configurações. reavalie e implante a melhor separação possível"; respostas recomendadas)

## Contexto
A aba Corporação juntava assuntos diferentes (calendário, catálogos do militar, acesso, privacidade, documento) só porque quem configura é o administrador geral. Adrian quer cada assunto num lugar só.

## Decisão
- Configurações separa por **assunto**, nunca por quem configura. São 15 abas em 4 grupos no submenu da barra lateral:
  - **Estrutura:** Organização (só cadastros: órgãos, unidades, subunidades e seções, setores, guarnições, tipos de setor; a visão gerencial fica na área Organização, ADR 0015), Militares (postos e graduações, quadros, antiguidade, funções e metas, qualificações, tipos de afastamento), Viaturas (frota, tipos de viatura, prefixo).
  - **Escala:** Ciclos e regime (divisão do mês, regime, plantão, distribuição, prazos do ciclo com a linha do tempo), Jornada e horas (faixa, regras de jornada, banco de horas e sobreaviso), Gerador (o que vale primeiro, rodízios), Quarto de horas, Calendário (feriados, datas da corporação, recesso, operações), Expediente, Pedidos (preferências, impedimentos, permutas, escolha do recesso, motivos).
  - **Comunicação:** Documentos (modelo oficial, visto, número do serviço), Avisos (canais, mensagem do plantão e o seu modelo, silêncio).
  - **Sistema:** Acesso e segurança (perfis, quem tem, duas etapas, sessão, modo urgência, delegação, permissões avulsas), Dados e privacidade (guarda de atestados, sem CID, exportação pseudonimizada, indicadores), Implantação (pronto para usar, modelo, módulos, treino).
- Cada aba tem duas camadas. O administrador geral define o padrão da corporação e marca livre ou travado no próprio ajuste. O escalante vê o padrão: o que está travado aparece com cadeado e o valor da corporação; o que ele mudou aparece como "alterado na unidade", com o padrão ao lado. Blocos só da corporação (catálogos, antiguidade, modelo do documento, segurança, privacidade) têm a etiqueta "Corporação" e ficam só para leitura para o escalante, que pode pedir inclusão.
- Os prazos ficam no assunto de cada um; a linha do tempo de todos os prazos do ciclo fica em Ciclos e regime.
- Não existe mais a aba Corporação. Endereços antigos (#corporacao, #unidade, #escala) levam à aba nova.

## Atualização
A lista de abas foi substituída pela ADR 0016 (Configurações só com regras e listas de opções; cadastros na área do assunto).

## Consequências
Substitui a lista de abas da ADR 0011 e a aba Corporação da ADR 0013 (as decisões de conteúdo da 0013 continuam). A prévia tem "Ver como: Escalante | Administrador geral" para mostrar as duas camadas.
