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


                        <a 
                            href="detalhes.html?id=${filme.id}"
                            class="btn btn-primary">

                            Ver detalhes
                        </a>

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

console.log(filmesStorage)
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

                    ||

                    filme.descricao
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

// =====================
// MENU DINÂMICO
// =====================

const usuarioLogado =
    JSON.parse(
        sessionStorage.getItem("usuarioLogado")
    );

const menu =
    document.getElementById(
        "menuDinamico"
    );

if (menu) {

    let html = "";

    if (
        usuarioLogado &&
        usuarioLogado.admin
    ) {

        html += `
        <li class="nav-item">
            <a class="nav-link"
               href="crud.html">
               Gerenciar Filmes
            </a>
        </li>
        `;
    }

    if (usuarioLogado) {

        html += `
        <li class="nav-item">
            <a class="nav-link"
               href="favoritos.html">
               Favoritos
            </a>
        </li>

        <li class="nav-item">
            <a class="nav-link"
               href="#"
               onclick="logout()">
               Logout
            </a>
        </li>
        `;
    }
    else {

        html += `
        <li class="nav-item">
            <a class="nav-link"
               href="login.html">
               Login
            </a>
        </li>
        `;
    }

    menu.innerHTML = html;
}

// =====================
// LOGOUT
// =====================

function logout() {

    sessionStorage.removeItem(
        "usuarioLogado"
    );

    location.reload();
}

// =====================
// CARROSSEL
// =====================

const carousel =
    document.getElementById(
        "carouselConteudo"
    );

if (carousel) {

    const destaques =
        filmesStorage.filter(
            filme => filme.destaque
        );

    destaques.forEach(
        (filme, indice) => {

            carousel.innerHTML += `
            <div class="carousel-item ${
                indice === 0
                    ? "active"
                    : ""
            }">

                <img
                    src="${filme.imagem}"
                    class="d-block w-100"
                    style="
                    height:500px;
                    object-fit:cover;
                    ">

                <div
                    class="carousel-caption
                    bg-dark bg-opacity-75">

                    <h3>
                        ${filme.titulo}
                    </h3>

                    <p>
                        ${filme.descricao}
                    </p>

                </div>

            </div>
            `;
        }
    );
}

// =====================
// BOTÃO DETALHES
// =====================

function abrirDetalhes(id) {

    location.href =
        `detalhes.html?id=${id}`;
}

// =====================
// GRÁFICO
// =====================

const canvas =
    document.getElementById(
        "graficoFilmes"
    );

if (canvas) {

    new Chart(canvas, {

        type: "bar",

        data: {

            labels:
                filmesStorage.map(
                    filme =>
                    filme.titulo
                ),

            datasets: [

                {
                    label:
                        "Filmes cadastrados",

                    data:
                        filmesStorage.map(
                            () => 1
                        )
                }

            ]
        }
    });
}