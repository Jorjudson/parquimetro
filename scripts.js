// Definir classe Parquimetro.
class Parquimetro {
    constructor() {
        this.tabelaPrecos = [
            { valor: 3.00, tempo: 120 },
            { valor: 1.75, tempo: 60 },
            { valor: 1.00, tempo: 30}
        ];
    }

    calcular(valorInserido) {
        for (let i = 0; i < this.tabelaPrecos.length; i++) {
            const { valor, tempo } = this.tabelaPrecos[i];

            if (valorInserido >= valor) {
                const troco = (valorInserido - valor).toFixed(2);
                return {
                    tempo,
                    troco
                };
            }
        }

        return {
            tempo: 0,
            troco: valorInserido.tofixed(2)
        };
    }
}

const parquimetro = new Parquimetro();

function executarParquimetro() {
    const input = document.getElementById('valorPago');
    const valor = parseFloat(input.value);

    const mensagem = document.getElementById('mensagem');
    const tempoEstacionamento = document.getElementById('tempoEstacionamento');
    const trocoFinal = document.getElementById('trocoFinal');

    //Limpa campos
    mensagem.textContent = "";
    tempoEstacionamento.textContent = "";
    trocoFinal.textContent = "";

    if (isNaN(valor) || valor <= 0) {
        mensagem.textContent = "Por favor, insira um valor válido.";
        return;
    }

    const resultado = parquimetro.calcular(valor);

    if (resultado.tempo > 0) {
        mensagem.textContent = "Pagamento realizado com sucesso!";
        tempoEstacionamento.textContent = `Tempo de estacionamento: ${resultado.tempo} minutos`;
        trocoFinal.textContent = `Troco: R$ ${resultado.troco}`;
    } else {
        mensagem.textContent = "Por favor, inserir valor válido.";
    }
}