// Cria admin padrão se não existir

let usuarios =
    JSON.parse(localStorage.getItem("usuarios"))
    || [];

const existeAdmin = usuarios.find(
    u => u.login === "admin"
);

if (!existeAdmin) {

    usuarios.push({
        id: crypto.randomUUID(),
        nome: "Administrador",
        email: "admin@admin.com",
        login: "admin",
        senha: "123",
        admin: true
    });

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );
}

// ======================
// CADASTRO
// ======================

const btnCadastrar =
    document.getElementById("btnCadastrar");

if (btnCadastrar) {

    btnCadastrar.addEventListener(
        "click",
        function () {

            const nome =
                document.getElementById("nome").value;

            const email =
                document.getElementById("email").value;

            const login =
                document.getElementById("login").value;

            const senha =
                document.getElementById("senha").value;

            let usuarios =
                JSON.parse(
                    localStorage.getItem("usuarios")
                ) || [];

            usuarios.push({
                id: crypto.randomUUID(),
                nome,
                email,
                login,
                senha,
                admin: false
            });

            localStorage.setItem(
                "usuarios",
                JSON.stringify(usuarios)
            );

            alert("Usuário cadastrado com sucesso!");

            window.location.href =
                "login.html";
        }
    );
}

// ======================
// LOGIN
// ======================

const btnLogin =
    document.getElementById("btnLogin");

if (btnLogin) {

    btnLogin.addEventListener(
        "click",
        function () {

            const login =
                document.getElementById("login").value;

            const senha =
                document.getElementById("senha").value;

            const usuarios =
                JSON.parse(
                    localStorage.getItem("usuarios")
                ) || [];

            const usuario =
                usuarios.find(
                    u =>
                        u.login === login &&
                        u.senha === senha
                );

            if (usuario) {

                sessionStorage.setItem(
                    "usuarioLogado",
                    JSON.stringify(usuario)
                );

                alert("Login realizado!");

                window.location.href =
                    "index.html";
            }
            else {

                alert(
                    "Login ou senha inválidos!"
                );
            }
        }
    );
}