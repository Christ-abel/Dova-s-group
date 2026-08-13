import { Pool } from 'pg';

export const dbPool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://admin:dev-password@localhost:5432/northstar',
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

dbPool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});
