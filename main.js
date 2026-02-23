let productos = [
    { id: 1, nombre: "Kit Limpieza profunda", precio: 1500 },
    { id: 2, nombre: "Kit Amor propio", precio: 2000 },
    { id: 3, nombre: "Kit Sanación", precio: 1250 },
    { id: 4, nombre: "Pack velas de miel", precio: 650 }
];

let carrito = [];
let seguir = true;

function mostrarProductos() {
    let mensaje = "Productos\n";

    for (let i = 0; i < productos.length; i++) {
        mensaje += productos[i].id + ". " + productos[i].nombre + " - $" + productos[i].precio + "\n";
    }

    mensaje += "\n0. Salir\n";

    return parseInt(prompt(mensaje));
}

function calcularTotal() {
    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio;
    }

    return total;
}

while (seguir) {

    let idElegido = mostrarProductos();

    if (idElegido === 0) {
        console.log("Saliendo de la tienda");
        seguir = false;
        break;
    }

    let encontrado = false;

    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id === idElegido) {
            carrito.push(productos[i]);
            console.log("Agregado: " + productos[i].nombre);
            encontrado = true;
        }
    }

    if (!encontrado) {
        console.log("Producto no valido");
        continue;
    }

    let decision = prompt(
        "Que desea hacer?\n" +
        "1. Seguir comprando\n" +
        "2. Ver total\n" +
        "3. Pagar\n" +
        "4. Cancelar compra"
    );

    if (decision === "1") {
        continue;
    }

    if (decision === "2") {
        let total = calcularTotal();

        let decisionTotal = prompt(
            "Total actual: $" + total + "\n\n" +
            "1. Pagar\n" +
            "2. Seguir comprando\n" +
            "3. Cancelar compra"
        );

        if (decisionTotal === "1") {
            console.log("Total a pagar: $" + total);
            console.log("Gracias por su compra");
            seguir = false;
        }

        if (decisionTotal === "2") {
            continue;
        }

        if (decisionTotal === "3") {
            carrito = [];
            console.log("Compra cancelada");
            seguir = false;
        }

        continue;
    }

    if (decision === "3") {
        let total = calcularTotal();
        console.log("Total a pagar: $" + total);
        console.log("Gracias por su compra");
        seguir = false;
    }

    if (decision === "4") {
        carrito = [];
        console.log("Compra cancelada");
        seguir = false;
    }
}