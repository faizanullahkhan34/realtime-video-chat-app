export const saveUserToStorage = (user: any) => localStorage.setItem("user", JSON.stringify(user));
export const getUserFromStorage = () => JSON.parse(localStorage.getItem("user") || "null");
export const clearUserStorage = () => localStorage.removeItem("user");
