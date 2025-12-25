const pawContainer = document.getElementById('paw-container');
const numPaws = 15; 

for (let i = 0; i < numPaws; i++) {
    const paw = document.createElement('img');
    paw.src = 'paws (1).png';        
    paw.classList.add('paw');

    // Random position
    paw.style.top = Math.random() * 100 + 'vh';
    paw.style.left = Math.random() * 100 + 'vw';

    // Random rotation
    paw.style.transform = `rotate(${Math.random() * 360}deg)`;

    pawContainer.appendChild(paw);
}

const catNames = [
  'Mochi', 'Luna', 'Whiskers', 'Oreo', 'Simba',
  'Nala', 'Peanut', 'Milo', 'Coco', 'Pumpkin'
];

const catTraits = [
  'Playful & Curious',
  'Sleepy & Sweet',
  'Sassy & Bold',
  'Gentle & Shy',
  'Clumsy & Cute',
  'Calm & Loving',
  'Mischievous & Smart',
  'Energetic & Brave'
];

function getRandomCatInfo() {
  return {
    name: catNames[Math.floor(Math.random() * catNames.length)],
    age: Math.floor(Math.random() * 10) + 1, // 1–10 years
    trait: catTraits[Math.floor(Math.random() * catTraits.length)]
  };
}

// Array of cat images
const catImages = [
    'https://cataas.com/cat?1',
    'https://cataas.com/cat?2',
    'https://cataas.com/cat?3',
    'https://cataas.com/cat?4',
    'https://cataas.com/cat?5',
    'https://cataas.com/cat?6',
    'https://cataas.com/cat?7',
    'https://cataas.com/cat?8',
    'https://cataas.com/cat?9',
    'https://cataas.com/cat?10'
];

// Shuffle function
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const shuffledCats = shuffle([...catImages]);
const maxSwipes = 10;
let swipeCount = 0;
const likedCats = [];
const cardContainer = document.querySelector('.card-container');

// --- Create card stack ---
function createCardStack() {
    cardContainer.innerHTML = '';

    /*const catInfo = getRandomCatInfo();

    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
    <img src="${src}" alt="Cute cat">
    <div class="cat-info">
        <h3>${catInfo.name}, ${catInfo.age}</h3>
        <p>${catInfo.trait}</p>
    </div>
    `;*/


    for (let i = 0; i < maxSwipes; i++) {
        const src = shuffledCats[i];
        const card = document.createElement('div');
        card.classList.add('card');
        card.style.position = 'absolute';
        card.style.top = `${i * 5}px`;   // slight offset for stack
        card.style.left = `${i * 5}px`;
        card.style.zIndex = maxSwipes - i;
        const catInfo = getRandomCatInfo();
        card.innerHTML = `
        <img src="${src}" alt="Cute cat">
        <div class="cat-info">
            <h3>${catInfo.name}, ${catInfo.age}</h3>
            <p>${catInfo.trait}</p>
        </div>
        `;
        //card.innerHTML = `<img src="${src}" alt="Cute cat">`;

        // --- Overlays ---
        const loveOverlay = document.createElement('div');
        loveOverlay.textContent = 'Loveeeee';
        Object.assign(loveOverlay.style, {
            position: 'absolute',
            top: '20px',
            left: '20px',
            fontSize: '2rem',
            color: '#2E7D32',
            fontWeight: 'bold',
            opacity: 0,
            transition: 'opacity 0.2s'
        });
        card.appendChild(loveOverlay);

        const nopeOverlay = document.createElement('div');
        nopeOverlay.textContent = 'Cute but no';
        Object.assign(nopeOverlay.style, {
            position: 'absolute',
            top: '20px',
            right: '20px',
            fontSize: '2rem',
            color: '#C62828',
            fontWeight: 'bold',
            opacity: 0,
            transition: 'opacity 0.2s'
        });
        card.appendChild(nopeOverlay);

        cardContainer.appendChild(card);

        addSwipeListeners(card, src, loveOverlay, nopeOverlay);
    }
}

