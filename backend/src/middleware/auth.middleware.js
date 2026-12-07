import { clerkClient, getAuth } from "@clerk/express";
import User from "../models/user.model.js";
import { syncClerkUserToDB } from "../lib/syncClerkUser.js";

export async function protectRoute(req, res, next) {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    let user = await User.findOne({ clerkId: userId });

    // Auto-sync user from Clerk if the webhook hasn't synced them into this database yet.
    if (!user) {
      const clerkUser = await clerkClient.users.getUser(userId);
      user = await syncClerkUserToDB(clerkUser);
    }

    req.user = user;

    next();
  } catch (error) {
    console.error("Error in protectRoute middleware:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}
