class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log(`Olá! Meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
}

class Aluno extends Pessoa {
    constructor(nome, idade, curso) {
        super(nome, idade);
        this.curso = curso;
    }

    // Reescrevendo o método da classe pai
    apresentar() {
        console.log(`Olá! Meu nome é ${this.nome}, tenho ${this.idade} anos e faço o curso de ${this.curso}.`);
    }

    estudar() {
        console.log(`Estou estudando ${this.curso}.`);
    }
}

const aluno1 = new Aluno("Gilmar", 18, "Desenvolvimento de Sistemas");

// Agora a apresentação será customizada para Aluno
aluno1.apresentar(); 
aluno1.estudar();


