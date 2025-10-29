# Guía de Referencia Rápida - Proyecto Inmobiliaria

## 🚀 Comandos Frecuentes

### Desarrollo Diario
```bash
# Iniciar el servidor de desarrollo
npm run dev

# Si modificas archivos de estilos o JavaScript
npm run build

# Limpiar caché de Laravel
php artisan cache:clear
php artisan config:clear
php artisan view:clear
```

### Base de Datos
```bash
# Crear nueva migración
php artisan make:migration crear_tabla_propiedades

# Ejecutar migraciones pendientes
php artisan migrate

# Revertir última migración
php artisan migrate:rollback

# Crear un seeder
php artisan make:seeder PropiedadesSeeder
```

### Base de Datos
- **MySQL**: Sistema de gestión de base de datos
  - Incluido en Laragon
  - Accesible a través de localhost
  - Puerto predeterminado: 3306

## Stack Tecnológico

### Backend
- **Laravel**: Framework PHP
  - Versión actual instalada a través de Composer
  - Sistema de autenticación: Laravel Breeze
  - ORM: Eloquent para interacción con la base de datos

### Frontend
- **React**: Biblioteca JavaScript
  - Instalado a través de Laravel Breeze
  - Inertia.js para la integración con Laravel
  - Sistema de componentes moderno

### Paquetes Principales Instalados
- `laravel/breeze`: Scaffolding de autenticación ligero
  - Incluye login, registro, recuperación de contraseña
  - Integración con React
  - Sistema de rutas de autenticación

## Estructura del Proyecto

### Directorios Principales
- `/resources/js`: Archivos React y componentes
- `/routes`: Definición de rutas Laravel
- `/app/Http/Controllers`: Controladores Laravel
- `/database/migrations`: Migraciones de base de datos

## Pasos de Instalación Realizados
1. Instalación de dependencias PHP:
   ```bash
   composer install
   ```

2. Instalación de Laravel Breeze:
   ```bash
   composer require laravel/breeze --dev
   ```

3. Instalación del scaffold de React:
   ```bash
   php artisan breeze:install react
   ```

## Próximos Pasos Recomendados
1. Ejecutar migraciones de base de datos:
   ```bash
   php artisan migrate
   ```

2. Instalar dependencias de Node.js:
   ```bash
   npm install
   ```

3. Compilar assets:
   ```bash
   npm run dev
   ```

4. Configurar variables de entorno en `.env`:
   - Configuración de base de datos
   - Configuración de correo
   - Claves de aplicación

## Recomendaciones de Desarrollo
1. Mantener actualizado Composer y NPM
2. Usar controladores de versiones (Git)
3. Seguir las convenciones de Laravel para el código
4. Mantener la estructura de componentes React organizada
5. Realizar respaldos regulares de la base de datos

## Acceso al Proyecto
- URL local: http://inmobiliaria_01.test
- Panel de Laragon: http://localhost
- phpMyAdmin: http://localhost/phpmyadmin

## Notas Adicionales
- El proyecto utiliza Vite para la compilación de assets
- Tailwind CSS está incluido por defecto con Breeze
- La autenticación está manejada por Laravel Sanctum