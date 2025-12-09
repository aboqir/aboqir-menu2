// 🌊 منطق شاشة البداية (Intro)

document.addEventListener("DOMContentLoaded", () => {
    const bgVideo = document.getElementById('bgVideo');
    const langBtns = document.querySelectorAll('.lang-btn');

    // لو دخل قبل كده → روح المنيو على طول
    if (sessionStorage.getItem('langSelected') === 'true') {
        window.location.href = 'menu.html';
        return;
    }

    // فك حظر الصوت مع أول تفاعل
    const unlockAudio = () => {
        document.body.removeEventListener('click', unlockAudio);
        document.body.removeEventListener('touchstart', unlockAudio);
    };
    document.body.addEventListener('click', unlockAudio);
    document.body.addEventListener('touchstart', unlockAudio);

    // تشغيل الفيديو وإزالة البلور
    setTimeout(() => {
        bgVideo.classList.add('active');
        if (bgVideo.muted) {
            bgVideo.play().catch(() => {});
        }
    }, 300);

    langBtns.forEach((btn, index) => {
        btn.style.animationDelay = (0.4 + index * 0.08) + 's';
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;

            // حفظ اللغة
            sessionStorage.setItem('selectedLanguage', lang);
            sessionStorage.setItem('langSelected', 'true');

            // تشغيل الصوت فوراً
            const audio = document.getElementById(`audio-${lang}`);
            if (audio) {
                audio.currentTime = 0;
                const playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        console.log('Audio play prevented:', error);
                    });
                }
            }

            // إضافة تأثير اختيار الزر
            btn.style.transform = 'scale(0.98)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);

            // الانتقال للمنيو بعد 2 ثانية
            setTimeout(() => {
                window.location.href = 'menu.html';
            }, 2000);
        });
    });
});
