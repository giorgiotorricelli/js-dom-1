'use strict';

//seleziono gli elementi dall'html e li assegno a una variabile
const addImageHere = document.querySelector('.lampadina-container');
const bottoneAccendiLampadina = document.querySelector('#interruttore-luce');

const arrayImmagini = ["img/white_lamp.png", "img/yellow_lamp.png"]; 

let interruttore = 0; //di base l'interruttore è spento
let statusLampadina = "spenta";

function aggiornaLampadina() {
    addImageHere.innerHTML = '';

    let lampadina = `<img src="${arrayImmagini[interruttore]}" alt="lampadina ${statusLampadina}">`;
    addImageHere.innerHTML += lampadina;

}

function aggiornaStatus() {
    if (interruttore === 0) { //se l'interruttore è spento
        interruttore = 1; //accendilo
        statusLampadina = "accesa";
    } else { //se invece è acceso
        interruttore = 0; //spegnilo
        statusLampadina = "spenta";
    }
    aggiornaLampadina(); //fai il rendering della board
}

aggiornaLampadina();

bottoneAccendiLampadina.addEventListener(
    'click', aggiornaStatus
)



