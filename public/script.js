const form = document.getElementById('welcomeForm');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const enviarBtn = document.getElementById('enviarBtn');
const mensagensDiv = document.getElementById('mensagens');


document.addEventListener('DOMContentLoaded', function () {
    form.addEventListener('submit', enviarFormulario);
    console.log('✅ Sistema de boas-vindas carregado e pronto!');
});


async function enviarFormulario(event) {
    event.preventDefault();

    const dados = {
        nome: nomeInput.value,
        email: emailInput.value
    };

    enviarBtn.disabled = true;
    console.log('📤 Enviando dados:', dados);

    try {
        const response = await fetch('/send-welcome', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        const resultado = await response.json();
        console.log('📥 Resposta recebida:', resultado);

        if (resultado.sucesso) {
            mostrarMensagem(resultado.mensagem, 'sucesso');
            form.reset();
        } else {
            mostrarMensagem(resultado.mensagem, 'erro');
        }

    } catch (error) {
        console.error('❌ Erro na requisição:', error);
        mostrarMensagem('Erro de conexão com o servidor', 'erro');
    } finally {
        enviarBtn.disabled = false;
    }
}

function mostrarMensagem(texto, tipo) {
    const mensagemDiv = document.createElement('div');

    mensagemDiv.className = `mensagem ${tipo}`;

    mensagemDiv.textContent = texto;

    mensagensDiv.appendChild(mensagemDiv);

    setTimeout(() => {
        if (mensagemDiv.parentNode) {
            mensagemDiv.remove();
        }
    }, 3000);
}