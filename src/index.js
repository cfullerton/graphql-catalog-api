const { ApolloServer, gql } = require('apollo-server');

const books = [
  { id: '1', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann' },
  { id: '2', title: 'You Don\'t Know JS', author: 'Kyle Simpson' }
];

const typeDefs = gql`
  type Book {
    id: ID!
    title: String!
    author: String!
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
  }
`;

const resolvers = {
  Query: {
    books: () => books,
    book: (root, args) => books.find(book => book.id === args.id)
  }
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`Catalog ready at ${url}`);
});
