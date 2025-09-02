let senhaCofre = "";

// Palavras e senhas
const palavras = {
  "linguagem": "4821",
  "variavel": "1597",
  "matematica": "7365",
  "hardware": "9043",
  "banco de dados": "6218"
};

// Dicas
const dicas = {
  "4821": [
    "Entre 5930 há 0 números certos.",
    "Entre 4182 há 3 números certos, apenas 1 na posição correta.",
    "Entre 4820 há 3 números certos e 2 em posições corretas.",
    "Entre 1824 há 3 números certos em posições diferentes."
  ],
  "1597": [
    "Entre 7531 há 3 números certos, mas fora de posição.",
    "Entre 1590 há 3 números certos, só 2 corretos na posição.",
    "Entre 9517 há 4 números certos, apenas 2 na posição correta.",
    "Entre 1259 há 3 números certos, apenas 1 na posição correta."
  ],
  "7365": [
    "Entre 3567 há 4 números certos, mas nenhum na ordem correta.",
    "Entre 7360 há 3 números certos, 2 corretos na posição.",
    "Entre 1365 há 3 números certos, 3 corretos na posição.",
    "Entre 7865 há 3 números certos, só 2 corretos na posição."
  ],
  "9043": [
    "Entre 3409 há 4 números certos, mas todos fora de posição.",
    "Entre 9040 há 3 números certos, só 2 corretos na posição.",
    "Entre 9443 há 3 números certos, 2 corretos na posição.",
    "Entre 9143 há 3 números certos, apenas 2 corretos na posição."
  ],
  "6218": [
    "Entre 8216 há 4 números certos, mas todos fora de posição.",
    "Entre 6210 há 3 números certos, 2 corretos na posição.",
    "Entre 6281 há 4 números certos, só 2 corretos na posição.",
    "Entre 6219 há 3 números certos, 3 corretos na posição."
  ]
};

// Verifica palavra secreta
function verificarPalavra() {
  const entrada = document.getElementById("entradaPalavra").value.trim().toLowerCase();
  if (palavras[entrada]) {
    senhaCofre = palavras[entrada];
    document.getElementById("tela-palavra").style.display = "none";
    document.getElementById("tela-manual").style.display = "flex";

    const textoInicial = "Parabéns por descobrir a palavra secreta! Agora você está diante de um cofre trancado que esconde a senha da próxima fase. Será que você é capaz de descobri-la?\n\n";
    document.getElementById("dicas").innerHTML = textoInicial + dicas[senhaCofre].map(d => `<p>${d}</p>`).join("");
  } else {
    alert("Palavra incorreta!");
  }
}

// Fecha manual
function fecharManual() {
  document.getElementById("tela-manual").style.display = "none";
  document.getElementById("tela-palavra").style.display = "flex";
}

// Vai para o cofre
function irParaCofre() {
  document.getElementById("tela-manual").style.display = "none";
  document.getElementById("tela-cofre").style.display = "flex";
}

// Mostrar manual do cofre
function mostrarManualCofre() {
  document.getElementById("tela-manual").style.display = "flex";
  document.getElementById("tela-cofre").style.display = "none";
}

// Verifica senha digitada na caixa
function verificarSenha() {
  const entrada = document.getElementById("entradaSenha").value;
  const mensagem = document.getElementById("mensagem");
  const cofreImagem = document.getElementById("cofreImagem");

  if (entrada === senhaCofre) {
    mensagem.textContent = "✅ Cofre Aberto!";
    cofreImagem.src = "cofre aberto.png";
  } else {
    mensagem.textContent = "❌ Senha incorreta!";
  }
}
