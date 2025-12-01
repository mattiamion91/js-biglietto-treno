/*
Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero.

Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio, secondo queste regole:

il prezzo del biglietto è definito in base ai km (0.21 € al km),
va applicato uno sconto del 20% per i minorenni,
va applicato uno sconto del 40% per gli over 65.,
L'output del prezzo finale va messo fuori in forma umana (con massimo due decimali, per indicare centesimi sul prezzo). Questo richiederà un minimo di ricerca.,

Output partite da semplice log, e poi se volete stampate in pagina come sapete fare.

TIP:
per controllare che la vostra logica sui prezzi funzioni correttamente, provate a verificare quanto segue:

100km, 10 anni => prezzo corretto:  €16.80,
100km, 70 anni => prezzo corretto: €12.60,
*/

//etá
const userAge = parseInt(prompt("Inserisci la tua etá")); //prompt("Inserisci la tua etá");
// numero kms
const numbersKms = parseFloat(prompt("Inserisci i kms percorsi")); //prompt("Inserisci i kms percorsi");
//costo per km
const eurosPerKm = 0.21;
//calcolo costo per intero viaggio
let tripPrice = numbersKms * eurosPerKm;
//logica dell'etá e applicazione sconto
if (userAge < 18) {
    tripPrice = tripPrice * 0.80; // semplificazione del calcolo perche uno sconto del 20% rappresneta l'80% del prezzo totale e 80/100 = 0.8
    //console.log("l'utente é minorenne");    
} else if (userAge >= 65) {
    tripPrice = tripPrice * 0.60; // semplificazione del calcolo perche uno sconto del 40% rappresneta il 60% del prezzo totale e 60/100 = 0.6
    //console.log("l'utente é senior");
} else {
    tripPrice = tripPrice * 1 // non necessario ma lo metto per seguire uno schema mentale
    //console.log("l'utente é adulto");
}
// considero solo due decimali dopo la virgola (FLOAT: grazie alessia)
const finalPrice = tripPrice.toFixed(2)
//OUTPUT
console.log(`la informiamo che il costo del suo biglietto é € ${finalPrice}`);
//risulato visibile in pagina
document.body.innerHTML = `<h2>la informiamo che il costo del suo biglietto é € ${finalPrice}</h2>`;


//DATI eta, kms, prezzo per kms

//INPUT dichiarazione eta e kms percorsi

//ELABORAZIONE se l'user é minorenne applico il 20% di sconto, se l'user é senior applico il 40% di sconto

//OUTPUT prezzo finale, con due decimali (float) considerando etá e kms