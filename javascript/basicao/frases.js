function newFrase() {

    const numero = Math.floor(Math.random() * 3);

    const arrayFrases = [
        "Em busca do ótimo não se faz o bom.",
        "Acredite em você mesmo, e siga seus princípios",
        "Só quem se arrisca merece viver o extraordinário"]

    if (numero == 0) {
        return document.querySelector(".display-4")
        .innerHTML = arrayFrases[0]
    }

    else if (numero == 1) {
        return document.querySelector(".display-4")
        .innerHTML = arrayFrases[1]
    }

    else {
        return document.querySelector(".display-4")
        .innerHTML = arrayFrases[2]
    }


}
