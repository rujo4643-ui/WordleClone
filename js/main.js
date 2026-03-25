const letters = document.getElementById("letters");
const loading = document.getElementById("loading");
const card = document.querySelector(".card-container");

letters.addEventListener("blur", (e) => {
    if (letters.value < 3 || letters.value > 12) {
        letters.value = 5;
    }

    newGame();
});

async function newGame() {
    keyboard.style.visibility = "hidden";
    wordboard.style.visibility = "hidden";
    endgame.style.visibility = "hidden";
    loading.style.visibility = "visible";

    length = document.querySelector("#letters").value;
    answer = await randomWord(length);
    answer = answer[0];

    wordboard.innerHTML = "";
    wordboard.style.gridTemplateColumns = `repeat(${length}, 70px)`;
    document.querySelectorAll(".enter").forEach((e) => (e.className = ""));

    row = 1;
    typing = "";

    for (let x = 1; x <= 6; x++) {
        for (let y = 1; y <= length; y++) {
            const cCard = card.cloneNode(true);
            cCard.id = `${x}${y}`;
            cCard.style.display = "block";
            wordboard.appendChild(cCard);
        }
    }

    loading.style.visibility = "hidden";
    keyboard.style.visibility = "visible";
    wordboard.style.visibility = "visible";
}

newGame();
