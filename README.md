# API de Estudiantes - Middlewares en Express.js

## Descripción

Este proyecto fue desarrollado como evidencia de aprendizaje para la Guía N.° 4: **Middlewares en Express.js**.

La aplicación consiste en una API REST creada con Express.js que permite gestionar estudiantes y aplicar middlewares para:

* Registrar peticiones (logs).
* Validar nombre.
* Validar correo.
* Validar edad.
* Controlar el flujo de las solicitudes HTTP.

---

## Tecnologías Utilizadas

* Node.js
* Express.js
* JavaScript
* Postman

---

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar al proyecto:

```bash
cd api-estudiantes
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el servidor:

```bash
node app.js
```

---

## Estructura del Proyecto

```text
api-estudiantes
│
├── app.js
├── package.json
├── .gitignore
│
├── routes
│   └── estudiantes.js
│
└── middlewares
    ├── log.js
    ├── validarNombre.js
    ├── validarCorreo.js
    └── validarEdad.js
```

---

## Endpoints

### Obtener estudiantes

GET /estudiantes

Respuesta:

```json
[]
```

---

### Crear estudiante

POST /estudiantes

Body:

```json
{
  "nombre": "Juan",
  "correo": "juan@gmail.com",
  "edad": 20
}
```

Respuesta:

```json
{
  "mensaje": "Estudiante registrado correctamente"
}
```

---

### Actualizar estudiante

PUT /estudiantes/:id

Respuesta:

```json
{
  "mensaje": "Estudiante actualizado"
}
```

---

### Eliminar estudiante

DELETE /estudiantes/:id

Respuesta:

```json
{
  "mensaje": "Estudiante eliminado"
}
```

---

## Middlewares Implementados

### Middleware de Logs

Registra:

* Método HTTP
* URL
* Fecha y hora

Ejemplo:

```text
POST - /estudiantes - 11/06/2026, 14:30:00
```

### Middleware validarNombre

Verifica que el campo nombre exista.

### Middleware validarCorreo

Verifica que el campo correo exista.

### Middleware validarEdad

Verifica que la edad sea igual o mayor a 18 años.

---

## Autor

Julián Camilo Avilez Caviedes

3171599 

Programa: Análisis y Desarrollo de Software (ADSO)

SENA
