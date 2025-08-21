function obterNumeroTotalDeNotas(notas) {
  return notas.length;
}

function obterPrimeiraNota(notas) {
  return notas[0];
}

function obterUltimaNota(notas) {
  return notas[notas.length - 1];
}

// ------------------------------------------------------

function adicionarNovaNota(notas) {
  notas.push(18);
  return notas; 
}

// ------------------------------------------------------

function adicionarNovaTemperatura(temperaturas) {
  temperaturas.push(-6)
  return temperaturas

}

// ------------------------------------------------------

function adicionarNota(notas, nota) {
  notas.push(nota)
  return notas;
}

function obterTotalDeNotas(notas) {
  return notas.length;
}

function obterPrimeiraNota(notas) {
  return notas[0]
}


function obterUltimaNota(notas) {
  return notas[notas.length - 1]
}

// ------------------------------------------------------

function oTesteEhMuitoFacil(notas) {
  let existe = notas.includes(20)
  if (existe) {
    return true
  }
  return false
}

console.log(oTesteEhMuitoFacil([10, 15, 13, 19])) 
console.log(oTesteEhMuitoFacil([7, 13, 20, 15])) 

// ------------------------------------------------------
