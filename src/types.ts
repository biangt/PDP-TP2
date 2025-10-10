// types.ts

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

export interface Tarea {
    nombre: string;
    descripcion: string;
    dificultad: Dificultad;
    estado: Estado;
    fechaCreacion: Date;
    fechaEdicion: Date;
    fechaVencimiento: string;
}