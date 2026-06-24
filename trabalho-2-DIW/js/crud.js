const usuario = JSON.parse(
    sessionStorage.getItem("usuarioLogado")
);

if (!usuario || !usuario.admin) {

    alert("Apenas administradores podem acessar.");

    window.location.href = "index.html";
}

const tabela =
    document.getElementById("tabelaFilmes");

const btnSalvar =
    document.getElementById("btnSalvar");

const btnCancelar =
    document.getElementById("btnCancelar");

let filmeEditando = null;

// ======================
// LISTAR
// ======================

function listarFilmes() {

    const filmes =
        JSON.parse(
            localStorage.getItem("filmes")
        ) || [];

    tabela.innerHTML = "";

    filmes.forEach(filme => {

        tabela.innerHTML += `

            <tr>

                <td>${filme.id}</td>

                <td>${filme.titulo}</td>

                <td>

                    <button
                        class="btn btn-warning btn-sm"
                        onclick="editarFilme(${filme.id})">

                        Editar

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="excluirFilme(${filme.id})">

                        Excluir

                    </button>

                </td>

            </tr>

        `;
    });
}

// ======================
// SALVAR
// ======================

btnSalvar.addEventListener(
    "click",
    function () {

        let filmes =
            JSON.parse(
                localStorage.getItem("filmes")
            ) || [];

        const titulo =
            document.getElementById("titulo").value;

        const descricao =
            document.getElementById("descricao").value;

        const imagem =
            document.getElementById("imagem").value;

        const destaque =
            document.getElementById("destaque").checked;

        if (
            !titulo ||
            !descricao ||
            !imagem
        ) {

            alert(
                "Preencha todos os campos."
            );

            return;
        }

        if (filmeEditando) {

            const indice =
                filmes.findIndex(
                    f => f.id === filmeEditando
                );

            filmes[indice] = {

                id: filmeEditando,

                titulo,

                descricao,

                imagem,

                destaque
            };

            alert(
                "Filme atualizado!"
            );

            filmeEditando = null;
        }
        else {

            filmes.push({

                id: Date.now(),

                titulo,

                descricao,

                imagem,

                destaque
            });

            alert(
                "Filme cadastrado!"
            );
        }

        localStorage.setItem(
            "filmes",
            JSON.stringify(filmes)
        );

        limparFormulario();

        listarFilmes();
    }
);

// ======================
// EDITAR
// ======================

function editarFilme(id) {

    const filmes =
        JSON.parse(
            localStorage.getItem("filmes")
        ) || [];

    const filme =
        filmes.find(
            f => f.id === id
        );

    document.getElementById(
        "titulo"
    ).value = filme.titulo;

    document.getElementById(
        "descricao"
    ).value = filme.descricao;

    document.getElementById(
        "imagem"
    ).value = filme.imagem;

    document.getElementById(
        "destaque"
    ).checked = filme.destaque;

    filmeEditando = id;
}

// ======================
// EXCLUIR
// ======================

function excluirFilme(id) {

    const confirmar =
        confirm(
            "Deseja excluir este filme?"
        );

    if (!confirmar) {

        return;
    }

    let filmes =
        JSON.parse(
            localStorage.getItem("filmes")
        ) || [];

    filmes =
        filmes.filter(
            filme => filme.id !== id
        );

    localStorage.setItem(
        "filmes",
        JSON.stringify(filmes)
    );

    listarFilmes();
}

// ======================
// CANCELAR
// ======================

btnCancelar.addEventListener(
    "click",
    limparFormulario
);

function limparFormulario() {

    document.getElementById(
        "titulo"
    ).value = "";

    document.getElementById(
        "descricao"
    ).value = "";

    document.getElementById(
        "imagem"
    ).value = "";

    document.getElementById(
        "destaque"
    ).checked = false;

    filmeEditando = null;
}

// ======================

listarFilmes();
