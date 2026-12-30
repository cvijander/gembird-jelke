# Gembird jelke

Novogodišnji ukrasi za sajt [gembird.rs](https://gembird.rs): jelka levo i desno, a umesto snega padaju Gembird dijamanti.

![Izgled](docs/izgled.png)

## Šta radi

- Dve okićene jelke u donjim uglovima, crtaju se iz koda (SVG), bez spoljnih slika i biblioteka
- Dijamanti i zlatni prah koji padaju (canvas)
- Klik na jelku prikazuje poruku i zlatne iskre, a dijamanti samo padaju, da ne ometaju kupovinu
- Klik ne blokira sajt: linkovi i dugmad ispod ukrasa rade normalno
- Dugme X gasi ukrase i sajt to pamti
- Ne prikazuje se na telefonu i poštuje podešavanje za smanjene animacije
- Sam se gasi posle zadatog datuma (podrazumevano 14. januar 2027)

## Proba

Otvoriti `docs/proba.html` u pregledaču.

## Kao Chrome dodatak

1. Preuzeti repo (**Code > Download ZIP**) i raspakovati ga
2. Otvoriti `chrome://extensions` i uključiti **Developer mode**
3. **Load unpacked** i izabrati folder `gembird-jelke`
4. Otvoriti gembird.rs

## Na sajtu, za sve posetioce

Postaviti `gembird-jelke/jelke.js` na sajt i dodati pre `</body>`:

```html
<script src="/putanja/jelke.js" defer></script>
```

## Podešavanja

Na vrhu fajla `jelke.js`:

| Podešavanje | Značenje |
|---|---|
| `PRIKAZUJ_DO` | do kada se ukrasi prikazuju |
| `STRANA` | `obe`, `leva` ili `desna` |
| `PADA` | `dijamanti`, `sneg`, `oba` ili `nista` |
| `BROJ` | koliko komada pada odjednom |
| `NAJVECA_JELKA` | širina jelke na velikom ekranu, u pikselima |
| `SIRINA_SADRZAJA` | širina srednjeg dela sajta |
| `BOGATO` | zlatne perle, pokloni i zlatni prah |
| `CRVENO` | crvene mašne i kuglice |
| `KLIK_NA_DIJAMANTE` | `true` ako poruka treba da iskače i na klik na dijamant koji pada |
| `PORUKA` | tekst koji iskoči na klik |

Gembird naziv i logo pripadaju njihovom vlasniku.
