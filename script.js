function verificarAposentadoria() {
  let idade = parseInt(document.getElementById("idade").value);
  let contribuicao = parseInt(document.getElementById("contribuicao").value);
  let resultado = document.getElementById("resultado");

  if (idade >= 65 || contribuicao >= 30) {
    resultado.innerHTML = "Você pode se aposentar.";
    resultado.style.color = "green";
  } else {
    resultado.innerHTML = "Você ainda não pode se aposentar.";
    resultado.style.color = "red";
  }
}
