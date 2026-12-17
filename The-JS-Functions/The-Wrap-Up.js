
// Generate floating hearts

    const heartsBg = document.getElementById('heartsBg');
    const emojis = ['🥰','💞','🌸ARWA🌸','💘','💓','💗','💝'];
    for (let i = 0; i < 50; i++) {
        const span = document.createElement('span');
        span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        span.style.setProperty('--l', Math.random() * 100 + '%');
        span.style.setProperty('--d', (5 + Math.random() * 7) + 's');
        span.style.setProperty('--delay', (Math.random() * 8) + 's');
        heartsBg.appendChild(span);
    }
