const API_URL = "https://6b07740858419b87a4384018.mockapi.io/estudos";

let estudos = [];


// ELEMENTOS DO HTML

const botaoNovoEstudo = document.getElementById("btn-novo-estudo");
const formulario = document.getElementById("novo");
const botaoCancelar = document.getElementById("btn-cancelar");


// ELEMENTOS DOS CAMPOS

const formEstudo = document.getElementById("form-estudo");
const idEstudo = document.getElementById("id-estudo");
const botaoSalvar = document.getElementById("btn-salvar");

const campoAssunto = document.getElementById("assunto");
const campoMateria = document.getElementById("materia");
const campoHorasPlanejadas = document.getElementById("horas-planejadas");
const campoHorasEstudadas = document.getElementById("horas-estudadas");
const campoPrazo = document.getElementById("prazo");
const campoStatus = document.getElementById("status");


// ELEMENTOS DOS FILTROS

const filtroMateria = document.getElementById("filtro-materia");
const botaoFiltrar = document.getElementById("btn-filtrar");
const botaoLimpar = document.getElementById("btn-limpar");
const botoesStatus = document.querySelectorAll(".item-lateral");


// ABRIR FORMULÁRIO

botaoNovoEstudo.addEventListener("click", function () {

    formEstudo.reset();
    idEstudo.value = "";
    botaoSalvar.textContent = "Salvar estudo";

    formulario.hidden = false;
    botaoCancelar.hidden = false;

});


// FECHAR FORMULÁRIO E LIMPAR CAMPOS

botaoCancelar.addEventListener("click", function () {

    formulario.hidden = true;
    botaoCancelar.hidden = true;

    formEstudo.reset();
    idEstudo.value = "";
    botaoSalvar.textContent = "Salvar estudo";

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

        estudos = dados;

        atualizarContadores();
        atualizarProgresso();
        aplicarFiltros();

    })

    .catch(function (erro) {
        console.log("Erro:", erro);
    });

}


// EXIBIR ESTUDOS NA TELA

function mostrarEstudos(lista) {

    const listaEstudos = document.getElementById("lista-estudos");
    const listaVazia = document.getElementById("lista-vazia");

    listaEstudos.innerHTML = "";

    if (lista.length === 0) {

        listaVazia.hidden = false;

        if (estudos.length === 0) {
            listaVazia.textContent = "Nenhum estudo cadastrado ainda. Que tal começar por um?";
        } else {
            listaVazia.textContent = "Nenhum estudo encontrado com esses filtros.";
        }

    } else {

        listaVazia.hidden = true;

    }

    lista.forEach(function (estudo) {

        const cartao = document.createElement("div");

        cartao.classList.add("cartao-estudo");

        cartao.innerHTML = `
            <h3>${estudo.assunto}</h3>
            <p>Matéria: ${estudo.materia}</p>
            <p>Horas planejadas: ${estudo["horas Planejadas"]} h</p>
            <p>Horas estudadas: ${estudo.horasEstudadas} h</p>
            <p>Prazo: ${estudo.prazo}</p>
            <p>Status: ${estudo.status}</p>
            <button type="button" class="botao-editar">Editar</button>
            <button type="button" class="botao-excluir">Excluir</button>
        `;

        const botaoEditar = cartao.querySelector(".botao-editar");

        botaoEditar.addEventListener("click", function () {
            abrirEdicao(estudo);
        });

        const botaoExcluir = cartao.querySelector(".botao-excluir");

        botaoExcluir.addEventListener("click", function () {
            excluirEstudo(estudo.id);
        });

        listaEstudos.appendChild(cartao);

    });

}


// APLICAR FILTROS

function aplicarFiltros() {

    const materiaSelecionada = filtroMateria.value;

    let statusSelecionado = "";

    botoesStatus.forEach(function (botao) {

        if (botao.classList.contains("selecionado")) {
            statusSelecionado = botao.dataset.status;
        }

    });

    const estudosFiltrados = estudos.filter(function (estudo) {

        const materiaCorreta = materiaSelecionada === "" ||
            estudo.materia === materiaSelecionada;

        const statusCorreto = statusSelecionado === "" ||
            estudo.status === statusSelecionado;

        return materiaCorreta && statusCorreto;

    });

    mostrarEstudos(estudosFiltrados);

}


