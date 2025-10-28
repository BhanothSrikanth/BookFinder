// utils/localStorageHelper.js
export const getLocalData = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("LocalStorage read error", e);
    return [];
  }
};

export const saveLocalData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("LocalStorage write error", e);
  }
};

// add a single book to recentBooks (most recent first, max 50)
export const addRecentBook = (book) => {
  const key = "recentBooks";
  const list = getLocalData(key);
  // avoid duplicates (by key)
  const filtered = list.filter((b) => b.key !== book.key);
  const updated = [book, ...filtered].slice(0, 50);
  saveLocalData(key, updated);
  return updated;
};

// remove a single recent by key
export const removeRecentBook = (bookKey) => {
  const key = "recentBooks";
  const list = getLocalData(key).filter((b) => b.key !== bookKey);
  saveLocalData(key, list);
  return list;
};

// clear recent
export const clearRecentBooks = () => {
  localStorage.removeItem("recentBooks");
  return [];
};
