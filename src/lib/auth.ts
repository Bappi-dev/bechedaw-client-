import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient("mongodb://localhost:27017/database");
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  user: {
    additionalFields: {
      role: {
        type: ["user", "seller"],
        required: true,
        defaultValue: "user",
      },
      sellerStatus: {
        type: ["active", "pending"],
        required: true,
        defaultValue: "active",
        input: false,
      },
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
              sellerStatus: role === "seller" ? "pending" : "active",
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
