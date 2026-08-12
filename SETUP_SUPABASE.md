# 🔧 Guia Detalhado - Configuração Supabase

Siga este guia passo a passo para configurar o Supabase corretamente.

## 1. Criar Conta e Projeto

1. Acesse [supabase.com](https://supabase.com)
2. Clique em **Sign Up** (ou **Start Your Project**) 
3. Use seu email ou GitHub para criar conta
4. Crie um novo projeto:
   - **Name**: `casamento-app` (ou o nome que quiser)
   - **Database Password**: Guarde bem! Você vai precisar
   - **Region**: Escolha a mais próxima (ex: `sa-east-1` para São Paulo)
5. Aguarde o projeto ser criado (~2 min)

## 2. Configurar Banco de Dados

### 2.1 Criar Tabelas

1. Na dashboard, clique em **SQL Editor** (lado esquerdo)
2. Clique em **New Query**
3. Cole TODO o código abaixo:

```sql
-- Tabela de fotos
CREATE TABLE IF NOT EXISTS photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL,
  caption TEXT,
  image_url TEXT NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW(),
  challenge_id UUID REFERENCES challenges(id)
);

-- Tabela de conquistas/challenges
CREATE TABLE IF NOT EXISTS challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  points INT DEFAULT 10,
  image_preview TEXT
);

-- Tabela de pontuação do ranking
CREATE TABLE IF NOT EXISTS rankings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL UNIQUE,
  total_points INT DEFAULT 0,
  last_updated TIMESTAMP DEFAULT NOW()
);

-- Inserir desafios padrão
INSERT INTO challenges (title, description, points, image_preview) VALUES
('Foto com o Casal', 'Tire uma foto ao lado dos noivos', 50, '💑'),
('Abraço do Casal', 'Abrace os dois noivos juntos', 30, '🤗'),
('Momento Dança', 'Foto dançando na pista', 25, '💃'),
('Brinde Especial', 'Foto durante o seu brinde', 40, '🥂'),
('Momento Romance', 'Foto de um casal convidado se beijando', 20, '💕'),
('A Noiva', 'Selfie com a noiva', 35, '👰'),
('O Noivo', 'Selfie com o noivo', 35, '🤵'),
('Gravata Maluca', 'Foto com algo maluco na gravata do noivo', 15, '🎭'),
('Buquê', 'Foto pegando o buquê', 45, '💐');

-- Enable Row Level Security
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;

-- Criar policies (Segurança)
CREATE POLICY "photos_select" ON photos FOR SELECT USING (true);
CREATE POLICY "photos_insert" ON photos FOR INSERT WITH CHECK (true);

CREATE POLICY "challenges_select" ON challenges FOR SELECT USING (true);

CREATE POLICY "rankings_select" ON rankings FOR SELECT USING (true);
CREATE POLICY "rankings_insert" ON rankings FOR INSERT WITH CHECK (true);
CREATE POLICY "rankings_update" ON rankings FOR UPDATE USING (true);
```

4. Clique em **Run** (botão azul)
5. Se tudo correr bem, verá "SUCCESS" 🎉

### 2.2 Verificar Tabelas

1. Na sidebar esquerda, clique em **Table Editor**
2. Você deve ver 3 tabelas:
   - ✅ `photos`
   - ✅ `challenges`
   - ✅ `rankings`

Se vir as 3 tabelas e os desafios preenchidos, está tudo certo!

## 3. Configurar Storage (Banco de Imagens)

1. Na sidebar, clique em **Storage**
2. Clique em **Create a new bucket**
3. Preencha:
   - **Name**: `wedding-photos`
   - **Public bucket**: ✅ MARQUE ISSO (importante!)
4. Clique **Create bucket**

Pronto! Agora as imagens podem ser armazenadas.

## 4. Pegar Credenciais

1. Clique em **Settings** (lado esquerdo inferior)
2. Clique em **API**
3. Copie:
   - **Project URL** → Será seu `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → Será seu `NEXT_PUBLIC_SUPABASE_ANON_KEY`

4. Crie um arquivo `.env.local` na raiz do projeto:

```
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...sua_chave_completa
```

## 5. Testar Conexão

1. Rode o projeto:
```bash
npm run dev
```

2. Abra `http://localhost:3000`
3. Digite seu nome e tente:
   - Postar uma foto ✅
   - Ver na galeria ✅
   - Completar um desafio ✅
   - Ver no ranking ✅

Se tudo funcionar, você está pronto! 🎉

## ⚠️ Troubleshooting

### "Erro: SUPABASE_URL não está definida"
- Verifique se `.env.local` está na **raiz** do projeto (mesma pasta que `package.json`)
- Reinicie o servidor (`Ctrl+C` e `npm run dev` novamente)

### "Erro ao fazer upload de imagem"
- Verifique se o bucket `wedding-photos` está público
- Vá em Storage > wedding-photos > Configurações > Public bucket: ON

### "Ranking não atualiza"
- Supabase atualiza a cada 5 segundos
- Verifique se a policy de UPDATE está correta

### "Nenhuma foto aparece"
- Tente fazer refresh da página (F5)
- Verifique se a foto foi realmente enviada no Storage

## 📞 Suporte Supabase

Se tiver problemas:
- [Status do Supabase](https://status.supabase.com)
- [Discord Community](https://discord.supabase.com)
- [Docs](https://supabase.com/docs)
