const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme === 'dark') {
            body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.setAttribute('aria-label', 'Switch to light mode');
        }
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
            themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        });

        const navbar = document.querySelector('.navbar');
        const backToTop = document.getElementById('backToTop');
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 24);
            backToTop.classList.toggle('visible', window.scrollY > 500);
        });
        backToTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        menuToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
        });
        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }));

        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {threshold: 0.12});
        document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.querySelectorAll('a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
                }
            });
        }, {rootMargin: '-35% 0px -55%', threshold: 0});
        document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

        const filterButtons = document.querySelectorAll('.filter-button');
        const filterItems = document.querySelectorAll('[data-category].featured-project, [data-category].project-card');
        filterButtons.forEach(button => button.addEventListener('click', () => {
            filterButtons.forEach(item => item.classList.remove('active'));
            button.classList.add('active');
            const category = button.dataset.filter;
            filterItems.forEach(item => {
                item.hidden = category !== 'all' && !item.dataset.category.includes(category);
            });
        }));

        document.getElementById('year').textContent = new Date().getFullYear();

        document.getElementById('contactForm').addEventListener('submit', event => {
            event.preventDefault();
            const form = event.currentTarget;
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            const data = new FormData(form);
            const subject = encodeURIComponent(data.get('subject'));
            const body = encodeURIComponent(
                `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
            );
            document.getElementById('formStatus').textContent = 'Opening your email application...';
            window.location.href = `mailto:silasonyekachi15@gmail.com?subject=${subject}&body=${body}`;
        });
