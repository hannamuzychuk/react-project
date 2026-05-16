# Beauty Product Finder (React + TypeScript)

A cosmetic product search application using an external API.  
This project was prepared as an RS School assignment focused on React hooks, routing, and testing.

## Tech Stack

- React 19 + TypeScript
- Vite
- Vitest
- React Testing Library
- `@testing-library/jest-dom`
- Husky (pre-push hook)

## Run the project

```bash
npm install
npm run dev
```

## Available scripts

```bash
npm run dev           # start the app in development mode
npm run build         # create production build
npm run preview       # preview production build
npm run lint          # lint
npm run test          # run tests
npm run test:watch    # run tests in watch mode
npm run test:coverage # run tests with coverage report
```

## Tests

The tests follow a behavior-focused approach: they verify what users see and do, not implementation details.

Covered areas:

- component rendering and conditional UI
- user interactions (typing, clicking)
- API success and error scenarios
- localStorage behavior (read/write/overwrite)
- Error Boundary behavior (fallback UI + error logging)

### Test structure

- component tests: `src/**/*.test.tsx`
- API tests: `src/api/itemsApi.test.ts`
- test setup: `src/test/setupTests.ts`
- shared helpers:
  - `src/test/mocks.ts`
  - `src/test/testUtils.ts`

## Coverage

Coverage configuration is defined in `vite.config.ts`.

Global coverage thresholds:

- statements: 80%
- branches: 50%
- functions: 50%
- lines: 50%

Current result (after `npm run test:coverage`):

- statements: 100%
- branches: 97.14%
- functions: 100%
- lines: 100%

## Husky

The pre-push hook runs tests before pushing changes:

- `.husky/pre-push` -> `npm run test`

## Assignment assumptions

- UI components are functional; only `ErrorBoundary` remains a class component,
- tests should remain stable after future refactoring,
- all external API calls are mocked.
