let expired = false;

export function markSessionExpired(): void {
  expired = true;
}

export function clearSessionExpired(): void {
  expired = false;
}

export function isSessionExpired(): boolean {
  return expired;
}
