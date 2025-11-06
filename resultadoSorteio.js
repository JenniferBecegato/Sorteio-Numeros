document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);

    // Recuperar dados dos parâmetros
    const numerosString = urlParams.get('numeros');
    const resultado = document.getElementById('resultado');
    if (numerosString !== null) {
        resultado.innerHTML = numerosString;
    }
});

const sortearnovamente = document.getElementById('sortearnovamente');
sortearnovamente.addEventListener('click', () => {
    window.location.href = `index.html`;
});