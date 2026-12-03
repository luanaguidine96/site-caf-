function saudacao() {
    let nome = prompt("Qual é o seu nome?🌷");
    let hora = new Date().getHours();
    let mensagem;

    if (hora < 12) {
        mensagem = "Bom dia💗";
    } else if (hora < 18) {
        mensagem = "Boa tarde💗";
    } else {
        mensagem = "Boa noite💗";
    }

    if (nome && nome.trim() !== "") {
        alert(`${mensagem}, ${nome}! Seja bem-vindo(a) ao site!`);
    } else {
        alert(`${mensagem}! Seja bem-vindo(a) ao site!`);
    }
}

saudacao();
