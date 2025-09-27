
import promptSync from 'prompt-sync';

const prompt = promptSync({ sigint: true });

// Enums para mejor tipado, en java script no existe enum 
export enum Dificultad {
    FACIL = 1,
    MEDIA = 2,
    DIFICIL = 3
}

export enum Estado {
    PENDIENTE = 1,
    EN_CURSO = 2,
    TERMINADA = 3
}

// Interface para definir la estructura de una tarea
export interface Tarea {
    nombre: string;
    descripcion: string;
    dificultad: Dificultad;
    estado: Estado;
    fechaCreacion: Date;
    fechaEdicion: Date;
    fechaVencimiento: string;
}

// Función para formatear la fecha en formato dd/mm/aaaa
export function formatoFecha(fechaCualquiera: Date): string { //recibe un objeto Date y devuelve un string, eso significan los dos puntos
    const año = fechaCualquiera.getFullYear();
    const mes = fechaCualquiera.getMonth() + 1; // Sumar 1 al mes para obtener un valor legible (enero es 1)
    const dia = fechaCualquiera.getDate();

    const fechaFinal = `${dia}/${mes}/${año}`;
    return fechaFinal;
}

// Función para agregar una tarea
export function agregarTarea(arrTareas: Tarea[], cantTareas: number): number {
    let entrada: string;
    let tempFecha: Date;

    // Primero declaramos y le asignamos los atributos al objeto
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
    if (entrada.length > 0) {
        nuevaTarea.descripcion = entrada;
    }
    
    entrada = prompt("Ingrese la dificultad de la nueva tarea [1] Fácil [2] Media [3] Dificil: ");
    entrada = control(entrada);
    if (entrada.length > 0) {
        nuevaTarea.dificultad = parseInt(entrada) as Dificultad;
    }

    entrada = prompt("Ingrese el estado de la nueva tarea [1] Pendiente [2] En curso [3] Terminada: ");
    entrada = control(entrada);
    if (entrada.length > 0) {
        nuevaTarea.estado = parseInt(entrada) as Estado;
    }

    tempFecha = new Date(prompt(`¿Cuando vence? (formato: aaaa/mm/dd): `));

    if (isNaN(tempFecha.getTime())) {
        console.log("Fecha invalida, se guardará como 'Sin Datos'");
    } else {
        nuevaTarea.fechaVencimiento = formatoFecha(tempFecha);
    }

    // Y ahora lo metemos en el arreglo
    arrTareas.push(nuevaTarea);
    cantTareas++;

    console.log("Tarea agregada con exito!");
    console.log("Presione enter para continuar");
    entrada = prompt("");
    return cantTareas;
}

