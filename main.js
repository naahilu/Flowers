// ====== CHANGE YOUR WORDS HERE ======
const GREETING = "Happy 4 Months Dhona";
const INVITE = "I made you something. Turn your sound on.";
const BUTTON = "Open it 💛";
const MESSAGE = [
    "Dhona,",
    "Real flowers fade, so I made you some that won't.",
    "Every time you open this, they'll bloom again, just for you.",
    "Yours always, Naai 💛",
];
const SONG = "img/our-song.mp3"; // put your song in the img folder and change this name
// ====================================

const $ = (selector) => document.querySelector(selector);

const greeting = $(".greetings");
greeting.setAttribute("aria-label", GREETING);
// each letter glows in turn; letters are grouped so a word never splits across lines
let count = 0;
GREETING.split(" ").forEach((text) => {
    const word = document.createElement("span");
    word.className = "word";
    word.setAttribute("aria-hidden", "true");
    [...text].forEach((letter) => {
        const span = document.createElement("span");
        span.className = "letter";
        span.textContent = letter;
        span.style.animationDelay = `${count++ * 0.12}s`;
        word.append(span);
    });
    greeting.append(word, " ");
});

$(".description").textContent = INVITE;
$(".open").textContent = BUTTON;

MESSAGE.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    $(".message").append(p);
});

const song = new Audio(SONG);
song.loop = true;

const music = $(".music");
const showMusicState = () => {
    music.textContent = song.paused ? "🔇" : "🎵";
    music.setAttribute("aria-label", song.paused ? "Play the song" : "Pause the song");
};
song.addEventListener("play", showMusicState);
song.addEventListener("pause", showMusicState);

// Phones only allow sound after a tap, so everything starts from the button.
$(".open").addEventListener("click", () => {
    song.play().catch(showMusicState);
    document.body.classList.remove("container"); // lets the flowers bloom
    $(".intro").classList.add("intro--gone");
    $(".message").classList.add("message--shown");
    music.hidden = false;
});

music.addEventListener("click", () => {
    if (song.paused) {
        song.play().catch(showMusicState);
    } else {
        song.pause();
    }
});
