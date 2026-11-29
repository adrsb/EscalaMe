# 0001 - Stack gratuita: Next.js + Supabase + Vercel

## Contexto

O app precisa ser gratuito para uso. O design de referência é feito em React. Precisamos de banco relacional (regras de escala, horas, auditoria), login com perfis de acesso e hospedagem sem custo.

## Decisão

- **Next.js (React, TypeScript)** para a aplicação web.
- **Supabase (plano gratuito)** para Postgres, autenticação e controle de acesso por linha (RLS).
- **Vercel (plano Hobby)** para hospedagem.

## Consequências

- Custo zero enquanto couber nos limites gratuitos (Supabase: 500 MB de banco; Vercel Hobby: uso não comercial).
- O projeto gratuito do Supabase é pausado após cerca de 7 dias sem acesso; o uso diário da escala evita isso, mas um período parado exige reativar no painel.
- Postgres puro mantém a saída fácil: o banco pode migrar para um servidor da corporação sem reescrever o modelo.
