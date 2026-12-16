// Procedural

/*let quartos = 10
let ocupados = 4

function verificarDisponibilidade(quartos, ocupados) {
    let res = quartos - ocupados
    console.log("Disponibilidade de quartos: " + res)
} 

// Orientado a Objetos

const hotel = {
    quartos: 10,
    ocupados: 4,
    piscinas: 2,
    verificarDisponibilidade: function () {
        let res = this.quartos - this.ocupados
        console.log("Disponibilidade de quartos: " + res)
    }
}
// hotel.ocupados = 25
// hotel['quartos'] = 30
// delete hotel.piscinas

hotel.verificarDisponibilidade()


// Construtor de Objetos
const hotel = new Object()
    hotel.quartos = 20
    hotel.ocupados = 10
    hotel.verificarDisponibilidade = function () {
        let res = this.quartos - this.ocupados
        return "Disponibilidade de quartos: " + res

        //console.log("Disponibilidade de quartos: " + res)
}


// Classes (mais simples e modernas)
class Hotel {

    constructor() {
        this.quartos = 20,
        this.ocupados = 10
        // quando você cria um objeto a partir da classe, o construtor é chamado automaticamente
    }
    
    //metodo da classe
    verificarDisponibilidade() {
        let res = this.quartos - this.ocupados
        return "Disponibilidade de quartos: " + res
    }

}
const hotel = new Hotel()
hotel.verificarDisponibilidade()
//console.log(hotel.quartos)
*/
