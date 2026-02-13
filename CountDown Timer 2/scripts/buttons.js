const start = document.getElementById('start');
const pause = document.getElementById('pause');
const reset = document.getElementById('reset');
const timerBtns = [start, pause, reset];
const timeValues = [hours, minutes, seconds, miliseconds];
let intervalId = null;

function startTimer() {
   if (intervalId !== null) return;

   tick();
   intervalId = setInterval(tick, 10);
}

// Faz diferentes ações para cada botão clicado ------
timerBtns.forEach((timerBtn) => {
   timerBtn.addEventListener('click', () => {
      switch (timerBtn) {
         case start: // Começa o timer ---
            startTimer();
            break;

         case pause: // Pausa o timer ---
            clearInterval(intervalId);
            intervalId = null;
            break;

         case reset: // Reseta o timer ---
            clearInterval(intervalId);
            intervalId = null;
            timeValues.forEach((timeValue) => {
               if (timeValue === miliseconds) {
                  timeValue.textContent = '000';
               } else {
                  timeValue.textContent = '00';
               }
            });
            break;

         default:
            break;
      }
   });
});
