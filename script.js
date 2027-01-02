// ========== DARK MODE ==========
function initDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', currentTheme);
    
    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Add animation class
            themeToggle.style.transform = 'scale(0.9)';
            setTimeout(() => {
                themeToggle.style.transform = '';
            }, 150);
        });
    }
}

// Initialize dark mode on load
document.addEventListener('DOMContentLoaded', initDarkMode);

// Navbar scroll effect
let hauteurAvant = window.scrollY;
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    // La flèche n'apparaît qu'en remontant (ou tout en bas) : en descendant, elle ne cache ni les œuvres ni les boutons
    const y = window.scrollY, ecart = y - hauteurAvant;
    if (backToTop && (Math.abs(ecart) > 6 || y <= 100)) {
        const enBas = y + innerHeight > document.documentElement.scrollHeight - 40;
        backToTop.classList.toggle('visible', y > 100 && (ecart < 0 || enBas));
        hauteurAvant = y;
    }
});

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== COUNTDOWN ==========
const eventDate = new Date('2027-03-06T14:00:00+01:00').getTime();

const finDate = new Date('2027-03-07T19:00:00+01:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = '<div class="countdown-ended">' + (now < finDate ? 'L’exposition est ouverte !' : 'Merci de votre visite !') + '</div>';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ========== CALENDAR FUNCTIONS ==========
const eventDetails = {
    title: "Mittel'art 2027 - Exposition Peintures & Sculptures",
    description: "15e édition de l'exposition Mittel'art à Mittelhausbergen. Peintures et sculptures d'artistes régionaux.",
    location: "Espace Sportif et Culturel, Rue des Jardins, 67206 Mittelhausbergen",
    startDate: "2027-03-06",
    startTime: "14:00",
    endDate: "2027-03-07",
    endTime: "19:00"
};

function addToCalendar(type) {
    const start = eventDetails.startDate.replace(/-/g, '') + 'T' + eventDetails.startTime.replace(':', '') + '00';
    const end = eventDetails.endDate.replace(/-/g, '') + 'T' + eventDetails.endTime.replace(':', '') + '00';

    let url = '';

    switch(type) {
        case 'google':
            url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventDetails.title)}&dates=${start}/${end}&details=${encodeURIComponent(eventDetails.description)}&location=${encodeURIComponent(eventDetails.location)}`;
            window.open(url, '_blank');
            break;

        case 'outlook':
            url = `https://outlook.live.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(eventDetails.title)}&body=${encodeURIComponent(eventDetails.description)}&location=${encodeURIComponent(eventDetails.location)}&startdt=${eventDetails.startDate}T${eventDetails.startTime}:00&enddt=${eventDetails.endDate}T${eventDetails.endTime}:00`;
            window.open(url, '_blank');
            break;

        case 'apple':
        case 'ics':
            const link = document.createElement('a');
            link.href = 'mittelart-2027.ics';
            link.download = 'mittelart-2027.ics';
            link.click();
            showToast('Fichier calendrier téléchargé !');
            break;
    }
}

// ========== SHARE FUNCTIONS ==========
const shareUrl = document.querySelector('link[rel=canonical]').href;
const shareUrlWhatsApp = shareUrl;
const shareTitle = "Mittel'art 2027 - Exposition Peintures & Sculptures";
const shareText = "Découvrez la 15e édition de Mittel'art, exposition de peintures et sculptures à Mittelhausbergen les 6 & 7 mars 2027 !";

function shareOn(platform) {
    let url = '';

    switch(platform) {
        case 'facebook':
            url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
            break;
        case 'twitter':
            url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
            break;
        case 'whatsapp':
            url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrlWhatsApp)}`;
            break;
        case 'email':
            url = `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`;
            window.location.href = url;
            return;
    }

    window.open(url, '_blank', 'width=600,height=400');
}

function copyLink() {
    navigator.clipboard.writeText(shareUrl).then(() => {
        showToast('Lien copié dans le presse-papier !');
    }).catch(() => {
        // Fallback for older browsers
        const input = document.createElement('input');
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast('Lien copié !');
    });
}

// ========== TOAST NOTIFICATION ==========
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        ${message}
    `;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
    // Ajouter les classes d'animation aux éléments
    const animateElements = [
        { selector: '.section-header', class: 'scroll-animate' },
        { selector: '.about-image', class: 'scroll-animate-left' },
        { selector: '.about-content', class: 'scroll-animate-right' },
        { selector: '.about-stats .stat-item', class: 'scroll-animate-scale' },
        { selector: '.programme-card', class: 'scroll-animate' },
        { selector: '.lieu-info', class: 'scroll-animate-left' },
        { selector: '.lieu-map', class: 'scroll-animate-right' },
        { selector: '.partner-item', class: 'scroll-animate-scale' },
        { selector: '.contact-card', class: 'scroll-animate' },
        { selector: '.retour-card', class: 'scroll-animate' },
        { selector: '.founder-section', class: 'scroll-animate' },
        { selector: '.artiste-item', class: 'scroll-animate-scale' }
    ];

    animateElements.forEach(item => {
        document.querySelectorAll(item.selector).forEach((el, index) => {
            el.classList.add(item.class);
            // Ajouter un délai pour l'effet cascade
            if (index > 0 && index < 5) {
                el.classList.add('delay-' + index);
            }
        });
    });

    // Observer pour déclencher les animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observer tous les éléments animables
    document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale').forEach(el => {
        observer.observe(el);
    });
}

