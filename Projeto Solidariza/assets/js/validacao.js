
const formCadastro = document.getElementById('form-cadastro');

if (formCadastro) {

    const inputCep = document.getElementById('cep');
    const inputUf = document.getElementById('uf');
    const inputSenha = document.getElementById('senha');
    const inputConfirmarSenha = document.getElementById('confirmar-senha');
    const erroSenha = document.getElementById('erro-senha');
    const msgCepStatus = document.getElementById('cep-status');

    const btnEnviar = formCadastro.querySelector('button[type="submit"], input[type="submit"]');

    const campoLogradouro = document.getElementById('logradouro');
    const campoBairro = document.getElementById('bairro');
    const campoLocalidade = document.getElementById('localidade');

    const camposEndereco = [
        campoLogradouro,
        campoBairro,
        campoLocalidade,
        inputUf
    ].filter(Boolean);

    let cepValido = false;
    let enviandoFormulario = false;

    // ----------------------------------------
    // BUSCAR CEP
    // ----------------------------------------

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

    // ----------------------------------------
    // LIMPAR ENDEREÇO
    // ----------------------------------------

    function limparEndereco() {

        campoLogradouro.value = '';
        campoBairro.value = '';
        campoLocalidade.value = '';
        inputUf.value = '';

    }

    // ----------------------------------------
    // ANIMAR CAMPOS PREENCHIDOS
    // ----------------------------------------

    function animarCamposPreenchidos() {

        camposEndereco.forEach((campo) => {

            if (campo.value.trim() !== '') {

                campo.classList.remove('campo-preenchido');

                void campo.offsetWidth;

                campo.classList.add('campo-preenchido');

            }

        });

    }

    // ----------------------------------------
    // ALTERNAR CARREGAMENTO
    // ----------------------------------------

    function alternarCarregamento(carregando) {

        camposEndereco.forEach((campo) => {

            campo.readOnly = carregando;

            campo.classList.toggle(
                'campo-carregando',
                carregando
            );

        });

        if (btnEnviar) {
            btnEnviar.disabled = carregando;
        }

        if (!carregando) {

            animarCamposPreenchidos();

            if (campoLogradouro.value === '') {
                campoLogradouro.focus();
            }

        }

    }

    // ----------------------------------------
    // MÁSCARA DO CEP
    // ----------------------------------------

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

    // ----------------------------------------
    // CONSULTAR ENDEREÇO
    // ----------------------------------------

    async function consultarEndereco() {

        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length !== 8) {

            cepValido = false;

            msgCepStatus.textContent =
                'O CEP deve conter 8 números.';

            msgCepStatus.style.color = 'red';

            return false;

        }

        alternarCarregamento(true);

        msgCepStatus.textContent = 'Buscando CEP...';

        msgCepStatus.style.color = '';

        limparEndereco();

        try {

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

        } finally {

            alternarCarregamento(false);

        }

    }

    // ----------------------------------------
    // CONSULTA AO SAIR DO CAMPO CEP
    // ----------------------------------------

    inputCep.addEventListener('blur', async () => {

        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length === 8) {
            await consultarEndereco();
        }

    });

    // ----------------------------------------
    // VALIDAR UF
    // ----------------------------------------

    inputUf.addEventListener('input', (evento) => {

        evento.target.value = evento.target.value
            .replace(/[^a-zA-Z]/g, '')
            .substring(0, 2)
            .toUpperCase();

    });

    // ----------------------------------------
    // VALIDAR SENHA
    // ----------------------------------------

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

            erroSenha.textContent =
                'As senhas não coincidem!';

            erroSenha.style.color = 'red';

            inputConfirmarSenha.classList.add('input-erro');

            inputConfirmarSenha.classList.remove('input-sucesso');

            return false;

        }

        erroSenha.textContent =
            'As senhas coincidem!';

        erroSenha.style.color = 'green';

        inputConfirmarSenha.classList.remove('input-erro');

        inputConfirmarSenha.classList.add('input-sucesso');

        return true;

    }

    inputSenha.addEventListener('input', validarSenha);

    inputConfirmarSenha.addEventListener('input', validarSenha);

    // ----------------------------------------
    // VALIDAR ENVIO DO FORMULÁRIO
    // ----------------------------------------

    formCadastro.addEventListener('submit', async (evento) => {

        if (enviandoFormulario) {
            return;
        }

        evento.preventDefault();

        let formularioValido = true;

        // VALIDAR SENHA

        if (!validarSenha()) {

            formularioValido = false;

            inputConfirmarSenha.focus();

        }

        // VALIDAR CEP

        const cepLimpo = inputCep.value.replace(/\D/g, '');

        if (cepLimpo.length !== 8) {

            formularioValido = false;

            inputCep.classList.add('input-erro');

            msgCepStatus.textContent =
                'Informe um CEP válido com 8 números.';

            msgCepStatus.style.color = 'red';

            inputCep.focus();

        } else if (!cepValido) {

            const resultadoCep = await consultarEndereco();

            if (!resultadoCep) {

                formularioValido = false;

                inputCep.focus();

            }

        }

        // SE TUDO ESTIVER VÁLIDO

        if (formularioValido) {

            enviandoFormulario = true;

            formCadastro.submit();

        }

    });

}

