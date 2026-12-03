import { API_URL } from "./config.js"

export async function getMembers() {
  const res = await fetch(`${API_URL}/members`)

  if (!res.ok) {
    throw new Error(`No se pudo obtener la lista de socios (HTTP ${res.status}).`)
  }

  return res.json()
}
export async function deleteMember(id) {
  const res = await fetch(`${API_URL}/members/${encodeURIComponent(id)}`, {
    method: "DELETE"
  })

  if (!res.ok) {
    throw new Error(`No se pudo eliminar el socio (HTTP ${res.status}).`)
  }
}