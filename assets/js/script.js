/* ========================================
   SR Grand Banquet Hall - Main JavaScript
   ======================================== */

$(document).ready(function() {
    
    // ========================================
    // Navbar Scroll Effect
    // ========================================
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });
    
    // ========================================
    // Menu Click Animation
    // ========================================
    $('.nav-link').on('click', function(e) {
        $(this).addClass('clicked');
        setTimeout(() => {
            $(this).removeClass('clicked');
        }, 200);
    });
    
    // ========================================
    // Smooth Scroll for Navigation Links
    // ========================================
    $('a[href^="#"]').on('click', function(e) {
        var target = this.hash;
        if (target) {
            e.preventDefault();
            var $target = $(target);
            if ($target.length) {
                $('html, body').animate({
                    scrollTop: $target.offset().top - 70
                }, 800, 'swing');
                $('.navbar-collapse').collapse('hide');
            }
        }
    });
    
    // ========================================
    // Scroll Animations
    // ========================================
    function animateOnScroll() {
        $('.animate-on-scroll').each(function() {
            var elementTop = $(this).offset().top;
            var viewportBottom = $(window).scrollTop() + $(window).height();
            
            if (elementTop < viewportBottom - 100) {
                $(this).addClass('animate-in');
            }
        });
    }
    
    $(window).on('scroll', animateOnScroll);
    animateOnScroll();
    
    // ========================================
    // Back to Top Button
    // ========================================
    if (!$('#backToTop').length) {
        $('<button>', {
            id: 'backToTop',
            html: '<i class="fas fa-arrow-up"></i>',
            click: function() {
                $('html, body').animate({ scrollTop: 0 }, 800);
            }
        }).appendTo('body');
    }
    
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#backToTop').fadeIn();
        } else {
            $('#backToTop').fadeOut();
        }
    });
    
    // ========================================
    // Mobile Menu Close on Link Click
    // ========================================
    $('.navbar-nav .nav-link').on('click', function() {
        $('.navbar-collapse').collapse('hide');
    });
    
    // ========================================
    // Initialize Bootstrap Tooltips
    // ========================================
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // ========================================
    // Button Click Animations
    // ========================================
    $('.btn').on('click', function() {
        $(this).addClass('clicked');
        setTimeout(() => {
            $(this).removeClass('clicked');
        }, 200);
    });
    
    // ========================================
    // Card Hover Effects Enhancement
    // ========================================
    $('.occasion-card, .facility-item, .review-card').on('mouseenter', function() {
        $(this).find('.occasion-icon, .facility-icon').addClass('pulse');
    }).on('mouseleave', function() {
        $(this).find('.occasion-icon, .facility-icon').removeClass('pulse');
    });
    
});
