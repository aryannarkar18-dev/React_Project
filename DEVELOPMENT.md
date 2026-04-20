# Development Workflow Guide

## Getting Started

### Initial Setup (One Time)

```bash
# Navigate to project
cd /Users/apple/Documents/All/August-24/AI/App

# Install dependencies
npm install

# Start development
npm run dev
```

---

## Daily Development Workflow

### 1. Start Dev Server

```bash
npm run dev
```

- Opens app at http://localhost:5173
- Changes auto-reload in browser
- Keep terminal open during development

### 2. Make Changes

Edit any file in `src/` folder:

- **components/** - React UI components
- **hooks/** - Custom React hooks
- **types/** - TypeScript interfaces
- **styles/** - CSS files

Changes automatically reload! ✨

### 3. Run Tests

```bash
# During development - watch mode
npm test -- --watch

# Or run all tests once
npm test

# Or with visual UI
npm run test:ui
```

### 4. Check Code Quality

```bash
npm run lint
```

---

## Common Development Tasks

### Adding a New Feature

1. **Define Types** (if needed)

   ```typescript
   // src/types/todo.ts
   export interface NewFeature {
     // ...
   }
   ```

2. **Create Component**

   ```typescript
   // src/components/NewComponent.tsx
   import { FC } from 'react';

   interface Props {
     // ...
   }

   export const NewComponent: FC<Props> = (props) => {
     return <div>Component</div>;
   };
   ```

3. **Write Tests**

   ```typescript
   // src/__tests__/NewComponent.test.tsx
   import { describe, it, expect } from 'vitest';
   import { render, screen } from '@testing-library/react';
   import { NewComponent } from '../components/NewComponent';

   describe('NewComponent', () => {
     it('should render', () => {
       render(<NewComponent />);
       expect(screen.getByText('Component')).toBeInTheDocument();
     });
   });
   ```

4. **Run Tests**

   ```bash
   npm test -- --watch
   ```

5. **Use in App**

   ```typescript
   // src/App.tsx
   import { NewComponent } from './components/NewComponent';

   export default function App() {
     return <NewComponent />;
   }
   ```

### Modifying Existing Component

1. Update component logic in `src/components/`
2. Update tests in `src/__tests__/`
3. Run tests: `npm test`
4. Check visual changes in browser (auto-reload)

### Updating Styles

Edit `src/styles/globals.css` for global styles or use inline Tailwind classes:

```typescript
<div className="p-4 bg-blue-500 text-white rounded-lg">
  Styled content
</div>
```

### Adding Tests

1. Create test file in `src/__tests__/ComponentName.test.tsx`
2. Write test cases
3. Run: `npm test -- --watch`
4. Tests pass = feature ready

---

## Testing Workflow

### Run Specific Test File

```bash
npm test -- useTodos.test.ts
```

### Watch for Changes

```bash
npm test -- --watch
```

### Debug Tests

```bash
npm test -- --inspect
```

### Coverage Report

```bash
npm run test:coverage
```

---

## Building for Production

### Create Production Build

```bash
npm run build
```

Creates optimized `dist/` folder

### Preview Production Build

```bash
npm run preview
```

Test production build locally before deployment

---

## VS Code Tips

### Extensions Recommended

- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin
- Prettier - Code formatter

### Settings

Open `.vscode/settings.json` for project-specific settings

### Keyboard Shortcuts

- `Cmd+Shift+D` - Debug
- `Cmd+K Cmd+X` - Cut whitespace
- `Option+Shift+F` - Format document

---

## Git Workflow

### Before Committing

```bash
# Run tests
npm test

# Check linting
npm run lint

# Build to ensure no errors
npm run build
```

### Typical Git Flow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Create Pull Request
```

---

## Debugging

### Browser DevTools

1. Open Chrome DevTools (F12)
2. React DevTools extension helps debug components
3. Check Console for error messages

### Console Logging

```typescript
console.log("value:", value);
console.error("Error message");
console.table(arrayOfObjects);
```

### Debug Mode

```bash
npm test -- --inspect
node --inspect-brk node_modules/vitest/vitest.mjs
```

---

## Performance Tips

1. **Use React DevTools** - Check component renders
2. **Use Profiler** - Identify slow components
3. **Lazy Load** - Lazy load heavy components
4. **Memoize** - Use React.memo for expensive components

---

## Troubleshooting

### Port 5173 Already in Use

Vite will auto-use next available port (5174, 5175, etc.)

### Dependencies Missing

```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

```bash
# Clear cache and rebuild
rm -rf dist .vite
npm run build
```

### Tests Failing

```bash
# Clear test cache
npm test -- --clearCache
npm test
```

---

## Project Structure Review

```
src/
├── components/      # UI Components
├── hooks/          # Custom Hooks (logic)
├── types/          # TypeScript Types
├── styles/         # CSS/Styling
├── __tests__/      # Test Files
├── App.tsx         # Main Component
└── main.tsx        # Entry Point
```

**Rule**: Component + Hook = Feature

---

## Code Style Guidelines

### Components

```typescript
// Use functional components with TypeScript
export const Component: FC<Props> = ({ prop }) => {
  return <div>{prop}</div>;
};
```

### Hooks

```typescript
// Use custom hooks for logic
export const useCustomLogic = () => {
  const [state, setState] = useState(null);

  const action = useCallback(() => {
    // Logic here
  }, []);

  return { state, action };
};
```

### Styling

```typescript
// Use Tailwind CSS classes
<div className="p-4 bg-white rounded-lg shadow">
  Content
</div>
```

---

## Commit Message Examples

```
✨ feat: Add filter functionality
🐛 fix: Fix localStorage sync issue
📝 docs: Update README
♻️  refactor: Extract component logic to hook
🧪 test: Add tests for TodoFilter
🎨 style: Update button styling
```

---

## Before You Deploy

Checklist:

- [ ] All tests pass: `npm test`
- [ ] Linting passes: `npm run lint`
- [ ] Build succeeds: `npm run build`
- [ ] No console errors
- [ ] Tested on multiple browsers
- [ ] localStorage works correctly
- [ ] Responsive on mobile

---

## Resources

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vitest Docs](https://vitest.dev/)
- [Vite Docs](https://vitejs.dev/)

---

## Quick Command Reference

| Command               | Purpose                  |
| --------------------- | ------------------------ |
| `npm run dev`         | Start dev server         |
| `npm test`            | Run all tests            |
| `npm test -- --watch` | Tests in watch mode      |
| `npm run build`       | Create production build  |
| `npm run preview`     | Preview production build |
| `npm run lint`        | Check code quality       |

---

Happy coding! 🎉
