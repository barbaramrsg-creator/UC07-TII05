
<?php

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../login.php');
    exit;
    /*sanitazza os dados do formulario ou seja limpa os dados*/
}
require_once '../config/conexao.php';
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$senha = $_POST['senha'] ?? '';

if (empty($email) || empty($senha)) {
    header('Location: ../login.php?error=campos_vazios');
    exit;
}

try {

    $sql = "SELECT id, nome, email, senha, nivel_acesso 
FROM usuarios 
WHERE email = :email";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([':email' => $email]);
    $usuario = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$usuario || !password_verify($senha, $usuario['senha'])) {
        header('Location: ../login.php?error=credenciais_invalidas');
        exit;
    }

    session_start();
    session_regenerate_id(true);  /*gera um novo id de sessão para evitar ataques de fixação de sessão, segurança extra*/
    $_SESSION['usuario_id'] = $usuario['id'];
    $_SESSION['usuario_nome'] = $usuario['nome'];
    $_SESSION['usuario_email'] = $usuario['email'];
    $_SESSION['usuario_nivel_acesso'] = $usuario['nivel_acesso'];



    header('Location: ../painel.php');
    exit;
} catch (PDOException $error) {
    error_log('erro no login:' . $error->getMessage());
    header('Location: ../login.php?error=sistema');
    exit;
}






?>