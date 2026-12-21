let listaAnnunci = document.querySelector('#listaAnnunci');
let numeroAnnunci = document.querySelector('#numeroAnnunci');
let filtroCategorie = document.querySelector('#filtroCategorie');
let inputParola = document.querySelector('#inputParola');
let inputPrezzo = document.querySelector('#inputPrezzo');
let valorePrezzo = document.querySelector('#valorePrezzo');

// qui salvo tutti gli annunci
let annunci = [];

fetch('./annunci.json')
    .then(response => response.json())
    .then(data => {
        annunci = data;
        creaCategorie();
        impostaPrezzo();
        filtra();
    })
    .catch(error => {
        console.log(error);
        listaAnnunci.innerHTML = '<p>Errore nel caricamento degli annunci.</p>';
    });

// crea un radio per ogni categoria
function creaCategorie() {
    let nomi = [];

    annunci.forEach(annuncio => {
        if (!nomi.includes(annuncio.category)) {
            nomi.push(annuncio.category);
        }
    });

    nomi.forEach(nome => {
        let div = document.createElement('div');
        div.classList.add('form-check');
        div.innerHTML = `
            <input class="form-check-input" type="radio" name="categoria" id="${nome}" value="${nome}">
            <label class="form-check-label" for="${nome}">${nome}</label>
        `;
        filtroCategorie.appendChild(div);
    });
}

// il massimo del range è il prezzo più alto
function impostaPrezzo() {
    let massimo = 0;

    annunci.forEach(annuncio => {
        if (Number(annuncio.price) > massimo) {
            massimo = Number(annuncio.price);
        }
    });

    inputPrezzo.max = massimo;
    inputPrezzo.value = massimo;
}

// applica i tre filtri insieme
function filtra() {
    let categoria = document.querySelector('input[name="categoria"]:checked').value;
    let prezzo = Number(inputPrezzo.value);
    let parola = inputParola.value.trim().toLowerCase();

    valorePrezzo.innerHTML = prezzo.toLocaleString('it-IT') + ' €';

    let filtrati = annunci.filter(annuncio => {
        let categoriaOk = categoria == 'Tutte' || annuncio.category == categoria;
        let prezzoOk = Number(annuncio.price) <= prezzo;
        let parolaOk = annuncio.name.toLowerCase().includes(parola);

        return categoriaOk && prezzoOk && parolaOk;
    });

    mostraAnnunci(filtrati);
}

// stampa le card nella pagina
function mostraAnnunci(lista) {
    listaAnnunci.innerHTML = '';
    numeroAnnunci.innerHTML = 'Annunci trovati: ' + lista.length;

    if (lista.length == 0) {
        listaAnnunci.innerHTML = '<p class="text-center fs-5 mt-5">Nessun annuncio trovato</p>';
        return;
    }

    lista.forEach(annuncio => {
        let div = document.createElement('div');
        div.classList.add('col-12', 'col-lg-4', 'col-sm-6');
        div.innerHTML = `
            <div class="card card-annuncio h-100">
                <img src="https://picsum.photos/seed/${annuncio.id}/400/300" class="card-img-top" alt="${annuncio.name}">
                <div class="card-body">
                    <h2 class="h5 card-title">${annuncio.name}</h2>
                    <p class="text-muted mb-1">${annuncio.category}</p>
                    <p class="prezzo mb-0">${Number(annuncio.price).toLocaleString('it-IT')} €</p>
                </div>
            </div>
        `;
        listaAnnunci.appendChild(div);
    });
}

// ogni volta che cambia un filtro aggiorno le card
filtroCategorie.addEventListener('change', filtra);
inputPrezzo.addEventListener('input', filtra);
inputParola.addEventListener('input', filtra);
