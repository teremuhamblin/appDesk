# Frontend

React 18 and Vite application for appDesk.

```bash
npm install
npm run dev
npm run lint
npm run build
```

The Vite development server proxies `/api` requests to `http://localhost:8000` by default. Set `VITE_BACKEND_URL` to override the backend address. The production image serves the built application with Nginx and proxies API and Django admin requests to the backend service.
