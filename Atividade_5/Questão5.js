// Atividade 5: Questão 5

function calcularAreaEPerimetroCirculo(raio) {
  
  const area = Math.PI * Math.pow(raio, 2);

  
  const perimetro = 2 * Math.PI * raio;

 
  return {
    area: area,
    perimetro: perimetro
  };
}


const raioInput = prompt("Digite o raio do círculo:");


const raio = parseFloat(raioInput);


if (!isNaN(raio) && raio > 0) {

  const resultado = calcularAreaEPerimetroCirculo(raio);

  console.log(`Para um círculo com raio ${raio}:`);
  console.log(`A área é: ${resultado.area.toFixed(2)}`);
  console.log(`O perímetro é: ${resultado.perimetro.toFixed(2)}`);

  alert(`Resultados para o raio ${raio}:\n\nÁrea: ${resultado.area.toFixed(2)}\nPerímetro: ${resultado.perimetro.toFixed(2)}`);

} else {

  alert("Valor inválido! Por favor, insira um número para o raio.");
}