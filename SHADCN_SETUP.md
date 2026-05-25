# shadcn/ui + Tailwind CSS Setup

This Electron project is now configured with **shadcn/ui** and **Tailwind CSS**.

## What's Included

### Dependencies Installed
- `tailwindcss` - Utility-first CSS framework
- `postcss` & `autoprefixer` - CSS processing
- `tailwindcss-animate` - Animation utilities
- `class-variance-authority` - CVA for component variants
- `clsx` & `tailwind-merge` - Class name utilities
- `lucide-react` - Icon library
- `@radix-ui/react-slot` - Radix UI primitives

### Configuration Files
- `tailwind.config.js` - Tailwind configuration with shadcn/ui theme
- `postcss.config.js` - PostCSS configuration
- `components.json` - shadcn/ui configuration
- Updated `electron.vite.config.ts` with `@` alias
- Updated `tsconfig.web.json` with path aliases

### Project Structure
```
src/renderer/src/
├── components/
│   └── ui/           # shadcn/ui components go here
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts      # Utility functions (cn helper)
└── assets/
    └── main.css      # Updated with Tailwind directives
```

## Usage

### Using Existing Components
Import components from `@/components/ui`:

\`\`\`tsx
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello World</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  )
}
\`\`\`

### Adding New shadcn/ui Components
Use the shadcn CLI to add components:

\`\`\`bash
npx shadcn@latest add [component-name]
\`\`\`

Examples:
\`\`\`bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add input
npx shadcn@latest add form
npx shadcn@latest add toast
\`\`\`

View all available components: https://ui.shadcn.com/docs/components

### Using Tailwind CSS
Use Tailwind utility classes directly in your components:

\`\`\`tsx
<div className="flex items-center gap-16px p-24px bg-background text-foreground">
  <h1 className="text-[24px] font-bold">Title</h1>
  <p className="text-[14px] text-muted-foreground">Description</p>
</div>
\`\`\`

### Dark Mode
The project is configured with class-based dark mode. Add the `dark` class to enable:

\`\`\`tsx
// Add dark class to root element
document.documentElement.classList.add('dark')

// Remove dark class for light mode
document.documentElement.classList.remove('dark')
\`\`\`

### Path Aliases
Two aliases are configured:
- `@/*` → `src/renderer/src/*` (shadcn/ui convention)
- `@renderer/*` → `src/renderer/src/*` (electron-vite convention)

\`\`\`tsx
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
\`\`\`

## Development

Start the dev server:
\`\`\`bash
npm run dev
\`\`\`

Build the app:
\`\`\`bash
npm run build
\`\`\`

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [Radix UI](https://www.radix-ui.com)
