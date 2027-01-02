# Quiz Esty – quiz ufficiali bibliotecario

App per esercitarsi al concorso da **Funzionario dei Servizi Bibliotecari**, con domande tratte da prove e banche dati pubblicate da Comuni, Università e Ministeri.

- 2080 domande a scelta multipla (1641 di diritto) e 150 domande aperte
- Allenamento, simulazione con voto, ripasso errori, ricerca per materia e fonte
- Funziona offline: è un solo file, `index.html`

**Risposte:** dove l'ente ha pubblicato la chiave la risposta è ufficiale. Le 1560 domande della banca dati MiBACT 2016 hanno risposte *proposte*, non ufficiali: vanno verificate.

Per rigenerare l'app: `cd sorgenti && python3 build.py data index.html` (il file esce in `sorgenti/build/`).

## Lumen Mortis (`lumen-mortis/`)

App installabile e offline. Dopo ogni modifica: `python3 lumen-mortis/aggiorna.py`.

Gran Theft Torino sta nel suo repository: https://github.com/vittobodra-ui/GTT (`lumen-mortis/gtt/` contiene solo il rimando al nuovo indirizzo).
