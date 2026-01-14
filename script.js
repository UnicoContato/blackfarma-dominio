document.addEventListener('DOMContentLoaded', () => {

    let lastScroll = 0;
    const header = document.getElementById('main-header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.classList.remove('-translate-y-full');
            header.classList.remove('bg-brand-black/90');
            header.classList.add('bg-brand-black/10');
        } else if (currentScroll > lastScroll && !document.getElementById('mobile-menu').classList.contains('hidden')) {
        } else if (currentScroll > lastScroll) {
            header.classList.add('-translate-y-full');
        } else {
            header.classList.remove('-translate-y-full');
            header.classList.add('bg-brand-black/90');
            header.classList.remove('bg-brand-black/10');
            header.classList.add('shadow-lg');
        }
        lastScroll = currentScroll;
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    const modal = document.getElementById('privacy-modal');
    const trigger = document.getElementById('privacy-trigger');
    const closeBtn = document.getElementById('close-modal');
    const closeBtnBottom = document.getElementById('close-modal-btn');
    const backdrop = document.getElementById('modal-backdrop');

    const openModal = () => {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    };

    trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });

    closeBtn.addEventListener('click', closeModal);
    closeBtnBottom.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
});