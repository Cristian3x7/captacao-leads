# 📦 Componentes UI Reutilizáveis

## Visão Geral

Este projeto foi refatorado para usar uma **arquitetura modular com componentes reutilizáveis** na pasta `/components/ui`.

### Stack Tecnológico Verificado

- ✅ **TypeScript** (.tsx)
- ✅ **Tailwind CSS** v4
- ✅ **React 18** (Vite)
- ✅ **Framer Motion** (para animações)

---

## 📁 Estrutura de Componentes

```
src/components/
├── ui/
│   ├── form-input.tsx         ← Campo de formulário reutilizável
│   ├── progress-bar.tsx       ← Barra de progresso com efeitos
│   ├── button.tsx             ← Botão padrão com variantes
│   ├── error-message.tsx      ← Mensagem de erro com animação
│   ├── success-screen.tsx     ← Tela de sucesso completa
│   └── testimonials-columns.tsx (componente existente)
├── MultiStepForm.tsx          ← Orquestra os componentes UI
├── LandingPage.tsx            ← Página principal
└── (outros componentes)
```

---

## 🎨 Componentes Criados

### 1. **FormInput** (`form-input.tsx`)

Campo de entrada reutilizável com validação integrada.

**Props:**
- `label: string` - Texto do rótulo
- `placeholder: string` - Placeholder do campo
- `value: string` - Valor atual
- `onChange: (value: string) => void` - Callback de mudança
- `error?: string` - Mensagem de erro (mostra em vermelho)
- `type?: string` - Tipo do input (text, tel, email, etc)
- `number?: number` - Número para badge numerado
- `icon?: React.ReactNode` - Ícone opcional

**Exemplo de Uso:**
```tsx
<FormInput
  label="Nome completo"
  placeholder="João Silva"
  value={nome}
  onChange={setNome}
  number={1}
/>
```

---

### 2. **ProgressBar** (`progress-bar.tsx`)

Barra de progresso animada com indicador visual de etapas.

**Props:**
- `currentStep: number` - Etapa atual (1, 2, etc)
- `totalSteps: number` - Total de etapas
- `steps: Array<{ label: string }>` - Array com labels das etapas

**Exemplo de Uso:**
```tsx
<ProgressBar
  currentStep={step}
  totalSteps={2}
  steps={[{ label: 'Contato' }, { label: 'Empresa' }]}
/>
```

---

### 3. **Button** (`button.tsx`)

Botão com múltiplas variantes e efeitos de animação.

**Props:**
- `children: React.ReactNode` - Conteúdo do botão
- `onClick?: () => void` - Callback de clique
- `disabled?: boolean` - Desabilita o botão
- `loading?: boolean` - Mostra spinner
- `variant?: 'primary' | 'secondary' | 'ghost'` - Estilo
- `type?: 'button' | 'submit'` - Tipo do botão

**Variantes:**
- **primary** (laranja/dourado) - Ação principal
- **secondary** (dark) - Ações secundárias
- **ghost** (texto) - Links ou ações leves

**Exemplo de Uso:**
```tsx
<Button
  variant="primary"
  loading={isLoading}
  onClick={handleSubmit}
>
  Enviar Dados
</Button>
```

---

### 4. **ErrorMessage** (`error-message.tsx`)

Mensagem de erro animada com ícone.

**Props:**
- `message: string` - Texto da mensagem

**Exemplo de Uso:**
```tsx
{error && <ErrorMessage message={error} />}
```

---

### 5. **SuccessScreen** (`success-screen.tsx`)

Tela de sucesso completa com efeitos visuais profissionais.

**Props:**
- `leadName: string` - Nome do lead para personalizar mensagem

**Exemplo de Uso:**
```tsx
if (formSubmitted) {
  return <SuccessScreen leadName={leadName} />
}
```

---

## 🚀 Dependências Instaladas

```bash
npm install framer-motion
```

- **framer-motion** - Animações suaves e efeitos visuais

---

## 📝 Como Refatorar um Componente

### Antes (sem modularização):
```tsx
// Tudo em um único arquivo
<input className="w-full bg-[#0c0c0c]..." />
<div className="p-3 bg-red-900/20...">Erro!</div>
<button className="bg-[#e8a020]...">Enviar</button>
```

### Depois (modularizado):
```tsx
<FormInput label="Nome" value={nome} onChange={setNome} />
{error && <ErrorMessage message={error} />}
<Button variant="primary">Enviar</Button>
```

---

## ✨ Benefícios da Arquitetura

| Aspecto | Benefício |
|---------|-----------|
| **Reutilização** | Componentes usados em múltiplos lugares |
| **Manutenção** | Mudanças em um só lugar atualizam tudo |
| **Consistência** | Design uniforme em toda a aplicação |
| **Testabilidade** | Componentes isolados são fáceis de testar |
| **Escalabilidade** | Fácil adicionar novos componentes |

---

## 🎭 Animações Incluídas

Todos os componentes usam **Framer Motion** para:
- ✨ Transições suaves de entrada
- 🎯 Efeitos de hover e clique
- 📊 Animações de progresso
- ✅ Feedback visual de sucesso

---

## 📚 Próximos Passos

- [ ] Criar componentes para formulário de seleção (Select)
- [ ] Adicionar componente de Modal
- [ ] Criar hook customizado para validação
- [ ] Documentar testes unitários

---

**Última atualização:** 2026-05-22
