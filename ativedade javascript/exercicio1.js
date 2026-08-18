class Pessoa {
    constructor(nome, idade) {
      this.nome = nome;
      this.idade = idade;
    }
  
    apresentar() {
      // Correção: Uso de crases para permitir a interpolação com ${}
      console.log(`Olá! Meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
  }
  
  // Criando um objeto da classe Pessoa
  const pessoa1 = new Pessoa("Gilmar", 18);
  
  // Executando o método
  pessoa1.apresentar();
  