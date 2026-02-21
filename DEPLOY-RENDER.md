# Como hospedar o backend no Render.com

## Passo 1: Criar conta no Render.com

1. Acesse: https://render.com
2. Clique em "Get Started for Free"
3. Faça login com GitHub, GitLab ou email

## Passo 2: Criar um repositório no GitHub

1. Acesse: https://github.com/new
2. Nome do repositório: `burgz-backend`
3. Deixe como **Público**
4. Clique em "Create repository"

## Passo 3: Fazer upload do código para o GitHub

No terminal, dentro da pasta `react-burgz/server`:

```bash
cd react-burgz/server
git init
git add .
git commit -m "Initial commit - Burgz Backend"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/burgz-backend.git
git push -u origin main
```

**IMPORTANTE:** Substitua `SEU-USUARIO` pelo seu usuário do GitHub!

## Passo 4: Criar Web Service no Render

1. No painel do Render, clique em "New +"
2. Selecione "Web Service"
3. Conecte seu repositório GitHub `burgz-backend`
4. Configure:
   - **Name**: `burgz-backend` (ou qualquer nome)
   - **Region**: Oregon (US West) - mais próximo do Brasil
   - **Branch**: `main`
   - **Root Directory**: deixe vazio
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. Clique em "Create Web Service"

## Passo 5: Aguardar o deploy

O Render vai:
- Instalar as dependências
- Iniciar o servidor
- Gerar uma URL tipo: `https://burgz-backend-xxxx.onrender.com`

Isso leva cerca de 2-3 minutos.

## Passo 6: Copiar a URL do backend

Quando o deploy terminar, copie a URL gerada (ex: `https://burgz-backend-xxxx.onrender.com`)

## Passo 7: Atualizar o frontend

Você vai precisar atualizar o arquivo `.env.production` no frontend com a nova URL do backend.

---

## ⚠️ IMPORTANTE

O plano gratuito do Render:
- ✅ Funciona perfeitamente
- ✅ Suporta HTTPS automaticamente
- ⚠️ "Dorme" após 15 minutos sem uso (primeira requisição pode demorar 30s)
- ✅ Acorda automaticamente quando recebe uma requisição

Para produção real, considere o plano pago ($7/mês) que mantém o servidor sempre ativo.
