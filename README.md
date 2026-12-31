# Palestra

App per schede di allenamento e storico dei carichi. Si apre su <https://snowman85-sys.github.io/palestra/> e funziona senza rete dopo la prima apertura. I dati restano sul dispositivo: qui c'è solo il codice.

Per installarla e portare i dati dalla versione precedente: [guida](https://snowman85-sys.github.io/palestra/guida.html).

## Pubblicare una nuova versione

1. Modifica `index.html`.
2. Metti lo stesso numero di versione in `index.html` (`palestra-edition`) e in `sw.js` (`VERSION`). Se non coincidono, l'aggiornamento non parte.
3. Scrivi le novità in `NOTES`, dentro `sw.js`: compaiono nell'avviso di aggiornamento.
4. Se aggiungi un file che serve senza rete, inseriscilo in `FILES`, dentro `sw.js`.
5. Se cambia una funzione, aggiorna il suo capitolo della guida all’uso (`PalestraGuide`, dentro `index.html`).
6. Se cambi il formato delle schede da importare (`PalestraPlanImport`), aggiorna insieme le istruzioni per l’IA (`kitText`) e il controllo (`check`).
