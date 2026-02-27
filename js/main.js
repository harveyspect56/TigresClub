//cuando la pagina carga ejecuta esta instruccion
document.addEventListener('DOMContentLoaded', async () => {
    await loadComponents();

    const pageID = document.body.id;

    if(document.getElementById('history-container')) renderHistory();
    if(document.getElementById('squad-container')) renderSquad();
    if(document.getElementById('matches-container')) renderMatches();
    if(document.getElementById('stadium-container')) renderStadium();
    if(document.getElementById('home-container')) renderHome();
});





//funcion para cargar htmls
async function loadComponents() {
    const loadHTML = async (elementId, filePath) => {
        const element = document.getElementById(elementId); 
        const response = await fetch(filePath);
        element.innerHTML = await response.text();
    };

    await loadHTML('header-placeholder', 'components/header.html');
    await loadHTML('footer-placeholder', 'components/footer.html')
}


function renderHistory(){
    const element = document.getElementById('history-container');

    element.innerHTML = window.clubHistory.map(function(item) {

        let image = `
            <img src="${item.image}"
                 class="img-fluid rounded mb-3 shadow-sm w-100"
                 style="max-height:400px; object-fit:cover;">
        `;

        return `
           <div class="timeline-item">
             ${image}
             <div class="timeline-year">${item.year}</div>
             <h4 class="h4">${item.title}</h4>
             <p class="text-muted">${item.description}</p>
           </div>
        `;
    }).join("");
}