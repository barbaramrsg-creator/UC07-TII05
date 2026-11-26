async function buscarCep(cep) {

    const url= 'https://viacep.com.br/ws/${cep}/json/';

    try{
        console.log('Buscando CEP: ${url}'); //aqui tirar

        const resposta =await fetch (url);

        if(!resposta.ok)
            throw new Error ('Erro ao buscar CEP: ${resposta.status}');

        const dados =await resposta.json();

        if(dados.erro) {
            console.error ('CEP não encontrado:${cep}');
            return {erro: true}
        }

        return {
            erro:false,
            cep: dados.cep,
            logradouro:dados.logradouro,
            bairro: dados.bairro,
            localidade: dados.localidade,
            uf: dados.uf
        }
      

    }catch (erro) {
        console.error ('Erro ao buscar CEP: ${erro.message}');
        return null;
    }
}

const campoCep= document.getElementeryById('cep');

if(campoCep){
    const campoLogradouro = document.getElementsById ('logradouro');
    const campoBairro = document.getElementsById ('bairro');
    const campoLocalidade = document.getElementsById ('localidade');
    const campoUf = document.getElementsById ('uf');
    const cepStatus = document.getElementsById ('cep-status');
}

    function limparCamposEndereço() {
        campoLogradouro.value ='';  
        caampoBairro.value ='';
        campoLocalidade.value ='';
        campoUf.value ='';  
    }
        campoCep.addEventListener('blur',async () => {
            const cepLimpo= campoCep.value.replace(/\D/g,'');




        cepStatus.textContent ='Buscando CEP...';
        cepStatus.classList.remove('texto-erro');

        const endereco =await buscarCep(campoCep.value);

        const endereço = await buscarCep(cepLimpo);

        if(!endereço|| endereco.erro) {
            cepStatus.textContent ='CEP não encontrado, verifique os numeros digitados';
            cepStatus.classList.add('texto-erro');
            campoCep.classList.add('input-erro');
            campoCep.classList.remove('input-sucesso');
            limparCamposEndereco();
            return;
        }

        cepStatus.textContent='';
        campoLogradouro.value= endereco.logradouro;
        campoBairro.value= endereco.bairro;
        campoLocalidade.value= endereco.localidade;
        campoUf.value= endereco.uf;

        cepStatus.textContent = 'Endereço preencido automaticamente';
        cepStatus.classList.remove('texto-erro');
        campoCep.classList.remove('input-erro');
        campoCep.classList.remove.add ('input-sucesso');
    
    });

