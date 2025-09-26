const readline = require("readline-sync");
const fs = require("fs");

class Trabajador {
  constructor(
    CI,
    Nombre,
    Apellido,
    Edad,
    Salario,
    esDocente,
    gradoCientifico,
    area
  ) {
    this.CI = CI;
    this.Nombre = Nombre;
    this.Apellido = Apellido;
    this.Edad = Edad;
    this.Salario = Salario;
    this.esDocente = esDocente;
    this.gradoCientifico = gradoCientifico;
    this.area = area;
  }
}

function obtenerGradoCientifico() {
  console.log("Ingrese el Grado Cientifico:");
  console.log("1 - Msc");
  console.log("2 - Dr");

  let grado = null;
  const opcionGrado = readline.question("Seleccione una opcion: ");

  switch (opcionGrado) {
    case "1":
      grado = "Msc";
      break;
    case "2":
      grado = "Dr";
      break;
    default:
      console.log("Opcion invalida. Se asumira 'Msc'.");
      grado = "Msc";
  }
  return grado;
}

function agregarTrabajador(lista) {
  const ci = readline.question("Ingrese su CI: ");
  if (lista.some((t) => t.CI === ci)) {
    console.log("Error: Ya existe un trabajador con ese CI.");
    return;
  }

  const nombre = readline.question("Ingrese el Nombre: ");
  const apellido = readline.question("Ingrese el Apellido: ");
  let edad = parseInt(readline.question("Ingrese la Edad: "));
  while (isNaN(edad) || edad <= 0) {
    console.log("Edad invalida. Intente de nuevo.");
    edad = parseInt(readline.question("Ingrese la Edad: "));
  }

  let salario = parseFloat(readline.question("Ingrese su Salario: "));
  while (isNaN(salario) || salario < 0) {
    console.log("Salario invalido. Intente de nuevo.");
    salario = parseFloat(readline.question("Ingrese su Salario: "));
  }

  console.log("Es docente?");
  console.log("1 - Si");
  console.log("2 - No");
  let esDocente = false;

  const opcionDocente = readline.question("Seleccione una opcion: ");
  switch (opcionDocente) {
    case "1":
      esDocente = true;
      break;
    case "2":
      esDocente = false;
      break;
    default:
      console.log("Opcion invalida. Se asumira que no es docente.");
      esDocente = false;
  }

  let grado = null;
  let area = null;

  // CORRECCION: Solo se pide grado y area si es docente
  if (esDocente) {
    grado = obtenerGradoCientifico();
    area = readline.question("Ingrese el Area de Trabajo: ");
  }

  const nuevo = new Trabajador(
    ci,
    nombre,
    apellido,
    edad,
    salario,
    esDocente,
    grado,
    area
  );
  lista.push(nuevo);
  console.log("Trabajador agregado correctamente.");
}

