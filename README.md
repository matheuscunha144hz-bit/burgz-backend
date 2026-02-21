# 🚀 Deploy do Backend no Render.com

## Passo 1: Autorizar Render no GitHub

Você está na página de autorização do GitHub. Clique em **"Authorize Render"** para permitir que o Render acesse seus repositórios.

## Passo 2: Criar repositório no GitHub

Depois de autorizar, você precisa criar um repositório novo:

1. Abra uma nova aba e acesse: https://github.com/new
2. Nome do repositório: **burgz-backend**
3. Deixe como **Público**
4. **NÃO** marque "Add a README file"
5. Clique em **"Create repository"**

## Passo 3: Fazer upload do código

Abra o terminal/prompt de comando e execute estes comandos:

```bash
cd react-burgz/server
git init
git add .
git commit -m "Backend Burgz Delivery"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/burgz-backend.git
git push -u origin main
```

**⚠️ IMPORTANTE:** Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub!

Se pedir login, use suas credenciais do GitHub.

## Passo 4: Conectar no Render

1. Volte para a aba do Render
2. Clique em **"New +"** no canto superior direito
3. Selecione **"Web Service"**
4. Procure pelo repositório **burgz-backend** na lista
5. Clique em **"Connect"**

## Passo 5: Configurar o serviço

Preencha os campos assim:

- **Name**: `burgz-backend` (ou qualquer nome que quiser)
- **Region**: `Oregon (US West)` (mais próximo do Brasil)
- **Branch**: `main`
- **Root Directory**: deixe vazio
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: `Free`

Clique em **"Create Web Service"**

## Passo 6: Aguardar deploy

O Render vai instalar as dependências e iniciar o servidor. Isso leva 2-3 minutos.

Quando terminar, você verá uma URL tipo:
```
https://burgz-backend-xxxx.onrender.com
```

**COPIE ESSA URL!** Você vai precisar dela no próximo passo.

## Passo 7: Atualizar o frontend

Depois que o backend estiver no ar, você precisa atualizar o frontend:

1. Abra o arquivo `react-burgz/.env.production`
2. Substitua a URL pelo endereço do Render:
   ```
   VITE_API_URL=https://burgz-backend-xxxx.onrender.com
   ```
3. Reconstrua o frontend:
   ```bash
   cd react-burgz
   npm run build
   ```
4. Faça upload da pasta `dist` para a Hostinger novamente

## ✅ Pronto!

Seu site agora está 100% funcional com pagamentos Pix!

---

## 📝 Notas importantes

- O plano gratuito do Render "dorme" após 15 minutos sem uso
- A primeira requisição pode demorar 30 segundos para "acordar"
- Depois disso, funciona normalmente
- Para produção real, considere o plano pago ($7/mês)
