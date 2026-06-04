/* ===== WELCOME OVERLAY + AUDIO ===== */
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('welcomeOverlay');
  const btn = document.getElementById('welcomeBtn');
  const audio = document.getElementById('introAudio');

  if (!btn || !overlay) return;

  btn.addEventListener('click', () => {
    if (audio) audio.play();
    overlay.classList.add('hidden');
    setTimeout(() => overlay.remove(), 900);
  });
});

/* ===== TRANSLATIONS ===== */
const translations = {
  it: {
    "nav.struttura": "La Struttura",
    "nav.camere": "Le Camere",
    "nav.servizi": "Servizi",
    "nav.galleria": "Galleria",
    "nav.prenota": "Prenota",
    "hero.eyebrow": "Porto Cesareo · Leverano · Salento",
    "hero.title": "Il tuo rifugio<br/>nel cuore del Salento",
    "hero.subtitle": "A 500 metri dal mare, tra profumo di ulivi e ospitalità autentica",
    "hero.cta": "Prenota il tuo soggiorno",
    "struttura.label": "La Struttura",
    "struttura.title": "Il vostro piccolo angolo di paradiso",
    "struttura.desc": "Benvenuti ad Anima&Core Salento, dove il profumo del mare si mescola alla magia dell'estate pugliese. Un rifugio esclusivo a 500 metri dalla spiaggia di Porto Cesareo, con giardino privato e l'abbraccio caldo di chi ama il Salento come voi.",
    "struttura.f1.title": "A 500m dal Mare",
    "struttura.f1.desc": "Porto Cesareo e le sue acque cristalline sono a pochi passi da voi.",
    "struttura.f2.title": "Giardino Privato",
    "struttura.f2.desc": "5.000 m² di giardino mediterraneo, ideale per bambini e barbecue sotto le stelle.",
    "struttura.f3.title": "Wi-Fi Gratuito",
    "struttura.f3.desc": "Connessione internet inclusa in tutto l'alloggio.",
    "struttura.f4.title": "Accoglienza Multilingue",
    "struttura.f4.desc": "Parliamo italiano, inglese e vi accogliamo come di casa.",
    "camere.label": "Le Camere",
    "camere.title": "Due location, un'anima sola",
    "camere.desc": "Scegliete il vostro rifugio tra il fresco del mare di Porto Cesareo e l'atmosfera intima di Leverano.",
    "camere.pc.title": "Porto Cesareo",
    "camere.pc.desc": "Il nostro alloggio affacciato sul Salento balneare. A soli 500 metri dalla spiaggia, con giardino privato perfetto per barbecue e serate conviviali. Supermercati, bar e ristoranti entro 200 metri.",
    "camere.pc.d1": "🌊 500m dalla spiaggia",
    "camere.pc.d2": "🌳 Giardino privato 5.000m²",
    "camere.pc.d3": "🛒 Servizi entro 200m",
    "camere.pc.d4": "🔥 Barbecue disponibile",
    "camere.lev.title": "Leverano",
    "camere.lev.desc": "Un ambiente ovattato, senza spigoli. Luci soffuse, tranquillità assoluta e il calore di uno spazio intimo nel cuore del Salento rurale. Ideale per una fuga romantica o un ritiro rigenerante.",
    "camere.lev.d1": "🕯️ Atmosfera intima e romantica",
    "camere.lev.d2": "🌾 Entroterra salentino",
    "camere.lev.d3": "🤫 Massima tranquillità",
    "camere.lev.d4": "📍 Via Canne 8, Leverano",
    "camere.cta": "Richiedi disponibilità",
    "servizi.label": "Servizi",
    "servizi.title": "Relax e avventura, tutto incluso",
    "servizi.desc": "Anima&Core Salento vi offre un soggiorno all'insegna del relax e dell'avventura. Attività in mare, esplorazioni nell'entroterra, serate sotto le stelle.",
    "servizi.s1.title": "Barca 25cc",
    "servizi.s1.desc": "Naviga senza patente lungo la costa salentina e scopri le calette nascoste.",
    "servizi.s2.title": "Canoa e Pedalò",
    "servizi.s2.desc": "Divertiti ed esplora le acque trasparenti di Porto Cesareo in totale libertà.",
    "servizi.s3.title": "Bici e Auto d'Epoca",
    "servizi.s3.desc": "Scopri l'entroterra e vivi un'atmosfera senza tempo tra borghi e ulivi millenari.",
    "servizi.s4.title": "Barbecue sotto le Stelle",
    "servizi.s4.desc": "Serate suggestive e conviviali nel giardino mediterraneo, circondati dalla natura.",
    "servizi.s5.title": "Wi-Fi Gratuito",
    "servizi.s5.desc": "Connessione veloce inclusa in tutto il soggiorno.",
    "servizi.s6.title": "Giardino Mediterraneo",
    "servizi.s6.desc": "5.000 m² di verde per bambini, passeggiate e momenti di pace autentica.",
    "dintorni.label": "I Dintorni",
    "dintorni.title": "Viaggio nella Natura Mediterranea",
    "dintorni.desc": "Il Salento è un tesoro da scoprire. Porto Cesareo, il Parco Naturale Regionale, Lecce barocca, i borghi bianchi e le spiagge incontaminate. Ogni giorno una scoperta diversa, ogni sera un tramonto da ricordare.",
    "dintorni.d1": "Spiagge di Porto Cesareo",
    "dintorni.d2": "Parco Naturale Regionale Porto Cesareo",
    "dintorni.d3": "Lecce – La Firenze del Sud",
    "dintorni.d4": "Gallipoli e le sue spiagge",
    "dintorni.d5": "Santa Maria di Leuca, capo d'Italia",
    "galleria.label": "Galleria",
    "galleria.title": "Scorci di Salento",
    "arrivare.label": "Come Arrivare",
    "arrivare.title": "Trovaci facilmente",
    "arrivare.pc.title": "Porto Cesareo",
    "arrivare.lev.title": "Leverano",
    "arrivare.directions": "Ottieni indicazioni",
    "prenota.label": "Per Prenotare",
    "prenota.title": "Inizia la tua vacanza in Salento",
    "prenota.desc": "Contattaci per verificare la disponibilità e ricevere il miglior prezzo diretto. Rispondiamo entro poche ore.",
    "form.nome": "Nome e Cognome",
    "form.telefono": "Telefono",
    "form.location": "Struttura di interesse",
    "form.location.choose": "Scegli...",
    "form.location.pc": "Porto Cesareo",
    "form.location.lev": "Leverano",
    "form.location.both": "Entrambe",
    "form.messaggio": "Messaggio",
    "form.invia": "Invia Richiesta",
    "form.note": "Risponderemo entro 24 ore.",
    "footer.tagline": "Il tuo rifugio nel cuore del Salento",
    "footer.navigate": "Naviga",
    "footer.contacts": "Contatti",
    "footer.addresses": "Dove Siamo",
    "footer.rights": "Tutti i diritti riservati."
  },
  en: {
    "nav.struttura": "The Property",
    "nav.camere": "Rooms",
    "nav.servizi": "Services",
    "nav.galleria": "Gallery",
    "nav.prenota": "Book",
    "hero.eyebrow": "Porto Cesareo · Leverano · Puglia, Italy",
    "hero.title": "Your retreat<br/>in the heart of Salento",
    "hero.subtitle": "500 metres from the sea, surrounded by olive trees and authentic hospitality",
    "hero.cta": "Book your stay",
    "struttura.label": "The Property",
    "struttura.title": "Your little corner of paradise",
    "struttura.desc": "Welcome to Anima&Core Salento, where the scent of the sea blends with the magic of a Puglian summer. An exclusive retreat just 500 metres from the beach of Porto Cesareo, with a private garden and the warm embrace of those who love Salento as much as you do.",
    "struttura.f1.title": "500m from the Sea",
    "struttura.f1.desc": "Porto Cesareo and its crystal-clear waters are just a short walk away.",
    "struttura.f2.title": "Private Garden",
    "struttura.f2.desc": "5,000 m² of Mediterranean garden, perfect for children and star-lit barbecues.",
    "struttura.f3.title": "Free Wi-Fi",
    "struttura.f3.desc": "Internet connection included throughout the property.",
    "struttura.f4.title": "Multilingual Welcome",
    "struttura.f4.desc": "We speak Italian and English and make you feel right at home.",
    "camere.label": "Rooms",
    "camere.title": "Two locations, one soul",
    "camere.desc": "Choose your retreat between the seaside freshness of Porto Cesareo and the intimate atmosphere of Leverano.",
    "camere.pc.title": "Porto Cesareo",
    "camere.pc.desc": "Our accommodation overlooking the seaside of Salento. Just 500 metres from the beach, with a private garden perfect for barbecues and convivial evenings. Supermarkets, bars and restaurants within 200 metres.",
    "camere.pc.d1": "🌊 500m from the beach",
    "camere.pc.d2": "🌳 Private garden 5,000m²",
    "camere.pc.d3": "🛒 Amenities within 200m",
    "camere.pc.d4": "🔥 Barbecue available",
    "camere.lev.title": "Leverano",
    "camere.lev.desc": "A cushioned atmosphere, smooth and quiet. Soft lighting, absolute tranquillity and the warmth of an intimate space in the heart of rural Salento. Perfect for a romantic getaway or a rejuvenating retreat.",
    "camere.lev.d1": "🕯️ Intimate and romantic atmosphere",
    "camere.lev.d2": "🌾 Rural Salento countryside",
    "camere.lev.d3": "🤫 Maximum peace and quiet",
    "camere.lev.d4": "📍 Via Canne 8, Leverano",
    "camere.cta": "Check availability",
    "servizi.label": "Services",
    "servizi.title": "Relaxation and adventure, all included",
    "servizi.desc": "Anima&Core Salento offers you a stay focused on relaxation and adventure. Water activities, inland explorations, evenings under the stars.",
    "servizi.s1.title": "25cc Boat",
    "servizi.s1.desc": "Navigate licence-free along the Salento coast and discover hidden coves.",
    "servizi.s2.title": "Kayak & Pedalo",
    "servizi.s2.desc": "Have fun and explore the transparent waters of Porto Cesareo in total freedom.",
    "servizi.s3.title": "Bikes & Vintage Cars",
    "servizi.s3.desc": "Discover the hinterland and experience a timeless atmosphere among ancient villages and olive trees.",
    "servizi.s4.title": "Barbecue under the Stars",
    "servizi.s4.desc": "Evocative and convivial evenings in the Mediterranean garden, surrounded by nature.",
    "servizi.s5.title": "Free Wi-Fi",
    "servizi.s5.desc": "Fast connection included throughout your stay.",
    "servizi.s6.title": "Mediterranean Garden",
    "servizi.s6.desc": "5,000 m² of greenery for children, walks and moments of authentic peace.",
    "dintorni.label": "Surroundings",
    "dintorni.title": "Journey through Mediterranean Nature",
    "dintorni.desc": "Salento is a treasure to discover. Porto Cesareo, the Regional Nature Park, baroque Lecce, white villages and unspoiled beaches. A new discovery every day, a sunset to remember every evening.",
    "dintorni.d1": "Porto Cesareo beaches",
    "dintorni.d2": "Porto Cesareo Regional Nature Park",
    "dintorni.d3": "Lecce – the Florence of the South",
    "dintorni.d4": "Gallipoli and its beaches",
    "dintorni.d5": "Santa Maria di Leuca, the tip of Italy",
    "galleria.label": "Gallery",
    "galleria.title": "Glimpses of Salento",
    "arrivare.label": "Getting Here",
    "arrivare.title": "Find us easily",
    "arrivare.pc.title": "Porto Cesareo",
    "arrivare.lev.title": "Leverano",
    "arrivare.directions": "Get directions",
    "prenota.label": "Book Your Stay",
    "prenota.title": "Start your Salento holiday",
    "prenota.desc": "Contact us to check availability and get the best direct rate. We reply within a few hours.",
    "form.nome": "Full Name",
    "form.telefono": "Phone",
    "form.location": "Property of interest",
    "form.location.choose": "Choose...",
    "form.location.pc": "Porto Cesareo",
    "form.location.lev": "Leverano",
    "form.location.both": "Both",
    "form.messaggio": "Message",
    "form.invia": "Send Request",
    "form.note": "We'll reply within 24 hours.",
    "footer.tagline": "Your retreat in the heart of Salento",
    "footer.navigate": "Navigate",
    "footer.contacts": "Contacts",
    "footer.addresses": "Where We Are",
    "footer.rights": "All rights reserved."
  }
};

