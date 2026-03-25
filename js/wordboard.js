const wordboard = document.querySelector("#wordboard");
const endgame = document.querySelector("#endgame");
const streaking = document.querySelector("#streaking");

let length = document.querySelector("#letters").value;
let answer;
let row = 1;
let typing = "";

var last_clicked = 0;
async function keydown(keyPressed) {
    if (keyPressed == "enter") {
        if (Date.now() - last_clicked < 400) return;
        last_clicked = Date.now();
    }

    let col = typing.length + 1;

    if (row > 6) {
        if (keyPressed == "enter") newGame();
        return;
    }

    if (
        keyPressed !== "0" &&
        keys.indexOf(keyPressed) !== -1 &&
        col <= length
    ) {
        const card = document.getElementById(`${row}${col}`);
        const faces = card.querySelector(".card").querySelectorAll("*");

        faces.forEach((element) => {
            element.innerText = keyPressed;

            if (element.id == "front") {
                element.id = "input";
            }
        });

        typing += keyPressed;
    } else if (keyPressed == "backspace") {
        const card = document.getElementById(`${row}${col > 1 ? --col : col}`);
        const faces = card.querySelector(".card").querySelectorAll("*");

        faces.forEach((element) => {
            element.innerText = "";

            if (element.id == "input") {
                element.id = "front";
            }
        });

        typing = typing.substring(0, --col);
    } else if (keyPressed == "enter" && col >= length) {
        if (!((await validWord(typing)) === true)) {
            for (let iChecking = 0; iChecking < length; iChecking++) {
                const card = document.getElementById(`${row}${iChecking + 1}`);
                card.classList.add("invalid");
                setTimeout(() => {
                    card.classList.remove("invalid");
                }, 200);
            }
            return;
        }

        let remain = answer;
        for (let iChecking = 0; iChecking < length; iChecking++) {
            const word = typing.charAt(iChecking);
            const keySquare = document.getElementById(word);
            const card = document
                .getElementById(`${row}${iChecking + 1}`)
                .querySelector(".card");
            const iAnswer = remain.indexOf(word);
            let status = "";

            if (word == remain.charAt(iChecking)) {
                status = "correct";
                keySquare.className = "enter " + status;
                remain = `${remain.slice(0, iChecking)}0${remain.slice(iChecking + 1)}`;
            } else if (
                !(
                    iAnswer == -1 ||
                    typing.charAt(iAnswer) == remain.charAt(iAnswer)
                )
            ) {
                status = "misplaced";
                if (!keySquare.className.includes("r c"))
                    keySquare.className = "enter " + status;
            } else {
                status = "incorrect";
                if (
                    !(
                        keySquare.className.includes("r c") ||
                        keySquare.className.includes("misplaced")
                    )
                ) {
                    keySquare.className = "enter " + status;
                }
            }

            card.querySelector("#back").className = status;
            setTimeout(() => {
                card.className = "card flip";
            }, iChecking * 200);
        }

        const correct = remain == "0".repeat(length);
        if (correct || row == 6) {
            row = 7;
            document.getElementById("answer").innerText = answer;
            endgame.style.visibility = "visible";
            let text, num;

            if (correct) {
                num = Number(streaking.innerText) + 1;
                if (num >= 2) streaking.style.color = "red";
                text = "You Win!";
            } else {
                num = 0;
                streaking.style.color = "#414a5e";
                text = "You Lost!";
            }

            document.querySelector("#endgame h1").innerText = text;
            streaking.innerText = num;
            return;
        }

        typing = "";
        row++;
    }
}
