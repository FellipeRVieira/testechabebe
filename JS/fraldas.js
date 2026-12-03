const sugestoesDeFraldas = document.querySelector('.fr');

if (sugestoesDeFraldas) {
    const botaoSugestoes = sugestoesDeFraldas.querySelector('summary');
    let animacaoAtual;

    botaoSugestoes.addEventListener('click', (evento) => {
        evento.preventDefault();

        if (animacaoAtual) {
            animacaoAtual.cancel();
        }

        sugestoesDeFraldas.style.height = '';
        sugestoesDeFraldas.style.overflow = 'hidden';

        const alturaBotao = botaoSugestoes.offsetHeight;
        const estaAberto = sugestoesDeFraldas.open;

        if (estaAberto) {
            const alturaAtual = sugestoesDeFraldas.offsetHeight;

            animacaoAtual = sugestoesDeFraldas.animate(
                { height: [`${alturaAtual}px`, `${alturaBotao}px`], opacity: [1, 0.94] },
                { duration: 260, easing: 'ease-in-out' }
            );

            animacaoAtual.onfinish = () => {
                sugestoesDeFraldas.open = false;
                sugestoesDeFraldas.style.height = '';
                sugestoesDeFraldas.style.overflow = '';
                animacaoAtual = undefined;
            };
            return;
        }

        sugestoesDeFraldas.open = true;
        const alturaAberta = sugestoesDeFraldas.offsetHeight;
        sugestoesDeFraldas.style.height = `${alturaBotao}px`;

        animacaoAtual = sugestoesDeFraldas.animate(
            { height: [`${alturaBotao}px`, `${alturaAberta}px`], opacity: [0.94, 1] },
            { duration: 280, easing: 'ease-out' }
        );

        animacaoAtual.onfinish = () => {
            sugestoesDeFraldas.style.height = '';
            sugestoesDeFraldas.style.overflow = '';
            animacaoAtual = undefined;
        };
    });
}
