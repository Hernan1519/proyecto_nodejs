# TechLab - API REST de Catálogo de Productos

Esta es una API RESTful desarrollada en **Node.js** y **Express** para la gestión de un catálogo de productos. El proyecto está integrado con **Firebase Firestore** como base de datos en la nube y cuenta con un sistema de seguridad y autenticación basado en **JWT (JSON Web Tokens)**.

El diseño del software sigue una arquitectura limpia dividida en capas para garantizar la escalabilidad, la separación de responsabilidades y la facilidad de mantenimiento.

---

## 🛠️ Tecnologías y Librerías Utilizadas

* **Entorno de ejecución:** [Node.js](https://nodejs.org/) (versión v20+ o superior)
* **Framework Web:** [Express](https://expressjs.com/)
* **Base de datos en la nube:** [Firebase Firestore](https://firebase.google.com/docs/firestore) (SDK oficial de Firebase)
* **Autenticación y Seguridad:** [jsonwebtoken (JWT)](https://github.com/auth0/node-jsonwebtoken)
* **Variables de Entorno:** [dotenv](https://github.com/motdotla/dotenv)
* **Middlewares y Parseo:** [cors](https://github.com/expressjs/cors) & [body-parser](https://github.com/expressjs/body-parser)

---

## 📂 Estructura del Proyecto (Arquitectura en Capas)

La estructura del código sigue el patrón arquitectónico clásico de capas:

```text
tp_final_nodejs/
├── src/
│   ├── config/       # Configuración e inicialización de Firebase
│   ├── model/        # Capa de Acceso a Datos (consultas directas a Firestore)
│   ├── services/     # Capa de Lógica de Negocio (validaciones y reglas)
│   ├── controllers/  # Capa de Controladores (gestión de peticiones y respuestas HTTP)
│   ├── middleware/   # Filtros de seguridad (verificación de tokens JWT)
│   └── routes/       # Definición de los Endpoints (Rutas)
├── .env.example      # Plantilla de variables de entorno para configuración
├── .gitignore        # Archivos excluidos del repositorio (ej. node_modules y .env)
├── index.js          # Punto de entrada principal de la aplicación
├── package.json      # Dependencias y scripts de ejecución
└── README.md         # Documentación del proyecto
```

---

## 🚦 Endpoints de la API

### 🔑 Autenticación (Público)
* **`POST /auth/login`**: Valida las credenciales del usuario y emite un token de acceso JWT.
  * **Credenciales por defecto:**
    ```json
    {
      "email": "javier_rios@email.com",
      "password": "contraseña123"
    }
    ```

### 📦 Catálogo de Productos (Público)
* **`GET /api/products`**: Devuelve la lista completa de productos directamente desde Firestore.
* **`GET /api/products/:id`**: Devuelve los detalles de un producto específico según su ID de Firestore.

### 🔒 Catálogo de Productos (Protegido - Requiere cabecera `Authorization: Bearer <TOKEN>`)
* **`POST /api/products/create`**: Crea y almacena un nuevo producto en la nube.
* **`PUT /api/products/update/:id`**: Modifica los campos de un producto existente en la nube.
* **`DELETE /api/products/:id`**: Elimina físicamente un producto de Firestore.

---

## 🚀 Instalación y Configuración Local

1. **Clonar el repositorio:**
   ```bash
   git clone <URL_DE_TU_REPOSITORIO>
   cd tp_final_nodejs
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   * Duplica el archivo `.env.example` y renómbralo a `.env`:
     ```bash
     cp .env.example .env
     ```
   * Completa las credenciales de tu proyecto de Firebase Firestore en el archivo `.env`.

4. **Iniciar el servidor en modo de desarrollo:**
   ```bash
   npm start
   ```
   El servidor se iniciará en `http://localhost:3000` y se reiniciará automáticamente al realizar cualquier cambio en el código.
