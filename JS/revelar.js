/* Revela blocos conforme entram na Ã¡rea visÃ­vel da pÃ¡gina. */
document.documentElement.classList.add('js');

const itensParaRevelar = document.querySelectorAll('.revelar');

if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas, observer) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observer.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15 });

    itensParaRevelar.forEach((item) => observador.observe(item));
} else {
    itensParaRevelar.forEach((item) => item.classList.add('visivel'));
}
