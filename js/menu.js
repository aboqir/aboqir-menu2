// 🍽️ منطق صفحة المنيو الرئيسية

document.addEventListener("DOMContentLoaded", () => {
    const langScreen = document.getElementById('langScreen');
    const mainApp = document.getElementById('mainApp');
    const menuGrid = document.getElementById('menuGrid');
    const popup = document.getElementById('popup');
    const popupTitle = document.getElementById('popupTitle');
    const popupRaw = document.getElementById('popupRaw');
    const cookedGrid = document.getElementById('cookedGrid');
    const popupNutrition = document.getElementById('popupNutrition');
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    // اختيار اللغة
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.onclick = () => {
            const lang = btn.dataset.lang;
            sessionStorage.setItem('lang', lang);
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

            // الانتقال بعد ثانيتين
            setTimeout(() => {
                langScreen.style.display = 'none';
                mainApp.style.display = 'block';
                renderDishes(DISHES);
            }, 2000);
        };
    });

    // زر القائمة
    menuToggle.onclick = () => {
        sidebar.classList.toggle('open');
    };

    // إغلاق السايدبار عند الضغط خارجه
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });

    // رسم الأطباق
    function renderDishes(dishes) {
        menuGrid.innerHTML = '';
        if (dishes.length === 0) {
            menuGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#aaa;font-size:1.2rem;">لا توجد نتائج</p>';
            return;
        }
        
        dishes.forEach(dish => {
            const card = document.createElement('div');
            card.className = 'dish-card';
            card.innerHTML = `
                <img src="${dish.raw}" alt="${dish.name}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22%3E%3Crect fill=%22%23333%22 width=%22300%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2220%22 fill=%22%23999%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3Eصورة غير متاحة%3C/text%3E%3C/svg%3E'">
                <div class="dish-info">
                    <h3>${dish.name}</h3>
                    <p class="price">السعر حسب اليوم والوزن</p>
                </div>
            `;
            card.onclick = () => {
                popupTitle.textContent = dish.name;
                popupRaw.src = dish.raw;
                
                // عرض المعلومات الغذائية بصيغة موثقة
                const nutritionInfo = dish.nutrition || 'غني بالبروتين وأوميجا-3';
                popupNutrition.innerHTML = `
                    <div class="nutrition">
                        <strong style="font-size: 1.2rem; color: var(--accent);">⭐ المعلومات الغذائية</strong>
                        <p style="margin-top: 1rem; font-size: 1.1rem;">${nutritionInfo}</p>
                    </div>
                `;

                // عرض طرق التسوية
                cookedGrid.innerHTML = '';
                if (dish.cooked && dish.cooked.length > 0) {
                    const cookedTitle = document.createElement('h4');
                    cookedTitle.style.cssText = 'grid-column:1/-1;text-align:center;color:var(--accent);margin-bottom:1rem;font-size:1.2rem;';
                    cookedTitle.textContent = '🍳 طرق التسوية';
                    cookedGrid.appendChild(cookedTitle);
                    
                    dish.cooked.forEach(c => {
                        const item = document.createElement('div');
                        item.className = 'cooked-item';
                        item.innerHTML = `
                            <img src="${c.i}" alt="${c.m}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22150%22%3E%3Crect fill=%22%23333%22 width=%22200%22 height=%22150%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2216%22 fill=%22%23999%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E${c.m}%3C/text%3E%3C/svg%3E'">
                            <p>${c.m}</p>
                        `;
                        cookedGrid.appendChild(item);
                    });
                } else {
                    cookedGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#aaa;">لا توجد صور مطبوخة</p>';
                }

                popup.style.display = 'block';
                document.body.style.overflow = 'hidden';
            };
            menuGrid.appendChild(card);
        });
    }

    // فلاتر الفئة
    document.querySelectorAll('[data-type]').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('[data-type]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const type = btn.dataset.type;
            const filtered = type === 'all' ? DISHES : DISHES.filter(d => d.cat === type);
            renderDishes(filtered);
            sidebar.classList.remove('open');
        };
    });

    // فلاتر التسوية
    document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.onclick = () => {
            btn.classList.toggle('active');
            const activeFilters = Array.from(document.querySelectorAll('[data-filter].active')).map(b => b.dataset.filter);
            const filtered = activeFilters.length === 0 ? DISHES : DISHES.filter(d => 
                activeFilters.some(f => (d.filters || '').includes(f))
            );
            renderDishes(filtered);
        };
    });

    // إغلاق البوب أب
    document.querySelector('.close-popup').onclick = () => {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto';
    };
    
    window.onclick = e => {
        if (e.target === popup) {
            popup.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    // لو دخل قبل كده → روح المنيو على طول
    if (sessionStorage.getItem('lang')) {
        langScreen.style.display = 'none';
        mainApp.style.display = 'block';
        renderDishes(DISHES);
    }
});
