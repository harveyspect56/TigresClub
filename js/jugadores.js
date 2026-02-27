function renderSquad() {

    const jugadores = [
        {
            nombre: "Nahuel Guzmán",
            posicion: "Portero",
            numero: 1,
            imagen: "./assets/jugador2.jpg"
        },
        {
            nombre: "Guido Pizarro",
            posicion: "Mediocampista",
            numero: 19,
            imagen: "./assets/jugador3.jpg"
        },
        {
            nombre: "André-Pierre Gignac",
            posicion: "Delantero",
            numero: 10,
            imagen: "./assets/jugador1.jpg"
        },
        {
            nombre: "Javier Aquino",
            posicion: "Defensa",
            numero: 20,
            imagen: "./assets/jugador4.jpg"
        }
    ];

    const container = document.getElementById("squad-container");

    container.innerHTML = `
        <div class="row g-4">
            ${jugadores.map(jugador => `
                <div class="col-md-6 col-lg-3">
                    <div class="card h-100 shadow-lg border-0">
                        <img src="${jugador.imagen}" class="card-img-top" style="height:300px; object-fit:cover;">
                        <div class="card-body text-center">
                            <h5 class="card-title fw-bold">${jugador.nombre}</h5>
                            <p class="text-muted mb-1">${jugador.posicion}</p>
                            <span class="badge bg-warning text-dark fs-6">#${jugador.numero}</span>
                        </div>
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}