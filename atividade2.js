 function atividade1(){ 
   let A = prompt('Digite A: ')
   let B = prompt('Digite B: ')
   let C = prompt('Digite C: ')

   if (A + B < C) {
    alert("A soma de A + B é menor que C");
   } else {
    alert("A soma de A + B é maior que C");
   }
}

function atividade2(){ 
    let numero = prompt('Digite um número: ')

    if (numero % 2 == 0) {
        alert('O número é par')
    } else {
        alert('O número é ímpar')
    }
}

function atividade3(){
    let inteiroa = prompt('Digite A: ')
    let inteirob = prompt('Digite B: ')
    let inteiroc 

    if (inteiroa == inteirob) {
        inteiroc = parseFloat(inteiroa) + parseFloat(inteirob)
    } else {
        inteiroc = inteiroa * inteirob
    }
alert('O valor de C é: ' +inteiroc);
}

function atividade4(){
    let numeroo = prompt('Digite um número: ')

    if (numeroo > 0) {
        alert('o dobro de ' +numeroo+ ' é igual à: '+ (numeroo * 2))
    } else {
        alert('o triplo de ' +numeroo+ ' é igual à: ' + (numeroo * 3));
    }
}