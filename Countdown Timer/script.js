let startDiv = document.querySelector(".btnsDiv.start");
let stopDiv = document.querySelector(".btnsDiv.stop");
let startBtn = document.querySelector(".start");
let resetBtn = document.querySelector(".reset");

// Verifica se o timer tem algum valor diferente de "00"
function timerVerify() {
    return [...document.querySelectorAll(".timerInput")].some(input => input.value !== "00");
}

// Botão de start do timer
function startTimer() {
    let seconds = Number(document.querySelector(".seconds").value);
    let minutes = Number(document.querySelector(".minutes").value);
    let hours = Number(document.querySelector(".hours").value);

    const interval = setInterval(() => {
        if (seconds === 0 && minutes === 0 && hours === 0) {
            clearInterval(interval);
            window.alert("Zerou!");
            return;
        }

        if (seconds > 0) {
            seconds--;
        } else {
            if (minutes > 0) {
                minutes--;
                seconds = 59;
            } else if (hours > 0) {
                hours--;
                minutes = 59;
                seconds = 59;
            }
        }

        document.querySelector(".seconds").value = String(seconds).padStart(2, "0");
        document.querySelector(".minutes").value = String(minutes).padStart(2, "0");
        document.querySelector(".hours").value = String(hours).padStart(2, "0");
    }, 1000);
}

// Inicia o timer apenas se houver valores válidos
startBtn.addEventListener("click", () => {
    if (timerVerify()) {
        startTimer();

    } else {
        window.alert("Insira um valor válido!");
    }
});

// Botão de reset do timer
function resetTimer() {
    document.querySelectorAll(".timerInput").forEach(input => {
        input.value = "00";
    });
}

resetBtn.addEventListener("click", () => {
    resetTimer();
});
