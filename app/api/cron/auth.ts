import { createHash, timingSafeEqual } from "node:crypto";

export function isCronAuthorized(request: Request, secret: string) {
  const token = /^Bearer\s+(.+)$/i.exec(request.headers.get("authorization") ?? "")?.[1];
  if (!token) return false;

  const expectedHash = createHash("sha256").update(secret).digest();
  const receivedHash = createHash("sha256").update(token).digest();
  return timingSafeEqual(expectedHash, receivedHash);
}
