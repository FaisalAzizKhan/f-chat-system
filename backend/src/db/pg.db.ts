// src/databaseConnection/pg.ts

import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();
export const connectToPostgreSQL = async () => {
  try {
    await prisma.$connect();
  } catch (error: unknown | any) {
    throw new Error(
      error?.message ??
        JSON.stringify(error) ??
        'Error connecting to PostgreSQL',
    );
  }
};
