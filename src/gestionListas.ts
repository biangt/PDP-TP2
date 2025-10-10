// @ts-ignore
const prompt = require("prompt-sync")({ sigint: true });

// gestionListas.ts
import { Tarea, Estado } from './types.js';
// Importa la función del módulo gestionTareas para el proceso de detalle
import { detalleTarea } from './gestionTareas.js'; 

/**
 * Agrega una tarea finalizada al arreglo de tareas y actualiza el contador.
 * (Responsabilidad: Manipular el arreglo)
 * @param {Tarea[]} arrTareas - El arreglo de tareas.
 * @param {number} cantTareas - El contador actual de tareas.
 * @param {Tarea} tareaFinalizada - El objeto Tarea completado.
 * @returns {number} El nuevo contador de tareas.
 */
export function agregarTareaALista(arrTareas: Tarea[], cantTareas: number, tareaFinalizada: Tarea): number {
    
    arrTareas.push(tareaFinalizada);
    cantTareas++;

    console.log("Tarea agregada con exito!");
    console.log("Presione enter para continuar");
    prompt("");
    
    return cantTareas;
}

export function verTareaFiltro(arrTareas: Tarea[], cantTareas: number, estadoBuscado: Estado): void {
    let bandera = false;
    for (let i = 0; i < cantTareas; i++) {
        if (arrTareas[i].estado === estadoBuscado) {
            console.log(`Tarea N° [${i + 1}]: ${arrTareas[i].nombre}`);
            bandera = true;
        }
    }
    if (bandera === false) {
        console.log("No hay tareas con ese estado");
        console.log("Presione enter para continuar");
        const entrada = prompt("");
    } else { 
        // Llama a la función del módulo gestionTareas
        detalleTarea(arrTareas);
    }
}

export function buscarConIndexOf(arrTareas: Tarea[], entrada: string): void {
    entrada = entrada.toLowerCase();
    for (let i = 0; i < arrTareas.length; i++) {
        if (arrTareas[i].nombre.toLowerCase().indexOf(entrada) !== -1) {
            console.log(`Tarea N° [${i + 1}]: ${arrTareas[i].nombre}`);
        }
    }
}