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

function listarFilmes() {

    const filmes =
        JSON.parse(localStorage.getItem("filmes"))
        || [];

    tabela.innerHTML = "";

    filmes.forEach(filme => {

        tabela.innerHTML += `
            <tr>

                <td>${filme.id}</td>

                <td>${filme.titulo}</td>

                <td>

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

btnSalvar.addEventListener(
    "click",
    function () {

        const filmes =
            JSON.parse(
                localStorage.getItem("filmes")
            ) || [];

        const novoFilme = {

            id: Date.now(),

            titulo:
                document.getElementById("titulo").value,

            descricao:
                document.getElementById("descricao").value,

            imagem:
                document.getElementById("imagem").value,

            destaque:
                document.getElementById("destaque").checked
        };

        filmes.push(novoFilme);

        localStorage.setItem(
            "filmes",
            JSON.stringify(filmes)
        );

        listarFilmes();

        alert("Filme cadastrado!");
    }
);

function excluirFilme(id) {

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

listarFilmes();