jQuery(document).ready(function($) {
	jQuery(".filter-button-group li:first-child").remove();
	jQuery("a.portfolio-container-progression").removeAttr("href");
	jQuery(".custom-link a").append('<span class="pdf-iocn"></span>');
	setTimeout(function() { $(".home .logo-inside-nav-pro img").fadeTo(2500, 1); }, 9000);
});


jQuery(window).bind("load", function() {
   jQuery('.filter-button-group li:first-child').trigger('click');
});