// Lancer les animations au chargement
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// ========== CARTES À RETOURNER ==========
function initFlipCards() {
    document.querySelectorAll('.artiste-item').forEach(item => {
        const verso = item.querySelector('.artiste-card-back');
        const nom = item.querySelector('h4').textContent;
        item.tabIndex = 0;
        item.setAttribute('role', 'group');
        item.setAttribute('aria-label', nom + ', carte à retourner');
        const retourner = () => { verso.inert = !item.classList.toggle('flipped'); };
        item.addEventListener('click', e => { if (!e.target.closest('a')) retourner(); });
        item.addEventListener('keydown', e => {
            if (e.target === item && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); retourner(); }
        });
    });
}
document.addEventListener('DOMContentLoaded', initFlipCards);

// ========== LIVRE D'OR ==========
// Service hébergé chez o2switch. S'il ne répond pas, le formulaire prépare un e-mail.
const LIVRE_OR = 'https://lhusser.fr/mittelart-livre-or/';
const formLivre = document.getElementById('livreOr');
const noteLivre = document.getElementById('livreOrNote');
let livreActif = false;

function afficherMots(messages) {
    const zone = document.getElementById('mots');
    zone.replaceChildren(...messages.map(m => {
        const carte = document.createElement('figure');
        const texte = document.createElement('blockquote');
        const auteur = document.createElement('figcaption');
        const [a, mo, jo] = m.date.split('-').map(Number);
        texte.textContent = m.message;
        auteur.textContent = m.nom + (m.ville ? ', ' + m.ville : '') + ' · ' + new Date(a, mo - 1, jo).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
        carte.append(texte, auteur);
        return carte;
    }));
    zone.hidden = !messages.length;
}

fetch(LIVRE_OR).then(r => r.json()).then(r => {
    if (!r.ok) return;
    livreActif = true;
    noteLivre.textContent = 'Votre nom, votre ville et votre message apparaîtront ici après validation par Henri Husser.';
    afficherMots(r.messages);
}).catch(() => {});

formLivre.addEventListener('submit', async e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    if (!livreActif) {
        const corps = v('message') + '\n\n' + v('name') + (v('city') ? ', ' + v('city') : '');
        window.location.href = 'mailto:hehusser@estvideo.fr?subject=' + encodeURIComponent('Livre d’or Mittel’art 2027') + '&body=' + encodeURIComponent(corps);
        noteLivre.textContent = 'Si votre messagerie ne s’ouvre pas, écrivez directement à hehusser@estvideo.fr.';
        return;
    }
    const bouton = formLivre.querySelector('button[type=submit]');
    bouton.disabled = true;
    noteLivre.textContent = 'Envoi en cours…';
    try {
        const r = await fetch(LIVRE_OR, { method: 'POST', body: new URLSearchParams({ nom: v('name'), ville: v('city'), message: v('message'), site_web: v('siteWeb') }) }).then(x => x.json());
        if (!r.ok) throw new Error(r.erreur);
        formLivre.reset();
        noteLivre.textContent = 'Merci ! Votre mot a bien été reçu. Il apparaîtra ici dès qu’Henri l’aura validé.';
    } catch (err) {
        noteLivre.textContent = (err instanceof TypeError || err instanceof SyntaxError || !err.message ? 'L’envoi n’a pas abouti.' : err.message) + ' Votre texte est conservé, vous pouvez réessayer ou écrire à hehusser@estvideo.fr.';
    }
    bouton.disabled = false;
});

// ========== FILTER SYSTEM (AJOUTÉ) ==========
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const artistItems = document.querySelectorAll('.artiste-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 1. Gestion de la classe active sur les boutons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // 2. Filtrage des artistes
            artistItems.forEach(item => {
                const specialty = item.getAttribute('data-specialty');
                let shouldShow = false;

                if (filterValue === 'all') {
                    shouldShow = true;
                } else if (filterValue === 'autre') {
                    // Le filtre "autre" regroupe : photo, verrier, textile
                    if (['photo', 'verrier', 'textile'].includes(specialty)) {
                        shouldShow = true;
                    }
                } else {
                    // Correspondance exacte (peinture ou sculpture)
                    if ((specialty === filterValue || specialty === 'mixed')) {
                        shouldShow = true;
                    }
                }

                // 3. Application de l'affichage/masquage
                if (shouldShow) {
                    item.classList.remove('hide');
                    item.classList.add('show');
                } else {
                    item.classList.add('hide');
                    item.classList.remove('show');
                }
            });
        });
    });
}

// Initialiser les filtres au chargement
document.addEventListener('DOMContentLoaded', initFilters);

