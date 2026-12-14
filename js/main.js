/* Declaracion De variables Iniciales*/
let nombreAlumno
let apellidoAlumno
let respuesta

let carga=0
let contador=0
let nota=0
let aux=0

const materia = "INGLES"

/* Solicitud De Nombre*/
nombreAlumno= prompt("Ingresar nombre del Alumno")
apellidoAlumno= prompt("Ingresar apellido del Alumno")
const nombreCompleto = nombreAlumno + " " + apellidoAlumno;

/* Informe De Accion*/
alert("Realizaremos La carga de notas de " + materia + " Para el Alumno\n\n "+ nombreCompleto)

while(carga==0){
    /* Peticion De Notas*/
    nota = Number(prompt("Ingrese las notas una por una a continuacion"))
    aux = nota+aux
    contador ++

    respuesta="continuar"
    while(respuesta =="continuar"){
        respuesta = prompt("Desea contionuar con la Carga\nEscribe SI/NO para seguir")

        if (respuesta=="SI" || respuesta=="si"){
            /* Condicion Para Continuar*/
            alert("Coninuamos con la siguiente nota")
            respuesta="fin"
        }else if (respuesta=="NO" || respuesta =="no"){
            /* Condicion De Saida*/
            alert("Terminamos con la carga de notas")
            respuesta="fin"
            carga=1
            nota =aux
        }else{
            /* Condicion De Error*/
            alert("Opcion Invalida")
            respuesta="continuar"
        }
    }
}

/* Calculo Del Promedio*/
let promedio = nota/contador

/* Informar Resultado*/
alert("El promedio del Alumno " + nombreCompleto + "\nEs de: "+ promedio + " para "+ materia)