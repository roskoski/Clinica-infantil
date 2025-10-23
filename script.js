// VARIÁVEIS DO DOM
const modal = document.getElementById('modal-cadastro');
const formCadastro = document.getElementById('form-cadastro');
const totalPacientesElement = document.getElementById('total-pacientes');
const mensagemCadastro = document.getElementById('mensagem-cadastro');

let totalPacientes = 45; // Valor inicial do HTML

// FUNÇÃO PARA ABRIR O MODAL
function abrirModalCadastro() {
    modal.style.display = "block";
    mensagemCadastro.style.display = "none"; // Garante que a mensagem de sucesso esteja oculta
    formCadastro.reset(); // Limpa o formulário ao abrir
}

// FUNÇÃO PARA FECHAR O MODAL
function fecharModalCadastro() {
    modal.style.display = "none";
}

// LÓGICA DE CADASTRO SIMULADA
formCadastro.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    // Captura os dados do formulário
    const nome = document.getElementById('nome').value;
    const responsavel = document.getElementById('responsavel').value;
    
    // Simula a validação de dados
    if (nome && responsavel) {
        // Lógica funcional SIMULADA:

        // 1. Incrementa o contador de pacientes no Painel
        totalPacientes++;
        totalPacientesElement.textContent = totalPacientes;

        // 2. Oculta o formulário e mostra a mensagem de sucesso
        formCadastro.style.display = 'none';
        mensagemCadastro.style.display = 'block';

        // Em um sistema real, aqui você enviaria os dados para um banco de dados.

        // 3. Fecha o modal após 3 segundos e reseta
        setTimeout(() => {
            fecharModalCadastro();
            formCadastro.style.display = 'block';
        }, 3000);

    } else {
        alert("Por favor, preencha o nome da criança e do responsável.");
    }
});

// Fecha o modal se o usuário clicar fora dele
window.onclick = function(event) {
    if (event.target == modal) {
        fecharModalCadastro();
    }
}