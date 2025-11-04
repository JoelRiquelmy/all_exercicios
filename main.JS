function Animal(nome, raca, idade) {
    this.nome = nome;
    this.raca = raca;
    this.idade = idade;
    if (this.constructor === Animal) {
        throw new Error("Não é possível instanciar a classe abstrata Animal diretamente.");
    }
}

Animal.prototype.fazerSom = function() {
    throw new Error("O método fazerSom() deve ser implementado pelas subclasses.");
};



class Cachorro extends Animal {
    fazerSom() {
        return "Au au!";
    }
}

class Gato extends Animal {
    fazerSom() {
        return "Miau!";
    }
}


const meuCachorro = new Cachorro('Rex', 'Labrador', 5);
const outroCachorro = new Cachorro('Fido', 'Poodle', 3);
const meuGato = new Gato('Whiskers', 'Siamês', 2);

console.log(meuCachorro);
console.log(outroCachorro);
console.log(meuGato);
console.log(`${meuCachorro.nome} diz: ${meuCachorro.fazerSom()}`);
console.log(`${meuCachorro.nome} agora tem ${meuCachorro.idade} anos.`);
console.log(`${outroCachorro.nome} diz: ${outroCachorro.fazerSom()}`);
console.log(`${outroCachorro.nome} agora tem ${outroCachorro.idade} anos.`);
console.log(`${meuGato.nome} diz: ${meuGato.fazerSom()}`);
console.log(`${meuGato.nome} agora tem ${meuGato.idade} anos.`);