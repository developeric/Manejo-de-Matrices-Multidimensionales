# Inicializamos con los datos de prueba requeridos
estudiantes = [
    ['Juan', [['Matematicas', 8], ['Lengua', 9], ['Sociales', 7], ['Naturales', 7]]],
    ['Ana', [['Lengua', 9], ['Matematicas', 10], ['Sociales', 8], ['Naturales', 6]]],
    ['Luis', [['Lengua', 6], ['Sociales', 8], ['Matematicas', 7], ['Naturales', 6]]],
    ['María', [['Lengua', 9], ['Sociales', 10], ['Naturales', 10], ['Matematicas', 9]]]
]

def obtener_promedio(alumno):
    materias = alumno[1]
    if len(materias) == 0:
        return 0
    suma_notas = sum(materia[1] for materia in materias)
    return suma_notas / len(materias)

def buscar_alumno(nombre):
    for i in range(len(estudiantes)):
        if estudiantes[i][0].lower() == nombre.lower():
            return i
    return -1

def buscar_materia(indice_alumno, nombre_materia):
    materias = estudiantes[indice_alumno][1]
    for i in range(len(materias)):
        if materias[i][0].lower() == nombre_materia.lower():
            return i
    return -1

def gestionar_materia(indice_alumno):
    materia = input("Ingresa el nombre de la materia: ").capitalize()
    nota = float(input(f"Ingresa la nota para {materia}: "))
    
    idx_materia = buscar_materia(indice_alumno, materia)
    
    if idx_materia != -1:
        # La materia existe, modificamos la nota
        estudiantes[indice_alumno][1][idx_materia][1] = nota
        print(f"✅ Nota modificada correctamente. La nueva nota de {materia} es {nota}.")
    else:
        # La materia no existe, la agregamos
        estudiantes[indice_alumno][1].append([materia, nota])
        print(f"✅ Materia '{materia}' agregada correctamente con nota {nota}.")

def mostrar_alumnos():
    if not estudiantes:
        print("\n❌ No hay alumnos registrados.")
        return

    # ⭐ BONUS: Ordenar alumnos por promedio (de mayor a menor)
    estudiantes.sort(key=lambda x: obtener_promedio(x), reverse=True)

    print("\n" + "="*40)
    print("🎓 LISTA DE ALUMNOS (Ordenada por Promedio)")
    print("="*40)
    
    for alumno in estudiantes:
        nombre = alumno[0]
        materias = alumno[1]
        promedio = obtener_promedio(alumno)
        
        print(f"\n👤 Alumno: {nombre} | ⭐ Promedio: {promedio:.2f}")
        for mat in materias:
            print(f"   - {mat[0]}: {mat[1]}")
            
    # ⭐ BONUS: Mostrar el alumno con mejor promedio
    mejor_alumno = estudiantes[0] # Como ya está ordenado, el primero es el mejor
    print("\n🏆 EL MEJOR ALUMNO ES:")
    print(f"👉 {mejor_alumno[0]} con un promedio inalcanzable de {obtener_promedio(mejor_alumno):.2f}")
    print("="*40)

def menu():
    while True:
        print("\n--- 📚 SISTEMA DE CALIFICACIONES ---")
        print("1. Ver alumnos (Ordenados por promedio)")
        print("2. Agregar alumno")
        print("3. Agregar o modificar notas")
        print("4. Salir")
        
        opcion = input("👉 Selecciona una opción: ")
        
        if opcion == '1':
            mostrar_alumnos()
            
        elif opcion == '2':
            nombre = input("\nIngresa el nombre del nuevo alumno: ").capitalize()
            idx = buscar_alumno(nombre)
            
            if idx != -1:
                print(f"⚠️ El alumno '{nombre}' ya está registrado.")
                print("Pasando directamente a gestión de materias...")
                gestionar_materia(idx)
            else:
                # Insertamos la estructura: ['Nombre', []]
                estudiantes.append([nombre, []])
                print(f"✅ Alumno '{nombre}' registrado. Ahora ingresa su primera materia.")
                gestionar_materia(len(estudiantes) - 1)
                
        elif opcion == '3':
            nombre = input("\nIngresa el nombre del alumno a modificar: ").capitalize()
            idx = buscar_alumno(nombre)
            
            if idx != -1:
                gestionar_materia(idx)
            else:
                print(f"❌ Error: El alumno '{nombre}' no existe. Ve a la opción 2 para agregarlo.")
                
        elif opcion == '4':
            print("👋 ¡Nos vemos! Saliendo del sistema...")
            break
        else:
            print("❌ Opción inválida. Intenta de nuevo.")

# Ejecutar el programa
if __name__ == "__main__":
    menu()