// ========== SEARCH FUNCTIONALITY ==========
const sansAccents = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function initSearch() {
    const searchInput = document.getElementById('artistSearch');
    const clearBtn = document.getElementById('clearSearch');
    const artistItems = document.querySelectorAll('.artiste-item');

    if (!searchInput) return;

    // Fonction de recherche combinée avec les filtres
    function performSearch() {
        const searchTerm = sansAccents(searchInput.value.trim());

        // Afficher/masquer le bouton de réinitialisation
        if (clearBtn) {
            clearBtn.style.display = searchTerm ? 'flex' : 'none';
        }

        // Obtenir le filtre actif
        const activeFilter = document.querySelector('.filter-btn.active');
        const filterValue = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';

        let visibleCount = 0;

        artistItems.forEach(item => {
            const artistName = sansAccents(item.querySelector('.artiste-info h4').textContent);
            const specialty = item.getAttribute('data-specialty');

            // Vérifier si l'artiste correspond au filtre
            let matchesFilter = false;
            if (filterValue === 'all') {
                matchesFilter = true;
            } else if (filterValue === 'autre') {
                matchesFilter = ['photo', 'verrier', 'textile'].includes(specialty);
            } else {
                matchesFilter = (specialty === filterValue || specialty === 'mixed');
            }

            // Vérifier si l'artiste correspond à la recherche
            const matchesSearch = searchTerm === '' || artistName.includes(searchTerm);

            // Afficher uniquement si les deux conditions sont remplies
            if (matchesFilter && matchesSearch) {
                item.classList.remove('hide');
                item.classList.add('show');
                visibleCount++;
            } else {
                item.classList.add('hide');
                item.classList.remove('show');
            }
        });

        // Afficher un message si aucun résultat
        updateSearchResults(visibleCount, searchTerm);
    }

    // Fonction pour mettre à jour l'affichage des résultats
    function updateSearchResults(count, searchTerm) {
        // Supprimer l'ancien message s'il existe
        const existingMsg = document.querySelector('.search-results-message');
        if (existingMsg) existingMsg.remove();

        // Si pas de résultats, afficher un message
        if (count === 0 && searchTerm !== '') {
            const message = document.createElement('div');
            message.className = 'search-results-message';
            message.textContent = 'Aucun artiste trouvé pour cette recherche';
            const grid = document.querySelector('.artistes-grid');
            if (grid) {
                grid.parentNode.insertBefore(message, grid);
            }
        }
    }

    // Événement de saisie
    searchInput.addEventListener('input', performSearch);

    // Événement pour le bouton de réinitialisation
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            performSearch();
            searchInput.focus();
        });
    }

    // Réapliquer la recherche quand on clique sur un filtre
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Attendre que le filtre soit appliqué, puis réappliquer la recherche
            setTimeout(performSearch, 100);
        });
    });

    // Rendre la fonction accessible globalement pour la réutiliser
    window.performArtistSearch = performSearch;
}

// Initialiser la recherche au chargement
document.addEventListener('DOMContentLoaded', initSearch);
// ========== CARTE : chargée seulement à la demande ==========
document.getElementById('voirCarte').addEventListener('click', () => {
    const cadre = document.createElement('iframe');
    cadre.src = 'https://maps.google.com/maps?q=Espace+Sportif+et+Culturel+Mittelhausbergen&t=&z=15&ie=UTF8&iwloc=&output=embed';
    cadre.title = 'Carte : Espace Sportif et Culturel de Mittelhausbergen';
    cadre.referrerPolicy = 'no-referrer-when-downgrade';
    document.getElementById('carte').replaceChildren(cadre);
});

// ========== ACCUEIL : lueur des lampes, posée au-dessus du tableau ==========
{
    // Position des lampes et taille de la lueur, en % du tableau
    const lampes = [[44, 7, 26], [22.5, 7.5, 18], [13.5, 13, 12], [6, 16.5, 11]];
    const zone = document.querySelector('.hero-art');
    const toile = zone.querySelector('img');
    const lueurs = lampes.map((_, i) => {
        const l = document.createElement('i');
        l.className = 'lueur';
        l.style.animationDelay = `${1.4 + i * .5}s, ${2.6 + i * .9}s`;
        l.style.animationDuration = `1.4s, ${5 + i * 1.3}s`;
        zone.append(l);
        return l;
    });
    const placer = () => {
        const L = zone.clientWidth, H = zone.clientHeight, r = 2364 / 3343;
        const l = Math.max(L, H * r), h = l / r;                       // même calcul que object-fit: cover
        const [px, py] = getComputedStyle(toile).objectPosition.split(' ').map(parseFloat);
        lampes.forEach(([x, y, t], i) => {
            const d = l * t / 100;
            lueurs[i].style.cssText += `;width:${d}px;height:${d}px;left:${(L - l) * px / 100 + l * x / 100 - d / 2}px;top:${(H - h) * py / 100 + h * y / 100 - d / 2}px`;
        });
    };
    new ResizeObserver(placer).observe(zone);
}

