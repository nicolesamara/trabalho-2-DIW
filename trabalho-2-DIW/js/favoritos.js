const usuario = JSON.parse(
    sessionStorage.getItem("usuarioLogado")
);

if (!usuario) {

    alert(
        "Faça login para acessar seus favoritos!"
    );

    window.location.href =
        "login.html";
}

const favoritos =
    JSON.parse(
        localStorage.getItem("favoritos")
    ) || [];

const filmes =
    JSON.parse(
        localStorage.getItem("filmes")
    ) || [];

const listaFavoritos =
    document.getElementById(
        "listaFavoritos"
    );

const favoritosUsuario =
    favoritos.filter(
        f => f.usuarioId === usuario.id
    );

const filmesFavoritos =
    filmes.filter(
        filme =>
            favoritosUsuario.some(
                fav =>
                    fav.filmeId === filme.id
            )
    );

// ======================
// SEM FAVORITOS
// ======================

if (filmesFavoritos.length === 0) {

    listaFavoritos.innerHTML = `

        <div class="alert alert-warning">

            Você ainda não possui filmes favoritos.

        </div>

    `;
}

// ======================
// LISTA FAVORITOS
// ======================

filmesFavoritos.forEach(filme => {

    listaFavoritos.innerHTML += `

        <div class="col-md-4 mb-4">

            <div class="card h-100">

                <img
                    src="${filme.imagem}"
                    class="card-img-top"
                    alt="${filme.titulo}">

                <div class="card-body">

                    <h5 class="card-title">

                        ${filme.titulo}

                    </h5>

                    <p class="card-text">

                        ${filme.descricao}

                    </p>

                    <a
                        href="detalhes.html?id=${filme.id}"
                        class="btn btn-primary">

                        Ver Detalhes

                    </a>

                    <button
                        class="btn btn-danger"
                        onclick="removerFavorito(${filme.id})">

                        Remover

                    </button>

                </div>

            </div>

        </div>

    `;
});

// ======================
// REMOVER FAVORITO
// ======================

function removerFavorito(filmeId) {

    let favoritos =
        JSON.parse(
            localStorage.getItem(
                "favoritos"
            )
        ) || [];

    favoritos =
        favoritos.filter(

            fav => !(

                fav.usuarioId ===
                usuario.id

                &&

                fav.filmeId ===
                filmeId
            )
        );

    localStorage.setItem(

        "favoritos",

        JSON.stringify(
            favoritos
        )
    );

    location.reload();
}