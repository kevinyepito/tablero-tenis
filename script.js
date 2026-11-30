const form = document.querySelector('form')

// --- Inputs del formulario (Nombres) ---
const player1Input = document.getElementById("player1");
const player2Input = document.getElementById("player2");

// --- Tablero Jugador 1 ---
const player1Name = document.getElementById("player1Name");
const player1Sets = document.getElementById("player1Sets");
const player1Games = document.getElementById("player1Games");
const player1Points = document.getElementById("player1Points");

// --- Tablero Jugador 2 ---
const player2Name = document.getElementById("player2Name");
const player2Sets = document.getElementById("player2Sets");
const player2Games = document.getElementById("player2Games");
const player2Points = document.getElementById("player2Points");

// --- sumar puntos ---
const boton1 = document.getElementById('p1PointBtn')
const boton2 = document.getElementById('p2PointBtn')

// --- puntos ---
let puntos = [0, 15, 30, 40]
let contador1 = 0
let contador2 = 0
let contadorGames1 = 0
let contadorGames2 = 0
let contadorSets1 = 0
let contadorSets2 = 0

form.addEventListener('submit', (e) => {
    e.preventDefault()

    let player1 = document.getElementById('player1').value
    let player2 = document.getElementById('player2').value

    player1Name.innerText = player1
    player2Name.innerText = player2

})

boton1.addEventListener('click', (e) => {
    contador1++;

    if (contador1 < puntos.length) {
        player1Points.innerText = `${puntos[contador1]}`;
    } else {
        desempatePuntos()
    }
});

boton2.addEventListener('click', (e) => {
    contador2++;

    if (contador2 < puntos.length) {
        player2Points.innerText = `${puntos[contador2]}`;
    } else {
        desempatePuntos()
    }
});

function desempatePuntos() {
    const diferencia = contador1 - contador2

    if (diferencia >= 2) {
        // Gana el jugador 1
        reiniciarPuntos()
        sumarGames(player1Games)
    } else if (diferencia <= -2) {
        // Gana el jugador 2
        reiniciarPuntos()
        sumarGames(player2Games)
    } else if (diferencia === 0) {
        // Deuce
        player1Points.innerText = '40'
        player2Points.innerText = '40'
    } else if (diferencia === 1) {
        // Ventaja jugador 1
        player1Points.innerText = 'AD'
        player2Points.innerText = '40'
    } else {
        // Ventaja jugador 2
        player1Points.innerText = '40'
        player2Points.innerText = 'AD'
    }
}
function desempateGames() {
    const diferencia = contadorGames1 - contadorGames2

    // Se gana el set con al menos 6 games y 2 de diferencia
    if (contadorGames1 >= 6 && diferencia >= 2) {
        sumarSets(player1Sets)
        reiniciarGames()
    } else if (contadorGames2 >= 6 && diferencia <= -2) {
        sumarSets(player2Sets)
        reiniciarGames()
    }
}
function reiniciarPuntos() {
    contador1 = 0
    contador2 = 0
    player1Points.innerText = puntos[0]
    player2Points.innerText = puntos[0]
}

function reiniciarGames() {
    contadorGames1 = 0
    contadorGames2 = 0
    player1Games.innerText = '0'
    player2Games.innerText = '0'
}

function sumarGames(playerGames) {
    if (playerGames == player1Games) {
        contadorGames1 += 1
    } else if (playerGames == player2Games) {
        contadorGames2 += 1
    }

    player1Games.innerText = `${contadorGames1}`
    player2Games.innerText = `${contadorGames2}`

    desempateGames()
}
function sumarSets(playerSets) {
    if (playerSets == player1Sets) {
        contadorSets1 += 1
        playerSets.innerText = `${contadorSets1}`
    } else if (playerSets == player2Sets) {
        contadorSets2 += 1
        playerSets.innerText = `${contadorSets2}`
    }

    ganador()
}

function ganador() {
    const diferencia = contadorSets1 - contadorSets2
    if (diferencia >= 2) {
        alert(`ganador ${player1Name.value}`)
    }
    else if (diferencia <= -2) {
        alert(`ganador ${player2Name.value}`)
    }
}