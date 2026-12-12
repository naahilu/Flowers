// ====== CHANGE YOUR WORDS HERE ======
const GREETING = "Hey you";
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
[...GREETING].forEach((letter, i) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.setAttribute("aria-hidden", "true");
    span.style.animationDelay = `${i * 0.2}s`;
    greeting.append(span);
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
