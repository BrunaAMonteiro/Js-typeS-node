function calculate() {

    let precoAlcool = document.getElementById("alcool").value
    let precoGasolina = document.getElementById("gasolina").value

    if (precoAlcool != "") {
        if (precoGasolina != "") {

        } else {
            alert("Preencha o preço da Gasolina")
        }

    } else {
        alert("Preencha o preço do Alcool")
    }

    let results = precoAlcool / precoGasolina
    if (results >= 0.7)
        return document.getElementById("resultado")
            .innerHTML = "Melhor usar a Gasolina"

    else {
        return document.getElementById("resultado")
            .innerHTML = "Melhor usar o Álcool"
    }

}