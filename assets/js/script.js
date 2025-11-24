    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark')
    }


    var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
    var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

    // Change the icons inside the button based on previous settings
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        themeToggleLightIcon.classList.remove('hidden');
    } else {
        themeToggleDarkIcon.classList.remove('hidden');
    }

    var themeToggleBtn = document.getElementById('theme-toggle');

    themeToggleBtn.addEventListener('click', function() {

        // toggle icons inside button
        themeToggleDarkIcon.classList.toggle('hidden');
        themeToggleLightIcon.classList.toggle('hidden');

        // if set via local storage previously
        if (localStorage.getItem('color-theme')) {
            if (localStorage.getItem('color-theme') === 'light') {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            } else {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            }

        // if NOT set via local storage previously
        } else {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            }
        }
        
    });

    // Scroll Animation
    ScrollReveal().reveal('.hero-info' , {
        delay: 400,                     //تأخير الظهور
        duration:300,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"right",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });
    
        ScrollReveal().reveal('.hero-img' , {
        delay: 400,                     //تأخير الظهور
        duration:300,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"left",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.boxes' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"right",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });


        ScrollReveal().reveal('.categories' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"right",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.about-right' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"right",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });
        
        ScrollReveal().reveal('.courses' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"left",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });
        
        ScrollReveal().reveal('.faqs' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"left",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.blogs' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"right",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.news-letter' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"bottom",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.footer' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"bottom",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.course-header' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"top",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.blog-content' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"top",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.wedgits' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"left",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('#tabcontent' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"right",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });

        ScrollReveal().reveal('.reviews' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"right",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });


        ScrollReveal().reveal('.details' , {
        delay: 400,                     //تأخير الظهور
        duration:600,                   //مدة الحركة بالملل ثانية
        distance:"50px",                //مقدار التحرك قبل الظهور
        origin:"left",                 //جهة الحركة
        easing:"ease-in-out"            //طبيعة الحركة
        });


        

        const swiper = new Swiper('.swiper', {
        // Optional parameters
        direction: 'horizontal',
        loop: true,

        // If we need pagination
        pagination: {
            el: '.swiper-pagination',
        },

        // Navigation arrows
        navigation: {
            prevEl: '.btn-prev',
            nextEl: '.btn-next',
        },

        // And if we need scrollbar
        scrollbar: {
            el: '.swiper-scrollbar',
        },
          // Responsive breakpoints
        breakpoints: {
            // when window width is >= 320px
            320: {
            slidesPerView: 1,
            spaceBetween: 20
            },
            // when window width is >= 570px
            570: {
            slidesPerView: 1,
            spaceBetween: 30
            },
            // when window width is >= 768px
            768: {
            slidesPerView: 3,
            spaceBetween: 20
            }
        }
        });








        