// ========== LE TABLEAU EN GRAND : zoom et visite guidée ==========
{
    // x, y : centre du détail ; z : part de la largeur du tableau à montrer (en %)
    const visite = [
        { x: 50, y: 50, z: 100, titre: 'La scène', texte: 'Un couple élégant, vu de dos, s’éloigne bras dessus bras dessous. Rencontre, rendez-vous, invitation ? « À chacun son scénario », répond Henri Husser.' },
        { x: 26, y: 9, z: 52, titre: 'Les lampes', texte: 'Quatre lampes jaunes, de plus en plus petites. Elles suffisent à creuser la profondeur de la salle.' },
        { x: 60, y: 20, z: 48, titre: 'Le chapeau noir', texte: 'Une grande forme noire, presque sans détail, posée sur le rouge le plus vif du tableau. L’œil y revient toujours.' },
        { x: 61, y: 37, z: 42, titre: 'La robe', texte: 'Des taches rouges et violettes qui se fondent les unes dans les autres. De près, ce sont des touches de couleur ; de loin, un tissu à fleurs.' },
        { x: 43, y: 54, z: 36, titre: 'Les deux bras', texte: 'Au centre du tableau, les bras se croisent. Un petit sac orange y accroche la lumière, au milieu des noirs.' },
        { x: 14, y: 67, z: 44, titre: 'La valise', texte: 'Il part, ou il revient ? La valise est le seul indice, et le tableau ne donne pas la réponse.' },
        { x: 24, y: 90, z: 56, titre: 'Le sol en damier', texte: 'Les carreaux penchent et entraînent toute la scène vers la gauche. On sent presque le pas des personnages.' },
        { x: 9, y: 96, z: 30, titre: 'La signature', texte: 'Tout en bas à gauche, deux initiales au pinceau : HH, pour Henri Husser, fondateur de Mittel’art. L’œuvre s’appelle « De cinq à sept ». Elle est peinte à l’acrylique sur papier torchon.' }
    ];
    const $ = id => document.getElementById(id);
    const boite = $('toile'), scene = $('toileScene'), image = $('toileImage'), legende = $('toileLegende');
    const doigts = new Map();
    let e = 1, x = 0, y = 0, rang = 0, guide = false, depart = null, dernierAppui = 0;

    const base = () => Math.min(scene.clientWidth / image.width, hauteur() / image.height);
    const hauteur = () => scene.clientHeight - (guide ? legende.offsetHeight : 0);
    const borner = (v, taille, place) => taille <= place ? (place - taille) / 2 : Math.min(0, Math.max(place - taille, v));
    function dessiner(doux) {
        e = Math.min(Math.max(e, base()), Math.max(base() * 7, 2.2));
        x = borner(x, image.width * e, scene.clientWidth);
        const haut = guide && e > base() * 1.1 ? 74 : 0;                  // laisse les boutons au-dessus du détail
        y = image.height * e <= hauteur() ? borner(y, image.height * e, hauteur()) : Math.min(haut, Math.max(hauteur() - image.height * e, y));
        image.style.transition = doux ? 'transform 1.1s cubic-bezier(.4, 0, .2, 1)' : 'none';
        image.style.transform = `translate(${x}px, ${y}px) scale(${e})`;
    }
    function zoomer(f, cx = scene.clientWidth / 2, cy = hauteur() / 2, doux) {
        const n = Math.min(Math.max(e * f, base()), Math.max(base() * 7, 2.2));
        x = cx - (cx - x) * n / e; y = cy - (cy - y) * n / e; e = n;
        dessiner(doux);
    }
    function etape(n, doux = true) {
        rang = n;
        const v = visite[n];
        $('toileTitre').textContent = v.titre;
        $('toileTexte').textContent = v.texte;
        $('toileRang').textContent = `${n + 1} / ${visite.length}`;
        $('toileAvant').disabled = !n;
        $('toileApres').textContent = n === visite.length - 1 ? 'Terminer' : 'Suivant';
        e = v.z === 100 ? base() : Math.min(scene.clientWidth, hauteur() * 1.1) / (image.width * v.z / 100);
        x = scene.clientWidth / 2 - image.width * e * v.x / 100;
        y = hauteur() / 2 - image.height * e * v.y / 100;
        dessiner(doux);
    }
    function ouvrir(g) {
        guide = g;
        legende.hidden = !g;
        if (!image.src) {
            image.addEventListener('load', () => { $('toileAttente').hidden = true; }, { once: true });
            image.addEventListener('error', () => { $('toileAttente').textContent = 'Le tableau n’a pas pu être chargé.'; }, { once: true });
            image.src = 'images/tableau-detail.webp';
        }
        boite.showModal();
        document.documentElement.style.overflow = 'hidden';
        e = 0; dessiner();
        if (g) etape(0, false);
    }
    boite.addEventListener('close', () => { document.documentElement.style.overflow = ''; doigts.clear(); });
    document.querySelectorAll('[data-visite]').forEach(b => b.addEventListener('click', () => ouvrir(b.dataset.visite === '1')));
    $('toileFermer').addEventListener('click', () => boite.close());
    $('toilePlus').addEventListener('click', () => zoomer(1.6, undefined, undefined, true));
    $('toileMoins').addEventListener('click', () => zoomer(1 / 1.6, undefined, undefined, true));
    $('toileAvant').addEventListener('click', () => etape(rang - 1));
    $('toileApres').addEventListener('click', () => rang < visite.length - 1 ? etape(rang + 1) : boite.close());
    boite.addEventListener('keydown', ev => {
        if (ev.key === '+' || ev.key === '=') zoomer(1.4, undefined, undefined, true);
        else if (ev.key === '-') zoomer(1 / 1.4, undefined, undefined, true);
        else if (guide && ev.key === 'ArrowRight' && rang < visite.length - 1) etape(rang + 1);
        else if (guide && ev.key === 'ArrowLeft' && rang) etape(rang - 1);
    });
    scene.addEventListener('wheel', ev => { ev.preventDefault(); zoomer(Math.exp(-ev.deltaY * .0016), ev.clientX, ev.clientY); }, { passive: false });
    scene.addEventListener('pointerdown', ev => {
        scene.setPointerCapture(ev.pointerId);
        doigts.set(ev.pointerId, [ev.clientX, ev.clientY]);
        depart = [ev.clientX, ev.clientY, performance.now()];
    });
    scene.addEventListener('pointermove', ev => {
        const avant = doigts.get(ev.pointerId);
        if (!avant) return;
        const autre = [...doigts].find(([id]) => id !== ev.pointerId)?.[1];
        doigts.set(ev.pointerId, [ev.clientX, ev.clientY]);
        if (autre) {
            const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
            x += (ev.clientX - avant[0]) / 2; y += (ev.clientY - avant[1]) / 2;
            zoomer(d([ev.clientX, ev.clientY], autre) / d(avant, autre), (ev.clientX + autre[0]) / 2, (ev.clientY + autre[1]) / 2);
        } else {
            x += ev.clientX - avant[0]; y += ev.clientY - avant[1];
            dessiner();
        }
    });
    const lever = ev => {
        const seul = doigts.size === 1;
        doigts.delete(ev.pointerId);
        if (ev.type !== 'pointerup' || !seul || !depart || Math.hypot(ev.clientX - depart[0], ev.clientY - depart[1]) > 12) return;
        // Double appui : agrandir, puis revenir à l'ensemble
        if (performance.now() - dernierAppui < 350) {
            e > base() * 1.5 ? (e = 0, dessiner(true)) : zoomer(3, ev.clientX, ev.clientY, true);
            dernierAppui = 0;
        } else dernierAppui = performance.now();
    };
    scene.addEventListener('pointerup', lever);
    scene.addEventListener('pointercancel', lever);
    addEventListener('resize', () => { if (boite.open) guide ? etape(rang, false) : dessiner(); });
}

