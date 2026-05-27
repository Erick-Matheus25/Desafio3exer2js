const botao = document.getElementById("btn");
const container = document.getElementById("container");

botao.addEventListener("click", () => {

  fetch("alunos.json")

    .then(resposta => resposta.json())

    .then(alunos => {

      container.innerHTML = "";

      alunos.forEach(aluno => {

        container.innerHTML += `
        
          <div class="card">

            <h2>${aluno.nome}</h2>

            <p>Idade: ${aluno.idade}</p>

            <p>Curso: ${aluno.curso}</p>

            <p>Cidade: ${aluno.cidade}</p>

            <p>Email: ${aluno.email}</p>

          </div>

        `;
      });

    });

});