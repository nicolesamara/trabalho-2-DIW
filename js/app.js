const filmes = [
    {
        id: 1,
        titulo: "Homem Aranha, um novo dia",
        descricao: "O Homem-Aranha enfrenta novos desafios em sua vida pessoal e como super-herói.",
        imagem: "assets/aranha.poster.jpg",
        destaque: true
    },

    {
        id: 2,
        titulo: "Michael",
        descricao: "Filme biográfico sobre Michael Jackson.",
        imagem: "assets/michael.poster.jpg",
        destaque: true
    },

    {
        id: 3,
        titulo: "Super Mario Bros",
        descricao: "Aventura baseada na franquia da Nintendo.",
        imagem: "assets/mario.poster.jpg",
        destaque: true
    },

    {
        id: 4,
        titulo: "Avatar: O Caminho da Água",
        descricao: "Continuação do universo Avatar.",
        imagem: "assets/avatar.poster.jpg",
        destaque: false
    }
];

// Salva apenas se ainda não existir
if (!localStorage.getItem("filmes")) {

    localStorage.setItem(
        "filmes",
        JSON.stringify(filmes)
    );
}

const listaFilmes =
    document.getElementById("listaFilmes");

const pesquisa =
    document.getElementById("pesquisa");

function mostrarFilmes(lista) {

    listaFilmes.innerHTML = "";

    const usuario = JSON.parse(
        sessionStorage.getItem("usuarioLogado")
    );

    const favoritos = JSON.parse(
        localStorage.getItem("favoritos")
    ) || [];

    lista.forEach(filme => {

        listaFilmes.innerHTML += `
            <div class="col-md-4 mb-4">

                <div class="card h-100">

                    <img
                        src="${filme.imagem}"
                        class="card-img-top"
                        alt="${filme.titulo}">

                    <div class="card-body">

                        <button
                            class="btn btn-outline-danger mb-2"
                            onclick="favoritar(${filme.id})"
                            id="btnFav${filme.id}">
                            ${
                                usuario &&
                                favoritos.some(
                                    f =>
                                        f.usuarioId === usuario.id &&
                                        f.filmeId === filme.id
                                )
                                    ? "❤️"
                                    : "🤍"
                            }
                        </button>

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
}

const filmesStorage =
    JSON.parse(
        localStorage.getItem("filmes")
    ) || [];

mostrarFilmes(filmesStorage);

pesquisa.addEventListener(
    "keyup",
    function () {

        const texto =
            pesquisa.value.toLowerCase();

        const resultado =
            filmesStorage.filter(
                filme =>
                    filme.titulo
                        .toLowerCase()
                        .includes(texto)
            );

        mostrarFilmes(resultado);
    }
);

// Função de favoritar/desfavoritar

function favoritar(filmeId) {

    const usuario = JSON.parse(
        sessionStorage.getItem("usuarioLogado")
    );

    if (!usuario) {
        alert("Faça login para favoritar filmes!");
        return;
    }

    let favoritos =
        JSON.parse(
            localStorage.getItem("favoritos")
        ) || [];

    const indice = favoritos.findIndex(
        f =>
            f.usuarioId === usuario.id &&
            f.filmeId === filmeId
    );

    const botao =
        document.getElementById(
            `btnFav${filmeId}`
        );

    if (indice === -1) {

        favoritos.push({
            usuarioId: usuario.id,
            filmeId: filmeId
        });

        botao.innerHTML = "❤️";
    }
    else {

        favoritos.splice(indice, 1);

        botao.innerHTML = "🤍";
    }

    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );
}