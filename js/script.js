document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navbar Toggle
    const toggle = document.querySelector('.navbar__toggle');
    const links = document.querySelector('.navbar__links');
    
    toggle.addEventListener('click', () => {
        links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
        links.style.flexDirection = 'column';
        links.style.position = 'absolute';
        links.style.top = '100%';
        links.style.left = '0';
        links.style.width = '100%';
        links.style.background = '#F5E6D3';
        links.style.padding = '20px';
    });

    // Menu Tab Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuGrids = document.querySelectorAll('.menu__grid');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            tabBtns.forEach(b => b.classList.remove('active'));
            menuGrids.forEach(g => g.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // Featured Slider
    const track = document.querySelector('.slider__track');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    let index = 0;

    nextBtn.addEventListener('click', () => {
        index = (index + 1) % 4;
        track.style.transform = `translateX(-${index * 100}%)`;
    });

    prevBtn.addEventListener('click', () => {
        index = (index - 1 + 4) % 4;
        track.style.transform = `translateX(-${index * 100}%)`;
    });

    // Quantity Selector
    const minusBtn = document.querySelector('.qty-minus');
    const plusBtn = document.querySelector('.qty-plus');
    const qtyVal = document.querySelector('.qty-val');

    minusBtn.addEventListener('click', () => {
        let val = parseInt(qtyVal.innerText);
        if (val > 1) qtyVal.innerText = val - 1;
    });

    plusBtn.addEventListener('click', () => {
        let val = parseInt(qtyVal.innerText);
        qtyVal.innerText = val + 1;
    });

    // Size Selection
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Form Submission Interaction
    const orderForm = document.getElementById('reservationForm');
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = orderForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Success! Your table/order has been reserved. See you soon at VibeBrew!');
            btn.innerText = originalText;
            btn.disabled = false;
            orderForm.reset();
        }, 1500);
    });

    // Smooth Scroll for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});