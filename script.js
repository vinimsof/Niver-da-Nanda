document.addEventListener('DOMContentLoaded', function() {
    
    // Selecionamos o botão pelo novo ID em português
    const botao = document.getElementById('botaoCelebrar');

    botao.addEventListener('click', function() {
        // Dispara o confete
        confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.8 },
            colors: ['#00693e', '#ffffff', '#a67c52'] // Verde Dartmouth, Branco e Marrom
        });
    });
});