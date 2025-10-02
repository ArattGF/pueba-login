## Pasos para hacer funcionar la aplicación
Para poder iniciar la aplicación se necesita tener ciertas cosas:

**Backend**
- Puerto de backend

**Base de datos**
 - Tipo de base de datos
 - Host
 - Puerto
 - Usuario y contraseña
 - Nombre de base de datos

**JWT**
- Frase secreta

**Frontend**
- Url de API

> Estos elementos son los que se solicitan en los dos archivos de .env

frontend/.env
```
    VITE_BASE_URL=
```

backend/.env
```
DATABASE=
DB_HOST=
DB_PORT=
DB_USERNAME=
DB_PASSWORD=
DB_NAME=
JWT_SECRET=
PORT=
```

**Backend**

Cuando esto este lleno estos archivos abra una ventana de cmd, use `cd` para acceder a la carpeta `backend` para ejecutar `npm i` para instalar las depencencias necesarias, despues  `npm run migration:run` para verificar que las migraciones esten debidamente instaladas.

```shell
cd frontend
npm i
npm run migration:run
```
Si se ejecuta con ningun error prosiga a ejecutar `npm run start:dev`

```shell
npm run start:dev
```
Se creará la aplicacion en el `puerto que se escoja en .env` en caso de que este desocupado. Con esto se podrá llenar el archivo `.env` de la carpeta Frontend.

Para probarla se puede abrir una ventana de cmd y ejecutar el siguiente comando:
```shell
curl -X POST http://localhost:8081/auth/login -H "Content-Type: application/json" -d "{\"username\": \"admin\", \"password\": \"123456\"}"
```


**Frontend**

Con la variable de entorno debidamente ingresada solo será necesario ejecutar en otra ventana `cd backend` para entrar a la carpeta, `npm i` para instalar las dependencias necesarias y `npm run dev` en  lo que ejecutará la aplicación en el puerto `3000` si está desocupado

```shell
cd backend
npm i
npm run dev
```

Al entrar a la aplicacion web te redirigirá a el login. aqui escribe estas credenciales:

|   Usuario | Contraseña  |
| ------------ | ------------ |
|  admin  | 123456  |

Despues presiona LOGIN


