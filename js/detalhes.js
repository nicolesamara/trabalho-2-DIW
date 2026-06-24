// recuperar id da URL

const params =
new URLSearchParams(
    window.location.search
);

const id = params.get("id");

// buscar filme

const filmes = JSON.parse(
    localStorage.getItem("filmes")
) || [];

const filme = filmes.find(
    f => f.id == id
);

console.log(filme);