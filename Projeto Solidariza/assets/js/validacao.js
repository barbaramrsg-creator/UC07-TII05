
const formCadastro = document.getElementById('form-cadastro');

if (formCadastro) {

    const inputCep = document.getElementById('cep');
    const inputUf = document.getElementById('uf');
    const inputSenha = document.getElementById('senha');
    const inputConfirmarSenha = document.getElementById('confirmar-senha');
    const erroSenha = document.getElementById('erro-senha');
    const msgCepStatus = document.getElementById('cep-status');

    const campoLogradouro = document.getElementById('logradouro');
    const campoBairro = document.getElementById('bairro');
    const campoLocalidade = document.getElementById('localidade');

    let cepValido = false;

    // =========================
    // BUSCAR CEP NA API VIACEP
    // =========================

    async function buscarCep(cep) {

        const url = `https://viacep.com.br/ws/${cep}/json/`;

        try {

            const resposta = await fetch(url);

            if (!resposta.ok) {
                throw new Error('Erro na consulta');
            }

            const dados = await resposta.json();

            if (dados.erro) {
                return null;
            }

            return dados;

        } catch (erro) {

            console.error('Erro ao consultar CEP:', erro);
            return null;

        }

    }

    // =========================
    // LIMPAR ENDEREÇO
    // =========================

    function limparEndereco() {

        campoLogradouro.value = '';
        campoBairro.value = '';
        campoLocalidade.value = '';
        inputUf.value = '';

    }

    // =========================
    // MÁSCARA DO CEP
    // ACEITA APENAS NÚMEROS
    // =========================

    inputCep.addEventListener('input', (evento) => {

        let valor = evento.target.value.replace(/\D/g, '');

        valor = valor.substring(0, 8);

        if (valor.length > 5) {
            valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
        }

        evento.target.value = valor;

        cepValido = false;

        limparEndereco();

        inputCep.classList.remove('input-erro');

        msgCepStatus.textContent =
            'Digite o CEP para preenchimento automático.';

        msgCepStatus.style.color = '';

    });

    // =========================
    // BUSCAR ENDEREÇO
    // =========================

    async function consultarEndereco() {

        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length !== 8) {

            cepValido = false;

            msgCepStatus.textContent =
                'O CEP deve conter 8 números.';

            msgCepStatus.style.color = 'red';

            return false;

        }

        msgCepStatus.textContent = 'Buscando CEP...';

        msgCepStatus.style.color = '';

        limparEndereco();

        const endereco = await buscarCep(cepLimpo);

        if (!endereco) {

            cepValido = false;

            msgCepStatus.textContent =
                'CEP não encontrado. Verifique e tente novamente.';

            msgCepStatus.style.color = 'red';

            inputCep.classList.add('input-erro');

            return false;

        }

        campoLogradouro.value = endereco.logradouro || '';
        campoBairro.value = endereco.bairro || '';
        campoLocalidade.value = endereco.localidade || '';
        inputUf.value = endereco.uf || '';

        cepValido = true;

        msgCepStatus.textContent =
            'CEP encontrado! Endereço preenchido.';

        msgCepStatus.style.color = 'green';

        inputCep.classList.remove('input-erro');

        return true;

    }

    // Consulta quando o usuário termina de digitar o CEP
    inputCep.addEventListener('blur', async () => {

        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length === 8) {
            await consultarEndereco();
        }

    });

    // =========================
    // VALIDAÇÃO DA UF
    // =========================

    inputUf.addEventListener('input', (evento) => {

        evento.target.value = evento.target.value
            .replace(/[^a-zA-Z]/g, '')
            .substring(0, 2)
            .toUpperCase();

    });

    // =========================
    // VALIDAÇÃO DAS SENHAS
    // =========================

    function validarSenha() {

        const senha = inputSenha.value;
        const confirmarSenha = inputConfirmarSenha.value;

        if (confirmarSenha === '') {

            erroSenha.textContent = '';

            inputConfirmarSenha.classList.remove(
                'input-erro',
                'input-sucesso'
            );

            return false;

        }

        if (senha !== confirmarSenha) {

            erroSenha.textContent = 'As senhas não coincidem!';
            erroSenha.style.color = 'red';

            inputConfirmarSenha.classList.add('input-erro');

            inputConfirmarSenha.classList.remove('input-sucesso');

            return false;

        }

        erroSenha.textContent = 'As senhas coincidem!';
        erroSenha.style.color = 'green';

        inputConfirmarSenha.classList.remove('input-erro');

        inputConfirmarSenha.classList.add('input-sucesso');

        return true;

    }

    // Verifica enquanto digita

    inputSenha.addEventListener('input', validarSenha);

    inputConfirmarSenha.addEventListener('input', validarSenha);

    // =========================
    // VALIDAÇÃO DO FORMULÁRIO
    // =========================

    formCadastro.addEventListener('submit', async (evento) => {

        let formularioValido = true;

        // Verifica as senhas

        if (!validarSenha()) {

            formularioValido = false;

            inputConfirmarSenha.focus();

        }

        // Verifica o CEP

        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length !== 8) {

            formularioValido = false;

            inputCep.classList.add('input-erro');

            msgCepStatus.textContent =
                'Informe um CEP válido com 8 números.';

            msgCepStatus.style.color = 'red';

            inputCep.focus();

        } else if (!cepValido) {

            // Se ainda não foi consultado, consulta antes de enviar

            const resultadoCep = await consultarEndereco();

            if (!resultadoCep) {

                formularioValido = false;

                inputCep.focus();

            }

        }

        // Impede o envio se houver algum erro

        if (!formularioValido) {

            evento.preventDefault();

        }

    });

}

