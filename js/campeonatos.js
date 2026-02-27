document.addEventListener("DOMContentLoaded", function () {

    const partidos = [
        {
            rival: "Monterrey",
            fecha: "10 Marzo 2020",
            estadio: "Estadio Universitario",
            imagen: "assets/campeonato1.jpg"
        },
        {
            rival: "América",
            fecha: "17 Marzo 2018",
            estadio: "Estadio Azteca",
            imagen: "assets/campeonato2.jpg"
        },
        {
            rival: "Chivas",
            fecha: "24 Marzo 2026",
            estadio: "Estadio Akron",
            imagen: "assets/campeonato3.jpg"
        },
        {
            rival: "Pumas",
            fecha: "31 Marzo 1990 ",
            estadio: "Estadio Olímpico Universitario",
            imagen: "assets/campeonato4.jpg"
        }
    ];

    const contenedor = document.getElementById("matches-container");

    if (!contenedor) {
        console.error("No se encontró el contenedor matches-container");
        return;
    }

    partidos.forEach(partido => {

        const col = document.createElement("div");
        col.classList.add("col-md-3"); // 4 columnas en desktop

        col.innerHTML = `
            <div class="card shadow h-100">
                <img src="${partido.imagen}" class="card-img-top" alt="${partido.rival}">
                <div class="card-body text-center">
                    <h5 class="card-title">Tigres vs ${partido.rival}</h5>
                    <p><strong>Fecha:</strong> ${partido.fecha}</p>
                    <p><strong>Estadio:</strong> ${partido.estadio}</p>
                </div>
            </div>
        `;

        contenedor.appendChild(col);
    });

});