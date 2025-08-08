# Fondos UI

## Descripción
Front para gestionar inversiones en fondos. Permite suscribirse y cancelar suscripciones a fondos, así como consultar el historial de transacciones, conectándose a un backend REST.

## Funcionalidades
- **Suscripción a fondo**: Ingresa el ID del fondo y el canal de notificación (Email/SMS) para suscribirte.
- **Cancelación de suscripción**: Cancela tu suscripción proporcionando el ID del fondo y el canal de notificación.
- **Historial de transacciones**: Visualiza y actualiza tu historial de movimientos en fondos.

## Tecnologías
- React + Vite
- Tailwind CSS
- Axios
- TypeScript

## Instalación y ejecución

1. Clona el repositorio:
   ```
   git clone https://github.com/DiegoSoftwareDeveloper/funds-ui.git
   
   cd funds-ui
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

3. Configura el archivo `.env` con la URL de tu backend REST:
   ```
   VITE_API_URL=http://localhost:5130/api
   ```
   o prod

   ```
   #VITE_API_URL=http://localhost:7135/api
   ```

4. Inicia el servidor de desarrollo:
   ```
   npm run dev
   ```

5. Abre tu navegador en `http://localhost:5173` (o el puerto que indique Vite).

## Endpoints consumidos

- **POST** `/fondos/suscribir`
- **POST** `/fondos/cancelar`
- **GET** `/fondos/transacciones`

## Estructura de archivos

```
funds-ui
├── src
│   ├── components
│   │   ├── FundSubscription.tsx
│   │   ├── CancelSubscription.tsx
│   │   ├── TransactionHistory.tsx
│   │   └── HeaderTabs.tsx
│   ├── api
│   │   └── apiClient.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── .env
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Personalización

- Los estilos se gestionan con Tailwind CSS.
- La URL del backend se configura en el archivo `.env`.
- Los componentes están desacoplados y son fáciles de modificar.

## Autor

Diego Alejandro Barreto Lopez

[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/diego-alejandro-barreto-l%C3%B3pez-4430b6185/)