/* ===== LANGUAGE SWITCHER ===== */
let currentLang = 'it';

function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        // leave placeholder alone
      } else if (key === 'hero.title') {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ===== MOBILE NAV ===== */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

/* ===== GALLERY LIGHTBOX ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const galleryItems = document.querySelectorAll('.gallery-item');
let currentIndex = 0;
const images = [];

galleryItems.forEach((item, i) => {
  const img = item.querySelector('img');
  images.push({ src: img.src, alt: img.alt });

  item.addEventListener('click', () => {
    currentIndex = i;
    openLightbox(i);
  });
});

function openLightbox(index) {
  lightboxImg.src = images[index].src;
  lightboxImg.alt = images[index].alt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);

document.getElementById('lightboxPrev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  openLightbox(currentIndex);
});

document.getElementById('lightboxNext').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  openLightbox(currentIndex);
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    openLightbox(currentIndex);
  }
  if (e.key === 'ArrowRight') {
    currentIndex = (currentIndex + 1) % images.length;
    openLightbox(currentIndex);
  }
});

/* ===== CONTACT FORM ===== */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const nome = form.nome.value.trim();
  const email = form.email.value.trim();
  const telefono = form.telefono.value.trim();
  const location = form.location.value;
  const messaggio = form.messaggio.value.trim();

  const subject = encodeURIComponent('Richiesta di prenotazione – Anima&Core Salento');
  const body = encodeURIComponent(
    `Nome: ${nome}\nEmail: ${email}\nTelefono: ${telefono}\nStruttura: ${location}\n\n${messaggio}`
  );

  window.location.href = `mailto:DeCarlo.Andrea@yahoo.com?subject=${subject}&body=${body}`;
}

