/* Declaracion De variables Iniciales*/
let nombreAlumno
let apellidoAlumno
let respuesta

let carga = true
let contador = 0
let nota = 0
let sumaNotas = 0

const materia = "INGLES"

/* Solicitud De Nombre*/
nombreAlumno = prompt("Ingresar nombre del Alumno")
apellidoAlumno = prompt("Ingresar apellido del Alumno")
const nombreCompleto = nombreAlumno + " " + apellidoAlumno;

/* Informe De Accion*/
alert("Realizaremos La carga de notas de " + materia + " Para el Alumno\n\n " + nombreCompleto)

while(carga == true){
    /* Peticion De Notas*/
    nota = Number(prompt("Ingrese las notas una por una a continuacion"))
    sumaNotas = nota + sumaNotas
    contador ++

    respuesta = true
    while(respuesta == true){
        respuesta = prompt("Desea contionuar con la Carga\nEscribe SI/NO para seguir")
        respuesta = respuesta.toLowerCase()

        if (respuesta == "si"){
            /* Condicion Para Continuar*/
            alert("Coninuamos con la siguiente nota")
            respuesta = false
        }else if (respuesta == "no"){
            /* Condicion De Saida*/
            alert("Terminamos con la carga de notas")
            respuesta = false
            carga = false
        }else{
            /* Condicion De Error*/
            alert("Opcion Invalida")
            respuesta = true
        }
    }
}

/* Calculo Del Promedio*/
let promedio = sumaNotas / contador

/* Informar Resultado*/
alert("El promedio del Alumno " + nombreCompleto + "\nEs de: "+ promedio + " para "+ materia)
