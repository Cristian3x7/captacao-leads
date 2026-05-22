# captacao-leads — Landing Page de Captura

## Descricao
Landing page profissional para captura de leads qualificados. Cliente da area de crescimento empresarial e marketing. Formulario em 2 etapas com integracao ao Supabase.

## Stack
- React + Vite + TypeScript
- Tailwind CSS v4 (via @tailwindcss/vite)
- Supabase (banco de dados)
- Lucide React (icones)

## Como rodar
```bash
cd captacao-leads
npm run dev
# Abre em http://localhost:5173
```

## Estrutura
```
src/
  components/
    LandingPage.tsx   — pagina completa com hero + form
    MultiStepForm.tsx — formulario 2 etapas com validacao
  lib/
    supabase.ts       — cliente Supabase
  App.tsx             — entrada da aplicacao
```

## Variaveis de ambiente (.env)
```
VITE_SUPABASE_URL=url_do_projeto_supabase
VITE_SUPABASE_ANON_KEY=chave_anonima_publica
```

## Fluxo do formulario
1. Etapa 1: Nome completo + Telefone (WhatsApp com mascara)
2. Etapa 2: Nome da empresa + Faturamento mensal (dropdown com faixas)
3. Submit: salva na tabela `leads` do Supabase
4. Sucesso: tela de confirmacao personalizada com nome do lead

## Tabela Supabase (leads)
```sql
create table leads (
  id uuid default gen_random_uuid() primary key,
  nome text not null,
  telefone text not null,
  empresa text not null,
  faturamento text not null,
  created_at timestamp with time zone default now()
);
```

## Faixas de faturamento
- ate_10k → Ate R$ 10.000/mes
- 10k_50k → R$ 10.000 – R$ 50.000/mes
- 50k_200k → R$ 50.000 – R$ 200.000/mes
- acima_200k → Acima de R$ 200.000/mes

## Proximos passos
- [ ] Conectar Supabase real (usar /conectar-supabase)
- [ ] Trocar nome "GrowthAI" pelo nome real do cliente
- [ ] Ajustar CTA e copy do hero
- [ ] Deploy (Netlify ou Vercel)
- [ ] Integracao WhatsApp para notificacao de novos leads
