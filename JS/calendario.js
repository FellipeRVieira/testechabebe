/* Monta o calendário do mês do evento e marca o dia em destaque. */

const evento = {
    ano: 2027,
    mes: 0, // 0 = janeiro
    dia: 23
};

const diasDaSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

function criarCelula(texto, classe) {
    const celula = document.createElement('li');
    celula.textContent = texto;

    if (classe) {
        celula.className = classe;
    }

    return celula;
}

function montarCalendario() {
    const calendario = document.getElementById('calendario');
    const primeiroDia = new Date(evento.ano, evento.mes, 1).getDay();
    const totalDeDias = new Date(evento.ano, evento.mes + 1, 0).getDate();

    // Cabeçalho com os dias da semana
    diasDaSemana.forEach((letra) => {
        calendario.appendChild(criarCelula(letra, 'sem'));
    });

    // Espaços vazios antes do dia 1
    for (let i = 0; i < primeiroDia; i++) {
        calendario.appendChild(criarCelula(''));
    }

    // Dias do mês
    for (let dia = 1; dia <= totalDeDias; dia++) {
        calendario.appendChild(criarCelula(dia, dia === evento.dia ? 'hoje' : ''));
    }
}

montarCalendario();
