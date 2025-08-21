function converterParaFormatoCSV(notas) {
  return notas.join(";")
}

console.log(converterParaFormatoCSV([10, 15, 13, 19])) 
console.log(converterParaFormatoCSV([7, 13, 20, 15])) 

// ------------------------------------------------------

function juntarComEComercial(notas) {
  return notas.join(" & ")
}

console.log(juntarComEComercial([10, 15, 13, 19])) // "10 & 15 & 13 & 19"
console.log(juntarComEComercial([7, 13, 20, 15])) // "7 & 13 & 20 & 15"

// ------------------------------------------------------

function exportarCSV(notas) {
  return notas.join(", ")
}

console.log(exportarCSV([10, 15, 13, 19])) // "10, 15, 13, 19"
console.log(exportarCSV([7, 13, 20, 15])) // "7, 13, 20, 15"

// ------------------------------------------------------

function adicionarNota(notas, nota) {
  notas.push(nota)
  return notas
}

function obterNumeroDeTestes(notas) {
  return notas.length
}

function obterPrimeiraNota(notas) {
  return notas[0]
}

function obterUltimaNota(notas) {
  return notas[notas.length - 1]
}

function aProvaEhMuitoFacil(notas) {
  let existe = notas.includes(20)
  if (existe) {
    return true
  }
  return false
}

function aNotaExiste(notas, nota) {
  let existe = notas.includes(nota)
  if (existe) {
    return true
  }
  return false
}

function exportarCSV(notas) {
  return notas.join(", ")
}

// ------------------------------------------------------

let numeros = [10, 30, 20, 40, 30]

numeros.forEach(function(numero) {
  console.log(numero)
})

// ------------------------------------------------------

let temperaturas = [-5, 12, 15, 18, 13]

temperaturas.forEach(function(temperatura) {
  console.log(temperatura)
})

// ------------------------------------------------------

let notas1 = [10, 18, 14, 15]

notas1.forEach(function(nota){
  console.log(nota)
})

// ------------------------------------------------------

let ids = [1042, 1401, 1269, 2051, 1256, 1560]

ids.forEach(function(id) {
  console.log(id)
})

// ------------------------------------------------------

let notas = [10, 18, 14, 15]

let soma = 0
console.log(soma)

soma = soma + notas[0]
console.log(soma)
soma = soma + notas[1]
console.log(soma)
soma = soma + notas[2]
console.log(soma)
soma = soma + notas[3]
console.log("A soma final é: " + soma)

// ------------------------------------------------------

let notas3 = [10, 18, 14, 15]

let soma2 = 0;
notas3.forEach(function(nota) {
  soma2 += nota;
})
console.log(soma2)

// ------------------------------------------------------

let numeros2 = [10, 30, 20, 40, 30]

let soma3 = 0
numeros.forEach(function(numero) {
  soma3 += numero
})

console.log(soma3)

// ------------------------------------------------------

let temperaturas2 = [-5, 12, 15, 18, 13]

let total = 0
temperaturas2.forEach(function(temperatura) {
  total += temperatura
})

console.log(total)

// ------------------------------------------------------

function calcularTotal(numeross) {
  let s = 0
  numeross.forEach(function(num) {
    s += num
  })
  return s 
}

console.log(calcularTotal([10, 20, 10])) // deveria ser 40
console.log(calcularTotal([5, 7, 3, 9])) // deveria ser 24
console.log(calcularTotal([])) // deveria ser 0

// ------------------------------------------------------

function obterSomaDeTodasAsNotas(notass) {
  let s2 = 0
  notass.forEach(function(nota) {
    s2 += nota
  })
  return s2
}


function obterMediaDeTodasAsNotas(notas) {
  return (obterSomaDeTodasAsNotas(notas) / notas.length) 
}

// ------------------------------------------------------

function somaNotasIguaisOuAcimaDe6(notas) {
  let somaa = 0
  
  notas.forEach(function(nota) {
    if (nota >= 6) {
      somaa += nota
    }
  })
  return somaa
}

// Não modifique as linhas abaixo
somaNotasIguaisOuAcimaDe6([10, 5, 18, 3, 14, 19, 9]) // deveria retornar 70
somaNotasIguaisOuAcimaDe6([18, 4, 9, 20, 8]) // deveria retornar 55

// ------------------------------------------------------

function somaDeTemperaturasNaoCongelantes(temperaturas) {
  let somaa2 = 0
  temperaturas.forEach(function(temp) {
    if (temp > 0) {
      somaa2 += temp
    }
  })
  return somaa2
} 

somaDeTemperaturasNaoCongelantes([-13, 5, -8, -3, 0, 3, 5]) // deveria retornar 13
somaDeTemperaturasNaoCongelantes([12, -4, 9, -20, 8]) // deveria retornar 29

