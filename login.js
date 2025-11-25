document.addEventListener('DOMContentLoaded', () => {
    console.log(document.location)

    const botao = document.querySelector('.botao')

    botao.addEventListener('click', telalogin)

    function telalogin() {

      const usuario = document.getElementById('usuario').value;
      const senha = document.getElementById('senha').value;
      if(usuario == "" || senha == "") {
        alert('preencha todos os campos')
      }
      if(usuario == "emily.tferrari2008@gmail" && senha == "mfcmo6430") {
        document.location.href = "photosgallery.html"
      }else {
        alert('Senha ou Email inválido')
      }
    }
})