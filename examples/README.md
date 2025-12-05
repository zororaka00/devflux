# DevPress Examples

This directory contains usage examples for the DevPress SDK.

## Running Examples

### Prerequisites

Make sure you have the dependencies installed:

```bash
npm install
```

### Build the library first

```bash
npm run build
```

### Run the examples

Using tsx (recommended):

```bash
npx tsx examples/basic-usage.ts
```

Or build the library first and run with Node.js:

```bash
npx tsc examples/basic-usage.ts
node examples/basic-usage.js
```

## Available Examples

### basic-usage.ts

Demonstrates common use cases including:

1. **Fetch Latest Articles** - Get the most recent articles
2. **Fetch Articles by Username** - Get articles from a specific user
3. **Fetch Articles by Tag** - Filter articles by tag
4. **Fetch Top Articles** - Get trending articles from a time period
5. **Fetch Article by ID** - Get a specific article
6. **Pagination** - Handle paginated results
7. **Fetch Fresh Articles** - Get recently published content
8. **Error Handling** - Proper error handling patterns

## Creating Your Own Examples

Feel free to create additional example files in this directory. Follow the pattern:

```typescript
import { DevPressClient } from '../src/index';

async function myExample() {
  const client = new DevPressClient();
  // Your code here
}

myExample();
```