// ========== INVITATION : recto et verso ==========
{
    const boite = document.getElementById('invitation');
    const carte = document.getElementById('invitationCarte');
    const bouton = document.getElementById('invitationTourner');
    const tourner = verso => {
        carte.classList.toggle('verso', verso);
        bouton.textContent = verso ? 'Voir le recto' : 'Voir le verso';
    };
    document.getElementById('voirInvitation').addEventListener('click', ev => {
        ev.preventDefault();
        boite.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); });
        tourner(false);
        boite.showModal();
    });
    for (const b of [carte, bouton]) b.addEventListener('click', () => tourner(!carte.classList.contains('verso')));
    document.getElementById('invitationFermer').addEventListener('click', () => boite.close());
    boite.addEventListener('click', ev => { if (ev.target === boite) boite.close(); });
}

// ========== ARTISTES À L'HONNEUR : une ligne par semaine, changement le lundi ==========
const HONNEUR_DEBUT = [2026, 11, 28]; // lundi 28 décembre 2026 (les mois commencent à 0)
const HONNEUR = [
    ['Henri Husser'],
    ['Daniel Jung', 'Jocelyne Clerc', 'Claude Mato'],
    ['Jean-Jacques Helwig', 'Solange Kiessling', 'Stefan Beiu'],
    ['Victor Grusevan', 'Éliane Karakaya', 'Paul Riethmuller'],
    ['Brigitte Di Scala', 'René Roth', 'Nicole Kopp'],
    ['Françoise Maillet', 'Peggy Nullans', 'Roland Perret'],
    ['Patrick Chaboud', 'Jordane Desjardins', 'Sophie Gouvion'],
    ['Jaime Olivares', 'Anne Lombardi'],
    ['Pierre Zanuttini', 'Liliane Frattaroli'],
    ['Claude Bernhart', 'Théo Sauer']
];
const carteDe = nom => [...document.querySelectorAll('.artiste-item')].find(c => c.querySelector('h4').textContent === nom);
const ancre = nom => 'artiste-' + nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, '-');

function ouvrirCarte(carte) {
    // Vider la recherche sans activer le champ : sur téléphone, cela ouvrirait le clavier
    const recherche = document.getElementById('artistSearch');
    recherche.value = '';
    document.querySelector('.filter-btn[data-filter="all"]').click();
    recherche.dispatchEvent(new Event('input'));
    carte.focus({ preventScroll: true });
    carte.scrollIntoView({ block: 'center' });
    // Retourner la carte une fois le défilement terminé
    let avant = null, stable = 0, tours = 0;
    const attente = setInterval(() => {
        stable = scrollY === avant ? stable + 1 : 0;
        avant = scrollY;
        if (stable < 3 && ++tours < 40) return;
        clearInterval(attente);
        if (!carte.classList.contains('flipped')) carte.click();
        carte.classList.add('reperee');
        setTimeout(() => carte.classList.remove('reperee'), 3000);
    }, 80);
}

