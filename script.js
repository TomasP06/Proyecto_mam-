document.addEventListener('DOMContentLoaded', () => {
    // Tab Navigation
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button and target content
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Falling Hearts Animation
    const heartsContainer = document.getElementById('hearts-container');
    const heartsSymbols = ['❤️', '💖', '💕', '💗', '💓', '🤍'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Randomize heart symbol
        heart.innerText = heartsSymbols[Math.floor(Math.random() * heartsSymbols.length)];
        
        // Randomize starting position (horizontal)
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Randomize fall duration and delay
        const duration = Math.random() * 3 + 4; // 4 to 7 seconds
        heart.style.animationDuration = duration + 's';
        
        // Randomize size
        const size = Math.random() * 1 + 0.8; // 0.8rem to 1.8rem
        heart.style.fontSize = size + 'rem';

        heartsContainer.appendChild(heart);

        // Remove heart after animation finishes
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Create hearts periodically
    setInterval(createHeart, 300); // New heart every 300ms
});
