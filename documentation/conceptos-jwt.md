# Conceptos Esenciales de Autenticación JWT

## 🔑 Conceptos Fundamentales de JWT

### 1. **¿Qué es un JWT?**
- **J**SON **W**eb **T**oken - un formato de token compacto y seguro para URLs
- Contiene tres partes separadas por puntos: `header.payload.signature`
- Autocontenido: lleva toda la información necesaria sobre el usuario

### 2. **Estructura del JWT**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJqb2huIn0.abc123...
    [HEADER/ENCABEZADO]                    [PAYLOAD/CARGA ÚTIL]      [SIGNATURE/FIRMA]
```

- **Header (Encabezado)**: Algoritmo (HS256) y tipo de token (JWT)
- **Payload (Carga útil)**: Datos del usuario (id, username, email) - **¡NO está encriptado, solo codificado en base64!**
- **Signature (Firma)**: Prueba que el token no ha sido alterado

### 3. **Cómo Funciona la Firma**
```javascript
// El servidor crea el token con una CLAVE SECRETA
const token = jwt.sign(userData, SECRET_KEY);

// El servidor verifica el token con la MISMA CLAVE SECRETA
const decoded = jwt.verify(token, SECRET_KEY);
```
- Se debe usar el **mismo secreto** para firmar Y verificar
- Si los secretos no coinciden → error "firma inválida"
- Si el token es modificado → la firma no coincidirá → inválido

### 4. **Flujo de Autenticación**

#### Diagrama del Flujo Completo

```
┌─────────────────────────────────────────────────────────────────────┐
│                     FLUJO DE AUTENTICACIÓN JWT                       │
└─────────────────────────────────────────────────────────────────────┘

┌──────────┐                                              ┌──────────┐
│          │                                              │          │
│ CLIENTE  │                                              │ SERVIDOR │
│ (React)  │                                              │ (Express)│
│          │                                              │          │
└────┬─────┘                                              └────┬─────┘
     │                                                         │
     │  1. POST /api/auth/register                            │
     │     { username, email, password }                      │
     ├────────────────────────────────────────────────────────>│
     │                                                         │
     │                                    2. Valida datos      │
     │                                    3. Hash password     │
     │                                    4. Guarda usuario    │
     │                                    5. Crea JWT token    │
     │                                       jwt.sign({...},   │
     │                                         SECRET_KEY)     │
     │                                                         │
     │  6. Respuesta: { token, user }                         │
     │<────────────────────────────────────────────────────────┤
     │                                                         │
     │  7. Guarda token en localStorage                       │
     │     localStorage.setItem('token', token)               │
     │                                                         │
     │                                                         │
┌────┴──────────────────────────────────────────────────────────────┐
│              TOKEN GUARDADO EN EL CLIENTE                          │
│   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlc...      │
└────┬──────────────────────────────────────────────────────────────┘
     │                                                         │
     │  8. GET /api/protected/dashboard                       │
     │     Headers: {                                          │
     │       Authorization: "Bearer eyJhbGc..."                │
     │     }                                                   │
     ├────────────────────────────────────────────────────────>│
     │                                                         │
     │                                    9. Middleware:       │
     │                                       - Extrae token    │
     │                                       - jwt.verify()    │
     │                                       - Valida firma    │
     │                                                         │
     │                                    ✓ Token válido       │
     │                                    10. Acceso permitido │
     │                                                         │
     │  11. Respuesta: { message, user, data }                │
     │<────────────────────────────────────────────────────────┤
     │                                                         │
     │  12. Muestra Dashboard                                 │
     │                                                         │
     └                                                         ┘


┌─────────────────────────────────────────────────────────────────────┐
│                  ESCENARIO: TOKEN INVÁLIDO                          │
└─────────────────────────────────────────────────────────────────────┘

     ┌                                                         ┐
     │                                                         │
     │  GET /api/protected/dashboard                          │
     │  Authorization: "Bearer token_modificado_o_expirado"   │
     ├────────────────────────────────────────────────────────>│
     │                                                         │
     │                                    Middleware:          │
     │                                    jwt.verify()         │
     │                                    ✗ Error!             │
     │                                                         │
     │  401 Unauthorized                                       │
     │  { message: "Token is not valid" }                     │
     │<────────────────────────────────────────────────────────┤
     │                                                         │
     │  Redirige a Login                                      │
     │                                                         │
     └                                                         ┘
