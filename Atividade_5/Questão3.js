// Atividade 5: Questão 3  

let entrada = prompt("Digite os números separados por espaço:");

let numeros = entrada.split(" ").map(Number);

let menor = Math.min(...numeros);
let maior = Math.max(...numeros);
let soma = numeros.reduce((acc, num) => acc + num, 0);

console.log("RESULTADO");
console.log("Números informados: ", numeros.join(", "));
console.log("Menor valor: ", menor);
console.log("Maior valor: ", maior);
console.log("Soma dos valores: ", soma);