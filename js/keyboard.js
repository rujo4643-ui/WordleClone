const keys = "qwertyuiopasdfghjkl0zxcvbnm0";
const keyboard = document.getElementById("keyboard");

for (let i = 0; i < keys.length; i++) {
    const button = document.createElement("button");

    if (i == 19) {
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-delete-left";
        button.appendChild(icon);
        button.id = "backspace";
    } else if (i == keys.length - 1) {
        button.id = "Enter";
        button.innerText = button.id;
    } else {
        button.id = keys[i];
        button.innerText = keys[i];
    }

    document.querySelector("#keyboard").appendChild(button);
    button.addEventListener("click", () => keydown(button.id.toLowerCase()));
}

document.addEventListener("keydown", (event) =>
    keydown(event.key.toLowerCase()),
);
