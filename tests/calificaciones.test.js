const { calcularPromedio } = require('../src/js/calificaciones');

test('Debería calcular el promedio correcto de un arreglo de notas', () => {
  expect(calcularPromedio([10, 8, 9])).toBe(9);
  expect(calcularPromedio([7, 5])).toBe(6);
});

test('Debería retornar 0 si el arreglo está vacío', () => {
  expect(calcularPromedio([])).toBe(0);
});
