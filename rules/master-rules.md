# Master Rules - Reglas Centrales del Proyecto

> **📋 ARCHIVO MAESTRO**
> Este archivo contiene todas las reglas comunes del proyecto.
> Todas las configuraciones específicas de herramientas (Cursor, Windsurf, Zed, Claude, OpenCode)
> deben sincronizarse con este archivo.
> 
> **Última actualización:** 2026-02-14

---

## 🎯 Proyecto

**Tipo:** Astro 5.x con TypeScript (modo estricto)  
**Descripción:** Starter kit básico con pages, components y layouts

---

## 🔧 Comandos de Build

```bash
npm install          # Instalar dependencias
npm run dev          # Servidor dev en localhost:4321
npm run build        # Build producción → ./dist/
npm run preview      # Preview local del build
npm run astro check  # Type checking con Astro
```

### Testing

```bash
npx astro add vitest           # Añadir testing
npm run test                   # Ejecutar tests
npx vitest run <archivo>       # Test específico
npx vitest                     # Modo watch
```

**Pre-commit obligatorio:** `npm run astro check`

---

## 📝 Guías de Estilo

### Indentación

- **Astro/HTML:** Tabs
- **TypeScript/JavaScript:** 2 espacios

### Quotes

- **HTML:** Double quotes (`"`)
- **JS/TS:** Single quotes (`'`)

### Convenciones de Nombres

| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Components | PascalCase | `Welcome.astro` |
| Pages | kebab-case | `about-us.astro` |
| Utilities | camelCase | `formatDate.ts` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT` |
| Interfaces | PascalCase | `UserProfile` |

### TypeScript

- Siempre definir tipos explícitos para parámetros y retornos
- Evitar `any` - usar `unknown` cuando el tipo es desconocido
- Proyecto usa `astro/tsconfigs/strict`

### Astro Components

- Frontmatter YAML en code fence: `--- ... ---`
- Imports relativos: `import Layout from '../layouts/Layout.astro'`
- Scripts dentro del componente o inline handlers
- Estilos scoped en `<style>` al final
- Exportar interface Props para componentes reutilizables

### Imports

```typescript
// Locales
import Welcome from '../components/Welcome.astro';
import Layout from '../layouts/Layout.astro';

// Assets
import astroLogo from '../assets/astro.svg';
```

### CSS/Styling

- Usar `<style>` blocks scoped de Astro
- Preferir CSS custom properties para valores de tema
- Usar flexbox y grid para layout
- Mobile-first responsive design
- Agrupar estilos relacionados

### Manejo de Errores

- Usar try/catch para operaciones async
- Dejar que TypeScript capture errores de tipo en compile time
- Usar error boundaries de Astro donde aplique
- Siempre manejar errores potenciales en input de usuario

---

## 📁 Estructura de Archivos

```
src/
├── assets/       # Static assets (imágenes, fonts, etc.)
├── components/   # Componentes Astro reutilizables
├── layouts/      # Layouts de página
└── pages/        # Rutas (file-based routing)
public/
└── favicon.*     # Archivos estáticos servidos as-is
```

### Patrones Comunes

**Nueva Página:**
1. Crear `src/pages/page-name.astro`
2. Importar layout y envolver contenido
3. Accesible en `/page-name`

**Nuevo Componente:**
1. Crear `src/components/ComponentName.astro`
2. Usar frontmatter para imports/lógica
3. Exportar interface Props si es reutilizable

```astro
---
interface Props {
  title: string;
}

const { title } = Astro.props;
---
<h1>{title}</h1>
```

---

## 🔐 Protocolo Gatekeeper

**Archivo de configuración:** `./rules/list-engineers.json`

**Subagente:** `@guardEngineer` (OpenCode)

### Invocación Manual (OpenCode)

El subagente `@guardEngineer` está disponible para validar requerimientos antes de implementar.

**Uso:**
```
@guardEngineer
```

O con contexto específico:
```
@guardEngineer revisa estos requerimientos antes de implementar
```

**Qué hace:**
- Muestra: **"Guard Engineer Activated 🕵️‍♂️🔍"**
- Realiza 3-5 preguntas de clarificación sobre requisitos, criterios de éxito, contexto técnico y edge cases
- Resume el entendimiento y pide confirmación
- **NO implementa código** - solo valida y clarifica

**Archivo del subagente:** `.opencode/agents/guardEngineer.md`

```json
{
  "ids": ["esteban", "juan", "maria", "pedro"],
  "autoActivate": true,
  "defaultBehavior": "question-first",
  "maxClarificationRounds": 5
}
```

### Comportamiento

- **Automático:** Si `whoami` está en `ids` y `autoActivate` es true → **MODO CONSULTOR ESTRICTO**
- **Manual:** Usar `@` o `@clarity` en el mensaje para activar modo estricto

### Modo Consultor Estricto

**Solo se activa cuando:**
- Solicitud de una línea
- Falta stack tecnológico
- Sin criterios de aceptación
- Lógica de negocio vaga

**Acciones obligatorias:**

1. **Identificación:** Ejecutar `whoami` y validar contra `list-engineers.json`
2. **Mensaje visual:** Mostrar **"Guard Engineer Activated 🕵️‍♂️🔍"**
3. **Preguntas clave (3-5):**
   - Requisitos: entrada, salida, tipos de datos
   - Criterios de éxito: qué debe cumplirse, cómo verificar
   - Contexto técnico: archivos a revisar, restricciones
   - Edge cases: fallos de API, entradas vacías, límites
   - Validación de stack: versiones, estructura, guías de estilo
   - Impacto: dependencias afectadas, archivos a modificar

4. **Confirmación:**
   - "Entonces, lo que me pides es [X], usando [Y], para lograr [Z]. ¿Es correcto?"
   - "He entendido perfectamente. El plan es [A], usando [B], resultado [C]. ¿Confirmas?"

**Esperar confirmación explícita antes de implementar.**

---

## 📚 Recursos

- [Astro Docs](https://docs.astro.build)
- [Astro Discord](https://astro.build/chat)

---

## 🔄 Mantenimiento

Al modificar este archivo, actualizar también:
- `AGENTS.md` (OpenCode)
- `.cursorrules` (Cursor)
- `.windsurfrules` (Windsurf)
- `.claude/CLAUDE.md` (Claude Code)
- `.zed/prompts/master-rules.md` (Zed)
