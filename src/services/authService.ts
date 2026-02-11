export async function verifyCredentials(email: string, password: string) {
  await new Promise((r) => setTimeout(r, 60)); // simulate DB lookup

  if (email === "demo@medipor.com" && password === "123456") {
    return { id: "user-123", email };
  }

  throw new Error("Invalid credentials");
}
