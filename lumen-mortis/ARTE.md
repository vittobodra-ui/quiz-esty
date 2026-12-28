# ARTE.md · Guida di stile di Lumen Mortis

Questa guida è **obbligatoria** per ogni sprite nuovo o ridisegnato. Uno sprite che non la rispetta non entra nel gioco.

## Il concetto

La cattedrale sepolta è un **corpo-macchina ancora vivo**:

- i **tubi sono vene**: corrono nei muri, pulsano, perdono liquido;
- l'**ottone è osso**: lo scheletro della cattedrale e delle creature, consumato e annerito;
- la **luce è sangue**: ogni fonte di luce è calda e rossastra come qualcosa che scorre, e dove c'è luce c'è vita (o fame).

Ogni creatura è una parte di questo corpo: carne cresciuta sul metallo, metallo cresciuto nella carne. Niente è pulito, niente è allegro.

## 1. Palette comune (39 colori, massimo 40)

![Palette](docs/palette.png)

Si usano **solo** questi colori. Resta 1 posto libero (fino a 40): si aggiunge solo con una modifica a questa guida.

| Gruppo | Colori | Uso |
|---|---|---|
| Neri violacei | `#0d0a10` `#17111a` `#221824` `#2f2230` `#3e2e3d` | fondi, contorni, ombre più profonde |
| Ombra viola | `#54404f` `#6b5565` `#86707d` | ombre di stoffe, pietra, metallo spento |
| Osso | `#4a3f36` `#6e5f50` `#988572` `#c2ad93` `#e6d7bd` | ossa, pergamena, pelle morta, luci calde fredde |
| Sangue | `#2a0a10` `#4f0f19` `#7a1622` `#a3212c` `#d0473f` | sangue, carne viva, stoffe rituali, luce rossa |
| Ottone | `#2e2010` `#5a3f1c` `#8a6428` `#c49b4b` `#ecd08a` | meccanismi, armi, gioielli, luce di lanterna |
| Carne | `#6b3b36` `#9a5a4c` `#c98a72` | pelle viva e muscoli |
| Ferro | `#2c2c33` `#4a4a52` `#76747a` | acciaio, piombo, armature |
| Toni profondi | `#384a60` `#39422a` `#7c3f20` | ombra dell'acciaio blu, ombra della muffa, ruggine |
| Accenti | `#6f7a4a` `#6c8fb0` `#7f9a3c` `#3fc7c0` `#ff7a1a` `#ffd27a` `#d65a7a` | un solo accento per piano (vedi sotto) |

**Accento per piano**: ogni piano aggiunge un solo colore d'accento, usato per poche cose (occhi, cristalli, fiamme, liquidi). Mai più del 10% dei pixel di uno sprite.

| Piano | Accento | Significato |
|---|---|---|
| Le Prigioni | `#6f7a4a` | muffa e bronzo ossidato |
| Il Cimitero dei Re | `#6c8fb0` | luna e lapidi bagnate |
| La Foresta Corrotta | `#7f9a3c` | linfa marcia e muschio |
| L'Abisso Sommerso | `#3fc7c0` | bioluminescenza |
| La Fornace dei Dannati | `#ff7a1a · #ffd27a` | brace e metallo fuso |
| La Carne Maledetta | `#d65a7a` | viscere e mucose |

## 2. Regole obbligatorie

