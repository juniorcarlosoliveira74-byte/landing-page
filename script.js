const form = document.getElementById("form-contato");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nome: form.nome.value,
    email: form.email.value,
    mensagem: form.mensagem.value
  };

  try {
    await fetch("http://localhost:3000/api/mensagem", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    alert("Mensagem enviada!");
    form.reset();
  } catch (err) {
    alert("Erro ao enviar");
  }
});
