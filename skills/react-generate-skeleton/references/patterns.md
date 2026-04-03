# Common Patterns

## Pattern 1: Basic Loading State

```tsx
import { Skeleton } from 'react-generate-skeleton'

function UserProfile() {
  const { data, isLoading } = useQuery('/api/user')

  return (
    <Skeleton name="user-profile" loading={isLoading} color="#e0e0e0" animate>
      {data && <ProfileCard user={data} />}
    </Skeleton>
  )
}
```

## Pattern 2: Multiple Skeletons on One Page

Each skeleton needs a unique `name`. Run the CLI once to capture all of them.

```tsx
function DashboardPage() {
  return (
    <div>
      <Skeleton name="dashboard-header" loading={headerLoading}>
        <DashboardHeader />
      </Skeleton>

      <Skeleton name="dashboard-stats" loading={statsLoading}>
        <StatsGrid />
      </Skeleton>

      <Skeleton name="dashboard-chart" loading={chartLoading}>
        <RevenueChart />
      </Skeleton>
    </div>
  )
}
```

## Pattern 3: List of Cards

Wrap the entire list, not individual items — the skeleton captures the full list layout.

```tsx
function ProductList() {
  const { data, isLoading } = useFetch('/api/products')

  return (
    <Skeleton name="product-list" loading={isLoading}>
      <div className="grid grid-cols-3 gap-4">
        {data?.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </Skeleton>
  )
}
```

## Pattern 4: Dark Mode Skeleton

```tsx
<Skeleton
  name="article-card"
  loading={isLoading}
  color="#2a2a2a"    // dark background bone color
  animate={true}
>
  <ArticleCard />
</Skeleton>
```

## Pattern 5: Disable Animation

For cases where motion is reduced or the design calls for a static placeholder:

```tsx
<Skeleton name="sidebar" loading={isLoading} animate={false}>
  <Sidebar />
</Skeleton>
```

## Pattern 6: Custom Breakpoints

Capture at specific breakpoints that match your app's responsive design:

```bash
# Match Tailwind breakpoints: sm=640, md=768, lg=1024, xl=1280
npx react-generate-skeleton build --breakpoints 640,768,1024,1280
```

## Pattern 7: Custom Output Directory

```bash
npx react-generate-skeleton build --out ./src/generated/bones
```

Then update the registry import to match:

```ts
// app/layout.tsx
import './src/generated/bones/registry'
```

## Workflow for Updating Skeletons

When your component layout changes:

```bash
# 1. Start dev server
npm run dev

# 2. Re-run CLI to regenerate bones
npx react-generate-skeleton build http://localhost:3000

# 3. Commit the updated bones files
git add ./bones
git commit -m "update skeleton bones for <component>"
```

## Next.js App Router Setup

```tsx
// app/layout.tsx
import './bones/registry'   // import registry at root

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
```

```tsx
// app/blog/page.tsx
'use client'
import { Skeleton } from 'react-generate-skeleton'

export default function BlogPage() {
  const { data, isLoading } = useFetch('/api/posts')
  return (
    <Skeleton name="blog-list" loading={isLoading}>
      {data && <BlogList posts={data} />}
    </Skeleton>
  )
}
```
