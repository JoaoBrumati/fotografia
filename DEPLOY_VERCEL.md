# 🚀 Deploy Vercel - Guia Rápido

Seu site estará **ao vivo em minutos**!

## Passo 1: Preparar GitHub

1. Crie um repositório no [GitHub](https://github.com/new)
   - Nome: `casamento-app`
   - Público (deixar marcado)

2. No seu computador, no terminal:

```bash
# Dentro da pasta casamento-app
git init
git add .
git commit -m "Initial commit - Wedding App"
git branch -M main
git remote add origin https://github.com/seu-usuario/casamento-app.git
git push -u origin main
```

## Passo 2: Deploy no Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em **Sign Up** (ou faça login se já tem conta)
3. Clique em **Import Project**
4. Selecione **Import Git Repository**
5. Cole: `https://github.com/seu-usuario/casamento-app.git`
6. Clique **Import**

## Passo 3: Configurar Variáveis

1. Na página do projeto, clique em **Environment Variables**
2. Adicione:

```
NEXT_PUBLIC_SUPABASE_URL = https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGc...sua-chave-completa
```

3. Clique **Deploy**

## Resultado

Seu site estará em: `https://seu-projeto.vercel.app` 🎉

**Qualquer atualização que você fizer no GitHub será automaticamente deployada!**

## 🎯 Gerar QR Code

1. Copie sua URL do Vercel
2. Acesse: https://www.qr-code-generator.com
3. Cole a URL
4. Gere e imprima o QR code
5. Coloque nas mesas! 📱

## ✏️ Fazer Alterações Depois

Se quiser mudar algo:

```bash
# Faça a alteração no código
# Depois:
git add .
git commit -m "Alterei a descrição"
git push

# Vercel faz deploy automaticamente!
```

## 📊 Monitorar

- Dashboard do Vercel mostra: Análises, Logs, Performance
- Supabase Dashboard mostra: Database, Storage, Bandwidth

---

**Tudo pronto? Aproveite o casamento! 💍✨**
