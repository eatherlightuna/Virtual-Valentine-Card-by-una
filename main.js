window.onload = () => {
        const overlay = document.getElementById('overlay');
        const btn = document.getElementById('entry-button');
        const audio = document.getElementById('myAudio');
        const valentineText = document.querySelector('.valentine-text');
        const heartContainer = document.getElementById('heart-container');

        btn.addEventListener('click', () => {
                // 1. Hilangkan overlay
                overlay.style.opacity = '0';
                setTimeout(() => {
                        overlay.style.display = 'none';
                }, 1000);

                // 2. Jalankan animasi bunga
                document.body.classList.remove("container");

                // 3. Putar Musik
                audio.play();

                // 4. Tampilkan Teks
                valentineText.style.display = 'block';

                // 5. Mulai Hujan Hati
                setInterval(createHeart, 300);
        });

        function createHeart() {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.innerHTML = '❤️';
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = Math.random() * 3 + 2 + 's';
                heart.style.opacity = Math.random();
                heart.style.fontSize = Math.random() * 20 + 10 + 'px';
                heartContainer.appendChild(heart);
                setTimeout(() => { heart.remove(); }, 5000);
        }
};