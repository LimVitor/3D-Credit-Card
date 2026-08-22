const numeroCartao = document.getElementById('cc-number');
let resultadoCartao = document.getElementById('number');
const dataValidade = document.getElementById('cc-exp');
let resultadoValidade = document.getElementById('validadeCartao');
const numeroCVV = document.getElementById('cc-csc');
let resultadoCVV = document.getElementById('numeroCVV');

numeroCartao.addEventListener('input', function () {
  resultadoCartao.textContent = numeroCartao.value;
});

dataValidade.addEventListener('input', function () {
  resultadoValidade.textContent = dataValidade.value;
});

numeroCVV.addEventListener('input', function () {
  resultadoCVV.textContent = numeroCVV.value;
});
