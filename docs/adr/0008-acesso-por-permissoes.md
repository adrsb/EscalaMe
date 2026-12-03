# 0008 - Acesso por permissões, com perfis padrão

Adrian decidiu em 03/12/2026, em comentário no PRD, que o acesso funciona por permissões, não por quatro papéis fixos. Cada ação do app (gerar escala, divulgar, aprovar permuta, corrigir cumprimento, dar visto, cadastrar militar, ver horas…) é uma permissão, e um perfil de acesso é um pacote delas. Assim ele pode atribuir a qualquer pessoa exatamente o que ela precisa, sem perder a simplicidade dos perfis no dia a dia.

## Decisão

- Há quatro perfis padrão, que cobrem a maioria dos casos: administrador geral, escalante, comandante e militar. Eles vêm prontos e não podem ser apagados.
- O administrador geral ajusta os perfis padrão da corporação. Cada unidade pode criar perfis próprios a partir de um padrão, marcando ou desmarcando permissões (ex.: auxiliar de escala, que só lança faltas e atrasos; chefe de seção, só com o expediente do seu setor).
- A pessoa recebe perfis por unidade. Também é possível conceder uma permissão avulsa a uma pessoa, com prazo opcional; no fim do prazo ela some sozinha. A delegação do papel de escalante continua como atalho para ceder o pacote inteiro por um período.
- Todo cadastrado tem o perfil militar; os outros se somam a ele.

## Travas que valem para qualquer perfil

- Ninguém concede permissão que não tem.
- Só o administrador geral cria unidades e vê mais de uma unidade (ADR 0004).
- Ninguém aprova o próprio pedido: as permutas, impedimentos, recessos e pedidos de escala extra do escalante vão para o comandante aprovar.
- Sempre existe pelo menos um administrador geral na corporação e um escalante em cada unidade.
- Toda criação ou mudança de perfil, concessão e retirada de permissão fica no histórico (ADR 0002).

## Consequências

- O banco guarda permissões, perfis, a composição de cada perfil e as concessões a pessoas, todos com vigência. As regras de acesso (RLS) checam a permissão, não o nome do perfil.
- A tela de acessos ganha a lista de perfis com as suas permissões e a concessão avulsa com prazo.
- A verificação em duas etapas passa a ser exigida de quem tem qualquer permissão de gestão, não de nomes de perfil.
