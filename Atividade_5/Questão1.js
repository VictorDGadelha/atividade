// Atividade 5: Questão 1

let populacao_A = 80000;
let populacao_B = 200000;
let crescimento_A = 0.03;
let crescimento_B = 0.015;
let anos = 0;

while (populacao_A < populacao_B) {
    populacao_A += populacao_A * crescimento_A;
    populacao_B += populacao_B * crescimento_B;
    anos += 1;

    console.log(`População A: ${Math.round(populacao_A)} | População B: ${Math.round(populacao_B)} | Ano: ${anos}`);
}

console.log(`\nSerão necessários ${anos} anos para a população de A ultrapassar ou igualar a de B.`);