function modificarTrabajador(lista) {
  if (lista.length === 0) {
    console.log("No hay trabajadores registrados.");
    return;
  }

  console.log("\n Lista de trabajadores:");
  lista.forEach((t, i) => {
    console.log(`${i + 1}. ${t.Nombre} ${t.Apellido} - CI: ${t.CI}`);
  });

  const indice =
    parseInt(
      readline.question("Seleccione el numero del trabajador a modificar: ")
    ) - 1;

  if (isNaN(indice) || indice < 0 || indice >= lista.length) {
    console.log("Indice invalido.");
    return;
  }

  const trabajador = lista[indice];

  console.log("\n Que atributo desea modificar?");
  console.log("1 - CI");
  console.log("2 - Nombre");
  console.log("3 - Apellido");
  console.log("4 - Edad");
  console.log("5 - Salario");
  console.log("6 - Es docente?");
  console.log("7 - Grado cientifico");
  console.log("8 - Area");

  const opcion = readline.question("Ingrese la opcion: ");

  switch (opcion) {
    case "1":
      trabajador.CI = readline.question("Nuevo CI: ");
      break;
    case "2":
      trabajador.Nombre = readline.question("Nuevo nombre: ");
      break;
    case "3":
      trabajador.Apellido = readline.question("Nuevo apellido: ");
      break;
    case "4":
      let nuevaEdad = parseInt(readline.question("Nueva edad: "));
      if (!isNaN(nuevaEdad) && nuevaEdad > 0) {
        trabajador.Edad = nuevaEdad;
      } else {
        console.log("Edad invalida. No se modifico.");
      }
      break;
    case "5":
      let nuevoSalario = parseFloat(readline.question("Nuevo salario: "));
      if (!isNaN(nuevoSalario) && nuevoSalario >= 0) {
        trabajador.Salario = nuevoSalario;
      } else {
        console.log("Salario invalido. No se modifico.");
      }
      break;
    case "6":
      console.log("Es docente?");
      console.log("1 - Si");
      console.log("2 - No");

      switch (readline.question("Seleccione una opcion: ")) {
        case "1":
          trabajador.esDocente = true;
          trabajador.gradoCientifico = obtenerGradoCientifico();
          trabajador.area = readline.question("Ingrese el Area de Trabajo: ");
          break;
        case "2":
          trabajador.esDocente = false;
          trabajador.gradoCientifico = null;
          trabajador.area = null;
          break;
        default:
          console.log("Opcion invalida. No se modifico el estado docente.");
      }
      break;
    case "7":
      if (trabajador.esDocente) {
        trabajador.gradoCientifico = obtenerGradoCientifico();
      } else {
        console.log("El trabajador no es docente. Este campo no aplica.");
      }
      break;
    case "8":
      if (trabajador.esDocente) {
        trabajador.area = readline.question("Nueva area: ");
      } else {
        console.log("El trabajador no es docente. Este campo no aplica.");
      }
      break;
    default:
      console.log(" Opcion invalida.");
      return;
  }

  console.log(" Trabajador modificado correctamente.");
}

function eliminarTrabajador(lista) {
  if (lista.length === 0) {
    console.log("No hay trabajadores a eliminar.");
    return;
  }

  console.log("\n Lista de trabajadores:");
  lista.forEach((t, i) => {
    console.log(`${i + 1}. ${t.Nombre} ${t.Apellido} - CI: ${t.CI}`);
  });

  const indice =
    parseInt(
      readline.question("Seleccione el numero del trabajador a eliminar: ")
    ) - 1;

  if (isNaN(indice) || indice < 0 || indice >= lista.length) {
    console.log("Indice invalido.");
    return;
  }

  const trabajadorEliminado = lista[indice];
  lista.splice(indice, 1);
  console.log(
    `Trabajador con CI ${trabajadorEliminado.CI} eliminado satisfactoriamente. `
  );
}

function mostrarSalariosSuperiores(lista) {
  if (lista.length === 0) {
    console.log("No hay trabajadores registrados.");
    return;
  }

  let salarioInput = readline.question(
    "Ingrese el valor del salario a comparar: "
  );
  const salario = parseFloat(salarioInput);

  if (isNaN(salario) || salario < 0) {
    console.log("Valor de salario invalido.");
    return;
  }

  const count = lista.filter(
    (trabajador) => trabajador.Salario > salario
  ).length;

  console.log(
    `Hay: ${count} trabajadores que tienen un salario superior a: ${salario.toFixed(
      2
    )}`
  );
}

function verificarDocentePorCI(lista) {
  if (lista.length === 0) {
    console.log("No hay trabajadores registrados.");
    return;
  }

  const ci = readline.question("Ingrese el CI del trabajador: ");

  const tr = lista.find((t) => t.CI === ci);

  if (tr) {
    if (tr.esDocente) {
      console.log(`El trabajador con CI: ${tr.CI} es docente.`);
    } else {
      console.log(`El trabajador con CI: ${tr.CI} no es docente.`);
    }
  } else {
    console.log(`El CI ${ci} no pertenece a ningun trabajador registrado.`);
  }
}

