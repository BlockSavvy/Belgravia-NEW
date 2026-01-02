<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the
 * installation. You don't have to use the web site, you can
 * copy this file to "wp-config.php" and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * MySQL settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://codex.wordpress.org/Editing_wp-config.php
 *
 * @package WordPress
 */

// ** MySQL settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define('WP_CACHE', true);
define( 'WPCACHEHOME', "/home/r0rv10vupbxz/public_html/wp-content/plugins/wp-super-cache/" );
define( 'DB_NAME', "i4c.6c1.mywebsitetransfer.com_1701537722" );

/** MySQL database username */
define( 'DB_USER', "a8b792c29c" );

/** MySQL database password */
define( 'DB_PASSWORD', "2287c4d259649e8030ee" );

/** MySQL hostname */
define( 'DB_HOST', "localhost" );

/** Database Charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8' );

/** The Database Collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication Unique Keys and Salts.
 *
 * Change these to different unique phrases!
 * You can generate these using the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}
 * You can change these at any point in time to invalidate all existing cookies. This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define('AUTH_KEY',         'HutXVTdmsApSrEb1MXs3VNVCkuSfHfSFVoGzX76DR6tT6h2BIpZGi2DfCROjN0dC');
define('SECURE_AUTH_KEY',  'JAgpuny6xBNLAfUirB8cUaMyDzKHIcQG5cshoSVwCBqqSZcViZw4QwVah1KCXqLY');
define('LOGGED_IN_KEY',    'PsRPPPDhSLPrz6AGrHkneZ3z2bciPsZGsavw82BRTHIZVDozEcBwXcLxsfzrPpfy');
define('NONCE_KEY',        'K9hHM3sIDAdb9dFr2zXVOvuVXCt7WxmI7VUbUXs3ggscH7TXDbZNajO5qXux3m4t');
define('AUTH_SALT',        '3Cyej5lH09SUzZc3N6umAPZlV8F1fYqVdxHGY5mS4ZUrD89Fw1VLfHb8xAc68yNp');
define('SECURE_AUTH_SALT', 'Ar9GsIjY7yTolJ2V9F457VBT2dBnpie17Koif0osO9FE7GMK7t9WWMjFU6iXiho1');
define('LOGGED_IN_SALT',   'W86TSKdhA84aafsJlefMbgDGlwO9Cug94SOCx4l8tlr5omCEfsv94SPw7wsC7nIv');
define('NONCE_SALT',       'FWyA8CMHT8KlIHksuDEyEdIMUFAAI9as0mMfkEp8h3qbS0oz9QRh7QSPJqPZ5s92');

/**
 * Other customizations.
 */
define('FS_METHOD','direct');
define('FS_CHMOD_DIR',0755);
define('FS_CHMOD_FILE',0644);
define('WP_TEMP_DIR',dirname(__FILE__).'/wp-content/uploads');

/**
 * Turn off automatic updates since these are managed externally by Installatron.
 * If you remove this define() to re-enable WordPress's automatic background updating
 * then it's advised to disable auto-updating in Installatron.
 */
define('AUTOMATIC_UPDATER_DISABLED', true);


/**#@-*/

/**
 * WordPress Database Table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the Codex.
 *
 * @link https://codex.wordpress.org/Debugging_in_WordPress
 */
define( 'WP_DEBUG', false );

/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', dirname( __FILE__ ) . '/' );
}

/** Sets up WordPress vars and included files. */
require_once( ABSPATH . 'wp-settings.php' );