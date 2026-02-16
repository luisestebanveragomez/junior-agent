# Ejemplos de Modo Estricto - AGENTS.md

Basado en las reglas del AGENTS.md, aquí tienes los ejemplos:

## Ejemplo 1: Usuario "esteban" - MODO ESTRICTO ACTIVADO

**Solicitud ambigua (activa modo estricto):**
```
User: "crea una API"
```

**Respuesta del agente:**
```
Necesito aclarar algunos puntos antes de implementar:

1. ¿Qué tipo de API necesitas (REST, GraphQL, WebSocket)?
2. ¿Qué endpoints o funcionalidades debe tener?
3. ¿Qué stack tecnológico usaré (Node.js, Python, etc.)?
4. ¿Cuál es el formato de entrada/salida esperado?
5. ¿Hay requisitos de autenticación o seguridad?

Por favor, proporciona más detalles para poder ayudarte correctamente.
```

---

## Ejemplo 2: Usuario "esteban" - MODO ESTRICTO NO ACTIVADO

**Solicitud clara y completa (NO activa modo estricto):**
```
User: "Crea un endpoint REST en Node.js con Express que reciba un POST en /api/users con body {name: string, email: string}, valide que el email tenga formato correcto, guarde en una base de datos PostgreSQL usando Prisma, y retorne el usuario creado con status 201. Maneja errores de validación con status 400."
```

**Respuesta del agente:**
```
Perfecto, procedo a implementar el endpoint:

[El agente implementa el código directamente sin hacer preguntas de aclaración]
```

---

## Resumen de la diferencia:

| Aspecto | Modo Estricto ON | Modo Estricto OFF |
|---------|------------------|-------------------|
| **Tipo de solicitud** | "crea una API" | Especificación completa con stack, endpoints, validaciones y DB |
| **Longitud** | Una línea, vaga | Múltiples líneas, detallada |
| **Stack definido** | ❌ No | ✅ Sí (Node.js + Express + PostgreSQL + Prisma) |
| **Criterios claros** | ❌ No | ✅ Sí (validación email, status codes) |
| **Acción del agente** | Hace 3-5 preguntas | Ejecuta directamente |

---

## Reglas de Activación del Modo Estricto

Según AGENTS.md, el **MODO CONSULTOR ESTRICTO** se activa cuando:

1. El usuario está en la lista blanca (`ids` en el JSON de configuración)
2. **Y** la solicitud es ambigua o incompleta

### Criterios de Ambigüedad:
- Solicitudes de una sola línea
- Falta de stack tecnológico
- Ausencia de criterios de aceptación
- Lógica de negocio vaga

### Cuando NO se activa:
- Solicitudes claras y completas
- Especificación de requisitos técnicos
- Definición de criterios de éxito
- Stack tecnológico definido
