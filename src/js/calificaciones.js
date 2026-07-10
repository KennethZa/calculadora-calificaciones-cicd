function calcularPromedio(notas) {
  if (!notas || notas.length === 0) return 0;
  const suma = notas.reduce((acc, nota) => acc + nota, 0);
  return Number((suma / notas.length).toFixed(2));
}

function clasificarPromedio(promedio) {
  if (promedio >= 9.0 && promedio <= 10) return 'Excelente';
  if (promedio >= 8.0 && promedio < 9.0) return 'Muy Bueno';
  if (promedio >= 7.0 && promedio < 8.0) return 'Aprobado';
  if (promedio >= 5.0 && promedio < 7.0) return 'Recuperación';
  return 'Reprobado';
}

if (typeof module !== 'undefined') {
  module.exports = { calcularPromedio, clasificarPromedio };
}
