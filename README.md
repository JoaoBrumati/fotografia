# 💍 App de Casamento - Compartilhamento de Fotos e Ranking

Um site interativo para seu casamento onde os convidados podem compartilhar fotos, completar desafios e competir no ranking!

## ✨ Funcionalidades

- 📸 **Galeria de Fotos** - Todos os convidados veem as fotos em tempo real
- 🎯 **Cata Conquistas** - Desafios temáticos que ganham pontos
- 🏆 **Ranking em Tempo Real** - Mostra quem está ganhando
- 💾 **Sem Login** - Basta colocar o nome (salva no localStorage)
- 📱 **Responsivo** - Funciona perfeito no celular
- ⚡ **Real-time Updates** - Atualizações instantâneas via Supabase

## 🚀 Setup Rápido (3 passos)

### Passo 1: Crie um Supabase (gratuito)

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Vá em **SQL Editor** e rode este script:

```sql
-- Tabela de fotos
CREATE TABLE photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL,
  caption TEXT,
  image_url TEXT NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW(),
  challenge_id UUID REFERENCES challenges(id)
);

-- Tabela de conquistas/challenges
CREATE TABLE challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  points INT DEFAULT 10,
  image_preview TEXT
);

-- Tabela de pontuação do ranking
CREATE TABLE rankings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL UNIQUE,
  total_points INT DEFAULT 0,
  last_updated TIMESTAMP DEFAULT NOW()
);

-- Insira algumas conquistas de exemplo
INSERT INTO challenges (title, description, points, image_preview) VALUES
('Foto com o Casal', 'Tire uma foto ao lado dos noivos', 50, '💑'),
('Abraço do Casal', 'Abrace os dois noivos juntos', 30, '🤗'),
('Momento Dança', 'Foto dançando', 25, '💃'),
('Brinde Especial', 'Foto durante o seu brinde', 40, '🥂'),
('Momento Romance', 'Foto de um casal convidado', 20, '💕');

-- Enable RLS
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Allow public read" ON photos FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON photos FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read challenges" ON challenges FOR SELECT USING (true);
CREATE POLICY "Allow public read rankings" ON rankings FOR SELECT USING (true);
CREATE POLICY "Allow public insert rankings" ON rankings FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update rankings" ON rankings FOR UPDATE USING (true);
```

4. Vá em **Storage** > **Create Bucket** e crie um bucket chamado `wedding-photos` (público)

5. Copie sua URL e Anon Key (em Settings > API)

### Passo 2: Clone ou baixe os arquivos

Opção A - Via Git:
```bash
git clone seu-repo-aqui
cd casamento-app
```

Opção B - Download manual:
- Baixe todos os arquivos da pasta `casamento-app`

### Passo 3: Configure e rode

1. Instale dependências:
```bash
npm install
```

2. Crie um arquivo `.env.local` e adicione suas credenciais do Supabase:
```
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_aqui
```

3. Rode localmente:
```bash
npm run dev
```

4. Acesse em `http://localhost:3000`

## 🌐 Deployar no Vercel (Grátis)

1. Faça push dos arquivos para GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Acesse [vercel.com](https://vercel.com)
3. Clique em **New Project** > selecione seu repositório
4. Em **Environment Variables**, adicione:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Clique **Deploy** 🚀

Seu site estará em `seu-projeto.vercel.app`

## 📱 Gerar QR Code

1. Após fazer deploy, copie sua URL
2. Acesse [qr-code-generator.com](https://www.qr-code-generator.com)
3. Cole a URL e gere o QR code
4. Imprima e coloque na mesa do casamento!

## 🛠️ Editar Desafios

Para adicionar novos desafios, vá em Supabase > `challenges` e insira:

| Campo | Valor |
|-------|-------|
| title | Nome do desafio |
| description | Descrição |
| points | Pontos que vale |
| image_preview | Emoji (ex: 🎂) |

## 📂 Estrutura do Projeto

```
casamento-app/
├── app/
│   ├── components/
│   │   ├── ChallengesSection.tsx
│   │   ├── GuestNameModal.tsx
│   │   ├── PhotoGallery.tsx
│   │   ├── PhotoUpload.tsx
│   │   └── Ranking.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── lib/
│   └── supabase.ts
├── .env.example
├── .env.local (seu arquivo de configuração)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🔐 Segurança

- Os dados são salvos no Supabase (banco de dados seguro)
- Nomes são salvos no localStorage do navegador
- Imagens são armazenadas no Supabase Storage
- Sem acesso de admin necessário para convidados

## 🎨 Personalizações

### Mudar Cores
Edite `tailwind.config.ts` para mudar a paleta de cores

### Mudar Data
Edite `app/page.tsx` e mude `15 de Agosto de 2024`

### Mudar Título
Edite `app/layout.tsx` para mudar o título da aba

## ❓ Troubleshooting

**Problema: Imagens não aparecem**
- Verifique se o bucket `wedding-photos` está público no Supabase

**Problema: Erros de conexão**
- Revise suas credenciais no `.env.local`
- Verifique se RLS policies foram criadas

**Problema: Upload lento**
- Comprima as imagens antes de enviar
- Use WiFi se possível

## 📞 Suporte

Para mais ajuda:
- [Docs Supabase](https://supabase.com/docs)
- [Docs Next.js](https://nextjs.org/docs)
- [Docs Vercel](https://vercel.com/docs)

---

**Feito com ❤️ para o seu casamento! Divirta-se! 💍✨**
