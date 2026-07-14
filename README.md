# 💇 Ficha de Peluquería

Sistema web desarrollado para facilitar la gestión diaria de una peluquería, permitiendo administrar clientes, registrar los trabajos realizados y organizar los turnos de manera sencilla.

## 🚀 Tecnologías utilizadas

### Frontend
- Angular
- TypeScript
- HTML5
- CSS3
- Angular Material

### Backend
- ASP.NET Core
- C#
- Entity Framework Core
- SQL Server
- Swagger

## ✨ Funcionalidades

### 👤 Gestión de clientes

- Registrar nuevos clientes.
- Consultar información de cada cliente.
- Editar datos personales.
- Eliminar clientes.

### ✂️ Historial de trabajos

Cada cliente cuenta con un historial independiente donde es posible registrar:

- Fecha del servicio realizado.
- Tipo de trabajo.
- Materiales utilizados.
- Observaciones.
- Consultar trabajos anteriores.

Esto permite mantener un seguimiento completo de los servicios realizados a cada cliente.

### 🧴 Gestión de materiales

En cada trabajo es posible registrar los materiales utilizados para llevar un mejor control de los productos empleados en cada servicio.

### 📅 Gestión de turnos

- Registrar turnos.
- Consultar próximos turnos.
- Asociar cada turno a un cliente.
- Mantener una agenda organizada de citas.

## 📦 Instalación

### Frontend

```bash
cd Frontend
npm install
ng serve
```

### Backend

```bash
cd Backend
dotnet restore
dotnet run
```

## 📖 Documentación

La API cuenta con documentación mediante Swagger.

Una vez iniciada la aplicación:

```
https://localhost:xxxx/swagger
```

## 🧪 Pruebas

Los endpoints de la API fueron probados utilizando **Postman**, verificando el correcto funcionamiento de las operaciones CRUD.

## 🎯 Objetivo del proyecto

Este proyecto fue desarrollado con el objetivo de aplicar conceptos de desarrollo Full Stack utilizando Angular y ASP.NET Core, implementando una arquitectura por capas y una API REST para la administración de clientes, trabajos realizados y turnos de una peluquería.

## 📂 Estructura del proyecto

```
FichaPeluqueria
│
├── Frontend
│   └── Aplicación Angular
│
└── Backend
    └── API ASP.NET Core
```

## 👨‍💻 Autor

**Mariano Humhofe**
