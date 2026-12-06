# Centro de administración de Valeria Bautista

El panel está disponible en `/admin`. La cuenta propietaria autorizada en la aplicación es `valeriabtru@gmail.com`. El correo no concede acceso por sí solo: debe existir como usuario de Supabase Auth y las políticas de PostgreSQL verifican `auth.uid()` contra esa cuenta. No se debe guardar contraseñas, claves de servicio ni tokens en el repositorio.

## 1. Configuración

1. Crear o seleccionar un proyecto de Supabase bajo control de la propietaria.
2. En Authentication, crear/invitar el usuario propietario `valeriabtru@gmail.com` y establecer una contraseña robusta. Activar confirmación de correo y recuperación segura.
3. Configurar estas variables en el entorno de despliegue y desarrollo:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY` (clave publicable/anon; nunca una service-role key).
4. Instalar la dependencia `@supabase/supabase-js` según el gestor del proyecto.
5. Ejecutar el SQL de `docs/sql/owner-cms.sql` desde el SQL Editor de Supabase. Incluye tablas, RLS y bucket para imágenes, video y audio, además de opiniones moderadas.
6. En Auth > URL Configuration, permitir el dominio de producción y los dominios de preview aprobados. No añadir comodines innecesarios.

## 2. Límites de seguridad

- La interfaz comprueba el correo autorizado, pero **la protección real depende de RLS**. No confiar en una condición de React como control de acceso.
- Solo el usuario cuya identidad Auth coincide con el correo propietario puede crear, editar o borrar contenido.
- Los elementos multimedia públicos solo se muestran cuando `published = true`.
- Las opiniones se guardan como pendientes y no se muestran hasta que Valeria las aprueba en `/admin`. La política RLS permite al público leer únicamente opiniones aprobadas y publicadas. La autorización de publicación debe conservarse junto al registro.
- La tabla de opiniones permite inserciones anónimas moderadas. Antes de producción con tráfico público, añadir protección anti-spam/rate limiting (por ejemplo, Turnstile validado en servidor o una Edge Function con límites); RLS por sí sola no limita la frecuencia de envío.
- El bucket `valeria-media` es público para lectura de medios publicados; la subida, actualización y eliminación requieren sesión de la propietaria. Para material confidencial, usar un bucket privado.
- Las URL externas se deben limitar a fuentes con derechos de uso. No se debe descargar ni republicar contenido de redes sociales sin autorización de Valeria o de quien posea los derechos.
- Los archivos de video grandes deberían alojarse en un proveedor de streaming con transcodificación; Supabase Storage sirve para un MVP y archivos moderados. El CMS acepta audio/voiceover con límites de tamaño y MIME, pero conviene validar los límites del proveedor de almacenamiento y la duración de audio/video en producción.
- Configurar límites de tamaño/MIME en Storage y una política de retención/backups antes de producción.

## 3. Estado de integración

El panel puede iniciar sesión, administrar ajustes y registrar/subir medios una vez configurados Supabase y las tablas. La página pública consulta `site_settings`, `site_media` y las opiniones aprobadas/publicadas cuando Supabase está configurado. `/admin` permite revisar, aprobar, retirar o eliminar opiniones, además de gestionar los medios. Mientras no se configuren las credenciales, el SQL y la cuenta de Auth, usa el portafolio estático como respaldo. Valida el flujo completo de subida y publicación en una vista previa desplegada antes de producción. No se deben presentar datos de ejemplo como contenido real de Valeria.

## 4. Referencias de diseño investigadas

- Site Builder Report, *20+ Inspiring UGC Portfolio Examples*: muestra portfolios con showreel, precios visibles, nichos y personalidad editorial: https://www.sitebuilderreport.com/inspiration/ugc-portfolios
- Influencer Marketing Hub, *UGC Creator Portfolio*: recomienda claridad de nicho, variedad de formatos, muestras reales y contacto sencillo: https://influencermarketinghub.com/ugc-portfolio/
- Wix, *How to create a UGC portfolio*: casos de portafolios con casos, personalidad y navegación clara: https://www.wix.com/blog/how-to-create-a-ugc-portfolio
- Newcollab, *UGC Portfolio Examples*: destaca videos verticales, nichos claros y enlaces a muestras verificables: https://newcollab.co/ugc-portfolio-examples
- UGC Creator Portfolio, *Best UGC portfolio websites*: compara Canva, Notion, Beacons, Passionfroot y Collabstr: https://ugccreatorportfolio.com/best/ugc-portfolio-websites

No hay una clasificación universal y verificable de los “50 mejores” sitios. Se recomienda evaluar una muestra amplia con criterios comunes en vez de afirmar un ranking absoluto.


## 5. Opiniones de clientes y marcas

- La sección pública no inventa testimonios: inicia con un estado vacío hasta que existan opiniones reales aprobadas.
- El formulario pide consentimiento explícito para publicación. El envío crea un registro con `approved = false` y `published = false`.
- Valeria debe confirmar que la persona está autorizada para hablar por la marca y que el texto puede publicarse. Una marca listada en el portafolio no equivale a un aval.
- Aplicar la migración SQL actualizada antes de habilitar el formulario. Si la tabla no existe, el formulario informa del error y el sitio público continúa funcionando.
- No usar datos de prueba o testimonios inventados en producción. El flujo necesita una prueba de extremo a extremo en el proyecto Supabase real y con la cuenta propietaria.
