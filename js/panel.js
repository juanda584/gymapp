import { getMembers, createMember, deleteMember } from "./api.js"

const lista = document.getElementById("members-list")

async function cargarSocios() {
  lista.textContent = "Cargando socios..."

  try {
    const socios = await getMembers()

    if (socios.length === 0) {
      lista.textContent = "No hay socios registrados"
      return
    }

    const listado = document.createElement("ul")

  for (const socio of socios) {
  const fila = document.createElement("li")
  fila.textContent = `${socio.name} · ${socio.document} · ${socio.plan}`

  const botonEliminar = document.createElement("button")
  botonEliminar.type = "button"
  botonEliminar.textContent = "Eliminar"
  botonEliminar.className = "ml-3 rounded-lg border border-red-400 px-2 py-1 text-sm text-red-300"

  botonEliminar.addEventListener("click", async () => {
    botonEliminar.disabled = true
    mensaje.textContent = ""

    try {
      await deleteMember(socio.id)
      await cargarSocios()
    } catch {
      mensaje.textContent = "No se pudo eliminar al socio. Intenta de nuevo."
      botonEliminar.disabled = false
    }
  })

  fila.append(" ", botonEliminar)
  listado.append(fila)
}
    lista.replaceChildren(listado)
  } catch {
    lista.textContent = "No pudimos conectar con el servidor"
  }
  
}
const formulario = document.getElementById("member-form")
const botonInscribir = formulario.querySelector('button[type="submit"]')
const mensaje = document.getElementById("member-message")

formulario.addEventListener("submit", async (event) => {
  event.preventDefault()

  if (botonInscribir.disabled) return

  const datos = new FormData(formulario)
  const socio = Object.fromEntries(datos)

  botonInscribir.disabled = true
  botonInscribir.textContent = "Inscribiendo..."
  mensaje.textContent = ""

  try {
    await createMember(socio)
    formulario.reset()
    await cargarSocios()
  } catch {
    mensaje.textContent = "No se pudo inscribir al socio. Intenta de nuevo."
  } finally {
    botonInscribir.disabled = false
    botonInscribir.textContent = "Inscribir socio"
  }
})

cargarSocios()