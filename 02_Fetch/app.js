//console.log("Hola desde app.js");
/*const datos = fetch("https://jsonplaceholder.typicode.com/")
            .then( (response) =>{
                console.log(response); 
                return response.json();
            })
            .then ( (data)=>{
                console.log(data);
            })
console.log("Fin del archivo app.js");
*/
//crear variables que tienen funciones
//async function getDatos(){}
//DOM esqueleto
const btnGetDatos = document.getElementById("btnGetDatos");
const contentData = document.getElementById("contentData");
const btnCreate = document.getElementById("btnCreate");
const formCreate = document.getElementById("formCreate");

//focus, tab
//referencias el principio de JS
//btn, apunta a la etiquete de html
const obtenerDatos = async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        console.log(response);
        const data = await response.json();
        console.log(data);
        //async crear  funcion asincrona, cualquier funcion que devuelva una promesa le puede colocar el await, aiwait dentro de una funcion asincrona

        contentData.innerHTML = "<h2>Datos  obtenidos</h2>";
        // lo agrega adentro del contentData

        data.forEach(element => {
           const divX = document.createElement("div");
           divX.classList.add("col-md-4");
        
        divX.innerHTML = `<div class="card" style="width: 18rem;">
        <div class="card-body">
         <h5 class="card-title">${element.title}}</h5>
        <p class="card-text">${element.body}</p>
        <a href="#" class="card-link">Detalles</a>
        <a href="#" class="card-link" onClick = "getPost(event,${element.id})">Otra Cosa</a>
        </div>
        </div>`;

        contentData.appendChild(divX);
        });

    }

btnGetDatos.addEventListener("click", obtenerDatos);


//Debe de ir despues, no antes mandar a llamar
// obtenerDatos()
//js lenguaje sincrono, para eso sync y await, para que se espere y no se valla de largo


//CODIGO PARA CREAR UN POST 
const createPost = async() =>{
    //esto hace referencia a los input
    const inputTitle  = document.getElementById("inputTitle");
     const inputDescription  = document.getElementById("inputDescription");
     //sacamos los valoresd el los inputs
     const titleValue  = inputTitle.value
     const descriptionValue  = inputDescription.value

     const postData = {
        title: titleValue,
        body: descriptionValue,
        userId: 1
     }
        //awwait lo ocupo por que la funcion es asincrona
     const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
             method: 'POST',
            body: JSON.stringify(postData),
            headers: {
            'Content-type': 'application/json; charset=UTF-8',
             },
        });

    const data = await response.json();
    console.log("Respuesta del servidor");
    console.log(data);

}

formCreate.addEventListener("submit", (event) =>{
    event.preventDefault();
    console.log("Previniendo el recargar de la pagina");
    createPost();
});


const getPost = async (event,idPost) =>{
    //event.preventDefault();
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${idPost}`);
    const data = await response.json();
    console.log("Datos del post solicitado")
    console.log(data);
    //console.log("Obteniendo el post con id:" + idPost)
    const inputTitle = document.getElementById("inputTitle");
    const inputDescription = document.getElementById("inputDescription");

    inputTitle.value = data.title;
    inputDescription.value = data.body;
    btnCreate.textContent = "Actualizar";

}
obtenerDatos();