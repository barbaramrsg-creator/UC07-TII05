
const formCadastro = document.getElementById('form-cadastro');

if (formCadastro) {

    const inputCep = document.getElementById('cep');
    const inputUf = document.getElementById('uf');
    const inputSenha = document.getElementById('senha');
    const inputConfirmarSenha = document.getElementById('confirmar-senha');
    const msgErroSenha = document.getElementById('erro-senha');
    const msgCepStatus = document.getElementById('cep-status');

    // MÁSCARA DO CEP
    inputCep.addEventListener('input', (evento) => {

        let valor = evento.target.value.replace(/\D/g, '');

        valor = valor.substring(0, 8);

        if (valor.length > 5) {
            valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
        }

        evento.target.value = valor;

        inputCep.classList.remove('input-erro');

        msgCepStatus.textContent =
            'Digite o CEP para preenchimento automático.';

        msgCepStatus.classList.remove('texto-erro');

    });

    // VALIDAÇÃO DA UF
    inputUf.addEventListener('input', (evento) => {

        evento.target.value = evento.target.value
            .replace(/[^a-zA-Z]/g, '')
            .substring(0, 2)
            .toUpperCase();

    });

    // VALIDAÇÃO DAS SENHAS
    function validarSenha() {

        const senha = inputSenha.value;
        const confirmarSenha = inputConfirmarSenha.value;

        if (confirmarSenha === '') {

            msgErroSenha.textContent = '';

            inputConfirmarSenha.classList.remove(
                'input-erro',
                'input-sucesso'
            );

            return false;
        }

        if (senha !== confirmarSenha) {

            msgErroSenha.textContent =
                'As senhas não coincidem!';

            msgErroSenha.style.color = 'red';

            inputConfirmarSenha.classList.add('input-erro');

            inputConfirmarSenha.classList.remove('input-sucesso');

            return false;

        } else {

            msgErroSenha.textContent =
                'As senhas coincidem!';

            msgErroSenha.style.color = 'green';

            inputConfirmarSenha.classList.remove('input-erro');

            inputConfirmarSenha.classList.add('input-sucesso');

            return true;
        }

    }

    // VERIFICA AS SENHAS ENQUANTO DIGITA
    inputSenha.addEventListener('input', validarSenha);

    inputConfirmarSenha.addEventListener('input', validarSenha);

    // VALIDAÇÃO FINAL DO FORMULÁRIO
    formCadastro.addEventListener('submit', (evento) => {

        let formularioValido = true;

        const senha = inputSenha.value;
        const confirmarSenha = inputConfirmarSenha.value;

        const cep = inputCep.value.replace(/\D/g, '');

        // VERIFICA O TAMANHO DA SENHA
        if (senha.length < 6) {

            formularioValido = false;

            inputSenha.focus();

            alert('A senha precisa ter pelo menos 6 caracteres.');

        }

        // VERIFICA SE A CONFIRMAÇÃO FOI PREENCHIDA
        else if (confirmarSenha === '') {

            formularioValido = false;

            msgErroSenha.textContent =
                'Confirme sua senha.';

            msgErroSenha.style.color = 'red';

            inputConfirmarSenha.focus();

        }

        // VERIFICA SE AS SENHAS SÃO IGUAIS
        else if (senha !== confirmarSenha) {

            formularioValido = false;

            msgErroSenha.textContent =
                'As senhas não coincidem!';

            msgErroSenha.style.color = 'red';

            inputConfirmarSenha.classList.add('input-erro');

            inputConfirmarSenha.classList.remove('input-sucesso');

            inputConfirmarSenha.focus();

        }

        // VERIFICA O CEP
        if (cep.length !== 8) {

            formularioValido = false;

            inputCep.classList.add('input-erro');

            msgCepStatus.textContent =
                'Informe um CEP válido com 8 números.';

            msgCepStatus.classList.add('texto-erro');

            if (formularioValido === false) {
                inputCep.focus();
            }

        }

        // IMPEDE O ENVIO SE EXISTIR ALGUM ERRO
        if (!formularioValido) {

            evento.preventDefault();

        }

    });

}