1. **Contorno scuro colorato, mai nero puro.** Il contorno usa il tono più scuro del materiale che racchiude (per esempio `#2f2230` sulla stoffa viola, `#2e2010` sull'ottone, `#2a0a10` sulla carne). Il nero `#000000` e i grigi neutri sotto `#141014` sono vietati, anche nelle campiture interne.
2. **Luce dall'alto a sinistra.** I toni chiari stanno sui bordi in alto a sinistra, le ombre in basso a destra. Le uniche eccezioni sono le parti che emettono luce (fiamme, magma, occhi, cristalli), che sono piene di colore e non hanno ombra propria.
3. **3-4 toni per materiale.** Ogni materiale (stoffa, ottone, osso, carne, ferro…) ha un'ombra, un tono base, una luce ed eventualmente un riflesso. Niente sfumature morbide, niente gradienti, niente antialias.
4. **Stessa densità di pixel per tutti.** Un pixel dello sprite corrisponde a **un pixel della tela interna 640×360**, cioè mezzo pixel del mondo di gioco. È la densità dei personaggi giocabili. Vietato disegnare sprite a pixel doppi o ingranditi di una frazione (per esempio ×1,12): se uno sprite è troppo piccolo, si ridisegna più grande, non si ingrandisce.
5. **Pixel netti.** Ogni pixel è o pieno (opaco al 100%) o vuoto. Niente pixel semitrasparenti, tranne fumo, nebbia ed effetti in `fx.png`.
6. **Proporzioni realistiche e cupe.** Umani alti 6-7 teste, testa al massimo 1/6 dell'altezza. Niente teste grandi, niente proporzioni chibi, niente occhi tondi da cartone, niente facce buffe o sorridenti. Le creature sono malate, magre o deformi, mai simpatiche.
7. **Scala coerente.** Un umano adulto è alto circa 22 pixel del mondo (come il giocatore). Le creature si misurano rispetto a lui: un cane arriva al fianco, un troll è alto quasi il doppio, un boss occupa almeno metà altezza della stanza.
8. **Leggibilità al buio.** Il gioco è quasi sempre al buio: ogni sprite deve avere una sagoma riconoscibile anche solo con i toni più scuri, e almeno un dettaglio chiaro (osso, ottone, occhio) che la lanterna fa brillare.

## 3. Controllo prima di consegnare uno sprite

- [ ] Tutti i colori sono nella palette (più al massimo l'accento del suo piano).
- [ ] Nessun pixel nero puro o grigio neutro.
- [ ] Contorno chiuso, scuro e colorato.
- [ ] Luce da in alto a sinistra.
- [ ] Al massimo 4 toni per materiale.
- [ ] Densità: 1 pixel dello sprite = 1 pixel della tela 640×360, nessun ingrandimento.
- [ ] Nessun pixel semitrasparente.
- [ ] Testa al massimo 1/6 dell'altezza, niente facce buffe.
- [ ] Messo accanto al giocatore nella tavola, ha l'altezza giusta.

## 4. Stato attuale: sprite che violano le regole

Misurato sugli sprite **come appaiono nel gioco** (luci spente), confrontati con le regole qui sopra. Il voto somma le violazioni: più è alto, peggio è. Gli sprite in fondo sono già in regola o quasi.

![Tavola dei personaggi](docs/tavola_personaggi.png)

| # | Sprite | File | Voto | Problemi |
|---|---|---|---|---|
| 1 | Guardiano Divino (boss) | `guardiano.png` | 12 | contorno nero puro (42% del bordo); campiture nere pure (18% dei pixel); luce piatta, senza direzione; densità di pixel mista; 105 colori: sfumature morbide, non pixel art; colori fuori palette (32%) |
| 2 | Mietitore di Brace (mini boss) | `mietitore.png` | 9 | contorno nero puro (59% del bordo); campiture nere pure (37% dei pixel); luce da destra o dal basso; pixel doppi (densità dimezzata) |
| 3 | Troll | `troll.png` | 7 | densità di pixel mista; colori fuori palette (34%); faccia da cartone, testa enorme e occhi buffi |
| 4 | Automa | `automa.png` | 6 | contorno nero puro (47% del bordo); campiture nere pure (23% dei pixel); faccia tonda e simpatica |
| 5 | Profeta Velato (boss) | `profeta.png` | 6 | contorno in parte nero puro (30%); luce da destra o dal basso; 73 colori: troppi toni per materiale |
| 6 | Albero affamato | `falbero.png` | 6 | pixel doppi (densità dimezzata); albero viola da cartone con faccia buffa |
| 7 | Ragno d'ossa (ghoul) | `ragno.png` | 6 | contorno nero puro (45% del bordo); campiture nere pure (24% dei pixel); alcuni colori fuori palette (21%); forma un po' giocattolo |
| 8 | Cavaliere-muro | `kscudo.png` | 6 | qualche pixel di contorno nero puro (14%); solo 12 colori: materiali piatti; colori fuori palette (47%); elmo enorme, corpo corto |
| 9 | Grumo di magma | `atlas.png` | 6 | contorno nero puro (45% del bordo); campiture nere pure (15% dei pixel); colori fuori palette (32%) |
| 10 | Demone alato | `demone.png` | 5 | contorno nero puro (67% del bordo); campiture nere pure (29% dei pixel); alcuni colori fuori palette (17%) |
| 11 | Goblin | `atlas.png` | 5 | contorno in parte nero puro (28%); alcuni colori fuori palette (29%); testa grande, proporzioni chibi |
| 12 | Cavaliere lanciere | `klancia.png` | 5 | qualche pixel di contorno nero puro (14%); solo 10 colori: materiali piatti; alcuni colori fuori palette (25%); elmo enorme, corpo corto |
| 13 | Wendigo (boss) | `wend_*.png` | 5 | pixel doppi (densità dimezzata); 75 colori: troppi toni per materiale |
| 14 | Spirito della brace | `fuoco.png` | 4 | densità di pixel mista; colori fuori palette (64%) |
| 15 | Colosso di Brace (boss) | `fornace.png` | 4 | qualche pixel di contorno nero puro (18%); 216 colori: sfumature morbide, non pixel art |
| 16 | Barile mimico | `mimb.png` | 4 | pixel doppi (densità dimezzata); alcuni colori fuori palette (18%) |
| 17 | Sciacallo del barile | `mimj.png` | 4 | pixel doppi (densità dimezzata); alcuni colori fuori palette (27%) |
| 18 | Predone orco | `orchi.png` | 4 | contorno in parte nero puro (21%); testa grande, proporzioni chibi |
| 19 | Berserker orco | `orchi.png` | 4 | contorno in parte nero puro (28%); testa grande, proporzioni chibi |
| 22 | Guerriero di cenere | `atlas.png` | 3 | contorno in parte nero puro (33%); campiture nere pure (19% dei pixel) |
| 23 | Coacervo (boss) | `coacervo*.png` | 3 | 143 colori: sfumature morbide, non pixel art |
| 24 | Cavaliere di ruggine | `kspada.png` | 3 | qualche pixel di contorno nero puro (18%); elmo enorme, corpo corto |
| 32 | Pipistrello di corteccia | `fpipis.png` | 2 | luce da destra o dal basso |
| 33 | Occhio | `occhio.png` | 2 | alcuni colori fuori palette (17%); occhio tondo da cartone |
| 34 | Re Ragno (boss) | `reragno.png` | 2 | contorno in parte nero puro (27%) |
| 35 | Informe dell'Abisso (boss) | `shoggoth.png` | 1 | luce piatta, senza direzione |
| 36 | Bruto di magma | `atlas.png` | 1 | alcuni colori fuori palette (16%) |
| 37 | Cristallo Dormiente (boss) | `cristallo.png` | 1 | alcuni colori fuori palette (18%) |
| 38 | Ragnetto | `ragnetto.png` | 1 | qualche pixel di contorno nero puro (13%) |
| 39 | Ombra | `ombra.png` | 1 | luce piatta, senza direzione |
| 40 | Pesce lanterna | `pesce.png` | 1 | muso tondo, quasi simpatico |
| 41 | Bruto marcio | `fmarcio.png` | 0 | in regola |
| 42 | Guardiano di radici | `fradice.png` | 0 | in regola |
| 43 | Monaca campana | `monaca.png` | 0 | in regola |
| 44 | Palombaro annegato | `palombaro.png` | 0 | in regola |

**Note sulla misura.**

- *Contorno nero puro*: percentuale dei pixel di bordo con colore sotto `#0e0e0e`.
- *Luce*: differenza di luminosità fra la metà in alto a sinistra e quella in basso a destra dello sprite. Per le creature di fuoco e magma (che emettono luce) non si conta.
- *Densità*: gli sprite a pixel doppi hanno blocchi di 2×2 pixel sulla tela; quelli in regola hanno dettagli di 1 pixel.
- *Proporzioni e facce*: giudizio a occhio sulla tavola.

## 5. Inventario dei file in `art/`

| File | Dimensioni | Colori | Nero puro | Pixel semitrasparenti | Nota |
|---|---|---|---|---|---|
| `atlas.png` | 1024×2227 | 920 | 2% | 2% | atlante di stanze, oggetti, piccoli nemici: 920 colori, va ridotto alla palette |
| `automa.png` | 104×30 | 14 | 25% | 0% |  |
| `bocca.png` | 26×22 | 6 | 0% | 0% | bocca nel muro |
| `cibo.png` | 144×20 | 26 | 22% | 0% | cibo |
| `coacervo.png` | 232×134 | 13 | 0% | 0% |  |
| `coacervo_r.png` | 2628×848 | 24 | 0% | 0% |  |
| `coacervo_v.png` | 2112×1351 | 24 | 0% | 0% |  |
| `cristallo.png` | 2184×103 | 21 | 0% | 0% |  |
| `demone.png` | 768×576 | 18 | 24% | 0% |  |
| `demone_t1.png` | 768×576 | 14 | 24% | 0% | varianti di colore per piano |
| `demone_t2.png` | 768×576 | 16 | 24% | 0% | varianti di colore per piano |
| `demone_t3.png` | 768×576 | 16 | 24% | 0% | varianti di colore per piano |
| `falbero.png` | 1136×171 | 21 | 0% | 0% |  |
| `fmarcio.png` | 2464×410 | 23 | 0% | 0% |  |
| `fornace.png` | 1024×195 | 62 | 5% | 0% | Colosso di Brace e decorazioni della Fornace |
| `fpipis.png` | 520×102 | 22 | 0% | 0% |  |
| `fradice.png` | 1584×220 | 22 | 0% | 0% |  |
| `fuoco.png` | 2850×76 | 45 | 0% | 0% |  |
| `fx.png` | 2280×1006 | 13018 | 0% | 37% | effetti (fumo, sangue, luce): unica eccezione per la semitrasparenza |
| `guardiano.png` | 1419×262 | 70 | 16% | 10% | antialias, sfumature morbide |
| `icons.png` | 560×560 | 106 | 6% | 6% | icone degli oggetti: antialias da togliere |
| `icons28.png` | 280×280 | 104 | 4% | 19% | icone piccole: antialias da togliere |
| `klancia.png` | 900×435 | 25 | 5% | 0% |  |
| `kscudo.png` | 700×300 | 28 | 4% | 0% |  |
| `kspada.png` | 800×280 | 27 | 5% | 0% |  |
| `mercante.png` | 200×120 | 58 | 24% | 0% | ritratto del Mercante (interfaccia) |
| `mietitore.png` | 4160×322 | 74 | 38% | 0% | 39% di pixel neri puri |
| `mietitore_t0.png` | 4160×322 | 62 | 38% | 0% | varianti di colore per piano |
| `mietitore_t1.png` | 4160×322 | 71 | 38% | 0% | varianti di colore per piano |
| `mietitore_t2.png` | 4160×322 | 73 | 38% | 0% | varianti di colore per piano |
| `mietitore_t4.png` | 4160×322 | 75 | 38% | 0% | varianti di colore per piano |
| `mietitore_t5.png` | 4160×322 | 75 | 38% | 0% | varianti di colore per piano |
| `mimb.png` | 176×160 | 10 | 0% | 0% |  |
| `mimj.png` | 128×160 | 14 | 0% | 0% |  |
| `monaca.png` | 256×256 | 50 | 8% | 0% |  |
| `occhio.png` | 256×256 | 43 | 14% | 0% |  |
| `ombra.png` | 800×32 | 4 | 0% | 0% |  |
| `orchi.png` | 176×138 | 109 | 14% | 12% | antialias e contorno nero |
| `palombaro.png` | 256×256 | 36 | 10% | 0% |  |
| `pesce.png` | 256×256 | 42 | 13% | 0% |  |
| `prigioniero.png` | 264×36 | 19 | 26% | 0% | skin del prigioniero |
| `profeta.png` | 1498×758 | 55 | 11% | 0% |  |
| `punitore.png` | 462×92 | 39 | 25% | 19% | antialias e contorno nero |
| `ragnetto.png` | 544×88 | 33 | 39% | 61% | 61% di pixel semitrasparenti: da ridisegnare netto |
| `ragnetto_t1.png` | 544×88 | 30 | 39% | 61% | varianti di colore per piano |
| `ragnetto_t2.png` | 544×88 | 30 | 39% | 61% | varianti di colore per piano |
| `ragnetto_t3.png` | 544×88 | 34 | 39% | 61% | varianti di colore per piano |
| `ragno.png` | 768×160 | 9 | 34% | 25% | solo 9 colori, contorno nero |
| `ragno_t1.png` | 768×160 | 8 | 34% | 25% | varianti di colore per piano |
| `ragno_t2.png` | 768×160 | 9 | 34% | 25% | varianti di colore per piano |
| `ragno_t3.png` | 768×160 | 9 | 34% | 25% | varianti di colore per piano |
| `reragno.png` | 2265×420 | 50 | 14% | 0% |  |
| `shoggoth.png` | 5970×104 | 12 | 0% | 0% | Informe dell'Abisso |
| `speciali.png` | 508×70 | 40 | 20% | 0% | oggetti speciali |
| `troll.png` | 840×248 | 19 | 0% | 0% |  |
| `troll_t1.png` | 840×248 | 16 | 0% | 0% | varianti di colore per piano |
| `troll_t2.png` | 840×248 | 19 | 0% | 0% | varianti di colore per piano |
| `troll_t3.png` | 840×248 | 16 | 21% | 0% | varianti di colore per piano |
| `weapons.png` | 200×62 | 30 | 37% | 0% | armi del giocatore |
| `wend_hand.png` | 3190×91 | 41 | 0% | 0% |  |
| `wend_idle.png` | 768×85 | 43 | 0% | 0% |  |
| `wend_low.png` | 3294×85 | 43 | 0% | 0% |  |
| `wend_stomp.png` | 1539×95 | 43 | 0% | 0% |  |
| `wend_walk.png` | 1392×89 | 43 | 0% | 0% |  |

Le musiche (`*.mp3`) non sono coperte da questa guida.

## 6. Ambienti: i sei organi della cattedrale

Pavimenti, muri e luci sono generati nel codice e usano palette proprie (`MKR` in `lm.html`), separate da quella degli sprite. Gli accenti qui sotto sono i colori della **luce ambientale** di ogni piano; per i personaggi valgono gli accenti della sezione 1.

| Piano | Organo | Accento | Pavimento | Muro | Dettaglio vivo | Scene |
|---|---|---|---|---|---|---|
| 1 Prigioni | gabbia di pietra e ferro | blu ferro | pietra nera, allagata, passerelle di ferro, pietra con grate | celle ad arco, ferro e sbarre, blocchi | catene che oscillano | vasca, pozzo delle catene |
| 2 Cimitero dei Re | memoria | verde spento | pietra e muschio, terra con ossa, lastre, terra con tombe | loculi, cancellata, pietra con edera | statue che si girano se non illuminate | sigillo del re, navata |
| 3 Foresta Corrotta | nervi | viola | terra, muschio, radici, palude | tronchi, rovi, terra e radici | radici che fuggono dalla luce | nodo nervoso, cerchio di funghi |
| 4 Abisso Sommerso | polmoni | verde acqua | pietra e alghe, sabbia con ossa, assi di relitto, pietra allagata | oblò, scogli, scafo di nave | acqua che sale e scende, alghe | rosone sommerso, serpe |
| 5 Fornace | cuore | arancio | basalto, piastre di ferro, grate sulla brace, mattoni | bocche di forno, mattoni e tubi, ferro e manometri | pistoni a ritmo di battito | ingranaggio, grata |
| 6 Carne Maledetta | stomaco | rosso livido | carne, pelle, pietra invasa, muscolo | vene, muscolo e denti, pietra invasa | pareti che respirano, occhi | occhio nel pavimento, gola |

- In ogni piano: tubi d'ottone, vetrate rotte nel colore della luce, torce ambra.
- I muri sono sempre più chiari del pavimento, con ombra di contatto.
- I pericoli restano gli elementi più accesi della stanza. Le decorazioni vive non fanno danno e non bloccano.

Codice: blocco `MONDO VIVO` in `lm.html` (`MK` = piani, `MKR` = palette, `mkTex` = materiali, `mkScene` = scene).

## 7. Le nove classi

![Tavola delle classi](docs/tavola_eroi.png)

Disegnate da `heroImg` (tela 64x68, piedi a y=62, 22 unità di altezza senza cappello, testa di 7 pixel). I materiali sono in `RM`, l'assegnazione per classe in `HMAT`.

| Classe | Dominante | Simbolo |
|---|---|---|
| Mercenario | viola | tricorno piumato, moschetto in spalla |
| Ladro di tombe | verde muffa | pala e sacco |
| Chierico apostata | osso | aureola spezzata |
| Medico della peste | nero | becco e fiale |
| Cacciatore di streghe | cuoio | cappello alto, paletti, sciarpa |
| Macchinista | ottone | caldaia sulla schiena, braccio meccanico |
| Penitente | carne | gabbia, catene, palla al piede |
| Eretico | rosso | grandi corna |
| Cavaliere decaduto | acciaio blu | pennacchio e spallacci |

- **Lanterna**: uguale per tutti (`drawLamp`), la fiamma segue la sanità.
- **Skin** (`heroMat`): 0 Originale, 1 Reliquia (osso e oro), 2 Consunto (stoffa marcia e ruggine). Solo estetiche.
- **Stati**: monconi con osso e stampella, bende, protesi, sangue accumulato (`S.gore`).

**Criterio per gli ambienti**: materiali semplici, contrasto basso, un solo tubo d'ottone in alto. I materiali stanno in `MKS`, i pavimenti in `MOF`, i muri in `MOW`.

## 8. Il mondo reagisce

Tutto solo estetico (blocco `IL MONDO REAGISCE` in `lm.html`): niente danni, rumore o collisioni.

- **Luce**: ombra morbida sotto ogni personaggio, filo di luce sul bordo verso la fonte più vicina, polvere nel cono, nebbia bassa. I proiettili nemici restano visibili anche nel buio.
- **Animali** (`MRC`, massimo 9 per stanza): fuggono dalla luce, i corvi si alzano agli spari.
- **Ambiente**: erba, ragnatele, catene e fiamme si muovono al passaggio e alle esplosioni.
- **Sangue**: resta, si scurisce, lascia impronte. I corpi vengono assorbiti dal pavimento in circa 20 secondi.
- **Sanità sotto 45**: occhi nei muri, statue spostate, ombra in ritardo.
- **Effetti bassi**: spegne filo di luce, luce colorata, polvere nel cono e nebbia.

## 9. Oggetti

- **Icone** (`icons28.png`, 28x28; `icons.png` è la stessa a pixel doppi per i menu): solo palette comune, contorno scuro, niente semitrasparenze. Un'immagine diversa per ogni protesi, per il Cuore e per l'Occhio del Guardiano.
- **A terra** (`mrItem`): ombra morbida, alone tenue nel colore del tipo, luccichio raro.
- **Arredi** (`atlas.png`, `speciali.png`): colori e luce del piano in cui stanno. Gli ostacoli scuri restano più scuri del pavimento.
- **Il barile** è un'unica immagine: il mimico nascosto usa la stessa, non separarle.
- **Schizzi e frammenti** (`mrSplat`): mai quadrati pieni.

## 10. Armi

- Disegnate dal codice (`gunArt`), non da un file: `weapons.png` contiene ormai solo la fiammata in uso.
- Ogni pezzo montato si vede: canna (forma), tamburo (al centro), munizioni (fiala luminosa e bocca colorata), congegno (sopra o sul fianco). I sette telai hanno una sagoma propria e mostrano gli stessi pezzi.
- Colori delle munizioni (`GLIQ`): arancio incendiari, osso ossa, rosso polvere nera, turchese galvanici, rosso scuro sangue.
- `gunTip` serve solo alla fiammata: i colpi partono da `gunMuzzle`, che non va toccato quando si cambia il disegno.

## 11. Prestazioni

- Le decorazioni disegnate a pixel (erba, radici, ragnatele, acqua, catene) vanno in `mkUnder` o `mrUnder`: finiscono su un livello ridisegnato 15 volte al secondo (`mkDecor`). Lì dentro si disegna con `ux`, non con `cx`.
- Colore e buio sono una sola passata (`mkTint`). Non aggiungere altre passate a schermo intero.
- Le luci usano un'immagine già pronta (`mkLamp`), mai un gradiente nuovo a ogni fotogramma.
- L'acqua grande (`r.wat`) si comporta come le pozzanghere: rallenta e spegne il fuoco.

## 12. Oggetti ambientali: ogni piano ha i suoi

- Un oggetto usato su più piani ha una versione per piano: barile (`BR_b0..5`), torcia (`TO_0..3,5`), baule (`CH_1..5`, Prigioni = `DO_chest`), sfiato (`mkVent`), sbarre delle porte (`DBAR`), arredi degli eventi (una fila da 72 px per piano in `speciali.png`). L'indice è quello di `THEMES`.
- Il mimico travestito usa sempre `mkBrl`, cioè lo stesso barile del piano: non deve mai distinguersi.
- Statue, rocce e piante usano la scala di colori della pietra, della carne o del legno del loro piano, senza bianchi puri. Il chiaro acceso resta a fuoco, oro e pericoli.
- Vestito del piano: muschio (Cimitero, Foresta), alghe e balani (Abisso), fuliggine e braci (Fornace), carne (Carne), polvere (Prigioni). Alla base, una riga di detriti nel colore del pavimento.
- Misure e collisioni non cambiano mai.

## 13. Simboli a terra

- In `speciali.png`, sotto le sei file degli arredi: cerchio rituale (184x104) e sua luce accanto, uno per piano; poi sei tappeti (140x70). Indice di `THEMES`.
- La luce (`r.rite`, in `mkUnder`) respira piano, cresce quando il giocatore si avvicina e si spegne a evento finito. Solo aspetto.
- I cerchi della Carne (`CR_circle`) hanno le stesse misure e la stessa area sensibile di prima.

## 14. Luce propria degli oggetti

- `art/bagliori.png` ha le stesse misure e gli stessi riquadri di `atlas.png`, ma contiene solo i punti che si accendono (crepe, orbite, braci, coralli) nel colore `acc` del piano. Se si sposta o si ridisegna uno sprite nell'atlante, va rifatto anche il suo bagliore.
- `glwDraw` disegna la luce sotto il buio, `glwDark` la ripassa sopra il buio. Intensita' bassa da lontano, piena accanto; un oggetto scheggiato o rotto resta spento.
- Casse, vasi, barili, bauli e oro non hanno luce: sono cose comuni, e il barile non deve tradire il mimico.

## 15. L'Informe (boss dell'Abisso, fase 2)

- `shoggoth.png`: celle 199x126, fila 0 `idle`, fila 1 `furia` (sotto meta' vita: squarcio con occhio gigante). `shoggoth_g.png` ha le stesse celle e contiene solo la luce di occhi e crepe, disegnata sopra il buio da `infGlow`.
- L'iride e' disegnata dal codice (`infEye`): segue il giocatore, si spalanca durante lo sguardo, sbatte ogni tanto.
- La trasformazione (`e.furT`) e' solo aspetto: tempi, danni e vita non cambiano.

## 16. Abiti: reliquie e sinergie addosso

- `heroFit()` legge `S.items`, `S.rsyn` e `S.G.syn` e riempie `HF`; gli id delle sinergie hanno prefisso `s_` (reliquie) e `w_` (arma). `HF` nullo = personaggio base (scelta della classe).
- Pezzi fermi: `fitBack` (schiena), `fitBoot`, `fitBody` (torso, collo, cintura), `fitTop` (spalle), `fitHat`, `fitFace`; avambraccio in `armImg`. Pezzi animati: `heroFx` (z=0 dietro, z=1 davanti).
- Un solo copricapo alla volta: vince l'ultimo trovato (`HATS`). Corna, maschere e cappuccio della classe restano riconoscibili.
- Una reliquia nuova deve avere qui il suo disegno. Solo aspetto: nessun effetto su misure, colpi o statistiche.
- Ritratto in pausa: `meCard`.
