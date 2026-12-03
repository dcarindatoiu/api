const API_URL = "http://localhost:3000/users";

export async function fetchUsers() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}