// --- Add swipe functionality ---
function addSwipeListeners(card, src, loveOverlay, nopeOverlay) {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    function updateOverlay(deltaX) {
        if (deltaX > 0) {
            loveOverlay.style.opacity = Math.min(deltaX / 100, 1);
            nopeOverlay.style.opacity = 0;
        } else if (deltaX < 0) {
            nopeOverlay.style.opacity = Math.min(-deltaX / 100, 1);
            loveOverlay.style.opacity = 0;
        } else {
            loveOverlay.style.opacity = 0;
            nopeOverlay.style.opacity = 0;
        }
    }

    function handleSwipeEnd(deltaX) {
        const swipeThreshold = 15;
        if (deltaX > swipeThreshold) likedCats.push(src); // liked
        swipeCount++;

        // Animate removal
        card.style.transform = deltaX > 0
            ? 'translateX(500px) rotate(30deg)'
            : 'translateX(-500px) rotate(-30deg)';
        card.style.opacity = 0;
        loveOverlay.style.opacity = 0;
        nopeOverlay.style.opacity = 0;

        setTimeout(() => {
            card.remove();
            if (swipeCount >= maxSwipes) showSummary();
        }, 300);
    }

    // --- Touch events ---
    card.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });

    card.addEventListener('touchmove', e => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        const deltaX = currentX - startX;
        card.style.transform = `translateX(${deltaX}px) rotate(${deltaX / 10}deg)`;
        updateOverlay(deltaX);
    });

    card.addEventListener('touchend', e => {
        if (!isDragging) return;
        const deltaX = currentX - startX;
        if (Math.abs(deltaX) > 15) handleSwipeEnd(deltaX);
        else card.style.transform = 'translateX(0px) rotate(0deg)';
        isDragging = false;
    });

    // --- Mouse events ---
    card.addEventListener('mousedown', e => {
        startX = e.clientX;
        isDragging = true;
        e.preventDefault();
    });

    card.addEventListener('mousemove', e => {
        if (!isDragging) return;
        currentX = e.clientX;
        const deltaX = currentX - startX;
        card.style.transform = `translateX(${deltaX}px) rotate(${deltaX / 10}deg)`;
        updateOverlay(deltaX);
    });

    card.addEventListener('mouseup', e => {
        if (!isDragging) return;
        const deltaX = currentX - startX;
        if (Math.abs(deltaX) > 15) handleSwipeEnd(deltaX);
        else card.style.transform = 'translateX(0px) rotate(0deg)';
        isDragging = false;
    });

    card.addEventListener('mouseleave', e => {
        if (!isDragging) return;
        card.style.transform = 'translateX(0px) rotate(0deg)';
        loveOverlay.style.opacity = 0;
        nopeOverlay.style.opacity = 0;
        isDragging = false;
    });
}

// --- Show summary ---
function showSummary() {
    cardContainer.innerHTML = ''; 

    const summaryDiv = document.createElement('div');
    Object.assign(summaryDiv.style, {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url("pinkbg.jpg")', 
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 999,
        padding: '20px',
        textAlign: 'center'
    });

    // --- White container for content ---
    const contentContainer = document.createElement('div');
    Object.assign(contentContainer.style, {
        backgroundColor: '#ffffff', 
        borderRadius: '20px',
        padding: '30px 20px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: '90%',
        width: '400px'
    });

    const title = document.createElement('h2');
    title.textContent = `You liked ${likedCats.length} ${likedCats.length === 1 ? 'cat' : 'cats'}! `;
    Object.assign(title.style, {
        color: '#2E3A59',
        marginBottom: '20px',
        fontSize: '1.5rem',
        transform: 'scale(0)',
        transition: 'transform 0.5s ease-out'
    });
    contentContainer.appendChild(title);

    setTimeout(() => {
        title.style.transform = 'scale(1)';
    }, 100);

    //Cat images container
    const container = document.createElement('div');
    Object.assign(container.style, {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginBottom: '20px'
    });

    likedCats.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        Object.assign(img.style, {
            width: '80px',
            height: '80px',
            objectFit: 'cover',
            borderRadius: '12px',
            margin: '5px',
            transform: 'scale(0)',
            transition: `transform 0.4s ease-out ${index * 0.1}s`
        });
        container.appendChild(img);
    });

    contentContainer.appendChild(container);

    //Let's Try Again button
    const retryBtn = document.createElement('button');
    retryBtn.textContent = "Let's Try Again! ";
    Object.assign(retryBtn.style, {
        marginTop: '10px',
        padding: '12px 20px',
        fontSize: '1rem',
        borderRadius: '12px',
        border: 'none',
        backgroundColor: '#2E7D32',
        color: '#fff',
        cursor: 'pointer',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s'
    });

    retryBtn.addEventListener('mouseenter', () => retryBtn.style.transform = 'scale(1.05)');
    retryBtn.addEventListener('mouseleave', () => retryBtn.style.transform = 'scale(1)');

    retryBtn.addEventListener('click', () => {
        likedCats.length = 0;
        swipeCount = 0;
        summaryDiv.remove();
        createCardStack(); 
    });

    contentContainer.appendChild(retryBtn);

    summaryDiv.appendChild(contentContainer);
    document.body.appendChild(summaryDiv);

    // Animate cat images
    setTimeout(() => {
        const imgs = container.querySelectorAll('img');
        imgs.forEach(img => img.style.transform = 'scale(1)');
    }, 200);
}



// --- Start app ---
createCardStack();
