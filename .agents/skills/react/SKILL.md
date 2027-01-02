---
name: react
description: "Use these React guidelines when editing or reviewing `.tsx` files, i.e. TypeScript React components."
license: MIT
user-invocable: false
metadata:
  author: quisi.do
---
- Avoid class components. Prefer function components with hooks.
- Destructure props in the function signature.
- Keep components small and focused. Prefer <200 lines of code per file and <4 responsibilities.
- Use `ReactElement` as the return type for components that return JSX.
- Type props explicitly; avoid `React.FC`. Prefer:

  ```tsx
  import { type ReactElement, type ReactNode } from 'react';

  interface Props {
    readonly children: ReactNode;
  }

  export default function Component({ children }: Props): ReactElement {
    // ...
  }
  ```

## Constraints

Avoid `setState`/`useState` updates based on stale closures. Prefer functional updates when derived from previous state.

```ts
// Avoid:
setCount(oldCount + 1)

// Prefer:
setCount((oldCount: number): number => oldCount + 1)
```
