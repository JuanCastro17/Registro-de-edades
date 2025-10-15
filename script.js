const inputsDiv = document.getElementById("inputs");

for (let i = 1; i <= 10; i++) {
  const input = document.createElement("input");
  input.type = "number";
  input.id = `edad${i}`;
  input.placeholder = `Edad ${i}`;
  inputsDiv.appendChild(input);
}


function validarEdad(edad) {
  if (isNaN(edad) || edad < 1 || edad > 120) {
    return false;
  }
  return true;
}

document.getElementById("calcular").addEventListener("click", () => {
  const edades = [];
  let errores = false;

  for (let i = 1; i <= 10; i++) {
    const valor = parseInt(document.getElementById(`edad${i}`).value);
    if (!validarEdad(valor)) {
      alert(`Edad inválida en posición ${i}. Debe ser entre 1 y 120.`);
      errores = true;
      break;
    }
    edades.push(valor);
  }

  if (!errores) {
    let menores = 0;
    let mayores = 0;
    let adultosMayores = 0;
    let suma = 0;
    let edadMin = edades[0];
    let edadMax = edades[0];

    edades.forEach(edad => {
      if (edad < 18) menores++;
      else mayores++;
      if (edad >= 60) adultosMayores++;
      if (edad < edadMin) edadMin = edad;
      if (edad > edadMax) edadMax = edad;
      suma += edad;
    });

    const promedio = (suma / edades.length).toFixed(2);

    document.getElementById("resultados").innerHTML = `
      <strong>Resultados:</strong><br>
      Menores de edad: ${menores} <br>
      Mayores de edad: ${mayores} <br>
      Adultos mayores (>=60): ${adultosMayores} <br>
      Edad más baja: ${edadMin} <br>
      Edad más alta: ${edadMax} <br>
      Promedio de edades: ${promedio}
    `;
  }
});
