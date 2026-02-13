// === ELEMENTOS DA INTERFACE ===
const forcaWord = document.getElementById('forcaDivWord');
const wrongLetter = document.getElementById('wrongLetter');
const wordInput = document.getElementById('inputWord');
const wordInputSubmit = document.getElementById('inputWordSubmit');
const newGameBtn = document.getElementById('newGameBtn');
const selectTheme = document.getElementById('selectTheme');
const theme = document.getElementById('theme');
const lifes = document.getElementById('vidas');

const victorySound = document.getElementById('victorySound');
const failSound = document.getElementById('failSound');

// === VARIÁVEIS DO JOGO ===
const bancoDeTemas = Object.keys(bancoDePalavras);
let randomTheme = null;
let randomWord = null;
let splitWord = null;

let lifePoint = 6;
let pointsRequired = 0;
let points = 0;
let gameStatus = true;

let wrongLetterList = [];
let correctLetterList = [];

// === FUNÇÕES AUXILIARES ===

// Remove acentos de uma letra
function removerAcentos(texto) {
   return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Reproduz som
function tocarSom(tipo) {
   if (tipo === 'vitoria') victorySound.play();
   if (tipo === 'derrota') failSound.play();
}

// === FUNÇÃO PRINCIPAL PARA INICIAR O JOGO ===
function startGame() {
   // Seleção do tema
   const selectedTheme = selectTheme.value;
   randomTheme =
      selectedTheme === 'Aleatório' ? bancoDeTemas[Math.floor(Math.random() * bancoDeTemas.length)] : selectedTheme;

   const palavras = bancoDePalavras[randomTheme];
   randomWord = palavras[Math.floor(Math.random() * palavras.length)];
   console.log(randomWord);
   splitWord = randomWord.split('');

   // Reset da interface
   forcaWord.innerHTML = '';
   wrongLetter.innerHTML = '';
   theme.textContent = randomTheme;
   pointsRequired = 0;
   points = 0;
   correctLetterList = [];
   wrongLetterList = [];
   lifePoint = 6;
   lifes.innerHTML = `&#x2764 ${lifePoint}`;
   gameStatus = true;

   // Criação visual da palavra
   splitWord.forEach((char, i) => {
      const span = document.createElement(char === ' ' ? 'span' : 'p');

      if (char === ' ') {
         span.id = 'space';
      } else if (char === '-') {
         span.id = 'hifen';
         span.innerHTML = '-';
      } else if (char === "'") {
         span.id = 'quote';
         span.innerHTML = "'";
      } else {
         span.id = `letter_${i}`;
         span.innerHTML = '_';
         pointsRequired++;
      }

      forcaWord.appendChild(span);
   });
}

// === EXECUTA O JOGO AO INICIAR ===
startGame();

// === POPULAÇÃO DO SELECT COM TEMAS ===
// Função para formatar o nome dos temas (ex: "profissoes" → "Profissões")
function formatarNomeTema(nome) {
   return nome
      .replace(/([A-Z])/g, ' $1') // separa camelCase
      .replace(/_/g, ' ')         // separa underscore
      .replace(/\b\w/g, l => l.toUpperCase()) // primeira letra maiúscula
      .replace('Profissoes', 'Profissões')
      .replace('Fenomenos Naturais', 'Fenômenos Naturais')
      .replace('Partes Do Corpo', 'Partes do Corpo'); // ajustes finos
}

// Insere os temas no select em ordem alfabética
const temasOrdenados = Object.keys(bancoDePalavras)
   .map(key => ({ key, nomeFormatado: formatarNomeTema(key) }))
   .sort((a, b) => a.nomeFormatado.localeCompare(b.nomeFormatado));

// Adiciona a opção "Aleatório" primeiro
const aleatorioOption = document.createElement('option');
aleatorioOption.className = 'themeOption';
aleatorioOption.innerText = 'Aleatório';
aleatorioOption.value = 'Aleatório';
selectTheme.appendChild(aleatorioOption);

// Adiciona os demais temas ordenados
temasOrdenados.forEach(({ key, nomeFormatado }) => {
   const option = document.createElement('option');
   option.className = 'themeOption';
   option.value = key;
   option.innerText = nomeFormatado;
   selectTheme.appendChild(option);
});


// === VERIFICA LETRA DIGITADA ===
function tentativa() {
   const letraDigitada = wordInput.value.toLowerCase();

   if (!gameStatus) {
      alert('Suas vidas acabaram!');
      return;
   }

   if (!letraDigitada || letraDigitada.trim() === '') {
      wordInput.value = '';
      return;
   }

   if (wrongLetterList.includes(letraDigitada) || correctLetterList.includes(letraDigitada)) {
      wordInput.value = '';
      return;
   }

   let acertou = false;

   splitWord.forEach((letra, i) => {
      const letraNormalizada = removerAcentos(letra).toLowerCase();
      const match = letraNormalizada === letraDigitada;

      if (match) {
         const span = document.getElementById(`letter_${i}`);
         span.innerHTML = letra;
         span.classList.add('letter-correct');

         // Garante que só pontua se ainda não foi revelada
         if (span.dataset.revealed !== 'true') {
            points++;
            span.dataset.revealed = 'true';
         }

         acertou = true;
      }
   });

   if (acertou && points === pointsRequired) {
      gameStatus = false;
      window.confettiManager?.addConfetti();
      tocarSom('vitoria');
   }

   if (!acertou) {
      if (!wrongLetterList.includes(letraDigitada)) {
         wrongLetterList.push(letraDigitada);
         wrongLetter.innerHTML = wrongLetterList.join(', ');
      }

      lifePoint--;
      lifes.innerHTML = `&#x2764 ${lifePoint}`;

      if (lifePoint === 0) {
         gameStatus = false;
         tocarSom('derrota');
         setTimeout(() => alert(`Fim de jogo! A palavra era: "${randomWord}"`), 200);
      }
   }

   wordInput.value = '';
}

// === EVENTOS ===
wordInputSubmit.addEventListener('click', tentativa);

wordInput.addEventListener('keydown', (e) => {
   if (e.key === 'Enter') {
      e.preventDefault();
      tentativa();
   }
});

newGameBtn.addEventListener('click', startGame);
