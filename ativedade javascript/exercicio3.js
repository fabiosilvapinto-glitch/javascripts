class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log(`Olá! Meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
}

class Professor extends Pessoa {
    constructor(nome, idade, disciplina) {
        super(nome, idade); // Inicializa nome e idade na classe pai
        this.disciplina = disciplina;
    }

    ensinar() {
        console.log(`Estou ensinando a disciplina de ${this.disciplina}.`);
    }
}

// Criando um objeto Professor
const professor1 = new Professor("Carlos", 35, "Programação");

// Testando os métodos
professor1.apresentar(); // Método herdado de Pessoa
professor1.ensinar();    // Método exclusivo de Professor