/* ===== SMOOTH SCROLL OFFSET (per navbar fissa) ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ===== INTERSECTION OBSERVER (fade-in) ===== */
const fadeEls = document.querySelectorAll('.feature-item, .service-card, .room-card, .location-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});

/* ===== CAROUSEL ===== */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
    const track = wrapper.querySelector('.room-photos-carousel');
    const prev  = wrapper.querySelector('.carousel-prev');
    const next  = wrapper.querySelector('.carousel-next');
    let autoInterval = null;

    function itemWidth() {
      const item = track.children[0];
      return item ? item.offsetWidth + 10 : 200;
    }

    function updateBtns() {
      prev.disabled = track.scrollLeft <= 0;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    }

    function scrollBy(dir) {
      track.scrollBy({ left: dir * itemWidth() * 2, behavior: 'smooth' });
    }

    function stepForward() {
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      if (atEnd) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: itemWidth(), behavior: 'smooth' });
      }
    }

    function startAuto() {
      if (autoInterval) return;
      autoInterval = setInterval(stepForward, 1200);
    }

    function stopAuto() {
      clearInterval(autoInterval);
      autoInterval = null;
    }

    prev.addEventListener('click', () => { stopAuto(); scrollBy(-1); });
    next.addEventListener('click', () => { stopAuto(); scrollBy(1); });
    track.addEventListener('scroll', updateBtns);
    wrapper.addEventListener('mouseenter', startAuto);
    wrapper.addEventListener('mouseleave', stopAuto);
    updateBtns();

    // Lightbox on photo click
    const photos = Array.from(track.querySelectorAll('.room-photo img'));
    photos.forEach((img, i) => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => {
        const lb = document.getElementById('lightbox');
        const lbImg = document.getElementById('lightboxImg');
        let idx = i;
        function show(n) {
          idx = (n + photos.length) % photos.length;
          lbImg.src = photos[idx].src;
          lbImg.alt = photos[idx].alt;
        }
        show(i);
        lb.classList.add('active');
        document.body.style.overflow = 'hidden';
        document.getElementById('lightboxPrev').onclick = () => show(idx - 1);
        document.getElementById('lightboxNext').onclick = () => show(idx + 1);
      });
    });
  });
});
