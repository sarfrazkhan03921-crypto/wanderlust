// --- DATA STORE ---
const packageDetails = {
    'bali': {
        title: "Bali, Indonesia",
        price: "$1,299",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Discover the Island of the Gods. From the spiritual temples of Ubud to the pristine beaches of Nusa Dua, this 7-day journey covers the very best of Bali. Includes surfing lessons, cooking classes, and a sunset dinner at Jimbaran Bay.",
        highlights: ["Stay in a 5-Star Jungle Resort", "Private Temple Tour in Ubud", "Snorkeling with Manta Rays", "Traditional Balinese Massage"]
    },
    'kyoto': {
        title: "Kyoto, Japan",
        price: "$1,850",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "Step back in time in Japan's cultural capital. Walk through the thousands of vermilion torii gates at Fushimi Inari, sip matcha in a traditional tea house, and spot Geishas in Gion. A perfect blend of history and modernity.",
        highlights: ["Tea Ceremony with a Master", "Bullet Train Experience", "Arashiyama Bamboo Grove Walk", "Kaiseki Dinner Experience"]
    },
    'italy': {
        title: "Cinque Terre, Italy",
        price: "$2,100",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        desc: "The five towns of Cinque Terre are a UNESCO World Heritage site known for their colorful houses and dramatic coastline. Enjoy wine tasting in local vineyards, boat tours, and hiking the famous Sentiero Azzurro.",
        highlights: ["Private Boat Tour at Sunset", "Wine Tasting in Manarola", "Pesto Making Class", "Coastal Hiking Pass Included"]
    }
};

let currentDestination = "General Booking";

// --- THEME ---
function toggleTheme() {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.theme = 'light';
    } else {
        html.classList.add('dark');
        localStorage.theme = 'dark';
    }
}
// Init Theme
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
}

// --- NAVIGATION & SEARCH ---
function scrollToSection(id) {
    const element = document.getElementById(id);
    if(element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function handleEnter(e) { if(e.key === 'Enter') performSearch(); }

function quickSearch(term) {
    document.getElementById('searchInput').value = term;
    performSearch();
}

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const packagesSection = document.getElementById('packages');
    const cards = document.querySelectorAll('.package-card');
    const noResults = document.getElementById('noResults');
    let hasResults = false;

    packagesSection.scrollIntoView({ behavior: 'smooth' });

    cards.forEach(card => {
        const tags = card.getAttribute('data-tags');
        if (query === '' || tags.includes(query)) {
            card.style.display = 'block';
            hasResults = true;
        } else {
            card.style.display = 'none';
        }
    });

    if(hasResults) {
        noResults.classList.add('hidden');
    } else {
        noResults.classList.remove('hidden');
    }
}

function resetSearch() {
    document.getElementById('searchInput').value = '';
    performSearch();
}

// --- MODAL LOGIC ---
function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

function openGenericModal(title) {
    document.getElementById('infoTitle').innerText = title;
    openModal('infoModal');
}

function openDetails(pkgKey) {
    const data = packageDetails[pkgKey];
    if(!data) return;

    currentDestination = data.title; // Store for booking

    document.getElementById('modalImage').style.backgroundImage = `url('${data.image}')`;
    document.getElementById('modalTitle').innerText = data.title;
    document.getElementById('modalPrice').innerText = data.price;
    document.getElementById('modalDesc').innerText = data.desc;

    // Clear and rebuild highlights
    const list = document.getElementById('modalHighlights');
    list.innerHTML = '';
    data.highlights.forEach(item => {
        const li = document.createElement('li');
        li.className = 'flex items-center gap-2';
        li.innerHTML = `<i class="fa-solid fa-check text-green-500"></i> ${item}`;
        list.appendChild(li);
    });

    openModal('detailsModal');
}

function openBookingModal(dest) {
    document.getElementById('bookDestination').value = dest;
    openModal('bookingModal');
}

function openBookingModalFromDetails() {
    closeModal('detailsModal');
    setTimeout(() => {
        document.getElementById('bookDestination').value = currentDestination;
        openModal('bookingModal');
    }, 300);
}

// --- FORM HANDLING ---
function handleBooking(e) {
    e.preventDefault();
    const btn = document.getElementById('bookBtn');
    const originalContent = btn.innerHTML;
    
    // Loading state
    btn.innerHTML = '<div class="loader"></div> Processing...';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.disabled = false;
        closeModal('bookingModal');
        showSuccess("Booking confirmed! Check your email.");
        e.target.reset();
    }, 1500);
}

function handleNewsletter(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button');
    btn.innerText = "Joining...";
    
    setTimeout(() => {
        btn.innerText = "Join";
        showSuccess("Thanks for subscribing!");
        form.reset();
    }, 1000);
}

function showSuccess(msg) {
    const alertBox = document.getElementById('successAlert');
    document.getElementById('successMsg').innerText = msg;
    alertBox.classList.remove('translate-x-full');
    
    setTimeout(() => {
        alertBox.classList.add('translate-x-full');
    }, 3000);
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    }
});