function contarDoctores(lista) {
  if (lista.length === 0) {
    console.log("No hay trabajadores registrados.");
    return;
  }

  const count = lista.filter(
    (t) =>
      t.esDocente &&
      t.gradoCientifico &&
      t.gradoCientifico.toLowerCase() === "dr"
  ).length;

  console.log(
    `La cantidad de profesores con grado cientifico de Dr es: ${count}`
  );
}

function calcularPromedioEdad(lista) {
  if (lista.length === 0) {
    console.log(
      "No hay trabajadores registrados. El promedio no se puede calcular."
    );
    return;
  }

  const sumaEdades = lista.reduce(
    (acumulador, trabajador) => acumulador + trabajador.Edad,
    0
  );

  const promedio = sumaEdades / lista.length;

  console.log(
    `El promedio de edad de los ${
      lista.length
    } trabajadores es: ${promedio.toFixed(2)} anos.`
  );
}

function mostrarPorArea(lista) {
  if (lista.length === 0) {
    console.log("No hay trabajadores registrados.");
    return;
  }

  const areaBuscada = readline
    .question("Ingrese el area de trabajo a buscar: ")
    .trim();

  const trabajadorEncontrado = lista.find(
    (t) =>
      t.esDocente &&
      t.area &&
      t.area.trim().toLowerCase() === areaBuscada.toLowerCase()
  );

  if (trabajadorEncontrado) {
    console.log(`Primer trabajador encontrado en el area ${areaBuscada}:`);
    console.log(
      `Nombre: ${trabajadorEncontrado.Nombre} ${trabajadorEncontrado.Apellido}`
    );
    console.log(`CI: ${trabajadorEncontrado.CI}`);
  } else {
    console.log(
      `No se encontro ningun trabajador docente en el area ${areaBuscada}.`
    );
  }
}

function guardarEnFichero(lista) {
  if (lista.length === 0) {
    console.log("No hay datos para guardar en el fichero.");
    return;
  }

  const nombreFichero = "trabajadores_upinar.json";

  const datosJson = JSON.stringify(lista, null, 2);

  try {
    fs.writeFileSync(nombreFichero, datosJson);
    console.log(
      `Informacion guardada exitosamente en el fichero: ${nombreFichero}`
    );
  } catch (error) {
    console.log(`Error al escribir en el fichero: ${error.message}`);
  }
}

function mostrarMenu() {
  console.log(
    "\n-------------------------- MENU DE GESTION DE TRABAJADORES --------------------------"
  );
  console.log("1 - Agregar Trabajador");
  console.log("2 - Modificar Trabajador");
  console.log("3 - Eliminar Trabajador");
  console.log("4 - Mostrar cantidad con salario superior a un valor");
  console.log("5 - Verificar si un CI pertenece a un docente");
  console.log("6 - Contar profesores con grado cientifico 'Dr'");
  console.log("7 - Calcular promedio de edad");
  console.log("8 - Mostrar trabajador por area");
  console.log("9 - Guardar informacion en fichero");
  console.log("10 - Salir");
  console.log(
    "-----------------------------------------------------------------------------------"
  );
}

function main() {
  const lista = [];
  let salir = false;
  while (!salir) {
    mostrarMenu();
    const opcion = readline.question("Ingrese la opcion deseada: ");

    switch (opcion) {
      case "1":
        agregarTrabajador(lista);
        break;
      case "2":
        modificarTrabajador(lista);
        break;
      case "3":
        eliminarTrabajador(lista);
        break;
      case "4":
        mostrarSalariosSuperiores(lista);
        break;
      case "5":
        verificarDocentePorCI(lista);
        break;
      case "6":
        contarDoctores(lista);
        break;
      case "7":
        calcularPromedioEdad(lista);
        break;
      case "8":
        mostrarPorArea(lista);
        break;
      case "9":
        guardarEnFichero(lista);
        break;
      case "10":
        console.log("Saliendo del programa...");
        salir = true;
        break;
      default:
        console.log("Opcion invalida. Intente de nuevo.");
    }
  }
}

main();
