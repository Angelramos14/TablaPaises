//JSON local
let paises = [
{
nombre : "España", 
continente: "Europa", 
capital: "Madrid", 
extension: "505,990", 
},
{
nombre : "Italia", 
continente: "Europa", 
capital: "Roma", 
extension: "301,340", 
},
{
nombre : "Francia",
continente: "Europa", 
capital: "París",
extension: "551,695", 

},
{
nombre : "Japon",
 continente: "Asia",
 capital: "Tokio",
 extension: "377,975",
 },
{
nombre : "Brasil",
 continente: "América del Sur",
 capital: "Brasilia",
 extension: "8,515,767",
}];

//Llamamos al TBODY para imprimir los datos en la tabla
const tablaPaises = document.getElementById("tablaPaises");

//Llamamos a los elementos del formulario
txtNombre = document.getElementById("txtNombre");
txtContinente = document.getElementById("txtContinente");
txtCapital = document.getElementById("txtCapital");
txtExtension = document.getElementById("txtExtension");

const btnAgregar = document.getElementById("btnAgregar");

//Funcion para mostrar a los paises en la tabla
function mostrarPaises(){
        tablaPaises.innerHTML= "";


    //Vamos a crear una fila en la tabla por cada pais en el JSON
    paises.forEach( (pais)=>{
        tablaPaises.innerHTML += `
         <tr>
            <td>${pais.nombre}</td>
            <td>${pais.continente}</td>
            <td>${pais.capital}</td>
            <td>${pais.extension} km</td>
         </tr>
     `
    } 
    );
}
//En este codigo hemos definido a cada pais como objeto
//Funcion para agregar a los paises
function agregarPais(){
    const pais ={
        nombre: txtNombre.value,
        continente: txtContinente.value,
        capital: txtCapital.value,
        extension: txtExtension.value,
    }
    //Agregar el pais al arreglo
    paises.push(pais);
    //Refrescar/Recargar la lista
    mostrarPaises(); 
    //Limpiar campos
    txtNombre.value = "";       
    txtContinente.value ="";
    txtExtension.value ="";
    txtCapital.value ="";
}

//Llamar a la funcion
mostrarPaises();

//Enlazar el boton con la función agregarPais
btnAgregar.addEventListener("click",agregarPais);