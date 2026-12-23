=== Scroll to top | inventivo ===
Contributors: inventivogermany
Plugin Name:  Scroll to top | inventivo
Plugin URI:   https://www.inventivo.de/webseiten/wordpress-plugins
Description:  Display a scroll to top button at page bottom
Version:      1.0.8
Author:       Nils Harder
Author URI:   https://www.inventivo.de
Tags: scroll to top, back to top, scroll, button
Requires at least: 5.0
Requires PHP: 7.4
Tested up to: 7.2
Stable tag: 1.0.8
Text Domain: inventivo-scroll-to-top
Domain Path: /languages
License:      GPL2
License URI:  https://www.gnu.org/licenses/gpl-2.0.html


Display a scroll to top button at page bottom

== Description ==

Display a scroll to top button at page bottom. You can configure button background color, text color and alignment to your needs.

Visit our <a href="https://www.inventivo.de">Website</a> in order to see the plugin in action.

Small and simple:
- Responsive - fits to all screens
- Easy configuration
- Lightweight code

Get your Scroll to top Plugin now!

How it works:

1. Upload the Plugin
2. Activate the Plugin
3. Configure the plugin to fit to your needs.

== Installation ==

Use WordPress' Add New Plugin feature, searching "Scroll to top | inventivo", or download the archive and:

1. Unzip the archive on your computer  
2. Upload `inventivo-scroll-to-top` directory to the `/wp-content/plugins/` directory
3. Activate the plugin through the 'Plugins' menu in WordPress
4. Go to Settings -> Scroll to top | inventivo and customize colors and texts as needed

== Frequently Asked Questions ==


== Screenshots ==


== Changelog ==

1.0.8 Security: colors and alignment from the settings are now checked when saving and on output, and the button is no longer built from an HTML string. Please update. The button has a name for screen readers and respects the reduced motion setting. Updated files are no longer served from an old browser cache. Removed the close icon of the admin notice, which hid it only until the next page. The Dismiss link hides it permanently.
1.0.7 Tested with WordPress 7.2 on PHP 7.4, 8.4 and 8.6. Fixed a PHP warning about an undefined variable on the settings page.
1.0.6 Tested with WordPress 7.1 on PHP 7.4, 8.3 and 8.4. Settings now fall back to defaults, which removes the PHP 8 warnings that occurred on every page view before the first save. Translations are loaded on init. Replaced the deprecated jQuery scroll() and click() shorthands. The admin notice can now be dismissed permanently, which it could not before, it links to a page that exists again, and its stylesheet uses a plugin specific handle so it no longer collides with our other plugins.
0.0.5   Code optimization
0.0.4   Moved project to github
0.0.2   added images
