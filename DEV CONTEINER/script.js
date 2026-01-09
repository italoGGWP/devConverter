const form = document.getElementById('form');

form.addEventListener('submit', handleSubmit);

const inputValue = document.getElementById('value-real');
const selectedCurrency = document.getElementById('currency');
const result = document.getElementById('result');

function handleSubmit(e) {
    e.preventDefault();
    if(!inputValue.value ||  inputValue.value < 0) {
        alert('informe um valor correto!');
        return;
    }   
    else if (!selectedCurrency.value) {
        alert('ESCOLHA UMA MOEDA');
        return;
    }
    converter();
};
function converter() {
    let valueConverted; // Declare a variável aqui

    if (selectedCurrency.value === 'eur') {
        valueConverted = inputValue.value / 6.29;
        // Passamos o valor calculado como o terceiro argumento
        result.innerHTML = valueformatter('pt-BR', 'EUR', valueConverted);
        animateResult();
    } else if (selectedCurrency.value === 'dol') {
        valueConverted = inputValue.value / 5.37;
        result.innerHTML = valueformatter('en-US', 'USD', valueConverted);
        animateResult();
    }

    // CORREÇÃO IMPORTANTE: Use .value para limpar os campos
    // Se você usar apenas inputValue = '', você apaga a referência ao elemento HTML
    inputValue.value = '';
    selectedCurrency.value = '';
}
// O parâmetro 'valor' é o número que será formatado
function valueformatter(Locale, currency, valor) {
    const value = valor.toLocaleString(Locale, { 
        style: 'currency', 
        currency: currency 
    });
    return `<span>💸</span> ${value} <span>💸</span>`;
}

function animateResult() {
    return result.animate([
        { transform: 'translateY(-150px)' }, // Adicionado o 's' em translate
        { transform: 'translateY(0px)' },    // Adicionado o 's' em translate
    ], { duration: 800 });
}