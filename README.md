# W-OPS — WEEGO Operations Platform

Plateforme de gestion des opérations, projets, supply chain et CRM du Groupe WEEGO.

## Compte démo Wahab

```
Email    : wahab@weego.group
Password : WopsDemo2025
```

## Écrans disponibles

| Module | URL |
|--------|-----|
| Login | `/login` |
| Dashboard Direction | `/dashboard` |
| Projets (liste + kanban) | `/dashboard/projets` |
| Fiche projet + Gantt | `/dashboard/projets/:id` |
| Pipeline CRM | `/dashboard/crm` |
| Achats & Supply | `/dashboard/supply` |
| Stocks | `/dashboard/stocks` |
| Flotte WOMA | `/dashboard/flotte` |
| Documents DMS | `/dashboard/documents` |
| Notifications | `/dashboard/notifications` |
| Utilisateurs | `/dashboard/utilisateurs` |
| Audit Log | `/dashboard/audit` |

## Déploiement Vercel (3 minutes)

### Option A — Via interface Vercel (recommandé)
1. Pousser ce repo sur GitHub
2. Aller sur [vercel.com](https://vercel.com)
3. "Add New Project" → sélectionner `wops-weego`
4. Framework: **Next.js** (auto-détecté)
5. Cliquer **Deploy**
6. Lien disponible : `wops-weego.vercel.app`

### Option B — Via CLI
```bash
npm install -g vercel
vercel
```

## Développement local

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Stack technique

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (tokens navy/gold WEEGO)
- **Recharts** (graphiques)
- **Lucide React** (icônes)
- Données mock en `/data/mock.ts` — remplacer par API en Phase 2

## Logo WEEGO

Remplacer le placeholder SVG dans :
- `app/login/page.tsx` (ligne ~40)
- `app/dashboard/layout.tsx` (ligne ~30)

Utiliser un `<Image>` Next.js avec le fichier dans `/public/logo.png`.

## Phase 2 — Backend

Connecter à une API REST ou Supabase en remplaçant les imports `@/data/mock` par des appels `fetch`.
