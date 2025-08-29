
import 'dotenv/config';
import { connectMongo } from '../db/mongo.js';
import { Student } from '../models/student.mongo.js';

await connectMongo();
await Student.deleteMany({});
await Student.insertMany([
  { name: 'Alice', program: 'Web Dev' },
  { name: 'Bob', program: 'AI' },
  { name: 'Charlie', program: 'Cybersecurity' }
]);
console.log('Seeded MongoDB with students');
process.exit(0);
