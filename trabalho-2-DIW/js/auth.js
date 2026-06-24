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
                document.getElementById("nome").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const login =
                document.getElementById("login").value.trim();

            const senha =
                document.getElementById("senha").value.trim();

            if (
                !nome ||
                !email ||
                !login ||
                !senha
            ) {

                alert(
                    "Preencha todos os campos!"
                );

                return;
            }

            let usuarios =
                JSON.parse(
                    localStorage.getItem("usuarios")
                ) || [];

            const loginExistente =
                usuarios.find(
                    u => u.login === login
                );

            if (loginExistente) {

                alert(
                    "Login já cadastrado!"
                );

                return;
            }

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

            alert(
                "Cadastro realizado com sucesso!"
            );

            location.href =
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

const usuarioLogado =
    sessionStorage.getItem(
        "usuarioLogado"
    );

if (
    usuarioLogado &&
    window.location.pathname.includes(
        "login.html"
    )
) {

    location.href =
        "index.html";
}