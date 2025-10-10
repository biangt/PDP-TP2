// @ts-ignore
const prompt = require("prompt-sync")({ sigint: true });

// gestionTareas.ts
import { Tarea, Dificultad, Estado } from './types.js';
import { formatoFecha, control, mostrarDificultad, mostrarEstado } from './utils.js';

// ************************************************************
// CREACIÓN (Responsabilidad: Llenar el objeto)
// ************************************************************

/**
 * Recopila los datos del usuario para crear y llenar un nuevo objeto Tarea.
 * @returns {Tarea} El objeto Tarea completo listo para ser agregado a la lista.
 */
export function crearTareaConDatos(): Tarea {
    let entrada: string;
    let tempFecha: Date;

    const nuevaTarea: Tarea = {
        nombre: "",
        descripcion: "Sin descripcion",
        dificultad: Dificultad.FACIL,
        estado: Estado.PENDIENTE,
        fechaCreacion: new Date(),
        fechaEdicion: new Date(),
        fechaVencimiento: "Sin datos"
    };

    entrada = prompt("Ingrese el título de la tarea (Al menos 4 caracteres):");
    while (entrada.length < 4) {
        console.log("Titulo invalido o vacio, intentelo de nuevo");
        entrada = prompt("Ingrese el titulo de la tarea (al menos 4 caracteres):");
    }
    nuevaTarea.nombre = entrada;
    
    entrada = prompt("Ingrese la descripcion de la tarea:");
    if (entrada.length > 0) { nuevaTarea.descripcion = entrada; }
    
    entrada = prompt("Ingrese la dificultad de la nueva tarea [1] Fácil [2] Media [3] Dificil: ");
    entrada = control(entrada);
    if (entrada.length > 0) { nuevaTarea.dificultad = parseInt(entrada) as Dificultad; }

    entrada = prompt("Ingrese el estado de la nueva tarea [1] Pendiente [2] En curso [3] Terminada: ");
    entrada = control(entrada);
    if (entrada.length > 0) { nuevaTarea.estado = parseInt(entrada) as Estado; }

    tempFecha = new Date(prompt(`¿Cuando vence? (formato: aaaa/mm/dd): `));
    if (isNaN(tempFecha.getTime())) {
        console.log("Fecha invalida, se guardará como 'Sin Datos'");
    } else {
        nuevaTarea.fechaVencimiento = formatoFecha(tempFecha);
    }
    
    return nuevaTarea; 
}

// ************************************************************
// DETALLE Y EDICIÓN (Responsabilidad: Mostrar/Modificar objeto)
// ************************************************************

export function editarTarea(indice: number, arrTareas: Tarea[]): void {
    let entrada: string;
    let tempFecha: Date;
    // ... [Lógica de editarTarea, que usa los helpers de utils]
    console.log('Ingrese un espacio para vaciar el campo (o ir al valor por default), enter para conservar el valor o una nueva entrada para modificarlo: ');
    entrada = prompt("Ingrese la nueva descripcion de la tarea: ");

    if (entrada === " ") { arrTareas[indice - 1].descripcion = ""; } 
    else if (entrada !== "") { arrTareas[indice - 1].descripcion = entrada; }

    entrada = prompt("Ingrese la nueva dificultad de la tarea [1] Fácil [2] Media [3] Dificil: ");
    if (entrada === " ") { arrTareas[indice - 1].dificultad = Dificultad.FACIL; } 
    else if (entrada !== "") { 
        entrada = control(entrada);
        arrTareas[indice - 1].dificultad = parseInt(entrada) as Dificultad;
    }

    entrada = prompt("Ingrese el nuevo estado de la tarea [1] Pendiente [2] En curso [3] Terminada: ");
    if (entrada === " ") { arrTareas[indice - 1].estado = Estado.PENDIENTE; } 
    else if (entrada !== "") { 
        entrada = control(entrada);
        arrTareas[indice - 1].estado = parseInt(entrada) as Estado;
    }

    tempFecha = new Date(prompt(`Ingrese nueva fecha de vencimiento: (formato: aaaa/mm/dd): `));
    if (entrada === " ") { arrTareas[indice - 1].fechaVencimiento = "Sin datos"; } 
    else if (isNaN(tempFecha.getTime())) { 
        console.log("Fecha invalida, se guardará como 'Sin Datos'");
        arrTareas[indice - 1].fechaVencimiento = "Sin datos";
    } else { 
        arrTareas[indice - 1].fechaVencimiento = formatoFecha(tempFecha); 
    }

    arrTareas[indice - 1].fechaEdicion = new Date();
    console.log("Tarea editada con exito!");
    console.log("Presione enter para continuar");
    prompt("");
}

export function detalleTarea(arrTareas: Tarea[]): void {
    let entrada: string = prompt("Ingrese el número de tarea para ver en detalle o '0' para volver al menu: ");
    let opMenuesAdentro: number = parseInt(entrada);
    while (isNaN(opMenuesAdentro) || opMenuesAdentro < 0 || opMenuesAdentro > arrTareas.length) {
        entrada = prompt("Opción invalida, intentelo de nuevo: ");
        opMenuesAdentro = parseInt(entrada);
    }

    if (opMenuesAdentro !== 0) {
        const tarea = arrTareas[opMenuesAdentro - 1];
        console.log(`Título: ${tarea.nombre}`);
        console.log(`Descripción: ${tarea.descripcion}`);
        const estadoConTexto = mostrarEstado(tarea.estado);
        console.log(`Estado: ${estadoConTexto}`);
        const dificultadConEmoji = mostrarDificultad(tarea.dificultad);
        console.log(`Dificultad: ${dificultadConEmoji}`);
        console.log(`Fecha de creación: ${formatoFecha(tarea.fechaCreacion)}`);
        console.log(`Fecha de vencimiento: ${tarea.fechaVencimiento}`);

        entrada = prompt("Presione enter para continuar o E para editar la tarea: ");

        while (entrada !== "e" && entrada !== "E" && entrada !== "") {
            console.log("Opción invalida, intentelo de nuevo");
            entrada = prompt("Ingrese la opción: ");
        }

        if (entrada === "e" || entrada === "E") {
            editarTarea(opMenuesAdentro, arrTareas);
        } else {
            console.log("Volviendo al menu...");
        }
    } else {
        console.log("Volviendo al menu...");
    }
}