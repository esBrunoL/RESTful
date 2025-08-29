
import { getStudents, addStudent } from '../dao/students.js';
import { gql } from 'graphql-tag';

export const typeDefs = gql`
  type Student { id: ID!, name: String!, program: String! }
  type Query { students(program: String): [Student!]! }
  type Mutation { addStudent(name: String!, program: String!): Student! }
`;

export const resolvers = {
  Query: {
    students: async (_, { program }) => {
      const filter = {};
      if (program) filter.program = program;
      return getStudents(filter);
    },
  },
  Mutation: {
    addStudent: async (_, { name, program }) => addStudent({ name, program })
  }
};
