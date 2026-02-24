import { v4 as uuidv4 } from 'uuid';

export const loadOrCreateSessionId = () => {
  let stored = window.localStorage.getItem('sessionId');
  if (!stored) {
    stored = uuidv4();
    window.localStorage.setItem('sessionId', stored);
  }
  return stored;
};

export const createNewSessionId = () => {
  const id = uuidv4();
  window.localStorage.setItem('sessionId', id);
  return id;
};

export const formatTimestamp = (iso) => {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return '';
  }
};

