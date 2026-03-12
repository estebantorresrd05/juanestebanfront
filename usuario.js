

const usuario_correcto = "admin";
const password_correcto = "1234";

let intentos = 0;
const  max_intentos = 3;

while (intentos < max_intentos) {

    let usuario = prompt("ingrese su usuario: ");
    let password = prompt("ingrese su contraseña: ")

    intentos++;

    if (usuario === usuario_correcto && password === password_correcto) {
        console.log("Bienvenido al sistema");
        break;
    }
    else {
        if (intentos < max_intentos) {
            console.log("datos incorrectos. intento " + intentos + "de 3");
            
        }

        else {
            console.log("usuario bloqueado. ah superdo el limete de intentos");
        }
    }
}


