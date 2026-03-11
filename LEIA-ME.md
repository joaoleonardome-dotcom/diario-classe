# 📚 Diário de Classe Inteligente

Assistente pedagógico com IA para gerar objetivos de aula prontos para o diário de classe.

---

## 🚀 Como publicar online (Netlify) — Passo a passo

### 1. Crie uma conta gratuita no Netlify
- Acesse [netlify.com](https://netlify.com) e crie uma conta (pode usar o Google)

### 2. Obtenha sua chave da API da Anthropic
- Acesse [console.anthropic.com](https://console.anthropic.com)
- Crie uma conta e vá em **API Keys**
- Clique em **Create Key** e copie a chave gerada (começa com `sk-ant-...`)

### 3. Suba o projeto para o GitHub
- Acesse [github.com](https://github.com) e crie uma conta gratuita
- Clique em **New repository**, nomeie como `diario-classe` e confirme
- Clique em **uploading an existing file** e envie todos os arquivos desta pasta
  (mantenha a estrutura de pastas: `public/`, `netlify/functions/`)

### 4. Importe o projeto no Netlify
- No Netlify, clique em **Add new site → Import an existing project**
- Conecte sua conta do GitHub e selecione o repositório `diario-classe`
- As configurações de build já estão prontas no arquivo `netlify.toml`
- Clique em **Deploy site**

### 5. Configure a chave da API (IMPORTANTE)
- Após o deploy, vá em **Site configuration → Environment variables**
- Clique em **Add a variable** e preencha:
  - **Key:** `ANTHROPIC_API_KEY`
  - **Value:** sua chave `sk-ant-...`
- Clique em **Save** e depois em **Trigger deploy → Deploy site**

### ✅ Pronto!
Sua ferramenta estará disponível em um link como:
`https://diario-classe.netlify.app`

Você pode compartilhar esse link com todos os colegas professores!

---

## 📁 Estrutura do projeto

```
diario-classe/
├── netlify/
│   └── functions/
│       └── gerar.js       ← Backend (chama a API da Anthropic)
├── public/
│   └── index.html         ← Frontend (interface do professor)
└── netlify.toml           ← Configuração do Netlify
```

---

## ❓ Dúvidas frequentes

**Tem custo?**
A hospedagem no Netlify é gratuita. A API da Anthropic cobra por uso, mas é muito barato para uso escolar (centavos por geração).

**Posso compartilhar o link com outros professores?**
Sim! Qualquer pessoa com o link pode usar a ferramenta direto no navegador, sem instalar nada.

**E se eu quiser mudar o nome do site?**
No Netlify, vá em **Site configuration → Site details → Change site name** e escolha o nome que quiser.
