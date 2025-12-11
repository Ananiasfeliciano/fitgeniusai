# Deploy no Netlify (Opção B — via Git)

## Pré-requisitos
- Conta no GitHub e Netlify.
- Repositório GitHub com este projeto.

## Passos
1. Inicialize Git localmente:
   ```powershell
   cd "c:\Users\bckmi\OneDrive\Desktop\fitgenius-ai---personal-trainer\fitgenius-ai---personal-trainer (1)"
   git init
   git add .
   git commit -m "init: projeto FitGenius AI"
   ```
2. Crie um repositório no GitHub e adicione como remoto:
   ```powershell
   git remote add origin https://github.com/<seu-usuario>/<seu-repo>.git
   git branch -M main
   git push -u origin main
   ```
3. No Netlify, clique em "Add new site" → "Import from Git".
4. Selecione GitHub e o repositório.
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - `netlify.toml` já está neste repo.
6. Variáveis de ambiente (Site settings → Build & deploy → Environment):
   - Crie `GEMINI_API_KEY` e cole sua chave.
   - Não é necessário `API_KEY`, pois o `vite.config.ts` mapeia `GEMINI_API_KEY` para `process.env.API_KEY`.
7. Deploy: Netlify executará o build automaticamente a cada push no `main`.

## Testes pós-deploy
- Acesse a URL gerada pelo Netlify.
- Valide rotas e geração de treino.
- Se precisar rotas de API serverless, utilize `/.netlify/functions` e ajuste `netlify.toml`.
