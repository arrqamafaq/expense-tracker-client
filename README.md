# Expense Tracker

Web client to track incomes, expenses, transfers and loans across wallets, with monthly limits per category.
Built with Next.js, React, Tailwind CSS, React Hook Form and Zod. It needs the API from the `expense-tracker` repository.

## Setup

1. Run the API, it uses `http://localhost:5132` by default.
2. Install and start the client:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

If the API runs somewhere else, set its address in `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5132
```

## Folders

| Folder | Contains |
|---|---|
| `src/app/(auth)` | Login, signup and forgot password |
| `src/app/(user)` | Dashboard, transactions, wallets and categories |
| `src/components/ui` | Shared ui components |
| `src/components/custom` | Navigation, transaction, wallet and limit components |
| `src/core/services` | API requests |
| `src/schema` | Form validation and response types |
