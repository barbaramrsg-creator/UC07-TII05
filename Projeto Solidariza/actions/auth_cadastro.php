
<?php

// Verifica se o formulário foi enviado pelo método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../cadastro.php');
    exit;
}

// Conexão com o banco de dados
require_once '../config/conexao.php';

// Recebe os dados do formulário
$nome = trim($_POST['nome'] ?? '');
$email = trim($_POST['email'] ?? '');
$senha = $_POST['senha'] ?? '';
$confirmarSenha = $_POST['confirmar_senha'] ?? '';

$cep = preg_replace('/\D/', '', $_POST['cep'] ?? '');
$logradouro = trim($_POST['logradouro'] ?? '');
$bairro = trim($_POST['bairro'] ?? '');
$cidade = trim($_POST['cidade'] ?? '');
$uf = strtoupper(trim($_POST['uf'] ?? ''));

// Verifica os campos obrigatórios
if (
    empty($nome) ||
    empty($email) ||
    empty($senha) ||
    empty($confirmarSenha) ||
    empty($cep) ||
    empty($logradouro) ||
    empty($bairro) ||
    empty($cidade) ||
    empty($uf)
) {
    header('Location: ../cadastro.php?error=Campos obrigatórios não preenchidos');
    exit;
}

// Valida o e-mail
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: ../cadastro.php?error=Email inválido');
    exit;
}

// Verifica o tamanho da senha
if (strlen($senha) < 6) {
    header('Location: ../cadastro.php?error=Senha curta demais, deve ter no mínimo 6 caracteres');
    exit;
}

// Verifica se as senhas são iguais
if ($senha !== $confirmarSenha) {
    header('Location: ../cadastro.php?error=senhas_diferentes');
    exit;
}

// Valida o CEP e o estado
if (strlen($cep) !== 8 || !preg_match('/^[A-Z]{2}$/', $uf)) {
    header('Location: ../cadastro.php?error=endereço inválido');
    exit;
}

try {

    // Verifica se o e-mail já está cadastrado
    $sqlVerifica = "SELECT id FROM usuarios WHERE email = :email LIMIT 1";

    $stmVerifica = $pdo->prepare($sqlVerifica);

    $stmVerifica->execute([
        ':email' => $email
    ]);

    // Impede o cadastro de e-mails duplicados
    if ($stmVerifica->fetch()) {
        header('Location: ../cadastro.php?error=Email já cadastrado');
        exit;
    }

    // Cria o hash da senha
    $senhaHash = password_hash($senha, PASSWORD_DEFAULT);

    // Insere o usuário no banco de dados
    $sqlInsert = "INSERT INTO usuarios
        (nome, email, senha, cep, logradouro, bairro, cidade, uf)
        VALUES
        (:nome, :email, :senha, :cep, :logradouro, :bairro, :cidade, :uf)";

    $stmtInsert = $pdo->prepare($sqlInsert);

    $stmtInsert->execute([
        ':nome' => $nome,
        ':email' => $email,
        ':senha' => $senhaHash,
        ':cep' => $cep,
        ':logradouro' => $logradouro,
        ':bairro' => $bairro,
        ':cidade' => $cidade,
        ':uf' => $uf
    ]);

    // Cadastro realizado com sucesso
    header('Location: ../login.php?success=cadastro');
    exit;

} catch (PDOException $error) {

    // Registra o erro técnico no log
    error_log('Erro ao cadastrar usuário: ' . $error->getMessage());
    error_log('Código do erro: ' . $error->getCode());

    header('Location: ../cadastro.php?error=sistema');
    exit;
}

