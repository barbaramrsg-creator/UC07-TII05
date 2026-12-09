
<?php

require_once 'config/conexao.php';

$campanhas = [];
$erroCarregamento = false;

try {

    $sql = "SELECT id, titulo, descricao, status
            FROM campanhas
            WHERE status = 'ativa'
            ORDER BY id DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute();

    $campanhas = $stmt->fetchAll(PDO::FETCH_ASSOC);

} catch (PDOException $e) {

    $erroCarregamento = true;

    error_log('Erro ao carregar campanhas: ' . $e->getMessage());

}

include 'includes/header.php';

?>

<main class="conteudo-principal">

    <!-- SEÇÃO PRINCIPAL -->
    <section class="hero-section">

        <div class="hero-textos">

            <h2>A Solidariedade move o mundo, faça parte desse ciclo.</h2>

            <p>
                Conectando quem deseja ajudar com as campanhas de arrecadação
                que mais precisam. Doe roupas, móveis, alimentos e tempo.
            </p>

            <div class="hero-botoes">

                <a href="cadastro.php" class="btn-sustentavel btn-grande">
                    QUERO DOAR
                </a>

                <a href="#campanhas" class="btn-sustentavel btn-grande">
                    VER CAMPANHAS
                </a>

            </div>
        </div>

        <div class="hero-imagem">
            <img src="assets/img/hero.jpeg" alt="Imagem de solidariedade">
        </div>

    </section>


    <!-- COMO FUNCIONA -->
    <section class="como-funciona">

        <h3>COMO FUNCIONA?</h3>

        <div class="cards-passos">

            <div class="card">
                <h4>1. Cadastre-se</h4>
                <p>
                    Crie uma conta gratuita e tenha acesso às campanhas
                    de arrecadação disponíveis.
                </p>
            </div>

            <div class="card">
                <h4>2. Escolha a causa</h4>
                <p>
                    Escolha como deseja contribuir: doe roupas,
                    móveis, alimentos ou outros itens.
                </p>
            </div>

            <div class="card">
                <h4>3. Solidarize-se</h4>
                <p>
                    Sua contribuição ajuda pessoas e fortalece
                    iniciativas de solidariedade.
                </p>
            </div>

        </div>

    </section>


    <!-- CAMPANHAS -->
    <section id="campanhas" class="vitrine-campanhas">

        <div class="cabecalho-secao">
            <h3>Campanhas Ativas</h3>
            <p>Escolha a causa e faça a diferença.</p>
        </div>

        <?php if ($erroCarregamento): ?>

            <div class="alerta-erro">
                Não foi possível carregar as campanhas no momento.
                Por favor, tente novamente mais tarde.
            </div>

        <?php elseif (empty($campanhas)): ?>

            <div class="estado-vazio">
                Não há campanhas ativas no momento, volte em breve
                para conferir novas ações.
            </div>

        <?php else: ?>

            <div class="grid-campanhas">

                <?php foreach ($campanhas as $campanha): ?>

                    <article class="card-campanha">

                        <span class="badge-status ativa">
                            <?php echo htmlspecialchars(ucfirst($campanha['status'])); ?>
                        </span>

                        <h4>
                            <?php echo htmlspecialchars($campanha['titulo']); ?>
                           
                        </h4>

                    
                            <p class ="descricao-campanha">
                            <?php echo htmlspecialchars($campanha['descricao']); ?>
                        </p>
                        <div class="rodape-card">
                            <a href="doar.php?campanha_id=<?php echo (int) $campanha['id']; ?>" class="btn-sustentavel btn-pequeno">Quero doar</a>
                        </div>

                    </article>

                <?php endforeach; ?>

            </div>

        <?php endif; ?>

    </section>

</main>

<?php include 'includes/footer.php'; ?>

