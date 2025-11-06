

const numeros = document.getElementById('numeros');
numeros.addEventListener('input', () => {
    // Remove caracteres não numéricos
    numeros.value = numeros.value.replace(/[^0-9]/g, '');

    // Verifica se o número está no intervalo de 1 a 3
    if (numeros.value !== '' && (parseInt(numeros.value) < 1 || parseInt(numeros.value) > 3)) {
        numeros.value = ''; // Limpa se estiver fora do intervalo
        alert('Digite apenas números de 1 a 3!');
    }
});


const numerosDe = document.getElementById('numerosDe');
numerosDe.addEventListener('input', () => {
    // Remove caracteres não numéricos
    numerosDe.value = numerosDe.value.replace(/[^0-9]/g, '');

    // Verifica se o número está no intervalo de 1 a 100
    if (numerosDe.value !== '' && (parseInt(numerosDe.value) < 1 || parseInt(numerosDe.value) > 100)) {
        numerosDe.value = ''; // Limpa se estiver fora do intervalo
        alert('Digite apenas números de 1 a 100!');
    }
});

const numerosA = document.getElementById('numerosA');

numerosA.addEventListener('input', () => {
    // Remove caracteres não numéricos
    numerosA.value = numerosA.value.replace(/[^0-9]/g, '');

    // Verifica se o número está no intervalo de 1 a 100
    if (numerosA.value !== '' && (parseInt(numerosA.value) < 1 || parseInt(numerosA.value) > 100)) {
        numerosA.value = ''; // Limpa se estiver fora do intervalo
        alert('Digite apenas números de 1 a 100!');
    }
});

const toggleRepeticao = document.getElementById('toggleRepeticao');
const resultado = document.getElementById('resultado');



let numero;
let numerosSorteados = [];

function sortearNumero(min, max) {
    let numerosDisponiveis = max - min + 1;
    if (parseInt(numeros.value) > numerosDisponiveis) {
        alert('Não há números suficientes no intervalo!');
        return false;
    }
    return true;

}


const btnsorte = document.getElementById('btnsorte');


btnsorte.addEventListener('click', () => {

    if (sortearNumero(parseInt(numerosDe.value), parseInt(numerosA.value))) {
        for (let i = 1; i <= parseInt(numeros.value);) {
            // Sorteia dentro do range definido pelos inputs
            let min = parseInt(numerosDe.value);
            let max = parseInt(numerosA.value);
            let numero = Math.floor(Math.random() * (max - min + 1)) + min;
            if (toggleRepeticao.checked) {

                if (!numerosSorteados.includes(numero)) {
                    numerosSorteados.push(numero);
                    i++;
                }
            }
            else {

                numerosSorteados.push(numero);
                i++;
            }

        }
        const params = new URLSearchParams({
            numeros: numerosSorteados.join(' ')
        });

        window.location.href = `ResultadoSorteio.html?${params.toString()}`;
    }

});



