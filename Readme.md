# Proyecto 4 – API de Reservas Hoteleras

## 🏨 Descripción

Este proyecto corresponde al desarrollo de una **API REST** para la gestión de reservas hoteleras, implementada con **Node.js** y **Express**.  
La aplicación permite realizar operaciones **CRUD completas**, además de ofrecer distintos **filtros de búsqueda**, simulando un escenario real de administración de reservas en la industria hotelera.

La información se gestiona mediante una **estructura de datos en memoria**, lo que permite enfocarse en la lógica de negocio, el diseño de endpoints y la correcta organización del código.

---

## 🎯 Objetivos de Aprendizaje

- Aplicar operaciones **CRUD** en una API REST.
- Desarrollar servicios backend utilizando **Node.js y Express**.
- Trabajar con datos estructurados.
- Implementar lógica de negocio en servicios web.
- Organizar el código siguiendo una arquitectura clara y modular.
- Utilizar **Git y GitHub** como sistema de control de versiones.

---

## 🧱 Arquitectura del Proyecto

La estructura del proyecto está organizada por responsabilidades, facilitando la lectura y mantenimiento del código:

├─ controllers  
│  └─ reservas.controller.js  
├─ routes  
│  └─ reservas.routes.js  
├─ .env  
├─ .gitignore  
├─ package.json  
├─ package-lock.json  
├─ server.js  
├─ README.md  

### Descripción de Carpetas y Archivos

- **controllers**: contiene la lógica de negocio asociada a las reservas.
- **routes**: define los endpoints y métodos HTTP de la API.
- **server.js**: archivo de entrada de la aplicación.
- **.env**: archivo para la configuración de variables de entorno.

---

## ⚙️ Tecnologías Utilizadas

- Node.js  
- Express  
- JavaScript  
- Git & GitHub  

---

## 🚀 Instalación y Ejecución

1. Clonar el repositorio:

git clone <URL_DEL_REPOSITORIO>

2. Instalar las dependencias:

npm install

3. Crear el archivo `.env` con la variable de entorno:

PORT=3000

4. Ejecutar el servidor:

npm run dev  

o  

node server.js  

El servidor quedará disponible en `http://localhost:3000`.

---

## 📡 Endpoints Disponibles

### Crear una reserva
POST /api/reservas

### Obtener todas las reservas
GET /api/reservas

### Obtener una reserva por ID
GET /api/reservas/:id

### Actualizar una reserva
PUT /api/reservas/:id

### Eliminar una reserva
DELETE /api/reservas/:id

---

## 🔍 Filtros de Búsqueda

La API permite filtrar las reservas utilizando los siguientes parámetros:

- Hotel  
GET /api/reservas?hotel=HOTEL

- Rango de fechas  
GET /api/reservas?fecha_inicio=YYYY-MM-DD&fecha_fin=YYYY-MM-DD

- Tipo de habitación  
GET /api/reservas?tipo_habitacion=TIPO

- Estado de la reserva  
GET /api/reservas?estado=ESTADO

- Número de huéspedes  
GET /api/reservas?num_huespedes=NUM

---

## 🗂️ Persistencia de Datos

Las reservas se almacenan en una **estructura de datos en memoria**, lo que permite simular el comportamiento de una base de datos y facilita la comprensión del funcionamiento de las operaciones CRUD.

---

## ✅ Estado del Proyecto

- ✔️ Operaciones CRUD implementadas  
- ✔️ Filtros de búsqueda funcionales  
- ✔️ Arquitectura organizada y modular  
- ✔️ Proyecto completamente operativo  

---

## 📌 Observaciones

Este proyecto fue desarrollado de manera individual como parte del proceso formativo en desarrollo backend utilizando Node.js y Express. Se utilizó postman agent para hacer las pruebas y se utilizó un servicio de cabañas real para hacer las pruebas.
