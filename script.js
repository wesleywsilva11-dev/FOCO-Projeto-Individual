const API_URL = "https://6b07740858419b87a4384018.mockapi.io/estudos";


// ELEMENTOS DO HTML
const botaoNovoEstudo = document.getElementById("btn-novo-estudo");
const formulario = document.getElementById("novo");
const botaoCancelar = document.getElementById("btn-cancelar");


// ELEMENTOS DOS CAMPOS
const formEstudo = document.getElementById("form-estudo");

const campoAssunto = document.getElementById("assunto");
const campoMateria = document.getElementById("materia");
const campoHorasPlanejadas = document.getElementById("horas-planejadas");
const campoHorasEstudadas = document.getElementById("horas-estudadas");
const campoPrazo = document.getElementById("prazo");
const campoStatus = document.getElementById("status");


// ABRIR FORMULÁRIO
botaoNovoEstudo.addEventListener("click", function () {
    formulario.hidden = false;
    botaoCancelar.hidden = false;
});

// FECHAR FORMULÁRIO E LIMPAR CAMPOS
botaoCancelar.addEventListener("click", function () {

    formulario.hidden = true;
    botaoCancelar.hidden = true;

    formEstudo.reset();

    document.getElementById("msg-erro").textContent = "";
});

// 1. GET - BUSCAR E EXIBIR ESTUDOS
function buscarEstudos() {

    fetch(API_URL)

    .then(function (resposta) {
        if (!resposta.ok) {
            throw new Error("Erro ao buscar estudos.");
        }

        return resposta.json();
    })

    .then(function (dados) {

        const listaEstudos = document.getElementById("lista-estudos");

        listaEstudos.innerHTML = "";

        dados.forEach(function (estudo) {

            const cartao = document.createElement("div");

            cartao.classList.add("cartao-estudo");

            cartao.innerHTML = `
                <h3>${estudo.assunto}</h3>
                <p>Matéria: ${estudo.materia}</p>
                <p>Horas planejadas: ${estudo["horas Planejadas"]} h</p>
                <p>Horas estudadas: ${estudo.horasEstudadas} h</p>
                <p>Prazo: ${estudo.prazo}</p>
                <p>Status: ${estudo.status}</p>
            `;
            listaEstudos.appendChild(cartao);
        });
    })

    .catch(function (erro) {
        console.log("Erro:", erro);
    });
}

// 2. POST - CADASTRAR ESTUDO
function cadastrarEstudo(estudo) {

    fetch(API_URL, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            assunto: estudo.assunto,
            materia: estudo.materia,
            "horas Planejadas": estudo.horasPlanejadas,
            horasEstudadas: estudo.horasEstudadas,
            prazo: estudo.prazo,
            status: estudo.status
        })
    })

    .then(function (resposta) {
        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar estudo.");
        }

        return resposta.json();
    })

    .then(function (dados) {

        console.log("Estudo cadastrado:", dados);

        buscarEstudos();

        formEstudo.reset();

        formulario.hidden = true;
        botaoCancelar.hidden = true;

    })

    .catch(function (erro) {
        console.log("Erro:", erro);
    });
}

// 3. PUT - EDITAR ESTUDO
function editarEstudo(id, estudo) {

    fetch(API_URL + "/" + id, {
        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            assunto: estudo.assunto,
            materia: estudo.materia,
            "horas Planejadas": estudo.horasPlanejadas,
            horasEstudadas: estudo.horasEstudadas,
            prazo: estudo.prazo,
            status: estudo.status
        })
    })

    .then(function (resposta) {
        if (!resposta.ok) {
            throw new Error("Erro ao editar estudo.");
        }

        return resposta.json();
    })

    .then(function (dados) {
        console.log("Estudo atualizado:", dados);
    })

    .catch(function (erro) {
        console.log("Erro:", erro);
    });
}

// 4. DELETE - EXCLUIR ESTUDO
function excluirEstudo(id) {

    fetch(API_URL + "/" + id, {
        method: "DELETE"
    })

    .then(function (resposta) {
        if (!resposta.ok) {
            throw new Error("Erro ao excluir estudo.");
        }
        console.log("Estudo excluído com sucesso!");
    })

    .catch(function (erro) {
        console.log("Erro:", erro);
    });
}

// CAPTURAR ENVIO DO FORMULÁRIO
formEstudo.addEventListener("submit", function (event) {

    event.preventDefault();

    const estudo = {
        assunto: campoAssunto.value,
        materia: campoMateria.value,
        horasPlanejadas: Number(campoHorasPlanejadas.value),
        horasEstudadas: Number(campoHorasEstudadas.value),
        prazo: campoPrazo.value,
        status: campoStatus.value
    };

    // VALIDAR HORAS
    if (estudo.horasEstudadas > estudo.horasPlanejadas) {

        document.getElementById("msg-erro").textContent =
            "As horas estudadas não podem ser maiores que as horas planejadas.";
        return;
    }

    // LIMPAR MENSAGEM DE ERRO
    document.getElementById("msg-erro").textContent = "";

    // CADASTRAR ESTUDO
    cadastrarEstudo(estudo);

});

// BUSCAR ESTUDOS AO ABRIR A PÁGINA
buscarEstudos();