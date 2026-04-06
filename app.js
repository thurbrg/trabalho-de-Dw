const btnSalvar = document.querySelector('.button button');
const inputs = document.querySelectorAll('input');
const img = document.querySelector('.img')
const foto = document.querySelector('#foto-perfil')
const cancelar = document.querySelector('#cancelar')

btnSalvar.onclick = function () {
    let erro = false;

    inputs.forEach(input => {
        if (input.value === "") {
            input.classList.add('erro-input');
            erro = true;
        } else {
            input.classList.remove('erro-input');
        }
    });

    if (!erro) {
        const leitor = new FileReader();

        leitor.onload = function (perfil) {

            const modelo = document.querySelector('.modelo');
            const novoPerfil = modelo.cloneNode(true);

            novoPerfil.style.display = "flex";
            novoPerfil.id = "";
            novoPerfil.querySelector('.foto-vazia').src = perfil.target.result;
            novoPerfil.querySelector('.foto-vazia').style.display = "block";
            novoPerfil.querySelector('.res-nome').innerText = "Nome: " + inputs[1].value;
            novoPerfil.querySelector('.res-data').innerText = "Data: " + inputs[2].value;
            novoPerfil.querySelector('.res-prof').innerText = "Profissão: " + inputs[3].value;

            document.querySelector('#lista-perfis').appendChild(novoPerfil);

            inputs.forEach(i => i.value = "");
            inputFoto.value = "";
        };

        leitor.readAsDataURL(inputFoto.files[0]);
    }
};

btnSalvar.addEventListener('click', () => {
    if (foto.value === "") {
        img.classList.add('erro-borda');
    } else {
        img.classList.remove('erro-borda')
    }
})

cancelar.addEventListener('click', () => {
    inputs.forEach(vazio => {
        vazio.value = ""
    })
})



