// Initial Page Load Animation
gsap.to(".profile-card", {
    duration: 1.5,
    y: 0,
    opacity: 1,
    ease: "power3.out",
    delay: 0.2
});

gsap.from(".image-container", {
    duration: 1,
    scale: 0,
    opacity: 0,
    ease: "back.out(1.7)",
    delay: 0.5
});

gsap.from([".name", ".role", ".description"], {
    duration: 0.8,
    y: 20,
    opacity: 0,
    stagger: 0.2,
    ease: "power2.out",
    delay: 0.8
});

gsap.from(".contact-btn", {
    duration: 0.8,
    y: 20,
    opacity: 0,
    ease: "power2.out",
    delay: 1.4
});

// Flip Card Logic
const cardInner = document.querySelector('.card-inner');
const flipBtn = document.getElementById('flipBtn');
const backFlipBtn = document.getElementById('backFlipBtn');

if (flipBtn && cardInner) {
    flipBtn.addEventListener('click', () => {
        cardInner.classList.add('flipped');

        // Optional: Animate elements on the back when flipped
        gsap.fromTo(".social-btn",
            { x: -20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, delay: 0.3 }
        );
    });
}

if (backFlipBtn && cardInner) {
    backFlipBtn.addEventListener('click', () => {
        cardInner.classList.remove('flipped');
    });
}
