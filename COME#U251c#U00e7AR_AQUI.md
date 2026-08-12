# 🚀 COMEÇAR AQUI - Guia em 5 Minutos

Seu casamento é no dia 15? Vamos lá! ⏰

## ⚡ O que você precisa fazer:

### 1️⃣ Crie o Supabase (3 min)
```
1. Acesse https://supabase.com
2. Faça Sign Up
3. Crie novo projeto
4. Vá em SQL Editor > New Query
5. Cole TODO o código em SETUP_SUPABASE.md
6. Clique em Run
7. Vá em Storage > Create Bucket > Nome: "wedding-photos" > Marque "Public bucket"
8. Copie a URL e a Anon Key (Settings > API) para um arquivo .env.local
```

### 2️⃣ Configure o Projeto (2 min)
```bash
# Terminal:
npm install
# Crie arquivo .env.local com suas credenciais do Supabase
```

### 3️⃣ Teste Localmente (Opcional)
```bash
npm run dev
# Abra http://localhost:3000
# Digite seu nome e teste tudo
```

### 4️⃣ Deploy no Vercel (Grátis!)
```
1. Crie GitHub Account (se não tiver)
2. Faça upload dos arquivos para GitHub
3. Acesse vercel.com > Import Project > Selecione repo GitHub
4. Adicione as mesmas variáveis do .env.local
5. Clique Deploy
6. Copie a URL do Vercel
```

### 5️⃣ Gere QR Code
```
1. Copie sua URL do Vercel
2. Acesse https://www.qr-code-generator.com
3. Gere e imprima o QR code
4. Coloque nas mesas do seu casamento!
```

## ✅ Pronto! Seu site estará em:
```
https://seu-projeto.vercel.app
```

## 📁 Estrutura do Projeto

Tudo que você precisa:
```
casamento-app/
├── app/components/          ← Componentes React (não mexa!)
├── lib/supabase.ts         ← Conexão com Supabase (não mexa!)
├── .env.local              ← SUA chave (crie este arquivo!)
├── SETUP_SUPABASE.md       ← Instruções detalhadas
├── DEPLOY_VERCEL.md        ← Como fazer deploy
└── README.md               ← Documentação completa
```

## 🎨 Se quiser PERSONALIZAR:

### Mudar Cores:
- Edite `tailwind.config.ts`
- Mude os valores de cor (pink, purple, etc)

### Mudar Título/Data:
- Edite `app/page.tsx`
- Procure por "Nosso Casamento" e "15 de Agosto"

### Adicionar Novos Desafios:
- Vá em Supabase > challenges
- Clique "Insert Row"
- Preencha: title, description, points, image_preview (emoji)

## ⚠️ CHECKLIST IMPORTANTE

Antes do casamento:

- [ ] Supabase criado e testando
- [ ] Código rodando localmente (npm run dev)
- [ ] Deploy feito no Vercel
- [ ] QR Code gerado e impresso
- [ ] Testou no seu celular (abra a URL em 4G)
- [ ] Pediu para 2-3 amigos testarem
- [ ] Aumentou o bucket storage (se muitos convidados)

## 🆘 Problemas Comuns

| Problema | Solução |
|----------|---------|
| "SUPABASE_URL não definida" | Crie `.env.local` na raiz com suas chaves |
| "Erro ao fazer upload" | Verifique se bucket "wedding-photos" está PUBLIC |
| "Nenhuma foto aparece" | Faça refresh (F5) da página |
| "Ranking não atualiza" | Recarregue a página em 5 segundos |

## 📱 Testar no Celular

1. Faça deploy no Vercel
2. Abra a URL do Vercel no seu celular
3. Teste:
   - ✅ Escanear QR code
   - ✅ Postar foto
   - ✅ Ver galeria
   - ✅ Ver ranking
   - ✅ Nome salva (feche e abra novamente)

## 💡 Dicas

- Use WiFi rápida durante o casamento
- Mostre para convidados como escanear o QR
- O name é salvo no localStorage (sem login!)
- Imagens são hospedadas no Supabase (grátis até 1GB)
- Pronto! Aproveite! 💍✨

---

**Precisa de ajuda?** Leia os arquivos:
- `SETUP_SUPABASE.md` → Configuração do banco
- `DEPLOY_VERCEL.md` → Como fazer deploy
- `README.md` → Documentação completa
