const baseWidth = 1920;
const baseHeight = 1080;

document.addEventListener("DOMContentLoaded", () => {
    const base = document.getElementById("base");

    const update = () => {
        const scale = Math.min(
            window.innerWidth / baseWidth,
            window.innerHeight / baseHeight
        );

        base.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };

    window.addEventListener("resize", update);

    base.style.width = baseWidth + "px";
    base.style.height = baseHeight + "px";

    base.style.position = "absolute";
    base.style.top = "50%";
    base.style.left = "50%";
    base.style.transformOrigin = "center center";
    update();

    // -- NEW EFFECTS LOGIC --
    const characterConfig = {
        'bubble': { sound: 'bubbles.mp3', effect: 'bubble' },
        'pomni': { sound: 'baby_squeak.mp3', effect: 'confetti' },
        'caine': { sound: 'horn.mp3', effect: 'stars' },
        'zooble': { sound: 'bamboo.mp3', effect: 'blocks' },
        'gangle': { sound: 'splash.mp3', effect: 'tears' },
        'jax': { sound: 'spring.mp3', effect: 'springs' },
        'rag': { sound: 'aah.mp3', effect: 'hearts' },
        'kinger': { sound: 'bell.mp3', effect: 'sparkles' }
    };

    const audioPlayer = new Audio();

    function playSound(soundFile) {
        if (!soundFile) return;
        
        // Detener y reiniciar antes de reproducir
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
        audioPlayer.src = `./sound/${soundFile}`;
        audioPlayer.play().catch(e => console.log("Audio play failed:", e));
    }

    const buttons = document.querySelectorAll('.group .button');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const img = btn.querySelector('img');
            const characterName = img ? img.alt : 'default';
            // Fallback just in case
            const config = characterConfig[characterName] || { sound: 'bell.mp3', effect: 'confetti' };

            // 1. Play sound
            playSound(config.sound);

            // 2. Trigger distinctive visual effect
            triggerEffect(config.effect, btn);
        });
    });

    function triggerEffect(type, buttonElement) {
        const rect = buttonElement.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        if (type === 'bubble') createBubbles(x, y);
        else if (type === 'confetti') createConfetti(x, y);
        else if (type === 'springs') createEmojiEffect(x, y, ['🌀', '〰️', '🤸'], 20);
        else if (type === 'blocks') createEmojiEffect(x, y, ['🟦', '🟪', '🟥', '🟧'], 25);
        else if (type === 'tears') createEmojiEffect(x, y, ['💧', '💦', '🌊'], 30);
        else if (type === 'stars') createEmojiEffect(x, y, ['⭐', '🌟', '💫', '🎪'], 25);
        else if (type === 'hearts') createEmojiEffect(x, y, ['💖', '🧵', '🧶', '🎀'], 20);
        else if (type === 'sparkles') createEmojiEffect(x, y, ['✨', '❇️', '🎇', '👑'], 25);
        else createConfetti(x, y);
    }

    function createEmojiEffect(x, y, emojis, count) {
        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.classList.add('crazy-emoji');
            el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            document.body.appendChild(el);

            el.style.left = `${x}px`;
            el.style.top = `${y}px`;

            const tx = (Math.random() - 0.5) * 400;
            const ty = (Math.random() - 1) * 400 + 50; 
            const rot = Math.random() * 720;

            el.style.setProperty('--tx', `${tx}px`);
            el.style.setProperty('--ty', `${ty}px`);
            el.style.setProperty('--rot', `${rot}deg`);

            setTimeout(() => { el.remove(); }, 1200);
        }
    }

    function createBubbles(x, y) {
        for (let i = 0; i < 20; i++) {
            const bubble = document.createElement('div');
            bubble.classList.add('crazy-bubble');
            document.body.appendChild(bubble);

            const size = Math.random() * 40 + 10; 
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${x - size / 2}px`;
            bubble.style.top = `${y - size / 2}px`;

            const tx = (Math.random() - 0.5) * 300;
            const ty = (Math.random() - 1) * 300 - 50; 

            bubble.style.setProperty('--tx', `${tx}px`);
            bubble.style.setProperty('--ty', `${ty}px`);

            setTimeout(() => { bubble.remove(); }, 1500);
        }
    }

    function createConfetti(x, y) {
        const colors = ['#f44336', '#e91e63', '#9c27b0', '#2196f3', '#4CAF50', '#FFEB3B', '#FF9800'];
        for (let i = 0; i < 40; i++) {
            const conf = document.createElement('div');
            conf.classList.add('crazy-confetti');
            conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.appendChild(conf);

            conf.style.left = `${x}px`;
            conf.style.top = `${y}px`;

            const tx = (Math.random() - 0.5) * 400;
            const ty = (Math.random() - 1) * 400 + 100;
            const rot = Math.random() * 720;

            conf.style.setProperty('--tx', `${tx}px`);
            conf.style.setProperty('--ty', `${ty}px`);
            conf.style.setProperty('--rot', `${rot}deg`);

            setTimeout(() => { conf.remove(); }, 1200);
        }
    }
});