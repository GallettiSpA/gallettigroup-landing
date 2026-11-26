# Galletti Group – Landing page

Landing page istituzionale di **Galletti Group**: presenta il gruppo (chi siamo, vision & mission, processi strategici) e i suoi marchi (Galletti, Cetra, HT Cooling, GH Service), con i contatti aziendali.

Il sito è disponibile in **italiano** e **inglese** ed è pubblicato con **GitHub Pages** sul dominio `gallettigroup.com`.

## Come funziona

- `index.html` non ha contenuti: legge la lingua del browser e reindirizza a `routes/gallettigroup_it.html` se è italiano, altrimenti a `routes/gallettigroup_en.html`.
- Le due pagine in `routes/` contengono il sito vero e proprio e hanno lo stesso layout. Il selettore di lingua nella navbar permette di passare dall'una all'altra.
- Il sito è **interamente statico**: non c'è backend, database o build. I file vengono pubblicati così come sono nel repository.

## Struttura

```
.
├── index.html                  # Redirect in base alla lingua del browser
├── 404.html                    # Pagina di errore: rimanda alla home
├── .nojekyll                   # Pubblica i file senza elaborazione Jekyll
├── routes/
│   ├── gallettigroup_it.html   # Pagina in italiano
│   └── gallettigroup_en.html   # Pagina in inglese
└── assets/
    ├── css/                    # Fogli di stile (W3.CSS + regole personalizzate)
    ├── js/
    │   └── basic_page_functionalities.js
    ├── fontawesome-free-5.15.4-web/   # Icone (CSS + webfonts)
    ├── fonts/                  # Montserrat in locale
    └── img/                    # Loghi dei marchi e immagini di sfondo
```

### Fogli di stile (`assets/css/`)

| File | Contenuto |
|---|---|
| `w3.css` | Framework W3.CSS (griglia, navbar, utility) |
| `custom-rules.css` | Stili del sito: sfondi parallax, card, divisori, footer |
| `media-tags.css` | Regole responsive per le diverse dimensioni di schermo |
| `animazioni.css` | Animazioni di comparsa e scomparsa (`fade-in`, `fade-out`) |
| `font.css` | Dichiarazioni del font Montserrat |
| `check.css` | Stile per checkbox personalizzate |

### JavaScript (`assets/js/basic_page_functionalities.js`)

JavaScript puro, senza dipendenze:

- cambia lo stile della navbar quando si scorre la pagina;
- fa comparire in sequenza i loghi del banner al caricamento;
- scorre in modo fluido alle sezioni quando si clicca la navbar, e apre o chiude il menu su mobile;
- fa comparire le sezioni quando entrano nello schermo, con `IntersectionObserver`;
- evidenzia la lingua attiva nel selettore.

## Tecnologie

- **HTML5, CSS3, JavaScript** (ES6, senza framework né build)
- **[W3.CSS](https://www.w3schools.com/w3css/)** per layout e componenti di base
- **[Bootstrap 5.3.3](https://getbootstrap.com/)** via CDN jsDelivr, usato per le utility flex del footer
- **[Font Awesome Free 5.15.4](https://fontawesome.com/v5/)** in locale, per le icone
- **Montserrat** da Google Fonts
- **GitHub Pages** per l'hosting, con DNS gestito su Cloudflare

