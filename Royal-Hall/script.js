// Плавное появление блоков при прокрутке
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Индикатор прокрутки
    const topline = document.getElementById('topline');
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      topline.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    });

    // Мягкое золотое свечение за курсором (на устройствах с мышью)
    const glow = document.getElementById('glow');
    window.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse') {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
      }
    });

    // Мобильное меню
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

    // Галерея с увеличением фото
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    document.querySelectorAll('.gallery-item img').forEach(img => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('open');
      });
    });
    document.getElementById('closeLightbox').addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('open'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

    // Демонстрационная форма: для реальных заявок подключите WhatsApp, почту или сервер.
    document.getElementById('bookingForm').addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      const message = `Здравствуйте! Хочу узнать о бронировании.%0AИмя: ${encodeURIComponent(data.get('name'))}%0AТелефон: ${encodeURIComponent(data.get('phone'))}%0AМероприятие: ${encodeURIComponent(data.get('event'))}%0AДата: ${encodeURIComponent(data.get('date') || 'Не указана')}%0AГости: ${encodeURIComponent(data.get('guests') || 'Не указано')}%0AПожелания: ${encodeURIComponent(data.get('message') || 'Нет')}`;
      document.getElementById('formMessage').textContent = 'Форма готова. Чтобы заявки отправлялись, добавьте номер WhatsApp в код сайта.';
      // Включите WhatsApp после замены номера: window.open('https://wa.me/7XXXXXXXXXX?text=' + message, '_blank');
    });

    // Не позволяем выбрать прошедшую дату
    const dateInput = document.getElementById('date');
    dateInput.min = new Date().toISOString().split('T')[0];
