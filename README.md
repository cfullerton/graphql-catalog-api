# GraphQL Catalog API

A small book catalog built with Apollo Server 2 and GraphQL.js 14. The schema and resolvers live together so the API can be explored without a separate web framework.

## Run it

Use Node.js 10.13 LTS and npm 6:

```sh
npm install
npm start
```

Apollo Server starts on `http://localhost:4000/` and includes GraphQL Playground. Try this query:

```graphql
query Catalog {
  books {
    id
    title
    author
  }
}
```

The schema exposes both the complete catalog and a single `book(id: ID!)` lookup. The in-memory data keeps the example focused on schema-first API design and resolver functions.
