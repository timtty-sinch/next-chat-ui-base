const SESSION_KEY = 'chat_session_id';

// Simple UUID v4 implementation (no external dependency needed)
const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// Generate session ID once per page load
let currentSessionId: string | null = null;

export const getSessionId = (): string => {
  // Generate new UUID on first call (resets on page reload)
  if (!currentSessionId) {
    currentSessionId = generateUUID();
    localStorage.setItem(SESSION_KEY, currentSessionId);
  }

  return currentSessionId;
};

export const clearSession = (): void => {
  localStorage.removeItem(SESSION_KEY);
};
