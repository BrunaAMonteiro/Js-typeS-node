// Métodos - parâmetros e retornos
// não se faz dessa forma, mas é um exemplo que explica legal

class Usuario {
    constructor() {
        this.email = ''
        this.senha = ''
        this.subtotalCompra = 0
    }

    login() {
        
        let emailBD = 'bruna@gmail.com'
        let senhaBD = '123456'

        if (this.email === emailBD && this.senha === senhaBD) {
            //console.log('Login realizado.')-> não devolve valor para quem chamou o método, apenas imprime no console
            return 'login realizado.' // -> Devolve um valor para quem chamou o método. Assim, você pode armazenar esse resultado em uma variável ou utilizá-lo em uma condição.
        }
        else if (this.email !== emailBD) {
            //console.log('Email incorreto.') 
            return 'Email incorreto.'
        }
        else if (this.senha !== senhaBD) {
            //console.log('Senha incorreta.') 
            return 'Senha incorreta.'
        }

    }

    calcularDesconto(cupom) {

        let desconto = 0
        if (cupom === '10OFF') {
            desconto = 10
        }
        else if (cupom === '20OFF') {
            desconto = 20
        }

        return this.subtotalCompra - desconto

    }

}

const usuario = new Usuario() // instancia do objeto(Usuario)


usuario.subtotalCompra = 500

let valorFinal = usuario.calcularDesconto('10OFF') 
usuario.calcularDesconto('10OFF') 
console.log(valorFinal) 


usuario.email = 'bruna@gmail.com'
usuario.senha = '123456'


let retorno = usuario.login() // chamando o método login() e armazenando o retorno na variável retorno
usuario.login()
console.log(retorno) // exibindo o retorno do método login() no console