
# REST & GraphQL Teaching Starter

A single Node.js project that exposes **REST** and **GraphQL** over the same data model (Students).

- REST: `GET /api/students`, `POST /api/students`
- GraphQL: single endpoint at `/graphql` with `Query.students` and `Mutation.addStudent`
- Default DB: **MongoDB (Mongoose)**. Optional: **MySQL** via `mysql2`.

## Prerequisites
- Node.js 18+
- VS Code
- MongoDB (local) or XAMPP/MySQL
- (Optional) Postman or VS Code **REST Client** extension

## Quick Start (MongoDB)
```bash
cp .env.example .env           # adjust if needed
npm install
npm run seed                   # seeds a few students into MongoDB
npm run start                  # starts server on http://localhost:3000
```
Test REST:
```bash
curl http://localhost:3000/api/students
curl -X POST http://localhost:3000/api/students   -H 'Content-Type: application/json'   -d '{"name":"Charlie","program":"Cybersecurity"}'
```
Test GraphQL in browser Playground:
- Open http://localhost:3000/graphql
- Run:
```graphql
query { students { id name program } }
mutation { addStudent(name:"Dana", program:"AI") { id name program } }
```

## Switch to MySQL (optional)
1. Ensure MySQL is running (XAMPP). Create database and table:
```sql
CREATE DATABASE IF NOT EXISTS college;
USE college;
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  program VARCHAR(100) NOT NULL
);
```
2. Edit `.env`:
```
DB=MySQL
MYSQL_USER=your_user
MYSQL_PASSWORD=your_password
```
3. Start as usual: `npm start`

> Note: Seed script currently targets MongoDB. For MySQL, insert sample rows using the SQL above.

## Project Structure
```
rest-graphql-starter/
  src/
    index.js               # Express app + Apollo Server
    rest/studentsRoutes.js # REST endpoints
    graphql/schema.js      # GraphQL typedefs & resolvers
    db/mongo.js            # Mongoose connection + model wiring
    db/mysql.js            # MySQL pool
    models/student.mongo.js# Mongoose schema
    dao/students.js        # Data access (switches by DB)
    seed/seed.js           # Seed data (MongoDB)
  requests.http            # One-click tests in VS Code REST Client
  postman_collection.json  # Postman collection
```

## Classroom Exercises (mapped to slides)
See slides in `REST_vs_GraphQL_Workshop_Stephen_Perelgut.pptx`.

- **Ex1 (REST hello)**: run server, `GET /api/students`, then `POST /api/students`.
- **Ex2 (Filtering)**: add `?program=AI` to REST & GraphQL queries.
- **Ex3 (GraphQL mutation)**: add student via mutation.
- **Ex4 (Compare)**: measure payloads using REST vs GraphQL (use only needed fields in GraphQL).

## Troubleshooting
- If `/graphql` does not open, check port conflicts and `.env` values.
- MongoDB connection fails? Ensure `mongod` is running and `MONGO_URI` uses `127.0.0.1`.
- MySQL auth errors? Verify XAMPP credentials and that the `college` DB/table exist.
