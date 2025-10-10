// Atividade 5: Questão 6
function calcularRetornoInvestimento(capital, taxaPercentual, tempoMeses) {

  const taxaDecimal = taxaPercentual / 100;


  const montante = capital * Math.pow((1 + taxaDecimal), tempoMeses);

  return montante;
}


const capitalInicialInput = prompt("Digite o capital inicial investido (ex: 1500.00):");
const taxaJurosInput = prompt("Digite a taxa de juros mensal (%) (apenas o número, ex: 1.5 para 1,5%):");
const tempoInput = prompt("Digite o tempo do investimento (em meses, ex: 24):");


const capital = parseFloat(capitalInicialInput);
const taxa = parseFloat(taxaJurosInput);
const tempo = parseInt(tempoInput); 


if (!isNaN(capital) && !isNaN(taxa) && !isNaN(tempo) && capital > 0 && taxa >= 0 && tempo > 0) {
  

  const montanteFinal = calcularRetornoInvestimento(capital, taxa, tempo);


  const resultadoFormatado = montanteFinal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });


  alert(`Após ${tempo} meses, com uma taxa de ${taxa}% ao mês, o montante será de:\n\n${resultadoFormatado}`);

} else {

  alert("Erro: Um ou mais valores inseridos são inválidos. Por favor, utilize apenas números e tente novamente.");
}