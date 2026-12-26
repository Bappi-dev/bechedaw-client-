import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(
  process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/database"
);
await client.connect();
const db = client.db('bechedaw');

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
    transaction: false,
  }),
  user: {
    additionalFields: {
      role: {
        type: ["admin", "user", "seller"],
        required: true,
        defaultValue: "user",
      },
      sellerStatus: {
        type: ["pending", "approved", "rejected"],
        required: true,
        defaultValue: "approved",
        input: false,
      },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const role = user.role === "seller" ? "seller" : "user"

          return {
            data: {
              ...user,
              role,
              sellerStatus: role === "seller" ? "pending" : "approved",
            },
          }
        },
      },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
});