```

#### Flujo Paso a Paso (Texto)
```
1. Usuario inicia sesión → Servidor valida credenciales
2. Servidor crea JWT con datos del usuario + lo firma con secreto
3. Servidor envía el token al cliente
4. Cliente guarda el token (localStorage/cookies)
5. Cliente envía el token en cada petición: Authorization: Bearer <token>
6. Servidor verifica la firma del token antes de permitir acceso
```

### 5. **Puntos Importantes de Seguridad**

**✅ HACER:**
- Usar HTTPS en producción (los tokens pueden ser robados por HTTP)
- Mantener JWT_SECRET largo, aleatorio y **nunca subirlo a git**
- Establecer tiempos de expiración razonables (1 hora es bueno para aprender)
- Validar tokens en cada ruta protegida
- Guardar tokens en localStorage (simple) o httpOnly cookies (más seguro)

**❌ NO HACER:**
- Poner datos sensibles en el payload (contraseñas, tarjetas de crédito)
- Usar secretos débiles como "secret123"
- Compartir tokens entre usuarios
- Confiar en tokens expirados

### 6. **Errores Comunes**

**"Invalid signature" (Firma inválida)** - Generalmente significa:
- El token fue creado con un secreto, verificado con otro diferente
- El servidor se reinició y el SECRET cambió (si usas un secreto aleatorio)
- El token fue modificado manualmente

**"Token expired" (Token expirado)** - El tiempo de vida del token se excedió

**"No token provided" (No se proporcionó token)** - Falta el header Authorization

### 7. **Sin Estado vs Con Estado**
- **JWT = Sin Estado (Stateless)**: El servidor no guarda tokens, solo verifica la firma
- **Sesiones = Con Estado (Stateful)**: El servidor guarda datos de sesión en memoria/base de datos
- Ventaja de JWT: escala mejor, no necesita almacenamiento en el servidor
- Ventaja de Sesiones: se puede revocar inmediatamente

### 8. **Uso en el Mundo Real**
- Usado por: Auth0, Firebase, la mayoría de APIs modernas
- Las apps móviles aman los JWTs (no necesitan cookies)
- Los microservicios pueden verificar tokens sin llamar al servicio de autenticación

### 9. **Limitaciones a Discutir**
- No se pueden revocar tokens antes de la expiración (a menos que agregues una lista negra)
- El tamaño del token crece con más datos en el payload
- Se necesitan refresh tokens para sesiones de larga duración

### 10. **Consejos para Pruebas**
- Usa [jwt.io](https://jwt.io) para decodificar e inspeccionar tokens
- Copia el token desde DevTools del navegador → pestaña Network
- Prueba con curl o Postman para entender el flujo
- Rompe cosas intencionalmente: secreto incorrecto, token modificado, token expirado

## 📚 Conceptos Adicionales para Estudiantes Avanzados

### **Diferencia entre Autenticación y Autorización**
- **Autenticación**: "¿Quién eres?" (login con usuario/contraseña)
- **Autorización**: "¿Qué puedes hacer?" (permisos, roles)
- JWT maneja ambos: identifica al usuario Y puede llevar información de roles

### **¿Por qué NO Guardar la Contraseña en el Token?**
- El payload es visible (solo base64, no encriptado)
- Cualquiera puede decodificar y ver el contenido
- Solo guarda datos NO sensibles (id, username, email, roles)

### **Refresh Tokens**
- Access Token: vida corta (15 min - 1 hora)
- Refresh Token: vida larga (7-30 días)
- Cuando expira el access token, usa el refresh token para obtener uno nuevo
- Más seguro: si roban el access token, solo funciona por poco tiempo

### **Almacenamiento del Token**

**localStorage:**
- ✅ Simple de implementar
- ✅ Funciona en todos los navegadores
- ❌ Vulnerable a XSS (Cross-Site Scripting)

**httpOnly Cookies:**
- ✅ Más seguro contra XSS
- ✅ El navegador lo envía automáticamente
- ❌ Vulnerable a CSRF (necesita protección adicional)

### **Ejercicios Prácticos para Estudiantes**

1. **Ver el Token**: Copia un token de DevTools y pégalo en jwt.io
2. **Modificar el Payload**: Cambia un carácter del token → observa "firma inválida"
3. **Cambiar el Secret**: Modifica JWT_SECRET en .env → los tokens viejos fallan
4. **Expiración**: Cambia JWT_EXPIRES_IN a "10s" → observa la expiración
5. **Sin Token**: Intenta acceder a `/api/protected/dashboard` sin Authorization header

### **Preguntas para Reflexionar**

1. ¿Por qué es importante HTTPS al usar JWT?
2. ¿Qué pasa si alguien roba tu token?
3. ¿Cómo evitarías que un token robado sea usado?
4. ¿Qué información NO deberías poner en un JWT?
5. ¿Cuál es la diferencia entre JWT y una sesión tradicional?

## 🎯 Resumen para Estudiantes

**JWT en 3 pasos:**
1. **Login** → Servidor crea y firma el token
2. **Guardar** → Cliente guarda el token
3. **Usar** → Cliente envía el token en cada petición

**Regla de Oro:** El JWT es como una credencial digital. ¡Protégela como protegerías tu identificación física!
