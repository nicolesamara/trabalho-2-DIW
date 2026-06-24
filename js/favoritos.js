const usuario = JSON.parse(
    sessionStorage.getItem("usuarioLogado")
);

if (!usuario) {
    alert("Faça login para acessar seus favoritos!");
    window.location.href = "login.html";
}

const favoritos =
    JSON.parse(localStorage.getItem("favoritos"))
    || [];

const filmes =
    JSON.parse(localStorage.getItem("filmes"))
    || [];

const listaFavoritos =
    document.getElementById("listaFavoritos");

const favoritosUsuario =
    favoritos.filter(
        f => f.usuarioId === usuario.id
    );

const filmesFavoritos =
    filmes.filter(
        filme =>
            favoritosUsuario.some(
                f => f.filmeId === filme.id
            )
    );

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

                </div>

            </div>

        </div>
    `;
});