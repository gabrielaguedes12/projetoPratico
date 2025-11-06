// Captura dos elementos do DOM
const selectHumor = document.getElementById("humor");
const btn = document.getElementById("btn");
const mensagem = document.getElementById("mensagem");
const emoji = document.getElementById("emoji");

function mostraMensagem() {
  const valor = selectHumor.value;

 if (valor === "feliz") {
    mensagem.textContent = "Que bom que você está feliz! Continue espalhando alegria! 🌞";
    emoji.textContent = "😁";
    document.body.style.background = "linear-gradient(-45deg, #a8edea, #fed6e3, #a1c4fd, #c2e9fb)";
  } else if (valor === "neutro") {
    mensagem.textContent = "Nem feliz, nem triste... equilíbrio é tudo 😌";
    emoji.textContent = "😑";
    document.body.style.background = "linear-gradient(-45deg, #d3cce3, #e9e4f0, #bdc3c7, #2c3e50)";
  } else if (valor === "triste") {
    mensagem.textContent = "Dias difíceis passam. Cuide-se e respire 💙";
    emoji.textContent = "🙁";
    document.body.style.background = "linear-gradient(-45deg, #89f7fe, #66a6ff, #8ec5fc, #e0c3fc)";
  } else {
    mensagem.textContent = "Escolha seu humor antes de confirmar 💭";
    emoji.textContent = "😐";
    document.body.style.background = "linear-gradient(-45deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb)";
  }
emoji.style.transform = "scale(1.2)";
  setTimeout(() => emoji.style.transform = "scale(1)", 200);
}

btn.addEventListener("click", mostraMensagem);