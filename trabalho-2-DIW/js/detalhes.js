// =====================
// RECUPERA ID DA URL
// =====================

const params =
    new URLSearchParams(
        window.location.search
    );

const id =
    params.get("id");

// =====================
// BUSCA FILME
// =====================

const filmes =
    JSON.parse(
        localStorage.getItem("filmes")
    ) || [];

const filme =
    filmes.find(
        f => f.id == id
    );

// =====================
// EXIBE DETALHES
// =====================

const container =
    document.getElementById(
        "detalhesFilme"
    );

if (!filme) {

    container.innerHTML = `

        <div class="alert alert-danger">

            Filme não encontrado.

        </div>

    `;
}
else {

    container.innerHTML = `

        <div class="row">

            <div class="col-md-4">

                <img
                    src="${filme.imagem}"
                    class="img-fluid rounded shadow">

            </div>

            <div class="col-md-8">

                <h1>

                    ${filme.titulo}

                </h1>

                <hr>

                <h4>

                    Descrição

                </h4>

                <p>

                    ${filme.descricao}

                </p>

                <hr>

                <p>

                    <strong>Destaque:</strong>

                    ${filme.destaque ? "Sim" : "Não"}

                </p>

                <button
                    class="btn btn-danger"
                    onclick="favoritar(${filme.id})">

                    ❤️ Favoritar

                </button>

            </div>

        </div>

    `;
}

// =====================
// FAVORITOS
// =====================

function favoritar(filmeId) {

    const usuario =
        JSON.parse(
            sessionStorage.getItem(
                "usuarioLogado"
            )
        );

    if (!usuario) {

        alert(
            "Faça login para favoritar."
        );

        return;
    }

    let favoritos =
        JSON.parse(
            localStorage.getItem(
                "favoritos"
            )
        ) || [];

    const existe =
        favoritos.find(

            fav =>

                fav.usuarioId === usuario.id

                &&

                fav.filmeId === filmeId
        );

    if (existe) {

        alert(
            "Filme já favoritado."
        );

        return;
    }

    favoritos.push({

        usuarioId:
            usuario.id,

        filmeId
    });

    localStorage.setItem(

        "favoritos",

        JSON.stringify(
            favoritos
        )
    );

    alert(
        "Filme adicionado aos favoritos!"
    );
}