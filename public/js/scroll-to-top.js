/* global invscrolltotopoptions */
jQuery( document ).ready( function( $ ) {
    'use strict';

    var options = invscrolltotopoptions;
    var reducedMotion = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
    var visible = false;

    /* Values are set as properties, never as part of an HTML string */
    var $button = $( '<button type="button" id="scroll-to-top" class="scroll-to-top-button"></button>' )
        .addClass( options.alignment === 'right' ? 'right' : 'left' )
        .attr( 'aria-label', options.label )
        .css( { background: options.background_color, color: options.icon_color } )
        .hide()
        .appendTo( 'body' );

    /* Show button on scroll down, animate only when the state changes */
    function toggleButton() {
        var show = $( window ).scrollTop() > 150;

        if ( show === visible ) {
            return;
        }

        visible = show;
        $button.stop( true, true )[ show ? 'fadeIn' : 'fadeOut' ]( reducedMotion ? 0 : 200 );
    }

    toggleButton();
    $( window ).on( 'scroll', toggleButton );

    /* Scroll back to top when the button is clicked */
    $button.on( 'click', function() {
        $( 'html, body' ).animate( { scrollTop: 0 }, reducedMotion ? 0 : 300 );
    } );
} );
