INSTRUÇÕES RÁPIDAS

BACKEND (API + PostgreSQL)
1. Acesse a pasta backend:
   cd backend

2. Copie o arquivo .env.example para .env e ajuste os dados do PostgreSQL se necessário.

3. Instale as dependências:
   npm install

4. Crie o banco de dados "boletim" no PostgreSQL (ou o nome que definiu no .env).

5. Rode a migração (cria tabelas e dados de exemplo):
   npm run migrate

6. Inicie o servidor:
   npm run dev
   (ou npm start)

   O backend ficará disponível em http://localhost:3001

Usuários padrão criados pela migração:
- Admin:  admin@teste.com / admin123
- Aluno:  aluno@teste.com / aluno123


FRONTEND (APP EXPO SDK 54, para Expo Go no iOS)
1. Acesse a pasta frontend:
   cd frontend

2. Instale as dependências:
   npm install

3. Se for testar no iPhone com Expo Go, o backend precisa estar acessível na mesma rede.
   - Descubra o IP da máquina onde o backend está rodando (exemplo: 192.168.0.10)
   - Ajuste a URL da API em src/services/api.ts, por exemplo:
     baseURL: 'http://192.168.0.10:3001'

4. Inicie o projeto Expo:
   npm start
   (ou npx expo start)

5. Abra o app Expo Go no iOS e leia o QR Code gerado para rodar o aplicativo.

O app permite:
- Login (admin/professor/aluno)
- Cadastro de alunos, professores e disciplinas (admin/professor conforme configuração)
- Consulta de boletim (aluno vê o próprio, admin/professor consulta por ID de aluno).
