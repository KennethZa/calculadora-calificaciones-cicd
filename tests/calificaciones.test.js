const { calcularPromedio, clasificarPromedio } = require('../src/js/calificaciones');

describe('Pruebas de Promedio (v1.0.0)', () => {
  test('Debería calcular el promedio correcto de un arreglo de notas', () => {
    expect(calcularPromedio([10, 8, 9])).toBe(9);
    expect(calcularPromedio([7, 5])).toBe(6);
  });

  test('Debería retornar 0 si el arreglo está vacío', () => {
    expect(calcularPromedio([])).toBe(0);
  });
});

describe('Pruebas de Clasificación Académica (Nuevos Requerimientos v1.1.0)', () => {
  test('Debería clasificar como Excelente promedios de 9 a 10', () => {
    expect(clasificarPromedio(9.5)).toBe('Excelente');
    expect(clasificarPromedio(9.0)).toBe('Excelente');
  });

  test('Debería clasificar como Muy Bueno promedios de 8 a menos de 9', () => {
    expect(clasificarPromedio(8.5)).toBe('Muy Bueno');
  });

  test('Debería clasificar como Regular promedios menores a 7', () => {
    expect(clasificarPromedio(6.5)).toBe('Regular');
  });
});
