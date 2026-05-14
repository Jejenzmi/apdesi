export async function register() {
  // Node.js may expose a broken `localStorage` object via --localstorage-file flag.
  // If it exists but lacks the Web Storage API methods, replace it with an in-memory shim
  // so that any library expecting localStorage on the server doesn't crash.
  if (typeof localStorage !== "undefined" && typeof (localStorage as any).getItem !== "function") {
    const store: Record<string, string> = {};
    (global as any).localStorage = {
      getItem: (key: string) => store[key] ?? null,
      setItem: (key: string, value: string) => { store[key] = String(value); },
      removeItem: (key: string) => { delete store[key]; },
      clear: () => { Object.keys(store).forEach((k) => delete store[k]); },
      key: (index: number) => Object.keys(store)[index] ?? null,
      get length() { return Object.keys(store).length; },
    };
  }
}
