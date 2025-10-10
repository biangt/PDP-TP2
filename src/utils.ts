// @ts-ignore
const prompt = require("prompt-sync")({ sigint: true });

// utils.ts
import { Dificultad, Estado } from './types.js';

export function formatoFecha(fechaCualquiera: Date): string {
    const año: number = fechaCualquiera.getFullYear();
    const mes: number = fechaCualquiera.getMonth() + 1;
    const dia: number = fechaCualquiera.getDate();
    return `${dia}/${mes}/${año}`;
}

export function mostrarDificultad(dificultad: Dificultad): string {
    switch (dificultad) {
        case Dificultad.FACIL: return "😎🟡🟡";
        case Dificultad.MEDIA: return "😐😐🟡";
        case Dificultad.DIFICIL: return "😭😭😭";
        default: return "???";
    }
}

export function mostrarEstado(estado: Estado): string {
    switch (estado) {
        case Estado.PENDIENTE: return "Pendiente";
        case Estado.EN_CURSO: return "En curso";
        case Estado.TERMINADA: return "Terminada";
        default: return "???";
    }
}

export function control(entrada: string): string {
    while (entrada !== "1" && entrada !== "2" && entrada !== "3" && entrada !== "") {
        console.log("Opción inválida, inténtelo de nuevo");
        entrada = prompt("Ingrese la opción: ");
    }
    return entrada;
}