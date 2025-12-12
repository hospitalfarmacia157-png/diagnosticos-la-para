# Diagnósticos La Para

Sistema web completo para un centro de diagnóstico por imágenes.

## Características

- Autenticación separada para administradores y pacientes
- Gestión de pacientes y estudios por administradores
- Acceso seguro a estudios personales por pacientes
- Almacenamiento de archivos en Supabase Storage

## Instalación

1. Clona el repositorio
2. Instala dependencias: `npm install`
3. Configura variables de entorno en `.env` basado en `.env.example`
4. Configura la base de datos en Supabase con las tablas `usuarios` y `estudios`
5. Ejecuta el servidor: `npm run dev`
6. Para el frontend: `cd client && npm install && npm run dev`

## Uso

- Accede a la aplicación en el navegador
- Inicia sesión como administrador o paciente
- Administradores pueden gestionar pacientes y estudios
- Pacientes pueden ver sus estudios

## Tecnologías

- Backend: Node.js, Express
- Frontend: React, Vite
- Base de datos: Supabase (PostgreSQL)
- Autenticación: JWT