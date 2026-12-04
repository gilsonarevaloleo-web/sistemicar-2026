/**
 * Sesión real = cuenta de Firebase con email y no anónima.
 * El usuario anónimo de Firebase y el MOCK_USER (sin `isAnonymous`) no cuentan.
 */
export function isRealSessionUser(
  user: { isAnonymous?: boolean; email?: string | null } | null | undefined,
): boolean {
  return !!user && user.isAnonymous === false && !!user.email;
}
