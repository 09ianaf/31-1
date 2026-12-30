# Sorpresa de Año Nuevo para Erika 💚

Web especial para recibir 2027. Diseño elegante en negro y dorado, con cuenta atrás, una pequeña cinemática y tres apartados para los regalos.

## Publicar con GitHub Pages

1. Entra en **Settings → Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Elige la rama **main** y la carpeta **/(root)**.
4. Guarda. GitHub publicará la web en `https://09ianaf.github.io/31-1/`.

## Personalizar

Edita `config.js`:

- `websiteUrl`: enlace de vuestra página web.
- `canvaUrl`: enlace compartible de la presentación de Canva; se generará el QR automáticamente.
- `christmasGifts`: añade objetos con `title`, `description` y, opcionalmente, `url`.

Ejemplo:

```js
christmasGifts: [
  { title: "Una sorpresa", description: "Hecha con cariño", url: "https://ejemplo.com" }
]
```

La cuenta atrás termina el **1 de enero de 2027 a las 00:00**, hora peninsular española. El botón «Abrir» aparece al llegar ese momento.

**Nota:** el QR usa un servicio externo de generación. La presentación de Canva debe tener un enlace compartible que Erika pueda abrir.
