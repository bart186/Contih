function playMusic() {
    const music = document.getElementById('bgMusic');
    music.play();
}

function enlarge(img) {
    img.style.transform = img.style.transform === 'scale(1.5)' ? 'scale(1)' : 'scale(1.5)';
    img.style.transition = 'transform 0.3s';
}

function revealSecret() {
    const secret = document.getElementById('secret');
    secret.style.display = secret.style.display === 'none' ? 'block' : 'none';
}

// Efek hati jatuh otomatis
function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animation = 'fall 5s linear infinite';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 1000);

@keyframes fall {
    0% { top: -10px; }
    100% { top: 100vh; }
}