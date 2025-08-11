//ejercicio 1)Imprime los números del 1 al 10
for (let i = 1; i <= 10; i++) {
    console.log(i)
};

//2)Imprime los números pares del 2 al 20

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

//2)Imprime los números pares del 1 al 19
for (let i = 1; i <= 19; i += 1) {
    console.log(i);
}
//4)Imprime los números del 10 al 1 en orden inverso

for (let i = 10; i >= 1; i--) {
    console.log(i)
};

//5)Imprime los números del 1 al 10, pero se detiene al llegar al 5

for (let i = 1; i <= 10; i++) {
    console.log(i);
    if (i == 5) {
        break;
    }
};

//6)Imprime los números del 1 al 10, pero salta el 5

for (let i = 1; i <= 10; i++) {
    if (i !== 5) {
        console.log(i);
    }
}

//7)Crea una función llamada decirNombre(nombre) y nos ejecute una alerta “Hola “ + nombre

function decirNombre(nombre) {
    alert ("hola" + nombre);
}

decirNombre ("Daniela")

//8)Crea una función llamada saludar(nombre) y nos devuelva un  string  “Hola “ + nombre y luego invoca la función dentro de una alerta
