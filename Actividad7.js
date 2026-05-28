const estudiante = {
  nombre: "Matias",
  apellido: "Barrios",
  nota: 7
};

console.log(`Estudiante: ${estudiante.nombre} ${estudiante.apellido}`);
console.log(`Nota: ${estudiante.nota}`);
console.log(`Estado: ${estudiante.nota >= 6 ? "Aprobado " : "Desaprobado"}`);