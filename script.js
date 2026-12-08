// 1. 滾動淡入動畫 (Scroll Reveal)
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.15 }); // 當區塊進入螢幕 15% 時觸發

reveals.forEach(el => observer.observe(el));


// 2. 聖誕音樂控制
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
const musicIcon = document.getElementById('music-icon');
let isPlaying = false;

// 設定初始音量 (0.5 代表 50%，避免太大聲嚇到用戶)
music.volume = 0.5;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        musicIcon.textContent = '🎵';
        musicBtn.classList.remove('playing');
        isPlaying = false;
    } else {
        music.play().catch(error => {
            console.log("Audio play failed:", error);
        });
        musicIcon.textContent = '⏸️';
        musicBtn.classList.add('playing');
        isPlaying = true;
    }
});
