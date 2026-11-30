// Seleciona o elemento input do tipo range
var inputTamanho = document.querySelector('[name=tamanho]');
// Seleciona o elemento output onde o valor será exibido
var outputTamanho = document.querySelector('[name=valortamanho]');

// Define a função que atualiza o valor exibido
function mostraTamanho() {
    outputTamanho.value = inputTamanho.value;
}

// Associa a função ao evento 'oninput' do elemento range
inputTamanho.oninput = mostraTamanho;