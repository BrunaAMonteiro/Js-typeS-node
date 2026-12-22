// Pilar 1 - Abstração

/* 

  Modelo, Entidade, Identidade 
    Características e Ações  


*/

// Modelo
class Carro {
    constructor() {
        this.marca = 'Ford'
        this.modelo = 'Ka'
        this.cor = 'preto'
        this.placa = 'ABC-1234'
    }
    ligar() {
        // Método
    } 
}

const carro = new Carro() // Entidade
carro.modelo = "Corolla" // Identidade

const carro2 = new Carro() 

// Loja virtual
class Produto{
    constructor(){ 
        // roupas
        this.tamanho = 'M'
        this.cor = 'preto'
        this.preco = "29.00"

        // eletronicos
        this.altura = '10cm'
        this.largura = '5cm'
    }
}