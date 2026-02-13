function tick() {
   let hoursValue = parseInt(hours.textContent);
   let minutesValue = parseInt(minutes.textContent);
   let secondsValue = parseInt(seconds.textContent);
   let milisecondsValue = parseInt(miliseconds.textContent);

   if (
      secondsValue === 0 &&
      minutesValue === 0 &&
      hoursValue === 0 &&
      milisecondsValue === 0
   ) {
      clearInterval(intervalId);
      intervalId = null;
      alert('Timer chegou ao fim!');
      return;
   }

   if (milisecondsValue > 0) {
      milisecondsValue -= 10;
   } else {
      milisecondsValue = 990;
      if (secondsValue > 0) {
         secondsValue--;
      } else {
         secondsValue = 59;
         if (minutesValue > 0) {
            minutesValue--;
         } else {
            minutesValue = 59;
            if (hoursValue > 0) {
               hoursValue--;
            }
         }
      }
   }

   hours.textContent = String(hoursValue).padStart(2, '0');
   minutes.textContent = String(minutesValue).padStart(2, '0');
   seconds.textContent = String(secondsValue).padStart(2, '0');
   miliseconds.textContent = String(milisecondsValue).padStart(3, '0');
}

// if (secondsValue > 0) {
//     if(secondsValue <= 10){
//         atualNum = secondsValue-1;
//         secondsValue = "0" + atualNum;
//         atualNum = null;
//     } else {
//         secondsValue -= 1;
//     };
// } else if (minutesValue > 0) {
//     if(minutesValue <= 10){
//         atualNum = minutesValue-1;
//         minutesValue = "0" + atualNum;
//         atualNum = null;
//     } else {
//         minutesValue -= 1;
//     };
// } else if(hoursValue > 0) {
//     if(hoursValue <= 10){
//         atualNum = hoursValue-1;
//         hoursValue = "0" + atualNum;
//         atualNum = null;
//     } else {
//         hoursValue -= 1;
//     };
// } else {
//     window.alert("Timer chegou ao fim!");
//     clearInterval(intervalId);
//     intervalId = null;
// };
