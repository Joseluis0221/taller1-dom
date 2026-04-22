# Taller 1 DOM - Contact List

Este proyecto lo hice como parte de practica de JavaScript para manipular el DOM. La idea fue construir una lista de contactos donde uno pueda agregar, editar y eliminar registros de forma dinamica, y que todo quede guardado en el navegador.

## Contexto

Soy estudiante universitario (6 semestre de Tecnologia en Sistemas de Informacion) y en este taller quise enfocarme en:

1. Capturar datos desde un formulario HTML.
2. Renderizar tarjetas de contactos usando JavaScript puro.
3. Guardar informacion con localStorage para no perder datos al recargar.
4. Mejorar la experiencia visual con loader y estilos de interfaz.

## Tecnologias usadas

* HTML5
* CSS3
* JavaScript (vanilla)
* localStorage del navegador
* Bootstrap Icons (solo para iconos de editar y eliminar)

## Estructura del proyecto

* index.html: estructura principal (formulario, lista, datalist y loader).
* style.css: estilos de la vista, tarjetas, spinner de punticos e iconos.
* script.js: logica del CRUD en memoria y persistencia en localStorage.

## Funcionalidades implementadas

### 1. Agregar contacto (ADD)

* Se leen los campos: nombre, apellido, telefono, ciudad, direccion y genero.
* Se valida que no queden vacios.
* Al enviar, se muestra un loader tipo punticos.
* Se agrega el contacto al arreglo y se guarda en localStorage.
* Se renderiza la lista actualizada y se limpia el formulario.

### 2. Editar contacto

* Cada tarjeta tiene un icono de editar.
* Al dar click, los datos del contacto vuelven al formulario.
* El boton principal cambia de ADD a UPDATE.
* Al guardar, se reemplaza ese contacto en la posicion correcta.

### 3. Eliminar contacto

* Cada tarjeta tiene un icono de eliminar.
* Al dar click, se elimina el contacto del arreglo.
* Se vuelve a pintar la lista y se sincroniza localStorage.

### 4. Sugerencias automáticas (datalist)

* Se generan sugerencias unicas para nombre, apellido, telefono, ciudad y direccion.
* Las sugerencias se actualizan cada vez que se agrega, edita o elimina un contacto.

## Como funciona la logica principal

1. Al iniciar, se intenta leer `contacts` desde localStorage.
2. Se ejecuta `render()` para pintar los contactos existentes.
3. Se ejecuta `renderAllSuggestions()` para llenar los datalist.
4. El evento submit del formulario decide si:
	* agrega nuevo contacto, o
	* actualiza uno existente segun `editIndex`.
5. Despues de cada cambio, se vuelve a guardar y renderizar todo.

## Decisiones de interfaz

* Fondo mostaza para dar identidad visual al taller.
* Tarjetas blancas para mejor contraste de lectura.
* Iconos de editar/eliminar en la parte derecha como acceso rapido.
* Loader de punticos sin punto central, alineado al estilo solicitado.

## Retos que salieron en el proceso

* Mantener la UI parecida a la referencia sin dañar la logica del CRUD.
* Ajustar el spinner para que se viera de punticos, sin centro.
* Conservar editar/eliminar tal como estaban, mientras se mejoraba solo lo visual.

## Aprendizajes

* Manipular el DOM de forma ordenada ayuda mucho cuando el proyecto crece.
* `localStorage` es una forma muy util para persistencia basica sin backend.
* Separar bien HTML, CSS y JS facilita corregir detalles rapido.
* Un cambio visual pequeno (iconos, loader) mejora bastante la experiencia del usuario.

