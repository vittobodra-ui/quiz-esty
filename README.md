# Quiz Esty – quiz ufficiali bibliotecario

App per esercitarsi al concorso da **Funzionario dei Servizi Bibliotecari**, con domande tratte da prove e banche dati pubblicate da Comuni, Università e Ministeri.

- 2080 domande a scelta multipla (1641 di diritto) e 150 domande aperte
- Allenamento, simulazione con voto, ripasso errori, ricerca per materia e fonte
- Funziona offline: è un solo file, `index.html`

**Risposte:** dove l'ente ha pubblicato la chiave la risposta è ufficiale. Le 1560 domande della banca dati MiBACT 2016 hanno risposte *proposte*, non ufficiali: vanno verificate.

Per rigenerare l'app: `cd sorgenti && python3 build.py data index.html` (il file esce in `sorgenti/build/`).

## Giochi (`lumen-mortis/`)

Una sola app installabile, offline, con la scelta tra due giochi: **Lumen Mortis** (`lm.html`) e **Gran Theft Torino** (`gtt/`).

Dopo ogni modifica a uno dei due giochi: `python3 lumen-mortis/aggiorna.py`. Non rigenerare a mano `index.html`, `sw.js` o `files.json`: si perderebbe l'altro gioco.
