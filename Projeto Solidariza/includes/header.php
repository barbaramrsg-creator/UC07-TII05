<?php 
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}
$estalogado = isset($_SESSION['usuario_id']);

$primeiro_nome = '';
if ($estalogado) {
    $primeiro_nome = explode(' ', $_SESSION['usuario_nome']);
    $primeiro_nome = $primeiro_nome[0];
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Solidariza - Conectando Doadores e Causas</title>
    <link rel="stylesheet" href="./assets/css/style.css">
</head>
<body>
    <header>
        <div class="cabecalho-principal">
            <nav class="navbar">

                <div class="logo">
                    <a href="index.php">
                        <img src="assets/img/logo.png" alt="Logo">
                        <h1>Solidariza</h1>
                    </a>
                </div>

                <button class="menu-hamburguer"
                        id="menu-hamburguer"
                        aria-label="Abrir menu"
                        aria-expanded="false"
                        aria-controls="menu-links">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul class="menu-links" id="menu-links">
                    <li><a href="index.php">INÍCIO</a></li>
                    <li><a href="#campanhas">CAMPANHAS</a></li>

                    <?php if ($estalogado): ?>

  <li>
    <a href="painel.php" class="link-entrar">
        Olá, <?php echo htmlspecialchars($_SESSION['usuario_nome']); ?>
    </a>
</li>
                    <li><a href="actions/aut_logout.php">SAIR</a></li>
                    <?php else: ?>
                       
                   
                    <li><a href="login.php">ENTRAR</a></li>
                    <li><a href="cadastro.php" class="btn-sustentavel btn-pequeno">
                        CADASTRAR
                    </a></li>
                    <?php endif; ?>
                </ul>

            </nav>
        </div>
    </header>
    <script>
    const botaoMenu = document.getElementById('menu-hamburguer');
    const menuLinks = document.getElementById('menu-links');

    botaoMenu.addEventListener('click', function () {
        menuLinks.classList.toggle('ativo');

        const aberto = menuLinks.classList.contains('ativo');

        botaoMenu.setAttribute('aria-expanded', aberto);
        botaoMenu.setAttribute(
            'aria-label',
            aberto ? 'Fechar menu' : 'Abrir menu'
        );
    });
</script>


