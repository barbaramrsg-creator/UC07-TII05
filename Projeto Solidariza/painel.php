
<?php
require_once 'includes/protege_rota.php';
include 'includes/header.php';
?>

<main class="conteudo-principal" style="padding: 50px 20px; min-height: 75vh;">

    <section style="max-width: 900px; margin: 0 auto;">

        <div class="cabecalho-form" style="text-align: left;"></div>

        <h2>
            Bem-vindo(a), <?php echo htmlspecialchars($_SESSION['usuario_nome']); ?>!
        </h2>

        <p>
            Você está autenticado como:
            <strong>
                <?php echo htmlspecialchars(ucfirst($_SESSION['usuario_nivel_acesso'])); ?>
            </strong>
        </p>

        <div class="alerta alerta-sucesso" style="text-align: left;">
            Sessão ativa com sucesso! Esta página está protegida por
            <br>
            <code>includes/protege_rota.php</code>.
            <br>
            Aqui vamos exibir doações e o gerenciamento de campanhas.
        </div>

        <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 20px;">

            <a href="index.php#campanhas" class="btn-sustentavel">
                Campanhas ativas
            </a>

            <a href="actions/aut_logout.php" class="link-entrar" style="padding: 12px 20px">
                Sair da conta
            </a>

        </div>

    </section>

</main>

<?php include 'includes/footer.php'; ?>
