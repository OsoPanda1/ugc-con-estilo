# Centro de administración de Valeria Bautista

El panel está disponible en `/admin`. La cuenta propietaria autorizada en la aplicación es `valeriabtru@gmail.com`. El correo no concede acceso por sí solo: debe existir como usuario de Supabase Auth y las políticas de PostgreSQL verifican `auth.uid()` contra esa cuenta. No se debe guardar contraseñas, claves de servicio ni tokens en el repositorio.

## 1. Configuración

1. Crear o seleccionar un proyecto de Supabase bajo control de la propietaria.
2. En Authentication, crear/invitar el usuario propietario `valeriabtru@gmail.com` y establecer una contraseña robusta. Activar confirmación de correo y recuperación segura.
3. Configurar estas variables en el entorno de despliegue y desarrollo:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY` (clave publicable/anon; nunca una service-role key).
4. Instalar la dependencia `@supabase/supabase-js` según el gestor del proyecto.
5. Ejecutar el SQL de `docs/sql/owner-cms.sql` desde el SQL Editor de Supabase.
6. En Auth > URL Configuration, permitir el dominio de producción y los dominios de preview aprobados. No añadir comodines innecesarios.

## 2. Límites de seguridad

- La interfaz comprueba el correo autorizado, pero **la protección real depende de RLS**. No confiar en una condición de React como control de acceso.
- Solo el usuario cuya identidad Auth coincide con el correo propietario puede crear, editar o borrar contenido.
- Los elementos multimedia públicos solo se muestran cuando `published = true`.
- El bucket `valeria-media` es público para lectura de medios publicados; la subida, actualización y eliminación requieren sesión de la propietaria. Para material confidencial, usar un bucket privado.
- Las URL externas se deben limitar a fuentes con derechos de uso. No se debe descargar ni republicar contenido de redes sociales sin autorización de Valeria o de quien posea los derechos.
- Los archivos de video grandes deberían alojarse en un proveedor de streaming con transcodificación; Supabase Storage sirve para un MVP y archivos moderados.
- Configurar límites de tamaño/MIME en Storage y una política de retención/backups antes de producción.

## 3. Estado de integración

El panel puede iniciar sesión, administrar ajustes y registrar/subir medios una vez configurados Supabase y las tablas. La página pública ya consulta `site_settings` y `site_media` publicados cuando Supabase está configurado. Mientras no se configuren las credenciales, el SQL y la cuenta de Auth, usa el portafolio estático como respaldo. Valida el flujo completo de subida y publicación en una vista previa desplegada antes de producción. No se deben presentar datos de ejemplo como contenido real de Valeria.

## 4. Referencias de diseño investigadas

- Site Builder Report, *20+ Inspiring UGC Portfolio Examples*: muestra portfolios con showreel, precios visibles, nichos y personalidad editorial: https://www.sitebuilderreport.com/inspiration/ugc-portfolios
- Influencer Marketing Hub, *UGC Creator Portfolio*: recomienda claridad de nicho, variedad de formatos, muestras reales y contacto sencillo: https://influencermarketinghub.com/ugc-portfolio/
- Wix, *How to create a UGC portfolio*: casos de portafolios con casos, personalidad y navegación clara: https://www.wix.com/blog/how-to-create-a-ugc-portfolio
- Newcollab, *UGC Portfolio Examples*: destaca videos verticales, nichos claros y enlaces a muestras verificables: https://newcollab.co/ugc-portfolio-examples
- UGC Creator Portfolio, *Best UGC portfolio websites*: compara Canva, Notion, Beacons, Passionfroot y Collabstr: https://ugccreatorportfolio.com/best/ugc-portfolio-websites

No hay una clasificación universal y verificable de los “50 mejores” sitios. Se recomienda evaluar una muestra amplia con criterios comunes en vez de afirmar un ranking absoluto.
