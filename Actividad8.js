const notas = [8, 6, 4, 9, 7];

let suma = 0;

for (let i = 0; i < notas.length; i++) {
  suma += notas[i];
}

const promedio = suma / notas.length;

console.log(`Notas: ${notas}`);
console.log(`Promedio: ${promedio}`);
console.log(`Estado: ${promedio >= 6 ? "Aprobado" : "Desaprobado"}`);
