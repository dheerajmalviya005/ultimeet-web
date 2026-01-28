
export const STORAGE_KEYS = {
  USER_ID: "ULTIMEET_USER_ID",
};

export const saveUserId = (userId) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.USER_ID, userId);
};

export const getUserId = () => {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(STORAGE_KEYS.USER_ID) || "";
};

export const clearUserId = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.USER_ID);
};
