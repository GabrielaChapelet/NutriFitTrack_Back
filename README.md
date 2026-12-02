# NutriFitTrack_Back

Backend de **NutriFit Track** (Incremento 1): aplicación web para la consulta nutricional y seguimiento de alimentos en supermercados.

## ¿Qué hace este repositorio?
Proporciona una **API REST** desarrollada con **Node.js**, **Express** y **MySQL** que gestiona la consulta del catálogo de alimentos y supermercados para alimentar la interfaz web.

## Tecnologías utilizadas
- **Entorno y framework:** Node.js + Express
- **Base de datos:** MySQL (`mysql2`)
- **Otros:** CORS, dotenv

## Estructura del código
- `src/`: Contiene toda la lógica del servidor (configuración de conexión a MySQL, controladores, definición de rutas `GET` y archivo principal de arranque).
- `package.json` / `package-lock.json`: Dependencias y configuración del proyecto Node.js.
- `.gitignore`: Exclusión de archivos sensibles (`.env`) y dependencias (`node_modules`).
