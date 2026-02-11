export async function generateSession(userId: string) {
  await new Promise((r) => setTimeout(r, 40)); // simulate session creation
  return { token: `session-${userId}-${Date.now()}` };
}
