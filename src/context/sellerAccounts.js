// Akun contoh untuk simulasi lokal.
export const demoAccounts = [
  {storeId:"store-001", email:"kedai@lokalin.test", password:"KedaiDemo1"},
  {storeId:"store-002", email:"sandang@lokalin.test", password:"SandangDemo2"},
  {storeId:"store-003", email:"kriya@lokalin.test", password:"KriyaDemo3"},
];

export async function derivePassword(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({
    name:"PBKDF2", salt:encoder.encode(salt), iterations:600000, hash:"SHA-256"
  }, key, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}

export function guestSession() {
  const key = "lokalin-guest";
  const id = sessionStorage.getItem(key) || crypto.randomUUID();
  sessionStorage.setItem(key,id);
  return id;
}
