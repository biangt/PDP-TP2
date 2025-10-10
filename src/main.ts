import promptSync from 'prompt-sync';

// main.ts
import { Tarea, Estado } from './types.js';
// Importa la función de CREACIÓN del objeto
import { crearTareaConDatos, detalleTarea } from './gestionTareas.js'; 
// Importa las funciones de LISTADO/MANIPULACIÓN del arreglo
import { verTareaFiltro, buscarConIndexOf, agregarTareaALista } from './gestionListas.js'; 

const prompt = promptSync({ sigint: true });

// funcion principal
function main(): void {
    const arrTareas: Tarea[] = [];
    let cantTareas = 0;
    let opMenuPrincipal = -1;
    let entrada: string;
    let opMenuesAdentro: number;
    
    while (opMenuPrincipal !== 0) {
        console.clear();
        console.log(`
    ██████╗░██╗███████╗███╗░░██╗██╗░░░██╗███████╗███╗░░██╗██╗██████╗░░█████╗░  ░█████╗░██╗░░░░░
    ██╔══██╗██║██╔════╝████╗░██║██║░░░██║██╔════╝████╗░██║██║██╔══██╗██╔══██╗  ██╔══██╗██║░░░░░
    ██████╦╝██║█████╗░░██╔██╗██║╚██╗░██╔╝█████╗░░██╔██╗██║██║██║░░██║██║░░██║  ███████║██║░░░░░
    ██╔══██╗██║██╔══╝░░██║╚████║░╚████╔╝░██╔══╝░░██║╚████║██║██║░░██║██║░░██║  ██╔══██║██║░░░░░
    ██████╦╝██║███████╗██║░╚███║░░╚██╔╝░░███████╗██║░╚███║██║██████╔╝╚█████╔╝  ██║░░██║███████╗
    ╚═════╝░╚═╝╚══════╝╚═╝░░╚══╝░░░╚═╝░░░╚══════╝╚═╝░░╚══╝╚═╝╚═════╝░░╚════╝░  ╚═╝░░╚═╝╚══════╝
    
    ███╗░░░███╗███████╗███╗░░██╗██╗░░░██╗  ██████╗░███████╗  ████████╗░█████╗░██████╗░███████╗░█████╗░░██████╗██╗
    ████╗░████║██╔════╝████╗░██║██║░░░██║  ██╔══██╗██╔════╝  ╚══██╔══╝██╔══██╗██╔══██╗██╔════╝██╔══██╗██╔════╝██║
    ██╔████╔██║█████╗░░██╔██╗██║██║░░░██║  ██║░░██║█████╗░░  ░░░██║░░░███████║██████╔╝█████╗░░███████║╚█████╗░██║
    ██║╚██╔╝██║██╔══╝░░██║╚████║██║░░░██║  ██║░░██║██╔══╝░░  ░░░██║░░░██╔══██║██╔══██╗██╔══╝░░██╔══██║░╚═══██╗╚═╝
    ██║░╚═╝░██║███████╗██║░╚███║╚██████╔╝  ██████╔╝███████╗  ░░░██║░░░██║░░██║██║░░██║███████╗██║░░██║██████╔╝██╗
    ╚═╝░░░░░╚═╝╚══════╝╚═╝░░╚══╝░╚═════╝░  ╚═════╝░╚══════╝  ░░░╚═╝░░░╚═╝░░╚═╝╚═╝░░╚═╝╚══════╝╚═╝░░╚═╝╚═════╝░╚═╝ `);
        console.log(`   
            ╔═══════════════════════════════════╗
            ║     [1] Ver mis tareas            ║
            ║     [2] Buscar mis tareas         ║
            ║     [3] Agregar una tarea         ║
            ║     [0] Salir                     ║
            ╚═══════════════════════════════════╝ `);

        entrada = prompt("Ingrese la opción: ");
        opMenuPrincipal = parseInt(entrada);

        switch (opMenuPrincipal) {
            case 1:
                console.clear();
                if (cantTareas > 0) {
                    console.log(`¿Que tareas deseas ver?

                        ╔═══════════════════════════════════╗
                        ║      [1] Todas                    ║
                        ║      [2] Pendientes               ║
                        ║      [3] En curso                 ║
                        ║      [4] Terminadas               ║
                        ║      [0] Salir                    ║
                        ╚═══════════════════════════════════╝ `);
                    entrada = prompt("Indique la opción: ");
                    opMenuesAdentro = parseInt(entrada);

                    switch (opMenuesAdentro) {
                        case 1:
                            for (let i = 0; i < cantTareas; i++) {
                                console.log(`Tarea N° [${i + 1}]: ${arrTareas[i].nombre}`);
                            }
                            detalleTarea(arrTareas); 
                            break;
                        case 2:
                            verTareaFiltro(arrTareas, cantTareas, Estado.PENDIENTE);
                            break;
                        case 3:
                            verTareaFiltro(arrTareas, cantTareas, Estado.EN_CURSO);
                            break;
                        case 4:
                            verTareaFiltro(arrTareas, cantTareas, Estado.TERMINADA);
                            break;
                        case 0: break;
                        default:
                            console.log(`-OPCIÓN NO VALIDA-`);
                            console.log("Presione enter para continuar");
                            entrada = prompt("");
                            break;
                    }
                } else {
                    console.log("No hay tareas cargadas");
                    console.log("Presione enter para continuar");
                    entrada = prompt("");
                }
                break;
            case 2:
                console.clear();
                if (cantTareas > 0) {
                    entrada = prompt("Ingrese el título de la tarea a buscar: ");
                    while (entrada.length < 1) {
                        console.log("Titulo invalido o vacio, intentelo de nuevo");
                        entrada = prompt("Ingrese el titulo de la tarea (al menos 1 caracter):");
                    }
                    buscarConIndexOf(arrTareas, entrada);
                    console.log("Presione enter para continuar");
                    entrada = prompt("");
                } else {
                    console.log("No hay tareas cargadas");
                    console.log("Presione enter para continuar");
                    entrada = prompt("");
                }
                break;
            case 3:
                console.clear();
                // PASO 1: Llenar el objeto (gestionTareas)
                const tareaParaAgregar: Tarea = crearTareaConDatos(); 
                
                // PASO 2: Pushear a la lista (gestionListas)
                cantTareas = agregarTareaALista(arrTareas, cantTareas, tareaParaAgregar);
                break;
            case 0:
                console.log("Hasta la proxima!");
                break;
            default:
                console.log("Opcion inválida, intente de nuevo");
                break;
        }
    }
}

main();