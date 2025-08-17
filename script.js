// 'DOMContentLoaded' é para ficar nenhum elemento sem carregar, antes de executar o JS;

document.addEventListener('DOMContentLoaded', () => {
    // logica para a página de cadastro:
    if(document.getElementById('cadastro-form')) {

        const cadastroForm = document.getElementById('cadastro-form');
        cadastroForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = document.getElementById('username-cadastro').value;
            const password = document.getElementById('password-cadastro').value;

            // para enviar de 1 vez só através de objeto, o usuario e senha para o storage:
            const usuario = {
                username,
                password
            };
            localStorage.setItem('usuario', JSON.stringify(usuario))
            alert('Usuário cadastrado com sucesso!')

            // trocando para outra página:
            window.location.href='login.html';
        });
    }

    // logica para a pagina de login:
        if(document.getElementById('login-form')) {

            const loginForm = document.getElementById('login-form');
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const username = document.getElementById('username-login').value;
                const password = document.getElementById('password-login').value;

                const usuarioCadastrado = JSON.parse(localStorage.getItem('usuario'));

                // comparação de dados no local storage:
                if(usuarioCadastrado && usuarioCadastrado.username === username && usuarioCadastrado.password === password) {

                    localStorage.setItem('logado', username);
                    alert('Login realizado com sucesso!');
                    window.location.href='sucesso.html';

                } else{
                    alert('Usuário ou senha incorretos.');
                }
            });

        }

    // logica para a pagina de sucesso:
    const sucessoContainer = document.querySelector('.sucesso');

    if(sucessoContainer) {

        const usuarioLogado = localStorage.getItem('logado');

        if(usuarioLogado) {
            document.getElementById('usuario-logado').textContent = usuarioLogado;
        }else {
            alert('VocÊ precisa estar logado para acessar esta página!');
            window.location.href='login.html';
        }

        const logoutBtn = document.getElementById('logout-btn');
        if(logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                
                localStorage.removeItem('logado');
                alert('Você saiu da sua conta.');
                window.location.href='login.html';
            });
        }
    }

    // logica para limpar o localStorage:
    const limparStorageBtn = document.getElementById('limpar-storage-btn');
    if(limparStorageBtn) {
        limparStorageBtn.addEventListener('click', () => {

            localStorage.clear();
            alert('O localStorage foi limpo.');
            window.location.href='login.html';
        });
    }
});