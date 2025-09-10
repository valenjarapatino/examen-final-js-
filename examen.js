

//punto 1

let numeros = 1;

while (1 <=10 ) {

    console.log(numeros);
    numeros++;
    
}


//punto 2

let numerosusuarios = Number(prompt("Ingrese cualquier numero "));

for (let i = 0; i < numerosusuarios; i++) {
    console.log(numerosusuarios);
}


//punto 3

let veinteauno = 20;

while (veinteauno <= 1) {

    console.log(veinteauno);
    veinteauno--;
}

//punto 4

let contando = 1;
let numer;
while(true){
    numer = prompt("Ingrese cualquier numero");
    if (numer.toLowerCase() === "fin"){
        break;
    }

    contando++;
    console.log(contando);
}

//punto 5

let numeroMayor = 0;
let numeroMenor = 0;

for (let i = 1; i < 10; i++) {

    let num = Number(prompt("Ingrese cualquier numero (" + i + "/10)"));

    if (num >= 6) {

    numeroMayor++;
    }else {
        numeroMenor++;
        
        }
        }

        console.log( "numeros mayores o iguales a 6" + numeroMayor);
         console.log( "numeros menores a 6" + numeroMenor);
    