<?php
/**
 * AL REHMAN DRY FRUITS
 * Customer Logout Page
 */

require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/auth.php';

customer_logout();
set_flash_message('info', 'You have been safely signed out. We hope to see you again soon!');
header("Location: index.php");
exit();
