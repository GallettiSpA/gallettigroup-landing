// Fuzione per il cambio dello stile della navbar a seguito dello scroll della pagina da parte dell'utente
window.addEventListener('scroll', () => {
    var navbar = document.getElementById("myNavbar");
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        navbar.className = "w3-bar" + " w3-card" + " w3-animate-top" + " w3-white";
        navbar.querySelectorAll("a").forEach(el => {
            el.style.color = "#777";
        });
    } else {
        navbar.className = navbar.className.replace(" w3-card w3-animate-top w3-white", "");
        navbar.querySelectorAll("a").forEach(el => {
            el.style.color = "white";
        });
    }
});

window.addEventListener('load', () => {
    // Array dei loghi nel banner
    var logos = [
        document.getElementById("gallettiLogo"),
        document.getElementById("cetraLogo"),
        document.getElementById("htCoolingLogo"),
        document.getElementById("ghserviceLogo")
    ];

    // Filtro per rimuovere eventuali loghi mancanti
    logos = logos.filter(logo => logo !== null);

    // Creo l'animazione dei loghi nel banner principale al caricamento della pagina
    var counter = 0;
    var logosAnimationInterval = setInterval(() => {
        if (counter < logos.length) {
            var currentLogo = logos[counter];
            var imgElement = currentLogo.querySelector("a img.logos");

            imgElement.style.display = 'inline-block';
            imgElement.style.paddingBottom = '2rem';
            imgElement.classList.add('fade-in');
            counter++;
        } else {
            clearInterval(logosAnimationInterval);
        }
    }, 150);
});


// Fuzione per lo spostamento fluido da una parte della pagina all'altra (per evitare lo stacco netto durante la navigazione con pulsanti navbar)
function smoothGoTo(whereToGo) {
    var el = document.getElementById(whereToGo);

    // console.log("el => ", el.toString());

    el.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
        inline: "nearest"
    });
}

// Toggle per il pulsante del menù (solo su schermi piccoli) e per navigazione tramite navbar
function toggleFunction(whatToDo) {
    // Se non è il tasto "home", apro/chiudo la tendina del menù (in visualizzazione mobile)
    if (whatToDo != 'home') {
        var x = document.getElementById("navDemo");
        if (x.className.indexOf("w3-show") == -1) {
            x.className += " w3-show";
        } else {
            x.className = x.className.replace(" w3-show", "");
        }
    };

    // Se non è il tasto della tendina del menù (in visualizzazione mobile), scorro "dolcemente" alla parte della pagina indicizzata dal collegamento
    if (whatToDo != 'default') {
        var el = document.getElementById(whatToDo);

        el.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: "nearest"
        });
    };
}

// Creo l'istanza dell'Observer per triggerare l'animazione dell'elemento nel momento in cui l'oggetto entra nel campo visivo (ViewPort)
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            switch(entry.target.id) {
                case "industry":
                    entry.target.classList.add("fade-in");
                    var galletti360 = document.getElementById("galletti-360");
                    if (galletti360) {
                        galletti360.classList.add("fade-in");
                    };
                    break;
                case "about":
                    document.getElementById("about").classList.add("fade-in");
                    break;
                case "dna":
                    document.getElementById("dnaCard1").classList.add("fade-in");
                    document.getElementById("dnaCard2").classList.add("fade-in");
                    break;
                case "brands":
                    document.getElementById("title-brands").classList.add("fade-in")
                    document.getElementById('gallettiCard').classList.add("fade-in");
                    document.getElementById('cetraCard').classList.add("fade-in");
                    document.getElementById('htCoolingCard').classList.add("fade-in");
                    document.getElementById('ghserviceCard').classList.add("fade-in");
            }
        }
    });
});

// Binding dell'Observer con l'oggetto da osservare (container dell'immagine 360-it.png)
observer.observe(document.getElementById("industry"));
observer.observe(document.getElementById("about"));
observer.observe(document.getElementById("dna"));
observer.observe(document.getElementById("brands"));

// Language picker logic
document.addEventListener('DOMContentLoaded', function() {
    const languageLinks = document.querySelectorAll('.js-language-picker a');
    const currentURL = window.location.href;
  
    languageLinks.forEach(link => {
      const linkLang = link.getAttribute('data-lang');
      const linkHref = link.getAttribute('href');
  
      if (currentURL.includes(linkHref)) {
        link.classList.add('active');
      }
    });
});
  
  