
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { typeDefs, resolvers } from './graphql/schema.js';
import studentsRoutes from './rest/studentsRoutes.js';
import { connectMongo } from './db/mongo.js';
import { createMySqlPool } from './db/mysql.js';

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Health check
app.get('/health', (req, res) => res.json({ ok: true }));

// REST routes
app.use('/api/students', studentsRoutes);

// GraphQL setup
const server = new ApolloServer({ typeDefs, resolvers });
await server.start();
app.use('/graphql', expressMiddleware(server, {
  context: async () => ({})
}));

const PORT = process.env.PORT || 3000;

// DB connections
const dbKind = (process.env.DB || 'Mongo').toLowerCase();
if (dbKind === 'mongo') {
  await connectMongo();
} else if (dbKind === 'mysql') {
  await createMySqlPool();
} else {
  console.warn(`Unknown DB "${process.env.DB}", defaulting to Mongo`);
  await connectMongo();
}

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`GraphQL at      http://localhost:${PORT}/graphql`);
});
