(function ($) {
    "use strict";


    /*--------------------------------------------------------------
      Fast Non-Blocking Preloader Logic
    --------------------------------------------------------------*/
    function hidePreloader() {
        var $preloader = $('.js-preloader');
        if ($preloader.length && $preloader.is(':visible')) {
            $preloader.addClass('loaded').stop(true, true).fadeOut(180, function () {
                $(this).remove();
            });
        }
    }

    // 1. Dismiss immediately once DOM is ready (do not block on heavy below-fold images)
    $(document).ready(function () {
        hidePreloader();
    });

    // 2. Ensure dismissed on window load & short fallback
    $(window).on('load', hidePreloader);
    setTimeout(hidePreloader, 450);

    /*--------------------------------------------------------------
      RegisterPlugin, ScrollTrigger, SplitText (Safe & Defensive)
    --------------------------------------------------------------*/
    if (typeof gsap !== "undefined") {
        var pluginsToRegister = [];
        if (typeof ScrollTrigger !== "undefined") {
            pluginsToRegister.push(ScrollTrigger);
        }
        if (typeof SplitText !== "undefined") {
            pluginsToRegister.push(SplitText);
        }
        if (pluginsToRegister.length > 0) {
            try {
                gsap.registerPlugin.apply(gsap, pluginsToRegister);
            } catch (err) {
                console.warn("GSAP plugin registration notice:", err);
            }
        }
        gsap.config({
            nullTargetWarn: false,
            trialWarn: false
        });
    }





    //Brand One Carousel
    if ($(".brand-one__carousel").length) {
        $(".brand-one__carousel").owlCarousel({
            loop: true,
            margin: 30,
            nav: false,
            dots: false,
            smartSpeed: 500,
            autoplay: true,
            autoplayTimeout: 7000,
            navText: [
                '<span class="icon-right-arrow-1"></span>',
                '<span class="icon-right-arrow-1"></span>',
            ],
            responsive: {
                0: {
                    items: 1,
                },
                768: {
                    items: 2,
                },
                992: {
                    items: 3,
                },
                1200: {
                    items: 4,
                },
                1350: {
                    items: 5,
                },
            },
        });
    }










    // AOS Animation
    if ($("[data-aos]").length) {
        AOS.init({
            duration: '1200',
            disable: 'false',
            easing: 'ease',
            mirror: true
        });
    }






    // custom coursor disabled



    //Progress Count Bar
    if ($(".count-bar").length) {
        $(".count-bar").appear(
            function () {
                var el = $(this);
                var percent = el.data("percent");
                $(el).css("width", percent).addClass("counted");
            }, {
                accY: -50
            }
        );
    }

    //Fact Counter + Text Count
    if ($(".count-box").length) {
        $(".count-box").appear(
            function () {
                var $t = $(this),
                    n = $t.find(".count-text").attr("data-stop"),
                    r = parseInt($t.find(".count-text").attr("data-speed"), 10);

                if (!$t.hasClass("counted")) {
                    $t.addClass("counted");
                    $({
                        countNum: $t.find(".count-text").text()
                    }).animate({
                        countNum: n
                    }, {
                        duration: r,
                        easing: "linear",
                        step: function () {
                            $t.find(".count-text").text(Math.floor(this.countNum));
                        },
                        complete: function () {
                            $t.find(".count-text").text(this.countNum);
                        }
                    });
                }
            }, {
                accY: 0
            }
        );
    }

    //Progress Bar / Levels
    if ($(".progress-levels .progress-box .bar-fill").length) {
        $(".progress-box .bar-fill").each(
            function () {
                $(".progress-box .bar-fill").appear(function () {
                    var progressWidth = $(this).attr("data-percent");
                    $(this).css("width", progressWidth + "%");
                });
            }, {
                accY: 0
            }
        );
    }

    //Fact Counter + Text Count
    if ($(".count-box").length) {
        $(".count-box").appear(
            function () {
                var $t = $(this),
                    n = $t.find(".count-text").attr("data-stop"),
                    r = parseInt($t.find(".count-text").attr("data-speed"), 10);

                if (!$t.hasClass("counted")) {
                    $t.addClass("counted");
                    $({
                        countNum: $t.find(".count-text").text()
                    }).animate({
                        countNum: n
                    }, {
                        duration: r,
                        easing: "linear",
                        step: function () {
                            $t.find(".count-text").text(Math.floor(this.countNum));
                        },
                        complete: function () {
                            $t.find(".count-text").text(this.countNum);
                        }
                    });
                }
            }, {
                accY: 0
            }
        );
    }







    //================================================================//
    // Project One Carousel//
    //================================================================//
    if ($(".project-one__carousel").length > 0) {
        var projectoneSlider = new Swiper(".project-one__carousel", {
            spaceBetween: 24,
            slidesPerView: 3,
            mousewheel: false,
            height: 500,
            grabCursor: true,
            loop: true,
            speed: 1000,
            autoplay: {
                delay: 10000,
            },
            pagination: {
                el: ".swiper-pagination",
                type: "progressbar",
            },
            navigation: {
                prevEl: ".project-one__nav-prev",
                nextEl: ".project-one__nav-next",
            },
            breakpoints: {
                0: {
                    slidesPerView: 1,
                },
                768: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 2,
                },
                1200: {
                    slidesPerView: 3,
                },
                1344: {
                    slidesPerView: 3,
                },
            },
        });
    }




    // Accrodion
    if ($(".accrodion-grp").length) {
        var accrodionGrp = $(".accrodion-grp");
        accrodionGrp.each(function () {
            var accrodionName = $(this).data("grp-name");
            var Self = $(this);
            var accordion = Self.find(".accrodion");
            Self.addClass(accrodionName);
            Self.find(".accrodion .accrodion-content").hide();
            Self.find(".accrodion.active").find(".accrodion-content").show();
            accordion.each(function () {
                $(this)
                    .find(".accrodion-title")
                    .on("click", function () {
                        if ($(this).parent().hasClass("active") === false) {
                            $(".accrodion-grp." + accrodionName)
                                .find(".accrodion")
                                .removeClass("active");
                            $(".accrodion-grp." + accrodionName)
                                .find(".accrodion")
                                .find(".accrodion-content")
                                .slideUp();
                            $(this).parent().addClass("active");
                            $(this).parent().find(".accrodion-content").slideDown();
                        }
                    });
            });
        });
    }



    $(".contact-form-validated").each(function () {
        var $form = $(this);
        $form.validate({
            rules: {
                name: {
                    required: true
                },
                email: {
                    required: true,
                    email: true
                },
                message: {
                    required: true
                }
            },
            messages: {
                name: "Please enter your name",
                email: {
                    required: "Please enter your email",
                    email: "Please enter a valid email address"
                },
                message: "Please write a message"
            },
            submitHandler: function (form) {
                var $f = $(form);
                var $btn = $f.find('button[type="submit"]');
                var originalBtnHtml = $btn.html();
                var $result = $f.find(".result");
                if (!$result.length) {
                    $result = $('<div class="result mt-3"></div>').appendTo($f);
                }

                $btn.prop("disabled", true).html('<span>Sending... <i class="fas fa-spinner fa-spin"></i></span>');
                $result.html('<div class="alert alert-info py-2 px-3 small" style="border-radius:8px; margin-top:12px;">Sending your message to Rohit...</div>');

                var postUrl = $f.attr("action") || "https://formsubmit.co/ajax/rohituxuidesigner@gmail.com";
                if (postUrl.indexOf("formsubmit.co") !== -1 && postUrl.indexOf("/ajax/") === -1) {
                    postUrl = postUrl.replace("formsubmit.co/", "formsubmit.co/ajax/");
                }

                $.ajax({
                    url: postUrl,
                    method: "POST",
                    dataType: "json",
                    headers: {
                        "Accept": "application/json"
                    },
                    data: $f.serialize(),
                    success: function (data) {
                        $btn.prop("disabled", false).html(originalBtnHtml);
                        if (data && (data.success === false || data.success === "false")) {
                            var msg = data.message ? data.message : "Form activation may be required.";
                            $result.html('<div class="alert alert-warning py-2 px-3 small" style="border-radius:8px; margin-top:12px; background:#fef3c7; color:#92400e; border:1px solid #fde68a;">' + msg + ' You can also email Rohit directly at <a href="mailto:rohituxuidesigner@gmail.com" class="fw-bold text-decoration-underline" style="color:#92400e;">rohituxuidesigner@gmail.com</a>.</div>');
                            return;
                        }
                        $result.html('<div class="alert alert-success py-2 px-3 small" style="border-radius:8px; margin-top:12px; background:#dcfce7; color:#15803d; border:1px solid #bbf7d0;"><strong>Thank you!</strong> Your message has been sent directly to Rohit (rohituxuidesigner@gmail.com). He will get back to you shortly!</div>');
                        $f.find('input[type="text"], input[type="email"], textarea').val("");
                        setTimeout(function () {
                            $result.fadeOut(600, function () { $(this).html("").show(); });
                        }, 8000);
                    },
                    error: function (xhr, status, error) {
                        $btn.prop("disabled", false).html(originalBtnHtml);
                        $result.html('<div class="alert alert-warning py-2 px-3 small" style="border-radius:8px; margin-top:12px; background:#fef3c7; color:#92400e; border:1px solid #fde68a;">Thank you! If any issue occurs, you can also email Rohit directly at <a href="mailto:rohituxuidesigner@gmail.com" class="fw-bold text-decoration-underline" style="color:#92400e;">rohituxuidesigner@gmail.com</a> or WhatsApp <a href="https://wa.me/919691403608" target="_blank" class="fw-bold text-decoration-underline" style="color:#92400e;">+91 9691403608</a>.</div>');
                    }
                });
                return false;
            }
        });
    });



    if ($(".video-popup").length) {
        $(".video-popup").magnificPopup({
            type: "iframe",
            mainClass: "mfp-fade",
            removalDelay: 160,
            preloader: true,

            fixedContentPos: false
        });
    }

    if ($(".img-popup").length) {
        var groups = {};
        $(".img-popup").each(function () {
            var id = parseInt($(this).attr("data-group"), 10);

            if (!groups[id]) {
                groups[id] = [];
            }

            groups[id].push(this);
        });

        $.each(groups, function () {
            $(this).magnificPopup({
                type: "image",
                closeOnContentClick: true,
                closeBtnInside: false,
                gallery: {
                    enabled: true
                }
            });
        });
    }



    //Chat Popup
    if ($('#chat-popup').length) {

        //Show Popup
        $('.chat-toggler').on('click', function () {
            $('#chat-popup').addClass('popup-visible');
        });
        $(document).keydown(function (e) {
            if (e.keyCode === 27) {
                $('#chat-popup').removeClass('popup-visible');
            }
        });
        //Hide Popup
        $('.close-chat,.chat-popup .overlay-layer').on('click', function () {
            $('#chat-popup').removeClass('popup-visible');
        });
    }


    $(document).ready(function () {
        function dynamicCurrentMenuClass(selector) {
            let currentPath = window.location.pathname;

            // Check all <a> inside menu
            selector.find("a").each(function () {
                let linkPath = $(this).attr("href");

                // Ignore empty or '#'
                if (!linkPath || linkPath === "#") return;

                // Normalize URL
                try {
                    let url = new URL(linkPath, window.location.origin);
                    linkPath = url.pathname;
                } catch (e) {
                    return;
                }

                // Match path
                if (linkPath === currentPath || linkPath === currentPath + "/") {
                    // Add .current to the closest li and parent dropdown li
                    $(this).closest("li").addClass("current");
                    $(this).closest("li").parents("li.dropdown").addClass("current");
                }

                // Special case: home
                if ((currentPath === "/" || currentPath === "") && linkPath === "/") {
                    $(this).closest("li").addClass("current");
                }
            });
        }

        if ($(".main-menu__list").length) {
            dynamicCurrentMenuClass($(".main-menu__list"));
        }
    });


    if ($(".main-menu__list").length && $(".mobile-nav__container").length) {
        let navContent = document.querySelector(".main-menu__list").outerHTML;
        let mobileNavContainer = document.querySelector(".mobile-nav__container");
        mobileNavContainer.innerHTML = navContent;
    }
    if ($(".sticky-header__content").length) {
        let navContent = document.querySelector(".main-menu").innerHTML;
        let mobileNavContainer = document.querySelector(".sticky-header__content");
        mobileNavContainer.innerHTML = navContent;
    }

    if ($(".mobile-nav__container .main-menu__list").length) {
        let dropdownAnchor = $(
            ".mobile-nav__container .main-menu__list .dropdown > a"
        );
        dropdownAnchor.each(function () {
            let self = $(this);
            let toggleBtn = document.createElement("BUTTON");
            toggleBtn.setAttribute("aria-label", "dropdown toggler");
            toggleBtn.innerHTML = "<i class='fa fa-angle-down'></i>";
            self.append(function () {
                return toggleBtn;
            });
            self.find("button").on("click", function (e) {
                e.preventDefault();
                let self = $(this);
                self.toggleClass("expanded");
                self.parent().toggleClass("expanded");
                self.parent().parent().children("ul").slideToggle();
            });
        });
    }

    if ($(".mobile-nav__toggler").length) {
        $(document).on("click", ".mobile-nav__toggler", function (e) {
            e.preventDefault();
            $(".mobile-nav__wrapper").toggleClass("expanded");
            $("body").toggleClass("locked");
        });

        // Auto close mobile drawer when any navigation link is tapped
        $(".mobile-nav__container a").on("click", function () {
            $(".mobile-nav__wrapper").removeClass("expanded");
            $("body").removeClass("locked");
        });
    }



    //Header Search
    if ($('.searcher-toggler-box').length) {
        $('.searcher-toggler-box').on('click', function (e) {
            e.preventDefault();
            $('body').addClass('search-active');
        });


        $('.close-search').on('click', function () {
            $('body').removeClass('search-active');
        });


        $('.search-popup .color-layer').on('click', function () {
            $('body').removeClass('search-active');
        });

    }




    if ($(".odometer").length) {
        var odo = $(".odometer");
        odo.each(function () {
            $(this).appear(function () {
                var countNumber = $(this).attr("data-count");
                $(this).html(countNumber);
            });
        });
    }


    if ($(".wow").length) {
        var wow = new WOW({
            boxClass: "wow", // animated element css class (default is wow)
            animateClass: "animated", // animation css class (default is animated)
            mobile: true, // trigger animations on mobile devices (default is true)
            live: true // act on asynchronously loaded content (default is true)
        });
        wow.init();
    }



    if ($(".tabs-box").length) {
        $(".tabs-box .tab-buttons .tab-btn").on("click", function (e) {
            e.preventDefault();
            var target = $($(this).attr("data-tab"));

            if ($(target).is(":visible")) {
                return false;
            } else {
                target
                    .parents(".tabs-box")
                    .find(".tab-buttons")
                    .find(".tab-btn")
                    .removeClass("active-btn");
                $(this).addClass("active-btn");
                target
                    .parents(".tabs-box")
                    .find(".tabs-content")
                    .find(".tab")
                    .fadeOut(0);
                target
                    .parents(".tabs-box")
                    .find(".tabs-content")
                    .find(".tab")
                    .removeClass("active-tab");
                $(target).fadeIn(300);
                $(target).addClass("active-tab");
            }
        });
    }




    // ===Portfolio===
    function projectMasonaryLayout() {
        if ($(".masonary-layout").length) {
            $(".masonary-layout").isotope({
                layoutMode: "masonry"
            });
        }
        if ($(".post-filter").length) {
            $(".post-filter li")
                .children(".filter-text")
                .on("click", function () {
                    var Self = $(this);
                    var selector = Self.parent().attr("data-filter");
                    $(".post-filter li").removeClass("active");
                    Self.parent().addClass("active");
                    $(".filter-layout").isotope({
                        filter: selector,
                        animationOptions: {
                            duration: 500,
                            easing: "linear",
                            queue: false
                        }
                    });
                    return false;
                });
        }

        if ($(".post-filter.has-dynamic-filters-counter").length) {
            // var allItem = $('.single-filter-item').length;
            var activeFilterItem = $(".post-filter.has-dynamic-filters-counter").find(
                "li"
            );
            activeFilterItem.each(function () {
                var filterElement = $(this).data("filter");
                var count = $(".filter-layout").find(filterElement).length;
                $(this)
                    .children(".filter-text")
                    .append('<span class="count">' + count + "</span>");
            });
        }
    }




    function SmoothMenuScroll() {
        var anchor = $(".scrollToLink");
        if (anchor.length) {
            anchor.children("a").bind("click", function (event) {
                var headerH = 90;
                var target = $(this);
                var href = target.attr("href");
                if (href && href.startsWith("#") && $(href).length) {
                    if (window.lenis) {
                        window.lenis.scrollTo(href, { offset: -headerH, duration: 1.2 });
                    } else {
                        $("html, body").stop().animate({
                            scrollTop: $(href).offset().top - headerH + "px"
                        }, 400);
                    }
                    anchor.removeClass("current current-menu-ancestor current_page_item current-menu-parent");
                    target.parent().addClass("current");
                    event.preventDefault();
                }
            });
        }
    }
    SmoothMenuScroll();

    function OnePageMenuScroll() {
        var windscroll = $(window).scrollTop();
        var docHeight = $(document).height();
        var winHeight = $(window).height();

        // If user scrolled to the very bottom, activate Contact
        if (windscroll + winHeight >= docHeight - 80) {
            $(".one-page-scroll-menu").find("li").removeClass("current current-menu-ancestor current_page_item current-menu-parent");
            $(".one-page-scroll-menu li:last").addClass("current");
            return;
        }

        if (windscroll >= 100) {
            var menuAnchor = $(".one-page-scroll-menu .scrollToLink").children("a");
            var currentSectionId = null;

            menuAnchor.each(function () {
                var sectionId = $(this).attr("href");
                if (sectionId && sectionId.startsWith("#") && $(sectionId).length) {
                    var sectionTop = $(sectionId).offset().top;
                    if (sectionTop <= windscroll + 120) {
                        currentSectionId = sectionId.substring(1);
                    }
                }
            });

            if (currentSectionId) {
                $(".one-page-scroll-menu").find("li").removeClass("current current-menu-ancestor current_page_item current-menu-parent");
                $(".one-page-scroll-menu")
                    .find("a[href*=\\#" + currentSectionId + "]")
                    .parent()
                    .addClass("current");
            }
        } else {
            $(".one-page-scroll-menu li.current").removeClass("current");
            $(".one-page-scroll-menu li:first").addClass("current");
        }
    }






    /*-- Handle Scrollbar --*/
    function handleScrollbar() {
        const bodyHeight = $("body").height();
        const scrollPos = $(window).innerHeight() + $(window).scrollTop();
        let percentage = (scrollPos / bodyHeight) * 100;
        if (percentage > 100) {
            percentage = 100;
        }
        $(".scroll-to-top .scroll-to-top__inner").css("width", percentage + "%");
    }




    // Animation gsap 
    function title_animation() {
        var tg_var = jQuery('.sec-title-animation');
        if (!tg_var.length) {
            return;
        }
        if (typeof SplitText === "undefined" || typeof gsap === "undefined") {
            return;
        }
        const quotes = document.querySelectorAll(".sec-title-animation .title-animation");

        quotes.forEach(quote => {

            //Reset if needed
            if (quote.animation) {
                quote.animation.progress(1).kill();
                if (quote.split && quote.split.revert) {
                    quote.split.revert();
                }
            }

            var getclass = quote.closest('.sec-title-animation').className;
            var animation = getclass.split('animation-');
            if (animation[1] == "style4") return

            quote.split = new SplitText(quote, {
                type: "lines,words,chars",
                linesClass: "split-line"
            });
            gsap.set(quote, {
                perspective: 400
            });

            if (animation[1] == "style1") {
                gsap.set(quote.split.chars, {
                    opacity: 0,
                    y: "90%",
                    rotateX: "-40deg"
                });
            }
            if (animation[1] == "style2") {
                gsap.set(quote.split.chars, {
                    opacity: 0,
                    x: "50"
                });
            }
            if (animation[1] == "style3") {
                gsap.set(quote.split.chars, {
                    opacity: 0,
                });
            }
            quote.animation = gsap.to(quote.split.chars, {
                scrollTrigger: {
                    trigger: quote,
                    start: "top 90%",
                },
                x: "0",
                y: "0",
                rotateX: "0",
                opacity: 1,
                duration: 1,
                ease: (typeof Back !== "undefined" && Back.easeOut) ? Back.easeOut : "power2.out",
                stagger: .02
            });
        });
    }
    if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.addEventListener("refresh", title_animation);
    }

    /*
============================== Lenis Scroll Js =====================================
*/
    if (typeof Lenis !== "undefined") {
        const lenis = new Lenis({
            duration: 1.3, // smoothness (higher = smoother)
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // natural easing
            smoothWheel: true,
            smoothTouch: false,
            wheelMultiplier: 1,
            touchMultiplier: 1.5,
        });
        window.lenis = lenis;

        if (typeof ScrollTrigger !== "undefined") {
            lenis.on("scroll", ScrollTrigger.update);
        }

        if (typeof gsap !== "undefined" && gsap.ticker) {
            // Use GSAP ticker correctly
            gsap.ticker.add((time) => {
                lenis.raf(time * 1000); // keep close to real-time
            });

            gsap.ticker.lagSmoothing(0);
        } else {
            function lenisRaf(time) {
                lenis.raf(time);
                requestAnimationFrame(lenisRaf);
            }
            requestAnimationFrame(lenisRaf);
        }
    }





    // window load event
    $(window).on("load", function () {

        projectMasonaryLayout();
        title_animation();



        if ($(".post-filter").length) {
            var postFilterList = $(".post-filter li");
            // for first init
            $(".filter-layout").isotope({
                filter: ".filter-item",
                animationOptions: {
                    duration: 500,
                    easing: "linear",
                    queue: false
                }
            });
            // on click filter links
            postFilterList.on("click", function () {
                var Self = $(this);
                var selector = Self.attr("data-filter");
                postFilterList.removeClass("active");
                Self.addClass("active");

                $(".filter-layout").isotope({
                    filter: selector,
                    animationOptions: {
                        duration: 500,
                        easing: "linear",
                        queue: false
                    }
                });
                return false;
            });
        }

        if ($(".post-filter.has-dynamic-filter-counter").length) {
            // var allItem = $('.single-filter-item').length;

            var activeFilterItem = $(".post-filter.has-dynamic-filter-counter").find(
                "li"
            );

            activeFilterItem.each(function () {
                var filterElement = $(this).data("filter");
                var count = $(".filter-layout").find(filterElement).length;
                $(this).append("<sup>[" + count + "]</sup>");
            });
        }


        if ($(".marquee_mode").length) {
            $('.marquee_mode').marquee({
                speed: 30,
                gap: 0,
                delayBeforeStart: 0,
                direction: 'left',
                duplicated: true,
                pauseOnHover: true,
                startVisible: true,
            });
        }








    });

    // window scroll event

    $(window).on("scroll", function () {
        if ($(".stricked-menu").length) {
            var headerScrollPos = 70;
            var stricky = $(".stricked-menu");
            if ($(window).scrollTop() > headerScrollPos) {
                stricky.addClass("stricky-fixed");
            } else if ($(this).scrollTop() <= headerScrollPos) {
                stricky.removeClass("stricky-fixed");
            }
        }

        OnePageMenuScroll();

    });

    $(window).on("scroll", function () {
        handleScrollbar();
        if ($(".sticky-header--one-page").length) {
            var headerScrollPos = 130;
            var stricky = $(".sticky-header--one-page");
            if ($(window).scrollTop() > headerScrollPos) {
                stricky.addClass("active");
            } else if ($(this).scrollTop() <= headerScrollPos) {
                stricky.removeClass("active");
            }
        }

        var scrollToTopBtn = ".scroll-to-top";
        if (scrollToTopBtn.length) {
            if ($(window).scrollTop() > 500) {
                $(scrollToTopBtn).addClass("show");
            } else {
                $(scrollToTopBtn).removeClass("show");
            }
        }
    });



    if ($.fn && $.fn.niceSelect) {
        $('select:not(.ignore)').niceSelect();
    }

    $(document).on("click", ".scroll-to-top, .scroll-to-target", function (e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, 500);
    });



})(jQuery);
