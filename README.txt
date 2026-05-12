# SoundVault - Anteprima senza XAMPP

Questa versione si apre senza installare server.

## Come aprirla
1. Estrai lo ZIP.
2. Apri la cartella.
3. Fai doppio click su `index.html`.

## Dove personalizzare CD, vinili e cantanti
Apri:

`assets/js/script.js`

e modifica questa parte:

```js
const albums = [
    {
        artist: "NOME CANTANTE 1",
        title: "Titolo Album 1",
        image: "assets/img/album-1.jpg"
    }
];
```

## Dove cambiare le foto
Sostituisci le immagini dentro:

`assets/img/`

Puoi mettere immagini tue e poi scrivere il percorso in `script.js`.

## Attenzione
Questa è solo un'anteprima grafica/interattiva.
La versione completa con salvataggio vero degli utenti, annunci, ordini e recensioni richiede PHP + database.


## Nuovo flusso ordine
Ora il carrello porta a `checkout.html`, dove puoi inserire:
- nome e cognome
- email
- telefono
- indirizzo
- città e CAP
- note
- metodo di spedizione
- metodo di pagamento

Dopo la conferma si apre `order-confirmation.html` con codice ordine, stato “in corso” e riepilogo.


## Filtro condizioni
Nella home è stato aggiunto il filtro condizioni:
- Come nuovo
- Ottime condizioni
- Usato buono
- Usato discreto

Per cambiare le condizioni disponibili modifica `index.html`.
Per cambiare la condizione di ogni album modifica `assets/js/script.js`.


## Aggiornamenti
- aggiunti i generi `Trap` e `Rap` nei filtri
- grafica migliorata: più elegante, moderna e presentabile
- aggiunto anche un album demo con genere Rap

Se vuoi cambiare ancora i generi, modifica `index.html`.
Se vuoi cambiare i dati degli album, modifica `assets/js/script.js`.


## Pop-up interni
Gli alert JavaScript sono stati sostituiti da notifiche interne al sito.
Ora quando aggiungi al carrello o ai preferiti appare un pop-up elegante in basso a destra, senza dover cliccare OK.


## Account e tracciamento ordine
Aggiunto:
- `account.html` per creare account e accedere
- `profile.html` non è più demo: mostra l’utente loggato e i suoi ordini
- `tracking.html` per tracciare un ordine con codice
- messaggio di successo dopo la conferma ordine

Nota: essendo una versione senza XAMPP, gli account e gli ordini sono salvati nel browser con `localStorage`.
Per un sito reale con PHP/MySQL, questi dati vanno salvati nel database.


## Correzione ordini
- La conferma ordine ora mostra sempre una schermata di successo.
- `tracking.html` ora non richiede più di cercare il codice: mostra automaticamente gli ordini dell’account loggato.
- Il pulsante “Traccia ordine” porta direttamente alla lista dei tuoi ordini.


## Modifiche richieste
- In `sell.html` il campo condizioni ora è un menu a tendina.
- Aggiunta pagina `album.html` per vedere un album nel dettaglio.
- Gli album nella home sono cliccabili dal titolo.
- In `favorites.html`, cliccando un album preferito si apre la pagina dettaglio.


## Album già inseriti
Ho sostituito gli album vuoti con album completi:
- The Weeknd — After Hours
- David Bowie — Heroes
- Nas — Illmatic
- Travis Scott — Astroworld
- Michael Jackson — Thriller
- Frank Ocean — Blonde
- Nirvana — Nevermind
- Marracash — Persona

Le copertine sono immagini placeholder generate nella cartella `assets/img/`.
Puoi sostituirle con foto vere mantenendo gli stessi nomi dei file oppure modificando `image` in `assets/js/script.js`.


## Ultime modifiche
- Il sito ora si chiama **SoundVault**
- Gli album hanno immagini già inserite nella cartella `assets/img/`
- Cliccando sul nome del venditore si apre `seller.html`
- In `seller.html` vedi:
  - profilo venditore
  - album in vendita
  - recensioni del venditore
