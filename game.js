let randomNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {
    let userGuess = document.getElementById('guess').value;
    let result = document.getElementById('result');

    if (userGuess == randomNumber) {
        result.textContent = "Parabéns! Você acertou!";
    } else if (userGuess < randomNumber) {
        result.textContent = "Muito baixo! Tente novamente.";
    } else {
        result.textContent = "Muito alto! Tente novamente.";
    }
}