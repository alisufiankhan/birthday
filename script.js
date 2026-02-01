const giftBtn = document.getElementById('giftBtn');
const wishBtn = document.getElementById('wishBtn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');

// Values to keep track of state
let isRunningAway = true;
let hoverCount = 0;

// Utility: Random number generator
const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Sound effects (optional, but requested for fun)
const sounds = {
    pop: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-positive-interface-beep-221.mp3'),
    win: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-animated-small-group-applause-523.mp3') // Applause
};
// Lower volume
sounds.pop.volume = 0.5;
sounds.win.volume = 0.6;

function moveButton() {
    if (!isRunningAway) return;

    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Button dimensions
    const btnRect = giftBtn.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;

    // Calculate safe area (padding from edges)
    const padding = 20;

    // Calculate new random position
    // We update the position to be 'fixed' so it can fly anywhere on screen
    giftBtn.style.position = 'fixed';

    const maxLeft = viewportWidth - btnWidth - padding;
    const maxTop = viewportHeight - btnHeight - padding;

    const newLeft = random(padding, maxLeft);
    const newTop = random(padding, maxTop);

    giftBtn.style.left = `${newLeft}px`;
    giftBtn.style.top = `${newTop}px`;

    // Play sound occasionally
    // Play sound occasionally
    if (hoverCount % 3 === 0) {
        sounds.pop.cloneNode(true).play().catch(() => { });
    }

    hoverCount++;

    // Change text after a few tries to be cheeky
    if (hoverCount === 5) giftBtn.innerText = "Too slow! 😈";
    if (hoverCount === 10) giftBtn.innerText = "Try Harder! 🏃‍♂️";
    if (hoverCount === 15) giftBtn.innerText = "Almost there... 😂";
}

// Support for Desktop (Mouse)
giftBtn.addEventListener('mouseover', () => {
    moveButton();
});

// Support for Mobile (Touch) - move on touch start so they can't tap it easily
giftBtn.addEventListener('touchstart', (e) => {
    // If it's already 'fixed', prevent default click behavior sometimes to make it annoying
    if (giftBtn.style.position === 'fixed') {
        e.preventDefault();
        moveButton();
    } else {
        // First touch triggers the run behavior
        moveButton();
    }
});

// If they somehow manage to click it (or tab to it and press enter, smart users!)
giftBtn.addEventListener('click', () => {
    celebrate();
    showModal();
    giftBtn.innerText = "You got me! 🎁";
    isRunningAway = false;
});

// Normal Wish Button
wishBtn.addEventListener('click', () => {
    celebrate();

    // Update button text
    wishBtn.innerText = "Happy Birthday Abdullah Bhai! 🫡";

    // Update subtitle text
    const subtitle = document.querySelector('.subtitle');
    if (subtitle) {
        subtitle.innerHTML = "The official <strong>Bhai</strong> to every student in our class! 😎<br>Have a great one!";
        subtitle.style.color = "#f472b6"; // Make it pop a bit
    }

    wishBtn.disabled = true;
});

// Modal Logic
closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// Confetti Celebration
function celebrate() {
    sounds.win.play().catch(() => console.log('Audio blocked'));

    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);

        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}
