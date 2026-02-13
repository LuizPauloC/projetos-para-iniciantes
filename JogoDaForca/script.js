const forcaWord = document.getElementById('forcaDivWord');
const wrongLetter = document.getElementById('wrongLetter');
const wordInput = document.getElementById('inputWord');
const wordInputSubmit = document.getElementById('inputWordSubmit');
const newgameBtn = document.getElementById('newGameBtn');
const bancoDeTemas = Object.keys(bancoDePalavras);
const selectTheme = document.getElementById('selectTheme');
const theme = document.getElementById('theme');
const lifes = document.getElementById('vidas');
let lifePoint = 6;
let pointsRequired = null;
let points = 0;
let gameStatus = null;
let randomTheme = null;
let randomWord = null;
let splitWord = null;
let wrongLetterList = [];
let correctletterList = [];

// Começa o jogo
function startGame() {
   randomTheme = bancoDeTemas[Math.floor(Math.random() * bancoDeTemas.length)];
   let palavrasDoRandomTheme = bancoDePalavras[randomTheme];
   randomWord = palavrasDoRandomTheme[Math.floor(Math.random() * palavrasDoRandomTheme.length)];
   console.log(randomWord);

   // Exibe o tema da palavra
   theme.innerHTML = randomTheme;

   // Separa a palavra em letras
   splitWord = randomWord.split('');

   // Limpa a forca
   forcaWord.innerHTML = '';

   // Adiciona os espaços para as letras
   for (let i = 0; i < splitWord.length; i++) {
      if (splitWord[i] === ' ') {
         //Verifica se há espaço
         const span = document.createElement('span');
         span.id = 'space';
         forcaWord.appendChild(span);
      } else if (splitWord[i] === '-') {
         //Verifica se há hífen
         const span = document.createElement('span');
         span.id = 'hifen';
         span.innerHTML = '-';
         forcaWord.appendChild(span);
      } else if (splitWord[i] === "'") {
         // Verifica se há aspas
         const span = document.createElement('span');
         span.id = 'quote';
         span.innerHTML = "'";
         forcaWord.appendChild(span);
      } else {
         pointsRequired += 1;
         const p = document.createElement('p');
         p.id = `letter_${i}`; // letter_0
         p.innerHTML = '_';
         forcaWord.appendChild(p);
      }
   }
   // Diz que o jogo está em execução
   gameStatus = true;
}

// Começa o jogo por padrão
startGame();

// Insere os temas existentes no select
(() => {
   for (let i = 0; i < bancoDeTemas.length; i++) {
      const option = document.createElement('option');
      option.className = 'themeOption';
      option.innerHTML = bancoDeTemas[i];
      selectTheme.appendChild(option);
   }
})();

// Inicia um novo jogo
newgameBtn.addEventListener('click', () => {
   points = 0;
   pointsRequired = 0;
   lifePoint = 6;
   wrongLetterList = [];
   correctletterList = [];
   wrongLetter.innerHTML = wrongLetterList;
   lifes.innerHTML = `&#x2764 ${lifePoint}`;
   startGame();
   gameStatus = true;
});

// Remove acentos de um texto
function removerAcentos(texto) {
   return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Tentativa de letra
function tentativa() {
   if (gameStatus === false) {
      // Verifica se o jogo já acabou
      window.alert('Suas vidas acabaram!');
   } else if (wordInput.value === '' || wordInput.value === ' ') {
      // Verifica se
      wordInput.value = '';
      console.log('Escreva algo!');
   } else if (
      wrongLetterList.includes(' ' + wordInput.value.toLowerCase()) ||
      correctletterList.includes(wordInput.value.toLowerCase())
   ) {
   } else {
      let acerto = false;

      // Seleciona cada letra da palavra e verifica se é igual a digitada
      for (let i = 0; i < splitWord.length; i++) {
         let letter = document.getElementById(`letter_${i}`);
         let splitWordSemAcento = removerAcentos(splitWord[i]);
         // Executa caso acerte a letra
         if (splitWordSemAcento.toLowerCase() == wordInput.value.toLowerCase()) {
            letter.innerHTML = splitWord[i]; // Substitui o espaço com a letra correta
            letter.className = 'certa'; // Classe caso queira estilizar a letra
            points += 1; // Aumenta a pontuação pra cada letra correta
            acerto = true; // Diz se acertou ou não a letra

            // Verifica se a letra já havia sido acertada
            if (!correctletterList.includes(wordInput.value.toLowerCase())) {
               correctletterList.push(wordInput.value);
            }

            // Executa caso todas as letras estejam corretas
            if (points == pointsRequired) {
               console.log('Você ganhou!');
               window.confettiManager.addConfetti();
            }
         }
      }
      // Executa caso erre a letra
      if (!acerto) {
         // Diminui e altera a quantidade de vidas
         lifePoint -= 1;
         lifes.innerHTML = `&#x2764 ${lifePoint}`;

         // Adiciona as letras incorretas a lista de erros
         wrongLetterList.push(' ' + wordInput.value);
         wrongLetter.innerHTML = wrongLetterList;

         // Executa caso as vidas acabem
         if (lifePoint === 0) {
            window.alert('Fim de jogo!');
            gameStatus = false;
         }
      }
   }
   // Limpa o input
   wordInput.value = '';
}

// Submit ao clicar
wordInputSubmit.addEventListener('click', () => {
   tentativa();
});

// Submit ao apertar 'Enter'
wordInput.addEventListener('keydown', function (event) {
   if (event.key === 'Enter') {
      event.preventDefault();
      tentativa();
   }
});
