# Store Rating Project (backend + frontend)

Folders:
- backend: Express + Sequelize (Postgres)
- frontend: Vite + React (minimal)

After downloading:
1. Backend:
   - cd backend
   - copy .env.example to .env and set DB credentials
   - npm install
   - Start Postgres and ensure DB exists
   - npm run seed
   - npm run dev

2. Frontend:
   - cd frontend
   - npm install
   - npm run dev

Note: For dev convenience, you can configure a proxy in Vite to forward /api to the backend.