// Función para ver detalle de una tarea
export function detalleTarea(arrTareas: Tarea[]): void {
    let entrada: string = prompt("Ingrese el número de tarea para ver en detalle o '0' para volver al menu: ");
    let opMenuesAdentro: number = parseInt(entrada);
    while (isNaN(opMenuesAdentro) || opMenuesAdentro < 0 || opMenuesAdentro > arrTareas.length) {
        entrada = prompt("Opción invalida, intentelo de nuevo: ");
        opMenuesAdentro = parseInt(entrada);
    }

    if (opMenuesAdentro !== 0) {
        console.log(`Título: ${arrTareas[opMenuesAdentro - 1].nombre}`);
        console.log(`Descripción: ${arrTareas[opMenuesAdentro - 1].descripcion}`);
        const estadoConTexto = mostrarEstado(arrTareas[opMenuesAdentro - 1].estado);
        console.log(`Estado: ${estadoConTexto}`);
        const dificultadConEmoji = mostrarDificultad(arrTareas[opMenuesAdentro - 1].dificultad);
        console.log(`Dificultad: ${dificultadConEmoji}`);
        console.log(`Fecha de creación: ${arrTareas[opMenuesAdentro - 1].fechaCreacion}`);
        console.log(`Fecha de vencimiento: ${arrTareas[opMenuesAdentro - 1].fechaVencimiento}`);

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

// Función para editar una tarea
export function editarTarea(indice: number, arrTareas: Tarea[]): void {
    let entrada: string;
    let tempFecha: Date;
    console.log('Ingrese un espacio para vaciar el campo (o ir al valor por default), enter para conservar el valor o una nueva entrada para modificarlo: ');
    entrada = prompt("Ingrese la nueva descripcion de la tarea: ");

    if (entrada === " ") {
        arrTareas[indice - 1].descripcion = "";
    } else if (entrada !== "") {
        arrTareas[indice - 1].descripcion = entrada;
    }

    entrada = prompt("Ingrese la nueva dificultad de la tarea [1] Fácil [2] Media [3] Dificil: ");
    if (entrada === " ") {
        arrTareas[indice - 1].dificultad = Dificultad.FACIL;
    } else if (entrada !== "") {
        entrada = control(entrada); // llamamos a la funcion control para validar la entrada
        arrTareas[indice - 1].dificultad = parseInt(entrada) as Dificultad;
    }

    entrada = prompt("Ingrese el nuevo estado de la tarea [1] Pendiente [2] En curso [3] Terminada: ");
    if (entrada === " ") {
        arrTareas[indice - 1].estado = Estado.PENDIENTE;
    } else if (entrada !== "") {
        entrada = control(entrada); // llamamos a la funcion control para validar la entrada
        arrTareas[indice - 1].estado = parseInt(entrada) as Estado;
    }

    tempFecha = new Date(prompt(`Ingrese nueva fecha de vencimiento: (formato: aaaa/mm/dd): `));
    if (entrada === " ") {
        arrTareas[indice - 1].fechaVencimiento = "Sin datos";
    } else if (isNaN(tempFecha.getTime())) {
        console.log("Fecha invalida, se guardará como 'Sin Datos'");
        arrTareas[indice - 1].fechaVencimiento = "Sin datos";
    } else {
        arrTareas[indice - 1].fechaVencimiento = formatoFecha(tempFecha);
    }

    arrTareas[indice - 1].fechaEdicion = new Date(); // actualizamos la fecha de edicion
    console.log("Tarea editada con exito!");
    console.log("Presione enter para continuar");
    entrada = prompt("");
}

// Función para ver las tareas segun estado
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
    } else { // si hay que cumplen, pedimos que ingrese el numero de tarea para ver detalle
        detalleTarea(arrTareas);
    }
}

// Función para buscar tareas por nombre -> indexOf= Retorna la posición de la primera aparición de e o -1 si no lo ha encontrado.
export function buscarConIndexOf(arrTareas: Tarea[], entrada: string): void {
     entrada = entrada.toLowerCase();
    for (let i = 0; i < arrTareas.length; i++) {
        if (arrTareas[i].nombre.toLowerCase().indexOf(entrada) !== -1) {
            console.log(`Tarea N° [${i + 1}]: ${arrTareas[i].nombre}`);
        }
    }
}

// Funcion para mostrar la dificultad con emojis
export function mostrarDificultad(dificultad: Dificultad): string {
    switch (dificultad) {
        case 1:
            return "😎🟡🟡"; // o 🌕🌑🌑//por si los emojis son confusos
        case 2:
            return "😐😐🟡"; // o 🌕🌕🌑
        case 3:
            return "😭😭😭"; // o 🌕🌕🌕
        default:
            return "???"; // si se cargó algo inválido (no deberia pasar)
    }
}

export function mostrarEstado(estado: Estado): string {
    switch (estado) {
        case 1:
            return "Pendiente";
        case 2:
            return "En curso";
        case 3:
            return "Terminada";
        default:
            return "???"; // si se cargó algo inválido (no deberia pasar)
    }
}

// funcion control para estados y dificultades
export function control(entrada: string): string {
    while (entrada !== "1" && entrada !== "2" && entrada !== "3" && entrada !== "") {
        console.log("Opción invalida, intentelo de nuevo");
        entrada = prompt("Ingrese la opción: ");
    }
    return entrada;
}
//poner tipo de dato a las variables