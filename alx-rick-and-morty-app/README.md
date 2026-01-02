# ALX Rick and Morty App

A Next.js application using GraphQL to fetch Rick and Morty data.

## Features
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS v4
- Apollo Client for GraphQL
- Integration with Rick and Morty GraphQL API

## Setup

1. Clone the repository

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
    ```
    bash
    npm run dev
    ```

4. Open http://localhost:3000

## Project Structure

- `/app` - Next.js App Router pages and layouts

- `/graphql` - Apollo Client setup and queries

- `/components` - Reusable React components

```text
    alx-rick-and-morty-app/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── ApolloWrapper.tsx
│   └── globals.css
├── graphql/
│   ├── apolloClient.ts
│   └── queries.ts
├── public/
├── .gitignore
├── README.md
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── package.json
├── tsconfig.json
└── node_modules/
```


## Technologies Used

- Next.js 14

- React 19

- TypeScript

- Tailwind CSS v4

- Apollo Client

- GraphQL