// FILTRAR POR MATÉRIA

botaoFiltrar.addEventListener("click", function () {

    aplicarFiltros();

});


// FILTRAR POR STATUS

botoesStatus.forEach(function (botao) {

    botao.addEventListener("click", function () {

        botoesStatus.forEach(function (item) {
            item.classList.remove("selecionado");
        });

        botao.classList.add("selecionado");

        aplicarFiltros();

    });

});


// LIMPAR FILTROS

botaoLimpar.addEventListener("click", function () {

    filtroMateria.value = "";

    botoesStatus.forEach(function (botao) {
        botao.classList.remove("selecionado");
    });

    aplicarFiltros();

});


// ATUALIZAR CONTADORES

function atualizarContadores() {

    document.getElementById("cont-todos").textContent = estudos.length;

    document.getElementById("cont-a-estudar").textContent =
        estudos.filter(function (estudo) {
            return estudo.status === "A estudar";
        }).length;

    document.getElementById("cont-estudando").textContent =
        estudos.filter(function (estudo) {
            return estudo.status === "Estudando";
        }).length;

    document.getElementById("cont-revisando").textContent =
        estudos.filter(function (estudo) {
            return estudo.status === "Revisando";
        }).length;

    document.getElementById("cont-concluido").textContent =
        estudos.filter(function (estudo) {
            return estudo.status === "Concluído";
        }).length;

}


// ATUALIZAR PROGRESSO

function atualizarProgresso() {

    let totalPlanejadas = 0;
    let totalEstudadas = 0;

    estudos.forEach(function (estudo) {

        totalPlanejadas += Number(estudo["horas Planejadas"]);
        totalEstudadas += Number(estudo.horasEstudadas);

    });

    let porcentagem = 0;

    if (totalPlanejadas > 0) {
        porcentagem = Math.round((totalEstudadas / totalPlanejadas) * 100);
    }

    document.getElementById("resumo-pct").textContent = porcentagem + "%";

    document.getElementById("resumo-horas").textContent =
        totalEstudadas + " h estudadas de " + totalPlanejadas + " h planejadas";

    document.getElementById("resumo-total").textContent = estudos.length;

    document.getElementById("anel").style.setProperty("--pct", porcentagem + "%");

}


// ABRIR EDIÇÃO

function abrirEdicao(estudo) {

    idEstudo.value = estudo.id;

    campoAssunto.value = estudo.assunto;
    campoMateria.value = estudo.materia;
    campoHorasPlanejadas.value = estudo["horas Planejadas"];
    campoHorasEstudadas.value = estudo.horasEstudadas;
    campoPrazo.value = String(estudo.prazo).slice(0, 10);
    campoStatus.value = estudo.status;

    formulario.hidden = false;
    botaoCancelar.hidden = false;

    botaoSalvar.textContent = "Salvar alterações";

    document.getElementById("msg-erro").textContent = "";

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

        buscarEstudos();

        formEstudo.reset();
        idEstudo.value = "";

        formulario.hidden = true;
        botaoCancelar.hidden = true;

        botaoSalvar.textContent = "Salvar estudo";

    })

    .catch(function (erro) {
        console.log("Erro:", erro);
    });

}


// 4. DELETE - EXCLUIR ESTUDO

function excluirEstudo(id) {

    const confirmar = confirm("Tem certeza que deseja excluir este estudo?");

    if (!confirmar) {
        return;
    }

    fetch(API_URL + "/" + id, {
        method: "DELETE"
    })

    .then(function (resposta) {
        if (!resposta.ok) {
            throw new Error("Erro ao excluir estudo.");
        }

        console.log("Estudo excluído com sucesso!");

        buscarEstudos();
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


    // CADASTRAR OU EDITAR ESTUDO

    if (idEstudo.value !== "") {

        editarEstudo(idEstudo.value, estudo);

    } else {

        cadastrarEstudo(estudo);

    }

});

// BUSCAR ESTUDOS AO ABRIR A PÁGINA

buscarEstudos();