# NutriFitTrack_Back

API REST del backend de **NutriFit Track** (Incremento 1), desarrollada con **Node.js**, **Express** y **MySQL**.

## Estructura del proyecto
- `src/`: Rutas, controladores, conexión a base de datos y punto de entrada de la aplicación.
- `package.json` / `package-lock.json`: Dependencias y scripts del servidor.
- `.gitignore`: Archivos y carpetas excluidos del control de versiones.

## Puesta en marcha en local
1. Instalar dependencias con `npm install`.
2. Crear un archivo `.env` en la raíz de `NutriFitTrack_Back` con las variables de conexión a MySQL (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) y el puerto (`PORT=3000`).
3. Arrancar el servidor con `npm start` (o ejecutar directamente el archivo principal dentro de `src/`).
