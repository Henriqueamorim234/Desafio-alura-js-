function escritaNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

escritaNaTela('h1','Desafio Alura');

function olaMundo(){
    console.log('Ola,mundo!');
};

function nome(){
    let nome = prompt('qual o seu nome?');
    alert(`Ola, ${nome}`);
};

function dobro(){
    let dobro = prompt('Escolha um número e tenha o dobro dele');
    alert(`Aqui está o dobro do seu número: ${dobro * 2}`);
};

function media(){
    let num1 = Number(prompt('Escolha um número'));
    let num2 = Number(prompt('Escolha mais um'));
    let num3 = Number(prompt('Escolha o ultimo'));
    alert(`A média dos seus números é ${(num1+num2+num3)/3}`);
};

function maior(){
    let numero1 = Number(prompt('escolha um número'));
    let numero2 = Number(prompt('escolha outro número'));
    if (numero1 > numero2){
        alert(`o numero ${numero1} é maior`);
    }
    else {
        alert(`o numero ${numero2} é maior`);
    };
}

function quadrado(){
    let quadrado = prompt('Escolha um número e obtenha o quadrado dele')
    alert(`O quadrado de ${quadrado} é ${quadrado*quadrado}`)
}