async function partagerArtiste(nom, lien = ancre(nom)) {
    const url = shareUrl.split('#')[0] + '#' + lien;
    const text = `${nom} expose à Mittel’art, les 6 et 7 mars 2027 à Mittelhausbergen.`;
    try {
        if (navigator.share) await navigator.share({ title: `${nom} à Mittel’art 2027`, text, url });
        else { await navigator.clipboard.writeText(`${text} ${url}`); showToast('Lien copié, prêt à coller !'); }
    } catch (e) {
        if (e.name !== 'AbortError') showToast('Le partage n’a pas fonctionné');
    }
}

// Œuvre montrée dans l'encart à la place de l'image de la carte (facultatif) : fichier, cadrage
const HONNEUR_IMAGES = {
    'Henri Husser': ['images/oeuvres/henri-husser-cirque.webp', '50% 0']
};
function semaineHonneur() {
    const [a, m, j] = HONNEUR_DEBUT, d = new Date();
    return Math.max(0, Math.floor(Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(a, m, j)) / 864e5) / 7));
}

function afficherHonneur() {
    const [a, m, j] = HONNEUR_DEBUT, n = semaineHonneur();
    const bloc = document.getElementById('honneur');
    bloc.hidden = n >= HONNEUR.length;
    if (bloc.hidden) return;
    const fin = new Date(a, m, j + 7 * n + 6);
    document.getElementById('honneurDate').textContent = 'Jusqu’au ' + fin.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    const suite = HONNEUR[n + 1];
    document.getElementById('honneurSuite').textContent = suite ? 'La semaine prochaine : ' + suite.join(', ').replace(/, ([^,]*)$/, ' et $1') : '';
    const liste = document.getElementById('honneurListe');
    liste.classList.toggle('seul', HONNEUR[n].length === 1);
    liste.replaceChildren(...HONNEUR[n].map(nom => {
        const carte = carteDe(nom), el = document.createElement('article'), texte = document.createElement('div');
        el.style.cssText = carte.style.cssText;
        const titre = document.createElement('h4'), actions = document.createElement('div');
        titre.textContent = nom;
        texte.className = 'honneur-texte';
        actions.className = 'honneur-actions';
        const bouton = (libelle, action) => {
            const b = document.createElement('button');
            b.type = 'button'; b.textContent = libelle; b.setAttribute('aria-label', `${libelle} : ${nom}`);
            b.addEventListener('click', action);
            actions.append(b);
        };
        const visite = carte.querySelector('[data-visite]');
        if (visite) bouton('Le tableau de l’affiche', () => visite.click());
        const salle = carte.querySelector('[data-salle]');
        if (salle) bouton('Voir ses œuvres', () => salle.click());
        bouton('Voir sa carte', () => ouvrirCarte(carte));
        bouton('Partager', () => partagerArtiste(nom));
        texte.append(titre, carte.querySelector('.verso-specialite').cloneNode(true));
        const mot = carte.querySelector('.artiste-mot');
        if (mot) texte.append(mot.cloneNode(true));
        texte.append(actions);
        const avatar = carte.querySelector('.artiste-avatar').cloneNode(true), image = HONNEUR_IMAGES[nom];
        if (image) {
            const img = avatar.querySelector('img') || document.createElement('img');
            img.src = image[0]; img.alt = ''; img.style.objectPosition = image[1];
            avatar.replaceChildren(img);
        }
        el.append(avatar, texte);
        return el;
    }));
}
afficherHonneur();

// Un lien partagé (#artiste-nom) ouvre directement la carte
function ouvrirLienArtiste() {
    const carte = location.hash.startsWith('#artiste-') && [...document.querySelectorAll('.artiste-item')].find(c => '#' + ancre(c.querySelector('h4').textContent) === location.hash);
    if (carte) ouvrirCarte(carte);
}
window.addEventListener('load', () => setTimeout(ouvrirLienArtiste, 300));
window.addEventListener('hashchange', ouvrirLienArtiste);

