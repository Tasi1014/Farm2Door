<?php
require_once __DIR__ . '/../env.php';

if (!defined('STRIPE_SECRET_KEY')) {
    define('STRIPE_SECRET_KEY', env('STRIPE_SECRET_KEY', ''));
}
if (!defined('STRIPE_PUBLISHABLE_KEY')) {
    define('STRIPE_PUBLISHABLE_KEY', env('STRIPE_PUBLISHABLE_KEY', ''));
}
require_once __DIR__ . '/../../../../vendor/autoload.php';
?>
