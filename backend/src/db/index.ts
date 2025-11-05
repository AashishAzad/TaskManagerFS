import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

const pool = new Pool({
  connectionString: "postgresql://ashkmtmapp:tm123@db:5432/tmdb",
});

export const db = drizzle(pool);