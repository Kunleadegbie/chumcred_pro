# Chumcred Pro v3
Features:
- Client-side sessions (JWT in localStorage) + protected dashboard routes
- Course player with quiz + PDF certificate (pdf-lib)
- Pricing page with Stripe.js stubs (wire real server endpoints later)
- Admin dashboard to add courses (file-based db)

## Run
```
npm install
npm run seed
cp .env.example .env   # set JWT_SECRET; add Stripe keys when going live
npm run dev
```
Open http://localhost:3000
