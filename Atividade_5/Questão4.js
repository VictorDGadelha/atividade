// Atividade 5: Questão 4

let salario = parseFloat(prompt("Digite o salário inicial do funcionário:"));
let anoInicio = 1996;
let anoAtual = new Date().getFullYear();
let aumento = 0.0015; 

for (let ano = anoInicio; ano <= anoAtual; ano++) {
    salario += salario * aumento;
    aumento *= 2; 
}

console.log(`Salário atual em ${anoAtual}: R$ ${salario.toFixed(2)}`);