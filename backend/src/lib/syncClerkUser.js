import User from "../models/user.model.js";

/**
 * Normalize a Clerk user payload (snake_case from webhooks or camelCase from Clerk SDK)
 * and upsert it into MongoDB.
 */
export async function syncClerkUserToDB(clerkUser) {
  const clerkId = clerkUser.id;
  const emailAddresses = clerkUser.emailAddresses ?? clerkUser.email_addresses ?? [];
  const primaryEmailId = clerkUser.primaryEmailAddressId ?? clerkUser.primary_email_address_id;

  const primaryEmail = emailAddresses.find((e) => e.id === primaryEmailId);
  const email =
    primaryEmail?.emailAddress ??
    primaryEmail?.email_address ??
    emailAddresses[0]?.emailAddress ??
    emailAddresses[0]?.email_address;

  if (!email) {
    throw new Error(`Clerk user ${clerkId} has no email address`);
  }

  const firstName = clerkUser.firstName ?? clerkUser.first_name;
  const lastName = clerkUser.lastName ?? clerkUser.last_name;
  const fullName =
    [firstName, lastName].filter(Boolean).join(" ") ||
    clerkUser.username ||
    email.split("@")[0];

  const profilePic = clerkUser.imageUrl ?? clerkUser.image_url ?? "";

  try {
    return await User.findOneAndUpdate(
      { clerkId },
      { clerkId, email, fullName, profilePic },
      { returnDocument: "after", upsert: true, setDefaultsOnInsert: true },
    );
  } catch (error) {
    // If an account with the same email already exists under an older clerkId, re-link it.
    if (error?.code === 11000) {
      return await User.findOneAndUpdate(
        { email },
        { clerkId, email, fullName, profilePic },
        { returnDocument: "after" },
      );
    }
    throw error;
  }
}
