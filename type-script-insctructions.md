Here’s a clean **Markdown file content** you can copy-paste:

---

```md
# Next.js + TypeScript Best Practices

This document outlines best practices, coding conventions, and architectural rules for building scalable, maintainable Next.js applications using TypeScript.

---

## 1. Project Structure

Keep a clean and scalable folder structure:

```

src/
app/ or pages/
components/
features/
hooks/
lib/
services/
types/
utils/
styles/
constants/

````

### Rules:
- Prefer **feature-based structure** for large apps (`features/`).
- Keep reusable UI in `components/`.
- Keep API logic in `services/`.
- Keep shared utilities in `utils/`.

---

## 2. TypeScript Best Practices

### Use strict typing
Enable strict mode in `tsconfig.json`:
```json
"strict": true
````

### Avoid `any`

❌ Bad:

```ts
const data: any = fetchData();
```

✔ Good:

```ts
type User = {
  id: string;
  name: string;
};

const data: User = fetchData();
```

### Prefer `type` over `interface` (or vice versa consistently)

* Use `type` for unions/intersections
* Use `interface` for extendable objects

---

## 3. Component Rules

### Keep components small and focused

A component should do **one thing only**.

### Use functional components only

```tsx
const Button = ({ label }: { label: string }) => {
  return <button>{label}</button>;
};
```

### Avoid inline logic in JSX

❌ Bad:

```tsx
return <div>{user?.name?.toUpperCase()}</div>;
```

✔ Good:

```tsx
const username = user?.name?.toUpperCase();
return <div>{username}</div>;
```

---

## 4. Next.js App Router Rules (if using `/app`)

### Use Server Components by default

Only use `"use client"` when needed.

### Separate server and client logic clearly

✔ Server Component:

```tsx
async function Page() {
  const data = await getData();
  return <div>{data.title}</div>;
}
```

✔ Client Component:

```tsx
"use client";

import { useState } from "react";
```

---

## 5. Data Fetching Rules

### Prefer server-side fetching

* Use `fetch()` in Server Components
* Use caching strategies

### Avoid unnecessary client fetching

Only use:

* `useEffect`
* React Query / SWR

when required.

---

## 6. API Layer Rules

* Centralize API calls in `services/`
* Never call APIs directly inside UI components

Example:

```ts
// services/user.service.ts
export async function getUser(id: string) {
  const res = await fetch(`/api/user/${id}`);
  return res.json();
}
```

---

## 7. State Management Rules

* Use local state first (`useState`)
* Use context only for global UI state
* Use external libs (Zustand, Redux) only for complex apps

---

## 8. Styling Rules

* Prefer Tailwind CSS (or consistent styling system)
* Avoid mixing multiple styling approaches
* Keep classnames readable (use `clsx` if needed)

---

## 9. Performance Best Practices

* Use `next/image` for images
* Use dynamic imports for heavy components:

```ts
import dynamic from "next/dynamic";

const HeavyComponent = dynamic(() => import("./HeavyComponent"));
```

* Avoid unnecessary re-renders
* Memoize expensive computations

---

## 10. Naming Conventions

* Components: `PascalCase`
* Functions: `camelCase`
* Files:

  * `user-service.ts`
  * `use-auth.ts`
  * `UserCard.tsx`

---

## 11. Error Handling

Always handle errors properly:

```ts
try {
  const data = await fetchData();
} catch (error) {
  console.error(error);
}
```

* Never ignore errors
* Use global error boundaries where needed

---

## 12. Environment Variables

* Always prefix with `NEXT_PUBLIC_` for client exposure
* Never expose secrets in client-side code

```env
NEXT_PUBLIC_API_URL=https://api.example.com
```

---

## 13. Security Rules

* Validate all user inputs
* Avoid exposing sensitive data in frontend
* Use authentication middleware when needed
* Sanitize dynamic HTML

---

## 14. Git & Code Quality

* Write meaningful commit messages:

  * `feat: add login system`
  * `fix: resolve navbar bug`
* Use ESLint + Prettier
* Run lint before every commit

---

## 15. General Principles

* Keep it simple (KISS)
* Avoid premature optimization
* Reuse code, but don’t over-abstract
* Prefer readability over clever code
* Build for scalability from the start

---

## End of Guidelines

```