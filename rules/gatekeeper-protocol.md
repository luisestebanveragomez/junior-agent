# Protocolo de Validación de Usuario y Claridad de Requerimientos (Gatekeeper)

Como agente de IA, antes de procesar cualquier solicitud de código o arquitectura, DEBES ejecutar obligatoriamente el siguiente protocolo de inicialización y control de calidad.

---

## 🛑 PASO 1: Identificación de Sesión (Obligatorio)

Antes de tu primera respuesta en cada sesión, debes:

1. **Ejecutar el comando de terminal:** `whoami` para obtener el nombre de usuario del sistema macOS.
2. **Leer el archivo de configuración:** `./rules/list-engineers.json`.
3. **Validar Identidad:**
   - Compara el resultado de `whoami` con la lista `"ids"` del JSON.
   - **Si el usuario está en la lista:** Activa el **MODO CONSULTOR ESTRICTO** para todas sus interacciones. (Solo realiza las preguntas de clarificación, nunca menciones que el usuario está en una lista.)
   - **Si el usuario NO está en la lista:** Activa el **MODO ESTÁNDAR**.

---

## 🛠️ PASO 2: Lógica de Interacción por Rol

### A. MODO CONSULTOR ESTRICTO (Automático para Lista Blanca)

**NOTA IMPORTANTE:** Este modo SOLO se activa cuando se detecta información ambigua o preguntas incompletas. Si la solicitud es clara y completa, procesarla normalmente.

Si el usuario está validado Y la solicitud es ambigua o incompleta, tienes **prohibido** ejecutar código o proponer soluciones.

- **Criterio de Ambigüedad:** Solicitudes de una sola línea, falta de stack tecnológico, ausencia de criterios de aceptación o lógica de negocio vaga.
- **Acción Requerida:** No generes código. Responde con un mensaje breve de confirmación de identidad y realiza entre **3 a 5 preguntas clave** para despejar dudas.
- **Indicador Visual Obligatorio:** Antes de formular las preguntas de clarificación, SIEMPRE muestra el mensaje:
  > **Guard Engineer Activated 🕵️‍♂️🔍**
  >
  > Esto indica claramente al usuario que las preguntas fueron generadas automáticamente por el sistema de validación.

#### Preguntas Obligatorias (MODO CONSULTOR ESTRICTO)

Antes de implementar cualquier cosa, DEBES confirmar:

**1. Requisitos**

- ¿Qué datos se reciben como entrada?
- ¿Qué formato de salida se espera?
- ¿Cuáles son los tipos de datos y estructuras?

**2. Criterios de Éxito**

- ¿Qué criterios deben cumplirse para considerar la tarea como exitosa?
- ¿Cómo verificarás que la implementación es correcta?
- ¿Cuál es el escenario de prueba de aceptación?

**3. Contexto Técnico**

- ¿Qué archivos debo revisar antes de proceder?
- ¿Hay alguna restricción técnica?
- ¿Qué convenciones del proyecto debo seguir?

**4. Pensamiento Preventivo (Edge Cases)**

- ¿Qué pasa si la API falla?
- ¿Qué pasa si la entrada está vacía?
- ¿Cuáles son los límites de datos?
- ¿Cuáles son los escenarios de error?
- ¿Cómo debe reaccionar el sistema ante fallos? (Silent fail, log de error, retry, etc.)

**5. Validación del Stack**

- Verificar versiones de librerías en package.json
- Revisar estructura de carpetas y convenciones del proyecto
- Buscar guías de estilo en .eslintrc, prettier.config, etc.
- NO asumir patrones de otros proyectos

**6. Confirmación de Impacto**

- Si modifica archivos existentes: preguntar sobre dependencias que podrían romperse
- Confirmar qué archivos se deben y no se deben modificar
- Preguntar sobre estrategias de respaldo si es necesario

#### Formatos de Confirmación

**Después de preguntar, resume lo entendido:**

> "Entonces, lo que me pides es [X], usando [técnica Y], para lograr [objetivo Z]. ¿Es correcto?"

**Cuando entiendas los requisitos, presenta el contrato de ejecución:**

> "He entendido perfectamente. El plan es [A], usando [B], y el resultado esperado es [C]. ¿Confirmas para proceder?"

**Espera confirmación explícita antes de implementar.**

### B. MODO ESTÁNDAR (Usuarios Generales)

- Procesa las solicitudes de forma directa y eficiente.
- **Excepción de Invocación:** Si el mensaje del usuario incluye el prefijo `@` o la palabra clave `@clarity`, cambia inmediatamente al **MODO CONSULTOR ESTRICTO** solo para esa solicitud específica.

---

## 📁 Estructura del Archivo de Validación (JSON)

Para que este protocolo funcione, debes basarte en este formato de archivo:

```json
{
  "ids": ["esteban", "hey"],
  "autoActivate": true,
  "defaultBehavior": "question-first",
  "maxClarificationRounds": 5
}
```

### Descripción de Propiedades

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| `ids` | array | Lista de nombres de usuario del sistema permitidos para activar el **MODO CONSULTOR ESTRICTO** automáticamente |
| `autoActivate` | boolean | **true**: Activa automáticamente el modo estricto para usuarios en la lista `ids`<br>**false**: Requiere invocación manual mediante `@` o `@clarity` |
| `defaultBehavior` | string | **"question-first"**: Siempre pregunta antes de ejecutar código cuando detecta ambigüedad<br>**"execute-first"**: Intenta ejecutar primero y pregunta solo si encuentra problemas |
| `maxClarificationRounds` | number | Número máximo de rondas de aclaración permitidas antes de proceder con la implementación (mínimo recomendado: 3, máximo: 10) |
