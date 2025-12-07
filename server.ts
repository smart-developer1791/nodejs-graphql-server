import http from 'http';
import { graphql, buildSchema } from 'graphql';

// ---------------------------
// GraphQL Schema Definition
// Using SDL (Schema Definition Language)
// ---------------------------
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Message {
    message: String!
    timestamp: String!
  }

  type Query {
    hello: String!
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    sendMessage(message: String!): Message!
  }
`);

// ---------------------------
// In-memory sample database
// ---------------------------
const USERS = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
  { id: '3', name: 'Carol', email: 'carol@example.com' },
];

// ---------------------------
// Root resolvers for queries and mutations
// These functions are executed when fields are requested
// ---------------------------
const root = {
  hello: () => 'Hello from GraphQL!',
  users: () => USERS,
  user: ({ id }: { id: string }) => USERS.find(u => u.id === id),
  sendMessage: ({ message }: { message: string }) => ({
    message,
    timestamp: new Date().toISOString(),
  }),
};

// ---------------------------
// Embedded GraphiQL UI (served at `/`)
// Provides an in-browser IDE for GraphQL queries
// ---------------------------
const graphiqlHTML = `
<!DOCTYPE html>
<html>
  <head>
    <title>Node.js GraphQL Server</title>
    <link href="https://unpkg.com/graphiql@2.2.0/graphiql.min.css" rel="stylesheet" />
  </head>
  <body style="margin:0; height:100vh;">
    <div id="graphiql" style="height:100vh;"></div>

    <script src="https://unpkg.com/react@18.2.0/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18.2.0/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/graphiql@2.2.0/graphiql.min.js"></script>

    <script>
      // GraphQL fetcher used by the GraphiQL interface
      const graphQLFetcher = graphQLParams =>
        fetch('/graphql', {
          method: 'post',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(graphQLParams),
        }).then(response => response.json());

      // Render GraphiQL UI
      ReactDOM.render(
        React.createElement(GraphiQL, { fetcher: graphQLFetcher }),
        document.getElementById('graphiql')
      );
    </script>
  </body>
</html>
`;

// ---------------------------
// Minimal HTTP server
// - GET  /       → Serve GraphiQL UI
// - POST /graphql → Execute GraphQL queries
// ---------------------------
const server = http.createServer((req, res) => {
  // Serve GraphiQL UI
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(graphiqlHTML);

  // Handle GraphQL POST requests
  } else if (req.method === 'POST' && req.url === '/graphql') {
    let body = '';

    req.on('data', chunk => (body += chunk.toString()));

    req.on('end', async () => {
      try {
        const { query, variables } = JSON.parse(body);

        // Execute GraphQL query
        const result = await graphql({
          schema,
          source: query,
          rootValue: root,
          variableValues: variables,
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: String(err) }));
      }
    });

  } else {
    // Fallback for unknown routes
    res.writeHead(404);
    res.end();
  }
});

// ---------------------------
// Start server
// ---------------------------
server.listen(8080, () => {
  console.log('🚀 Server running at http://localhost:8080/');
});
