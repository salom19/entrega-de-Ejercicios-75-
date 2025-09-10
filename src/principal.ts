/*CAMBIO DE BILLETES 
La casa de moneda abre con cierta cantidad de cada billete para cambio (1: $10, 2: $20, 
3: $50), y llegan los clientes buscando sencillo; ejemplo: traen uno de $100 y se llevan 1 de 
$50, 2 de $20 y 1 de $10. Se conoce por la casa la cantidad inicial de los billetes para cambio, y 
por cada cliente el billete a cambiar (i. $100, ii. $50, iii. $20) y la cantidad correcta de cada 
billete que desea para el cambio que recibirá. Se desea conocer por cada cliente: a) la cantidad 
de billetes que se lleva, y por un día de servicios en la casa: b) el monto total cambiado, c) la 
cantidad que le queda de cada tipo de billete para cambio, incluyendo los de $100. 
La casa informa que, por ejemplo, el día anterior se comenzó con 20 billetes de $10, 10 de 
$20 y 6 de $50, y se procesaron los siguientes registros: (nombre, billete, cambioDe50, 
Pág. 5 
______________________________________________________ 
UCLA - DCyT - Coordinación del Eje de Programación 
GUÍA DE EJERCICIOS DE PROGRAMACIÓN I (3154) Y PROGRAMACIÓN (C4) - CORTE 1 
cambioDe20, cambioDe10) (Luis, 100, 2, 0, 0) (Ana, 50, 0, 2, 1) (José, 100, 0, 4, 2) 
(Carmen, 20, 0, 0, 2) (Eva, 50, 0, 1, 3), según lo cual la salida requerida presenta el siguiente 
formato: 
Luis se lleva 2 billetes 
Ana se lleva 3 billetes 
José se lleva 6 billetes 
Carmen se lleva 2 billetes 
Eva se lleva 4 billetes 
Se cambiaron $320 
Quedaron 2 billetes de $100 
Quedaron 4 billetes de $50 
Quedaron 3 billetes de $20 
Quedaron 12 billetes de $10  */

import cliente from "./cliente.js";
import casa from "./casa.js";

let c1: cliente = new cliente("Luis", 100, 2, 0, 0),
    c2: cliente = new cliente("Ana", 50, 0, 2, 1),
    c3: cliente = new cliente("José", 100, 0, 4, 2),
    c4: cliente = new cliente("Carmen", 20, 0, 0, 2),
    c5: cliente = new cliente("Eva", 50, 0, 1, 3),

    c: casa = new casa(6, 10, 20);

    c.procesarCliente(c1);
    c.procesarCliente(c2);
    c.procesarCliente(c3);
    c.procesarCliente(c4);
    c.procesarCliente(c5);

    let salida: HTMLElement | null = document.getElementById("salida");

    if (salida) {
        salida.innerHTML += `<p>${c1.nombre} se lleva ${c1.llevan()} billetes</p>`;
        salida.innerHTML += `<p>${c2.nombre} se lleva ${c2.llevan()} billetes</p>`;
        salida.innerHTML += `<p>${c3.nombre} se lleva ${c3.llevan()} billetes</p>`;
        salida.innerHTML += `<p>${c4.nombre} se lleva ${c4.llevan()} billetes</p>`;
        salida.innerHTML += `<p>${c5.nombre} se lleva ${c5.llevan()} billetes</p>`;
        salida.innerHTML += `<p>Se cambiaron $${c.cambio()}</p>`;
        salida.innerHTML += `<p>Quedaron ${c.b100()} billetes de $100</p>`;
        salida.innerHTML += `<p>Quedaron ${c.b50()} billetes de $50</p>`;
        salida.innerHTML += `<p>Quedaron ${c.b20()} billetes de $20</p>`;
        salida.innerHTML += `<p>Quedaron ${c.b10()} billetes de $10</p>`;
    } else {
        console.log("No se encontro el elemento ID 'salida'");
    }