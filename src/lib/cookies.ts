export function createAuthCookie(token: string, maxAgeSeconds = 60 * 60 * 24 * 7) {
  const secure = process.env.NODE_ENV === "production";
  const parts = [
    `token=${token}`,
    `HttpOnly`,
    `Path=/`,
    `Max-Age=${maxAgeSeconds}`,
    `SameSite=Strict`,
  ];

  if (secure) parts.push("Secure");

  return parts.join("; ");
}

export function clearAuthCookie() {
  const parts = [
    `token=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict`,
  ];
  if (process.env.NODE_ENV === "production") parts[0] = parts[0] + "; Secure";
  return parts.join("; ");
}
