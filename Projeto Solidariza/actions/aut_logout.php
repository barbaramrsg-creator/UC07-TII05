<?php
//cookie PHPSESSSID do PHP será  destruido junto com o sessão//
session_start();

$_SESSION = []; /*limpa todas as variáveis de sessão boa prática de segurança*/

if (ini_get("session.use_cookies")) {
    $params = session_get_cookie_params();
    setcookie(
        session_name(),
        '',
        time() - 42000,
        $params["path"],
        $params["domain"],
        $params["secure"],
        $params["httponly"],

    );
}

session_destroy();
header('Location: ../login.php?success=logout'); /*redireciona para a página de login com uma mensagem de sucesso*/
