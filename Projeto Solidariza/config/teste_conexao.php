<?php
/*include 'conexao_exemplo.php';

if ($conexao->connect_error) {
    echo '<h2>Erro ao conectar ao banco de dados</h2>';
} else {
    echo '<h2>Conexão bem-sucedida</h2>';
}*/

require 'conexao.php';

$stmt = $pdo->query('SELECT COUNT(*) as total from campanhas');

$resultado = $stmt->fetch();

echo '<h2>Total de campanhas: <strong>' . $resultado['total'] . '</strong></h2>';
?>