// ========== ŒUVRES : une salle par artiste, depuis oeuvres.json ==========
// Présentation homogène des textes saisis par les artistes : seul l'affichage change, leur saisie reste intacte.
// Un titre tout en majuscules perd ses accents et ses noms propres : on les rétablit ici.
const TITRES = { 'Evasion': 'Évasion', 'REALITE AMUSANTE': 'Réalité amusante' };
function soigner(t) {
    t = (t || '').trim().replace(/\s+/g, ' ').replace(/'/g, '’').replace(/’ (?=\p{L})/gu, '’').replace(/(c|s|ch|m)oeur/gi, '$1œur').replace(/oeuvre/g, 'œuvre')
        .replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
    if (/\p{L}{2}/u.test(t) && t === t.toUpperCase()) t = t.toLowerCase();
    return t.charAt(0).toUpperCase() + t.slice(1);
}
function presenter(o) {
    const taille = (o.dimensions || '').trim(), n = '\\d+(?:[.,]\\d+)?';
    const mesure = new RegExp(`^${n}(\\s*[x×*/]\\s*${n}){1,2}\\s*(cms?)?[\\s.;]*$`, 'i').test(taille);
    return { ...o, titre: TITRES[(o.titre || '').trim()] || soigner(o.titre), technique: soigner(o.technique), dimensions: mesure ? taille.match(new RegExp(n, 'g')).join(' × ') + ' cm' : taille };
}
// S'y ajoutent les photos déposées par les artistes et validées par Henri (service à part, lu à chaque visite)
const DEPOT = 'https://lhusser.fr/mittelart-photos/';
const deposees = fetch(DEPOT + 'oeuvres.php', { signal: AbortSignal.timeout?.(5000) }).then(r => r.json()).then(j => { if (!j.ok) throw 0; return j; }).catch(() => null);
Promise.all([fetch('oeuvres.json').then(r => r.json()), deposees]).then(([oeuvres, depot]) => {
    const $ = id => document.getElementById(id);
    if (depot) {
        oeuvres.push(...depot.oeuvres.filter(o => carteDe(o.artiste)).map(presenter));
        document.querySelectorAll('.deposer').forEach(e => { e.hidden = false; });
        for (const nom in depot.phrases) {
            const verso = carteDe(nom)?.querySelector('.verso-specialite'); if (!verso) continue;
            const mot = verso.parentNode.querySelector('.artiste-mot') || verso.parentNode.insertBefore(document.createElement('p'), verso.nextSibling);
            mot.className = 'artiste-mot' + (depot.phrases[nom].length > 75 ? ' long' : ''); mot.textContent = `«\u00a0${soigner(depot.phrases[nom])}\u00a0»`;
        }
    }
    if (!oeuvres.length) return;
    const creer = (balise, texte, classe) => { const e = document.createElement(balise); if (texte) e.textContent = texte; if (classe) e.className = classe; return e; };
    const boite = $('oeuvre');
    const lienSalle = nom => ancre(nom).replace('artiste-', 'salle-');
    const compte = n => n + (n > 1 ? ' œuvres' : ' œuvre');

    // Les salles, en commençant par les artistes à l'honneur cette semaine
    const n = semaineHonneur() % HONNEUR.length;
    const ordre = [...HONNEUR.slice(n), ...HONNEUR.slice(0, n)].flat();
    const place = nom => { const i = ordre.indexOf(nom); return i < 0 ? 999 : i; };
    const salles = [...new Set(oeuvres.map(o => o.artiste))].sort((a, b) => place(a) - place(b))
        .map(nom => ({ nom, carte: carteDe(nom), oeuvres: oeuvres.filter(o => o.artiste === nom) }));
    const seule = salles.length === 1;
    let salle = salles[0], rang = 0, filtre = 'tous';

    // ---------- L'œuvre en grand
    function montrer(k) {
        const l = salle.oeuvres;
        rang = (k + l.length) % l.length;
        const o = l[rang], i = $('oeuvreImage');
        i.width = o.largeur; i.height = o.hauteur;
        i.src = o.image; i.alt = o.description || `${o.titre || 'Œuvre'}, ${o.artiste}`;
        $('oeuvreTitre').textContent = o.titre || o.artiste;
        $('oeuvreArtiste').textContent = o.titre ? o.artiste : '';
        $('oeuvreFiche').textContent = [o.technique, o.dimensions, o.annee].filter(Boolean).join(', ');
        $('oeuvreRang').textContent = l.length > 1 ? `${rang + 1} sur ${l.length}` : '';
        $('oeuvreVoir').hidden = !salle.carte;
        $('oeuvreAvant').hidden = $('oeuvreApres').hidden = l.length < 2;
        new Image().src = l[(rang + 1) % l.length].image;
    }
    const cadre = (o, action) => {
        const b = creer('button'), i = new Image(o.largeur, o.hauteur);
        b.type = 'button';
        b.style.setProperty('--r', o.largeur / o.hauteur);
        i.loading = 'lazy'; i.src = o.image; i.alt = o.description || '';
        b.append(i);
        b.addEventListener('click', action);
        return b;
    };

    // ---------- L'entrée : une œuvre par artiste
    const familles = { peinture: 'Peintures', sculpture: 'Sculptures', autre: 'Autres techniques' };
    const famille = s => { const t = s.carte?.dataset.specialty; return t === 'mixed' ? ['peinture', 'sculpture'] : [familles[t] ? t : 'autre']; };
    function entree() {
        $('murTitre').hidden = false;
        $('murIntro').textContent = 'Choisissez un artiste pour entrer dans sa salle.';
        $('salleTete').hidden = $('salleSuite').hidden = $('murNote').hidden = true;
        const presentes = Object.keys(familles).filter(f => salles.some(s => famille(s).includes(f)));
        $('sallesFiltres').hidden = salles.length < 4 || presentes.length < 2;
        $('sallesFiltres').replaceChildren(...['tous', ...presentes].map(f => {
            const b = creer('button', familles[f] || 'Tous');
            b.type = 'button'; b.setAttribute('aria-pressed', f === filtre);
            b.addEventListener('click', () => { filtre = f; entree(); $('sallesFiltres').querySelector('[aria-pressed="true"]').focus(); });
            return b;
        }));
        $('accrochage').replaceChildren(...salles.filter(s => filtre === 'tous' || famille(s).includes(filtre)).map(s => {
            const b = cadre(s.oeuvres[0], () => { location.hash = lienSalle(s.nom); });
            b.classList.add('porte');
            b.append(creer('strong', s.nom), creer('small', compte(s.oeuvres.length)));
            return b;
        }));
    }

    // ---------- Une salle
    function entrer(s) {
        salle = s;
        $('accrochage').replaceChildren(...s.oeuvres.map((o, k) => {
            const b = cadre(o, () => { montrer(k); boite.showModal(); });
            if (o.titre) b.append(creer('span', o.titre)); else b.setAttribute('aria-label', o.description || `Œuvre ${k + 1}, ${o.artiste}`);
            return b;
        }));
        $('murNote').hidden = !s.oeuvres.some(o => o.provisoire);
        $('sallesFiltres').hidden = true;
        $('murTitre').hidden = !seule;
        $('salleTete').hidden = $('salleSuite').hidden = seule;
        if (seule) { $('murIntro').textContent = `Pour commencer, les œuvres de ${s.nom}. Touchez une œuvre pour la voir en grand.`; return; }
        const lien = (texte, cible) => { const a = creer('a', texte); a.href = '#' + cible; return a; };
        const actions = creer('div', '', 'salle-actions'), mot = s.carte?.querySelector('.artiste-mot');
        const bouton = (texte, action) => { const b = creer('button', texte); b.type = 'button'; b.addEventListener('click', action); actions.append(b); };
        actions.append(lien('← Toutes les salles', 'oeuvres'));
        if (s.carte) bouton('Voir sa carte', () => ouvrirCarte(s.carte));
        bouton('Partager cette salle', () => partagerArtiste(s.nom, lienSalle(s.nom)));
        const technique = s.carte?.querySelector('.verso-specialite').textContent;
        $('salleTete').replaceChildren(creer('h2', s.nom), creer('p', [technique, compte(s.oeuvres.length)].filter(Boolean).join(', ')), ...(mot ? [creer('blockquote', mot.textContent)] : []), actions);
        const k = salles.indexOf(s), avant = salles[(k + salles.length - 1) % salles.length], apres = salles[(k + 1) % salles.length];
        $('salleSuite').replaceChildren(...(avant === apres ? [] : [lien('← ' + avant.nom, lienSalle(avant.nom))]), lien(apres.nom + ' →', lienSalle(apres.nom)));
    }

    // ---------- Adresses : #oeuvres et #salle-prenom-nom (le bouton Retour du téléphone fonctionne)
    function suivreAdresse() {
        const h = location.hash.slice(1), s = salles.find(x => lienSalle(x.nom) === h);
        if (!s && h !== 'oeuvres') return;
        if (s) entrer(s); else if (!seule) entree();
        $('oeuvres').scrollIntoView();
        if (s && !seule) $('salleTete').focus({ preventScroll: true });
    }
    if (seule) entrer(salle); else entree();
    $('oeuvres').hidden = false;
    window.addEventListener('hashchange', suivreAdresse);
    document.addEventListener('click', e => { // le lien de la salle déjà affichée ne change pas l'adresse
        const a = e.target.closest('a[href^="#salle-"], a[href="#oeuvres"]');
        if (!a) return;
        if (a.getAttribute('href') === location.hash) suivreAdresse();
        else if (e.defaultPrevented) location.hash = a.getAttribute('href'); // lien « Œuvres » du menu : retour à l'entrée
    });

    // ---------- Les cartes des artistes : photo au recto, « Ses œuvres » au verso
    salles.forEach(s => {
        if (!s.carte) return;
        const avatar = s.carte.querySelector('.artiste-avatar'), o = s.oeuvres[0];
        if (!avatar.firstChild) {
            avatar.append(Object.assign(new Image(), { src: o.image, alt: '', loading: 'lazy' }));
            s.carte.classList.add('avec-photo');
            s.carte.style.setProperty('--p', `url(${new URL(o.image, document.baseURI)})`);
        }
        const verso = s.carte.querySelector('.artiste-contact'), a = creer('a', '', 'artiste-link');
        a.href = '#' + lienSalle(s.nom); a.dataset.salle = '';
        a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 5h18v14H3zM7 9h10v6H7z"/></svg>';
        a.append(creer('span', 'Ses œuvres'));
        verso.querySelector('.sans-lien')?.remove();
        verso.prepend(a);
        verso.classList.toggle('serre', verso.querySelectorAll('.artiste-link').length > 3);
    });
    afficherHonneur();
    if (/^#(oeuvres|salle-)/.test(location.hash)) setTimeout(suivreAdresse, 350);

    $('oeuvreAvant').addEventListener('click', () => montrer(rang - 1));
    $('oeuvreApres').addEventListener('click', () => montrer(rang + 1));
    $('oeuvreFermer').addEventListener('click', () => boite.close());
    $('oeuvreVoir').addEventListener('click', () => { boite.close(); ouvrirCarte(salle.carte); });
    boite.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') montrer(rang - 1); if (e.key === 'ArrowRight') montrer(rang + 1); });
    let debut = null;
    boite.addEventListener('touchstart', e => { debut = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    boite.addEventListener('touchend', e => {
        const d = debut === null ? 0 : e.changedTouches[0].clientX - debut;
        if (Math.abs(d) > 60) montrer(rang + (d < 0 ? 1 : -1));
    });
}).catch(() => {});
