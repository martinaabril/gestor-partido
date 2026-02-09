// CONFIGURACIÓN DE EQUIPOS

const formEquipos = document.getElementById('formularioEquipos')
const inputLocal = document.getElementById('equipoLocal')
const inputVisitante = document.getElementById('equipoVisitante')

const nombreEquipo1 = document.getElementById('nombreEquipo1')
const nombreEquipo2 = document.getElementById('nombreEquipo2')

const mensajePartido = document.getElementById('mensajePartido')

// Evento del formulario
formEquipos.addEventListener('submit', (e) => {
    e.preventDefault()

    const nombreLocal = inputLocal.value.trim()
    const nombreVisitante = inputVisitante.value.trim()

    if (nombreLocal === '' && nombreVisitante === '') {
        mensajePartido.textContent = 'Introduce al menos un nombre de equipo'
        return
    }

    if (nombreLocal !== '') {
        nombreEquipo1.textContent = nombreLocal
    }

    if (nombreVisitante !== '') {
        nombreEquipo2.textContent = nombreVisitante
    }

    mensajePartido.textContent = 'Nombres de equipos actualizados correctamente'
})

// MARCADOR
// Variables
let puntos1 = 0
let puntos2 = 0

const marcador1 = document.getElementById('puntos1')
const marcador2 = document.getElementById('puntos2')

// Botones de sumar puntos
const botones = document.querySelectorAll('button[data-equipo]')

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const equipo = boton.dataset.equipo
        const suma = Number(boton.dataset.puntos)

        if (equipo === '1') {
            puntos1 += suma
            marcador1.textContent = puntos1
        } else {
            puntos2 += suma
            marcador2.textContent = puntos2
        }

        actualizarEstado()
    })
})

// Mostrar estado del partido
function actualizarEstado() {
    if (puntos1 > puntos2) {
        mensajePartido.textContent = `Va ganando ${nombreEquipo1.textContent}`
    } else if (puntos2 > puntos1) {
        mensajePartido.textContent = `Va ganando ${nombreEquipo2.textContent}`
    } else {
        mensajePartido.textContent = 'El partido está empatado'
    }
}

// Reiniciar marcador
document.getElementById('reiniciar').addEventListener('click', () => {
    puntos1 = 0
    puntos2 = 0

    marcador1.textContent = 0
    marcador2.textContent = 0

    mensajePartido.textContent = 'Marcador reiniciado'
})




// JUGADORES
// Declaración de variables
const inputJugador = document.querySelector('#nombreJugador')
const formJugadores = document.querySelector('#formJugadores')
const mensajes = document.querySelector('#mensajes')
const listaJugadores = document.querySelector('#listaJugadores')

const jugadores = []

// Funciones para mensajes
function limpiarMensajes() {
    mensajes.innerHTML = ''
    mensajes.className = ''
}

function mostrarMensaje(texto, tipo) {
    limpiarMensajes()

    const p = document.createElement('p')
    p.textContent = texto

    mensajes.classList.add(tipo) // ok o error
    mensajes.appendChild(p)
}

function marcarError(elemento) {
    elemento.classList.remove('input-ok')
    elemento.classList.add('input-error')
}

function marcarOk(elemento) {
    elemento.classList.remove('input-error')
    elemento.classList.add('input-ok')
}

// Crear jugador en la lista
function añadirJugador(nombreOriginal) {
    const li = document.createElement('li')

    const span = document.createElement('span')
    span.textContent = nombreOriginal

    const btnEliminar = document.createElement('button')
    btnEliminar.type = 'button'
    btnEliminar.textContent = 'Eliminar'

    btnEliminar.addEventListener('click', () => {
        li.remove()

        const nombreNormalizado = nombreOriginal.toLowerCase()
        const indice = jugadores.indexOf(nombreNormalizado)

        if (indice !== -1) {
            jugadores.splice(indice, 1)
        }

        mostrarMensaje(`Jugador eliminado: ${nombreOriginal}`, 'ok')
    })

    li.appendChild(span)
    li.appendChild(btnEliminar)
    listaJugadores.appendChild(li)
}

// Evento del formulario
formJugadores.addEventListener('submit', (e) => {
    e.preventDefault()

    const nombre = inputJugador.value.trim()

    if (nombre === '') {
        marcarError(inputJugador)
        mostrarMensaje('El nombre no puede estar vacío', 'error')
        return
    }

    const nombreNormalizado = nombre.toLowerCase()

    if (jugadores.includes(nombreNormalizado)) {
        marcarError(inputJugador)
        mostrarMensaje('Este jugador ya está en la lista', 'error')
        return
    }

    jugadores.push(nombreNormalizado)

    marcarOk(inputJugador)
    añadirJugador(nombre)
    mostrarMensaje('Jugador añadido correctamente', 'ok')

    inputJugador.value = ''
    inputJugador.focus()
})
