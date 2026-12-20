const VAULT_OPEN_HOUR = 0; // 00:00
const VAULT_CLOSE_HOUR = 4; // 04:00

export interface VaultState {
  isOpen: boolean;
  opensInMs: number;
  closesInMs: number;
}

export function getVaultState(now = new Date()): VaultState {
  const hour = now.getHours();
  const isOpen = hour >= VAULT_OPEN_HOUR && hour < VAULT_CLOSE_HOUR;

  if (isOpen) {
    const closeTime = new Date(now);
    closeTime.setHours(VAULT_CLOSE_HOUR, 0, 0, 0);
    return {
      isOpen: true,
      opensInMs: 0,
      closesInMs: closeTime.getTime() - now.getTime(),
    };
  }

  const openTime = new Date(now);
  if (hour >= VAULT_CLOSE_HOUR) {
    openTime.setDate(openTime.getDate() + 1);
  }
  openTime.setHours(VAULT_OPEN_HOUR, 0, 0, 0);

  return {
    isOpen: false,
    opensInMs: openTime.getTime() - now.getTime(),
    closesInMs: 0,
  };
}

export function formatVaultCountdown(ms: number): string {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
