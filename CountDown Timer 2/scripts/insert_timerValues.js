const hours = document.getElementById('hours');
const minutes = document.getElementById('minutes');
const seconds = document.getElementById('seconds');
const miliseconds = document.getElementById('miliseconds');
const inputTimeValues = [hours, minutes, seconds];

// Ativa a seleção de um timeValue ------
inputTimeValues.forEach((timeValue) => {
   timeValue.addEventListener('click', () => {
      if (intervalId) return; // Verifica se o timer está em andamento

      const ativo = timeValue.getAttribute('data-ativo'); // ativo = "true" ou "false"

      inputTimeValues.forEach((timeValueAtual) => {
         // Desativa quaisquer timeValues ativos fora o clicado
         if (timeValueAtual != timeValue) {
            timeValueAtual.setAttribute('data-ativo', 'false');
         }
      });

      if (ativo == 'true') {
         // Inverte o valor do 'data-ativo'
         timeValue.setAttribute('data-ativo', 'false');
      } else {
         timeValue.setAttribute('data-ativo', 'true');
      }
   });
});

// Tira a seleção dos timeValues ao clicar fora dele ------
window.onclick = (event) => {
   if (!event.target.closest('.number')) {
      // Se o clique não foi em um elemento com a classe "number"
      inputTimeValues.forEach((timeValue) => {
         timeValue.setAttribute('data-ativo', 'false');
      });
   }
};

// Insere os números nos timeValues ------
document.addEventListener('keydown', function (event) {
   if (/^[0-9]$/.test(event.key)) {
      // Verifica se a tecla clicada é um dígito de 0-9

      inputTimeValues.forEach((timeValue) => {
         if (timeValue.getAttribute('data-ativo') === 'true') {
            // Insere o dígito no timeValue
            let value = timeValue.textContent;
            let chars = value.split(''); // Coloca os chars em um array
            chars[0] = chars[1]; // Passa o último char para o primeiro char
            chars[1] = event.key; // Insere o dígito clicado no último char

            if (parseInt(chars.join('')) >= 60 && timeValue !== hours) {
               // Bloqueia números acima de 59 em minutos e segundos
               chars[0] = 0;
               chars[1] = event.key;
            }

            timeValue.textContent = chars.join('');
         }
      });
   }
});
