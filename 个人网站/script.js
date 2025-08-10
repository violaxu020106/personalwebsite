document.addEventListener('DOMContentLoaded', () => {
    // 导航栏响应式切换
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');
    
    burger.addEventListener('click', () => {
        // 切换导航菜单
        nav.classList.toggle('nav-active');
        
        // 导航链接动画
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
        
        // 汉堡按钮动画
        burger.classList.toggle('toggle');
    });
    
    // 点击导航链接后关闭菜单（在移动设备上）
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
                
                navLinks.forEach(link => {
                    link.style.animation = '';
                });
            }
        });
    });
    
    // 滚动时导航栏样式变化
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            nav.style.padding = '15px 5%';
        } else {
            nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            nav.style.padding = '20px 5%';
        }
    });
    
    // 滚动动画
    const scrollElements = document.querySelectorAll('.scroll-animation');
    
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };
    
    const elementOutofView = (el) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop > (window.innerHeight || document.documentElement.clientHeight)
        );
    };
    
    const displayScrollElement = (element) => {
        element.classList.add('animate');
    };
    
    const hideScrollElement = (element) => {
        element.classList.remove('animate');
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            } else if (elementOutofView(el)) {
                hideScrollElement(el);
            }
        });
    };
    
    // 添加滚动动画类
    const addScrollAnimationClass = () => {
        // 为各部分添加滚动动画类
        document.querySelectorAll('.about-content, .timeline-item, .skill-category, .portfolio-item, .contact-item').forEach(item => {
            item.classList.add('scroll-animation');
        });
        
        // 为标题添加滚动动画类
        document.querySelectorAll('.section-title, .subsection-title').forEach(title => {
            title.classList.add('scroll-animation');
        });
    };
    
    addScrollAnimationClass();
    
    // 初始显示所有元素，不等待滚动
    scrollElements.forEach((el) => {
        displayScrollElement(el);
    });
    
    // 监听滚动事件
    window.addEventListener('scroll', () => {
        // 确保所有元素都可见
        scrollElements.forEach((el) => {
            if (!el.classList.contains('animate')) {
                displayScrollElement(el);
            }
        });
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 汉堡按钮动画
    burger.addEventListener('click', () => {
        burger.classList.toggle('toggle');
    });
});

// 汉堡按钮动画样式
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .toggle .line1 {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .toggle .line2 {
            opacity: 0;
        }
        
        .toggle .line3 {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    </style>
`);