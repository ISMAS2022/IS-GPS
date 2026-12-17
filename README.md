# IS+GPS — app instalable

Página que permite instalar IS+GPS como app (Android, iPhone y PC) con su logo.
Solo contiene el logo y el enlace a la web app; no guarda datos ni claves.
El código fuente está en el repositorio privado de ISMAS (carpeta `instalable/`).

- Chofer: https://ismas2022.github.io/IS-GPS/
- Administración: https://ismas2022.github.io/IS-GPS/admin/
- Supervisor: https://ismas2022.github.io/IS-GPS/supervisor/

## Instalar en Android
Abrir el enlace en **Chrome** → menú ⋮ → **Instalar app** (no "Crear acceso directo").
Queda en el cajón de aplicaciones como IS+GPS, con su ícono y sin barra del navegador.

## Dominio propio (opcional, por ejemplo gps.ismas.cl)
1. En el DNS de ismas.cl crear un registro **CNAME**: `gps` → `ismas2022.github.io`.
2. Cuando el DNS responda, en Settings → Pages → Custom domain escribir `gps.ismas.cl`, guardar y marcar **Enforce HTTPS**.
3. Cambiar `https://ismas2022.github.io/IS-GPS/` por `https://gps.ismas.cl/` en los tres `index.html` (vistas previas)
   y la propiedad `ICONO_URL` de Apps Script.
Las apps ya instaladas desde la dirección anterior hay que reinstalarlas desde la nueva.
