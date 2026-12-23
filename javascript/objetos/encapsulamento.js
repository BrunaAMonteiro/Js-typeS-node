// Encapsulamento, modificadores de acesso e getters e setters
/*
    Esconder detalhes da implementação, dando mais segurança e controle sobre os dados.
    O Encapsulamento serve para controlar o acesso aos atributos e métodos de uma classe, permitindo que apenas métodos específicos possam acessar ou modificar esses atributos.

    Não precisa saber os detalhes de implementação para utilizar a classe, apenas os métodos públicos.
*/

class Carro{
    constructor() {
        this.modelo = 'Fusca'
        this.cor = 'Azul'
    }

    frear() {
        /* tecnologia a tambor
        .
        .
        .
        */
        console.log('Carro freando...')
    }

}

const carro = new Carro()
carro.frear()

const filtro = new Filtro() // alguem criou e disponibilizou a classe Filtro para você utilizar, mas você não precisa saber como ela funciona por dentro, apenas como utilizá-la.
filtro.pretoEBranco(img) // você não precisa saber como a função pretoEBranco funciona por dentro, apenas que ela transforma a imagem em preto e branco.

//---------------------------------------------

class ContaBancaria { 
    constructor() {
        this._numeroConta = 10 // "-" indica que o atributo é privado, não deve ser acessado diretamente fora da classe.
        this.saldo = 0
    }

    get numeroConta() {
        return this._numeroConta
        // getter, permite acessar o valor do atributo privado de forma controlada.
    }

    set numeroConta(numero) {
        
        this._numeroConta = numero

    }

}

const conta = new ContaBancaria()
console.log(conta.numeroConta) // getter, permite acessar o valor do atributo privado de forma controlada.
conta.numeroConta = 50 // setter, permite modificar o valor do atributo privado de forma controlada.
