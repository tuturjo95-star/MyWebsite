const surprises = [
    {
        title: "Breaking News! 🚨",
        text: "একজন Nagin-এর রাগে পুরো পৃথিবী আতঙ্কিত! 😂",
        emoji: "🐍"
    },
    {
        title: "Official Notice 📢",
        text: "তোমার রাগের কাছে সব আগ্নেয়গিরি হার মেনেছে! 🌋",
        emoji: "🤣"
    },
    {
        title: "Special Request 🥺",
        text: "একটু হাসো প্লিজ! তোমার হাসিটা অনেক সুন্দর।",
        emoji: "🥹"
    },
    {
        title: "Emergency Alert! 🚑",
        text: "একজন মানুষ তার ভুল বুঝতে পেরেছে এবং Sorry বলছে!",
        emoji: "😂"
    },
    {
        title: "Mission Almost Complete ❤️",
        text: "khoma kore dao Mimash plzzz!🥹",
        emoji: "💗"
    }
];

let current = 0;

function nextSurprise() {
    const item = surprises[current];

    document.getElementById("message-title").innerText = item.title;
    document.getElementById("message-text").innerText = item.text;
    document.getElementById("message-emoji").innerText = item.emoji;

    current = (current + 1) % surprises.length;
}

function showFinal() {
    document.getElementById("final-message").innerText =
        "khomaaa koreee daoooo, plzzzz ❤️";
}