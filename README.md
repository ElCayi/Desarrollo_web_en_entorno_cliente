# API Series - Angular SPA

Aplicacion web de una sola pagina (SPA) desarrollada con Angular 18 que consume una API REST publica para gestionar un catalogo de series de television.

## Instalacion y ejecucion

### Requisitos previos

- Node.js 18 o superior
- npm 9 o superior
- Angular CLI 18

Abrir el navegador en `http://localhost:4200`

## Servicio de Series (SeriesService)

El servicio `SeriesService` es el encargado de toda la comunicacion HTTP con la API REST externa. Esta decorado con `@Injectable({ providedIn: 'root' })`, lo que significa que Angular crea una unica instancia global (singleton) disponible en toda la aplicacion.

### Metodos

- **getAll()**: Realiza una peticion GET a `https://peticiones.online/api/series`. La API devuelve directamente un array de objetos Serie en formato JSON. El metodo retorna un `Observable<Serie[]>` que los componentes pueden suscribirse para recibir los datos de forma asincrona.

- **create(serie)**: Realiza una peticion POST a la misma URL, enviando un objeto Serie en el cuerpo de la peticion. La API responde con el objeto creado, incluyendo un `id` asignado. Retorna un `Observable<Serie>`.

### Inyeccion de dependencias

El servicio utiliza `inject(HttpClient)` para obtener el cliente HTTP de Angular. Esto es posible gracias a que en `app.config.ts` se registra `provideHttpClient()` como provider de la aplicacion.

### Flujo de datos

1. El componente Home se inicializa y llama a `seriesService.getAll()`
2. El servicio lanza la peticion HTTP GET
3. Al recibir la respuesta, el Observable emite el array de series
4. El componente almacena los datos y la plantilla se actualiza automaticamente
