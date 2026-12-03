function saudacao() {
    let hora = new Date().getHours();

    if (hora < 12) {
        alert("Bom dia! Seja bem-vindo(a)! ☀️");
    } else if (hora < 18) {
        alert("Boa tarde! Que bom ter você aqui! 🌸");
    } else {
        alert("Boa noite! Aproveite sua visita! 🌙");
    }
}

saudacao();
