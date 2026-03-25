async function validWord(word) {
    try {
        const res = await fetch(
            "https://api.dictionaryapi.dev/api/v2/entries/en/" + word,
        );
        return res.ok;
    } catch (error) {}
}

async function randomWord(length) {
    try {
        const res = await fetch(
            `https://random-word-api.herokuapp.com/word?length=${length}&diff=1&diff=2`,
        );
        return await res.json();
    } catch (error) {}
}
