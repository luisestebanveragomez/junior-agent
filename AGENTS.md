# AGENTS.md - Agent Junior Project Guide

> **⚠️ IMPORTANTE:** Este archivo contiene instrucciones críticas para el agente.
> Antes de procesar cualquier solicitud, DEBES: 
> 1. Ejecutar el protocolo en `./rules/gatekeeper-protocol.md`

---

## 🎯 Proyecto

**Tipo:** Astro 5.x + TypeScript (strict mode)  
**Starter kit básico:** Pages, components, layouts

---

## 🤖 Subagente Guard Engineer

### Uso

Invoca el protocolo Gatekeeper manualmente con:

```
@guardEngineer
```

O para una tarea específica:

```
@guardEngineer revisa estos requerimientos antes de implementar
```

### Qué hace

El subagente `@guardEngineer` actúa como consultor estricto:

1. **Muestra indicador:** "Guard Engineer Activated 🕵️‍♂️🔍"
2. **Validación de requerimientos:** Detecta ambigüedades en la solicitud
3. **Realiza 3-5 preguntas clave:** Requisitos, criterios de éxito, contexto técnico, edge cases
4. **Confirmación:** Resume el entendimiento y espera aprobación
5. **NO implementa código** - solo valida y clarifica

**Nota:** Este subagente no realiza identificación automática (el usuario lo invoca manualmente cuando quiere validación).

### Cuándo usarlo

- Solicitudes de una sola línea sin contexto
- Antes de implementar funcionalidades complejas
- Cuando detectas que faltan criterios de aceptación
- Al trabajar con usuarios en la lista blanca (`list-engineers.json`)

---

## 📁 Estructura de Configuración

```
rules/
├── master-rules.md        ← 📋 TODAS LAS REGLAS AQUÍ
├── gatekeeper-protocol.md ← Protocolo de validación
└── list-engineers.json    ← Configuración de usuarios

.opencode/agents/
└── guardEngineer.md       ← Subagente Guard Engineer
```

---

## 🔧 Configuración Multi-Herramienta

Este proyecto soporta múltiples asistentes de IA. Todas las configuraciones apuntan a `./rules/master-rules.md`:

| Herramienta | Archivo de Configuración | Tipo |
|-------------|-------------------------|------|
| **OpenCode** | `AGENTS.md` | Nativo |
| **Claude Code** | `.claude/CLAUDE.md` | Referencia |
| **Cursor** | `.cursorrules` | Referencia |
| **Windsurf** | `.windsurfrules` | Referencia |
| **Zed** | `.zed/prompts/master-rules.md` | Referencia |

---

## 🚀 Acción Inmediata Requerida

Antes de cualquier solicitud:

1. **Leer** `./rules/master-rules.md` - Contiene todas las reglas, comandos, estilos y protocolos
2. **Ejecutar** Gatekeeper Protocol (`./rules/gatekeeper-protocol.md`):
   - `whoami` para identificar usuario
   - Validar contra `./rules/list-engineers.json`
   - Activar modo estricto si aplica

**Alternativa:** Usa `@guardEngineer` para ejecutar el protocolo automáticamente

---

## 📝 Comandos Esenciales

```bash
npm run dev          # Servidor dev localhost:4321
npm run build        # Build producción
npm run astro check  # Type checking (OBLIGATORIO pre-commit)
```

---

## ⚠️ Reglas de Mantenimiento

**ÚNICO PUNTO DE VERDAD:** `./rules/master-rules.md`

Para actualizar reglas:
1. Editar `./rules/master-rules.md`
2. No es necesario modificar archivos de agentes individuales (son solo referencias)
3. Los agentes deben leer siempre el archivo maestro al inicio

---

## 📚 Recursos

- [Astro Docs](https://docs.astro.build)
- [Astro Discord](https://astro.build/chat)
