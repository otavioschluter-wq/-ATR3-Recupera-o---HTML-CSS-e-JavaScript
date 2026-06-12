// H6 — Empregar comentários para documentação do código-fonte.

// Etapa 5: Selecionando os elementos do DOM utilizando apenas 'const'
const gameForm = document.getElementById('gameForm');
const gameTitleInput = document.getElementById('gameTitle');
const gameGenreInput = document.getElementById('gameGenre');
const errorMessage = document.getElementById('errorMessage');
const gameList = document.getElementById('gameList');

// Etapa 5: Criando o evento de envio (submit) para o formulário
gameForm.addEventListener('submit', function(event) {
    // Impede o comportamento padrão do formulário de recarregar a página
    event.preventDefault();

    // Etapa 6: Capturando e limpando os valores informados pelo usuário (.trim())
    const titleValue = gameTitleInput.value.trim();
    const genreValue = gameGenreInput.value.trim();

    // Etapa 6: Validação dos dados
    if (titleValue === "" || genreValue === "") {
        // Exibe mensagem de erro se algum campo estiver vazio
        errorMessage.textContent = "Por favor, preencha todos os campos obrigatórios.";
        errorMessage.classList.remove('hidden'); 
        return; // Impede a continuação do processo (Early Return)
    }

    // Se passou na validação, garante que a mensagem de erro fique escondida
    errorMessage.classList.add('hidden');

    // Etapa 7: Criar dinamicamente o novo item na lista
    const newListItem = document.createElement('li');

    // Monta a estrutura interna do item da lista de forma segura
    newListItem.innerHTML = `
        <strong>${titleValue}</strong> 
        <span class="genre">${genreValue}</span>
    `;

    // Adiciona o novo elemento criado dentro da tag <ul> (gameList)
    gameList.appendChild(newListItem);

    // Etapa 7: Limpar os campos do formulário após o sucesso no cadastro
    gameForm.reset();
    
    // Devolve o foco visual para o primeiro campo para melhorar a experiência do usuário
    gameTitleInput.focus();
});