let ultimiAnnunci = document.querySelector('#ultimiAnnunci');
let categorie = document.querySelector('#categorie');

// prendo i dati dal file json
fetch('./annunci.json')
    .then(response => response.json())
    .then(data => {
        mostraUltimi(data);
        mostraCategorie(data);
    })
    .catch(error => {
        console.log(error);
        ultimiAnnunci.innerHTML = '<p>Errore nel caricamento degli annunci.</p>';
    });

// mostra i primi 6 annunci
function mostraUltimi(annunci) {
    let primi = annunci.slice(0, 6);

    if (primi.length == 0) {
        ultimiAnnunci.innerHTML = '<p>Nessun annuncio trovato</p>';
    }

    primi.forEach(annuncio => {
        let div = document.createElement('div');
        div.classList.add('col-12', 'col-md-6', 'col-lg-4');
        div.innerHTML = `
            <div class="card card-annuncio h-100">
                <img src="https://picsum.photos/seed/${annuncio.id}/400/300" class="card-img-top" alt="${annuncio.name}">
                <div class="card-body">
                    <h3 class="h5 card-title">${annuncio.name}</h3>
                    <p class="text-muted mb-1">${annuncio.category}</p>
                    <p class="prezzo mb-0">${Number(annuncio.price).toLocaleString('it-IT')} €</p>
                </div>
            </div>
        `;
        ultimiAnnunci.appendChild(div);
    });
}

// mostra le categorie senza ripeterle
function mostraCategorie(annunci) {
    let nomi = [];

    annunci.forEach(annuncio => {
        if (!nomi.includes(annuncio.category)) {
            nomi.push(annuncio.category);
        }
    });

    nomi.forEach(nome => {
        // conto quanti annunci ci sono in questa categoria
        let quanti = annunci.filter(annuncio => annuncio.category == nome).length;

        let div = document.createElement('div');
        div.classList.add('col-6', 'col-md-4', 'col-lg-2');
        div.innerHTML = `
            <a href="annunci.html" class="box-categoria">
                <strong>${nome}</strong><br>
                <small>${quanti} annunci</small>
            </a>
        `;
        categorie.appendChild(div);
    });
}
