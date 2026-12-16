let nomes = [
    "bruna",
    "daniel",
    "natali",
    "julia",
    "anne",
    "wilma",
    "marcio",
]

function pesquisarNome() {
    
    let nomePesquisa = document.getElementById("campoNome").value
    let itemLista = ""
    
    for (let i in nomes) {
        let nome = nomes[i]
        if (nomePesquisa == nome) {
            itemLista +=
                `<li class="list-group-item">
                    ${nome}
                </li>`
        }
    }
    
    document.getElementById("lista").innerHTML = itemLista

}

function carregaNomes() {

    let itemLista = ""
    for (let i in nomes) {
        let nome = nomes[i]
        itemLista +=
            `<li class="list-group-item">
            ${nome}
        </li>`
    }
    

    document.getElementById("lista").innerHTML = itemLista

}