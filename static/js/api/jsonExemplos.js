const btnJson = document.getElementById("btnJson");
const jsonExemplo = document.getElementById("jsonExemplo");



if (btnJson && jsonExemplo) {

    btnJson.addEventListener("click", mostrarJson);

}



function mostrarJson() {

    

    const aluno = {

        id: 1,
        nome: "Daniela",
        idade: 44,
        curso: "Interface Web",
        cidade: "Porto Alegre"

    };


    

    const textoJson = JSON.stringify(aluno, null, 4);


    
    const objeto = JSON.parse(textoJson);


    console.log("Objeto JavaScript");

    console.log(aluno);

    console.log("--------------------------");

    console.log("Texto JSON");

    console.log(textoJson);

    console.log("--------------------------");

    console.log("Objeto novamente");

    console.log(objeto);


    

    jsonExemplo.textContent = textoJson;

}