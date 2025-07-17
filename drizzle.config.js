// /** @type { import('drizzle-kit').Config } */
// export default {
//     schema: './utils/schema.js',
//     dialect: 'postgresql',
//     dbCredentials: {
//         url: 'postgresql://neondb_owner:npg_NDsLgOA3nIS7@ep-wild-voice-adwva05m-pooler.c-2.us-east-1.aws.neon.tech/ai-interview-mocker?sslmode=require&channel_binding=require',
//     }
// };
// drizzle.config.ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./utils/schema.js", // remove extension
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_NDsLgOA3nIS7@ep-wild-voice-adwva05m-pooler.c-2.us-east-1.aws.neon.tech/ai-interview-mocker?sslmode=require&channel_binding=require"
  },
  out: "./drizzle" // optional: folder for generated SQL migrations
});
