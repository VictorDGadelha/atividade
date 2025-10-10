// Atividade 5: Questão 2  

let numeros_pares = 0;
let numeros_impares = 0;

for (let i = 1; i <= 10; i++) {
    let numero;

    while (true) {
        const entrada = prompt(`Digite o ${i}º número:`);
        numero = parseInt(entrada);

        if (!isNaN(numero)) {
            break; 
        } else {
      
            alert("Entrada inválida. Por favor, digite um número.");
        }
    }

    if (numero % 2 === 0) {
        numeros_pares += 1;
    } else {
        numeros_impares += 1;
    }
}

console.log("----- Análise Concluída -----");
console.log(`Quantidade de números PARES: ${numeros_pares}`);
console.log(`Quantidade de números ÍMPARES: ${numeros_impares}`);