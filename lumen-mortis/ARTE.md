# Lumen Mortis: guida di stile

**Idea.** La cattedrale sepolta è un corpo-macchina ancora vivo: tubi = vene, ottone = ossa, luce = sangue.

## Regole comuni
- Luce dall'alto a sinistra. Contorni scuri colorati, mai nero puro.
- 6 toni per il materiale principale, 3-4 per il secondario (ruggine, muschio, vene).
- Un pixel d'arte = un pixel del canvas 640x360. Niente bordi sfumati sugli sprite.
- In ogni piano: tubi d'ottone (`#5a4018 #8a6a2a #b8913a #e0c060`), vetrate rotte nel colore d'accento, torce ambra.
- I muri sono sempre più chiari del pavimento, con ombra di contatto.
- I pericoli restano gli elementi più accesi della stanza. Le decorazioni vive non fanno danno e non bloccano.

## I sei organi
| Piano | Organo | Accento | Pavimento | Muro | Dettaglio vivo | Scene |
|---|---|---|---|---|---|---|
| 1 Prigioni | costole | blu | lastre e ruggine | pietra, sbarre, archi | catene che oscillano | gabbia toracica, pozzo |
| 2 Cimitero dei Re | memoria | verde spento | pietre e muschio | ossa e teschi | statue che si girano se non illuminate | sigillo del re, navata |
| 3 Foresta Corrotta | nervi | viola | radici e muschio | corteccia | radici che fuggono dalla luce | nodo nervoso, cerchio di funghi |
| 4 Abisso Sommerso | polmoni | verde acqua | lastre e alghe | coralli, oblò | acqua che sale e scende, alghe | rosone sommerso, serpe |
| 5 Fornace | cuore | arancio | basalto e piastre | ferro rivettato | pistoni a ritmo di battito | ingranaggio, grata |
| 6 Carne Maledetta | stomaco | rosso livido | carne e vene | muscolo e denti | pareti che respirano, occhi | occhio nel pavimento, gola |

Codice: blocco `MONDO VIVO` in `lm.html` (`MK` = piani, `MKR` = palette, `mkTex` = materiali, `mkScene` = scene).
