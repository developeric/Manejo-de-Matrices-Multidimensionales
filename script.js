const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');

const rl = readline.createInterface({ input, output });

// Estructura de datos requerida
let estudiantes = [
    ['Juan', [['Matematicas', 8], ['Lengua', 9], ['Sociales', 7], ['Naturales', 7]]],
    ['Ana', [['Lengua', 9], ['Matematicas', 10], ['Sociales', 8], ['Naturales', 6]]],
    ['Luis', [['Lengua', 6], ['Sociales', 8], ['Matematicas', 7], ['Naturales', 6]]],
    ['María', [['Lengua', 9], ['Sociales', 10], ['Naturales', 10], ['Matematicas', 9]]]
];

// Función Helper: Calcular Promedio
function obtenerPromedio(alumno) {
    const materias = alumno[1];
    if (materias.length === 0) return 0;
    const suma = materias.reduce((acc, curr) => acc + curr[1], 0);
    return suma / materias.length;
}

// Función Helper: Buscar Índice de Alumno
function buscarAlumno(nombre) {
    return estudiantes.findIndex(al => al[0].toLowerCase() === nombre.toLowerCase());
}

// Lógica principal de gestión
async function gestionarMateria(idxAlumno) {
    const materiaInput = await rl.question("Ingresa el nombre de la materia: ");
    const materia = materiaInput.charAt(0).toUpperCase() + materiaInput.slice(1).toLowerCase();
    
    const notaInput = await rl.question(`Ingresa la nota para ${materia}: `);
    const nota = parseFloat(notaInput);

    // Buscamos si la materia ya existe en el array del alumno [1]
    const idxMateria = estudiantes[idxAlumno][1].findIndex(m => m[0].toLowerCase() === materia.toLowerCase());

    if (idxMateria !== -1) {
        // Modificar existente
        estudiantes[idxAlumno][1][idxMateria][1] = nota;
        console.log(`✅ Nota modificada. La nueva nota de ${materia} es ${nota}.`);
    } else {
        // Agregar nueva
        estudiantes[idxAlumno][1].push([materia, nota]);
        console.log(`✅ Materia '${materia}' agregada con nota ${nota}.`);
    }
}

async function mostrarAlumnos() {
    if (estudiantes.length === 0) {
        console.log("\n❌ No hay alumnos registrados.");
        return;
    }

    // ⭐ BONUS: Ordenar por promedio (Descendente)
    // Usamos slice() para no mutar el array original si no queremos, o lo mutamos directo.
    estudiantes.sort((a, b) => obtenerPromedio(b) - obtenerPromedio(a));

    console.log("\n========================================");
    console.log("🎓 LISTA DE ALUMNOS (Ordenada por Promedio)");
    console.log("========================================");

    estudiantes.forEach(alumno => {
        const promedio = obtenerPromedio(alumno);
        console.log(`\n👤 Alumno: ${alumno[0]} | ⭐ Promedio: ${promedio.toFixed(2)}`);
        alumno[1].forEach(mat => {
            console.log(`   - ${mat[0]}: ${mat[1]}`);
        });
    });

    // ⭐ BONUS: Mejor alumno (el primero después del sort)
    const mejor = estudiantes[0];
    console.log("\n🏆 EL MEJOR ALUMNO ES:");
    console.log(`👉 ${mejor[0]} con un promedio de ${obtenerPromedio(mejor).toFixed(2)}`);
    console.log("========================================");
}

// Bucle principal del menú
async function iniciarMenu() {
    let salir = false;

    while (!salir) {
        console.log("\n--- 📚 SISTEMA DE CALIFICACIONES ---");
        console.log("1. Ver alumnos (Ordenados por promedio)");
        console.log("2. Agregar alumno");
        console.log("3. Agregar o modificar notas");
        console.log("4. Salir");

        const opcion = await rl.question("👉 Selecciona una opción: ");

        switch (opcion) {
            case '1':
                await mostrarAlumnos();
                break;
            case '2':
                const nuevoNombre = await rl.question("\nIngresa el nombre del nuevo alumno: ");
                const nombreCapitalizado = nuevoNombre.charAt(0).toUpperCase() + nuevoNombre.slice(1).toLowerCase();
                
                let idx = buscarAlumno(nombreCapitalizado);
                
                if (idx !== -1) {
                    console.log(`⚠️ El alumno '${nombreCapitalizado}' ya existe. Pasando a gestión de materias...`);
                    await gestionarMateria(idx);
                } else {
                    estudiantes.push([nombreCapitalizado, []]);
                    console.log(`✅ Alumno '${nombreCapitalizado}' registrado. Añade su primera materia.`);
                    await gestionarMateria(estudiantes.length - 1);
                }
                break;
            case '3':
                const buscarNombre = await rl.question("\nIngresa el nombre del alumno a modificar: ");
                let index = buscarAlumno(buscarNombre);
                
                if (index !== -1) {
                    await gestionarMateria(index);
                } else {
                    console.log(`❌ Error: El alumno '${buscarNombre}' no existe.`);
                }
                break;
            case '4':
                console.log("👋 ¡Nos vemos! Cerrando sistema...");
                salir = true;
                rl.close();
                break;
            default:
                console.log("❌ Opción inválida. Intenta de nuevo.");
        }
    }
}

// Ejecutar
iniciarMenu();