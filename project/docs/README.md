# Tafi Design System

> Tokens, variables CSS y fundamentos visuales de la marca Tafi.  
> Mantenido por **Dinámico × Tafi** — Última actualización: Abril 2026

---

## Recursos clave

| Recurso | Link |
|---|---|
| 🎨 Figma — BrandSystem | [Abrir](https://www.figma.com/design/O84Ihn4l9BdJipgsfZS7Q2/Tafi---BrandSystem) |
| 🧩 Figma — Core Components | [Abrir](https://www.figma.com/design/nQ6I6UgTgWZXn1lZur0K3t/Tafi---Core-Components-V1.0) |
| 📱 Figma — Portal de Personas | [Abrir](https://www.figma.com/design/z2YN6hitniR7DaaBIYe2hO/Personas-Design) |
| 📖 Notion — Brand Center | [Abrir](https://www.notion.so/Tafi-Brand-Center-33cfdfc0f8d3817aaf2fece233e435e4) |

---

## Estructura del repo

```
tafi-design-system/
├── tokens/
│   ├── colors.json        ← paleta completa + tokens semánticos
│   ├── typography.json    ← escala tipográfica completa
│   └── spacing.json       ← spacing, radios y sombras
├── css/
│   └── variables.css      ← CSS custom properties listas para consumir
├── sd.config.json         ← configuración Style Dictionary
├── package.json
└── README.md
```

---

## Cómo usar en tu proyecto

### Opción A — Importar el CSS directamente

```html
<link rel="stylesheet" href="https://raw.githubusercontent.com/[org]/tafi-design-system/main/css/variables.css">
```

### Opción B — NPM (cuando esté publicado)

```bash
npm install @tafi/design-system
```

```css
@import '@tafi/design-system/css/variables.css';
```

### Opción C — Copiar el archivo

Copia `css/variables.css` a tu proyecto y úsalo directamente.

---

## Uso de variables

```css
.button-primary {
  background-color: var(--color-primary-tafi-05);  /* #FF80B2 */
  color: var(--color-text-white);
  font-size: var(--font-size-button-m);             /* 16px */
  line-height: var(--line-height-button-m);         /* 20px */
  border-radius: var(--radius-m);                   /* 12px */
  padding: var(--spacing-s) var(--spacing-m);       /* 8px 16px */
}

.button-primary:hover {
  background-color: var(--color-primary-tafi-06);  /* #EB4789 */
}

.card {
  background: var(--color-surface-default);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-l);
  padding: var(--spacing-m);
  box-shadow: var(--shadow-s);
}
```

---

## Tokens disponibles

### Colores principales
| Variable | Valor | Uso |
|---|---|---|
| `--color-primary-tafi-05` | `#FF80B2` | CTA, botones, logo |
| `--color-primary-tafi-06` | `#EB4789` | Hover |
| `--color-primary-tafi-07` | `#D9266E` | Active / pressed |
| `--color-primary-dark` | `#1B1819` | Footer, dark bg |

### Colores semánticos (usar siempre estos en UI)
| Variable | Referencia |
|---|---|
| `--color-text-primary` | `--color-gray-01` |
| `--color-text-secondary` | `--color-gray-02` |
| `--color-bg-primary` | `--color-gray-11` (white) |
| `--color-bg-secondary` | `--color-gray-10` |
| `--color-border-default` | `--color-gray-07` |

### Colores funcionales
| Variable | Valor |
|---|---|
| `--color-success` | `#10B77F` |
| `--color-warning` | `#EAAD00` |
| `--color-error` | `#CF2541` |
| `--color-info` | `#3479E9` |

### Tipografía
- **Display / Titulares:** `--font-family-display` → Goldplay Alt
- **UI / Cuerpo:** `--font-family-body` → Be Vietnam Pro
- Escala: `--font-size-detail-s` (12px) → `--font-size-title-xxl` (120px)

### Spacing (base 4px)
`--spacing-xs` (4px) · `--spacing-s` (8px) · `--spacing-m` (16px) · `--spacing-l` (24px) · `--spacing-xl` (32px) · `--spacing-xxl` (48px)

---

## Cómo regenerar el CSS desde los tokens

```bash
npm install
npm run build
```

Esto ejecuta Style Dictionary y genera `css/variables.generated.css` desde los archivos JSON en `/tokens`.

---

## Reglas de contribución

1. **Nunca edites `variables.css` manualmente** si usas Style Dictionary — edita los JSON en `/tokens`.
2. **Todo cambio debe reflejarse primero en Figma** y documentarse en el Brand Center de Notion.
3. **Versionado semántico:** usa `MAJOR.MINOR.PATCH` en `package.json`.
   - `PATCH`: corrección de valor sin cambio de nombre
   - `MINOR`: nuevo token agregado
   - `MAJOR`: token renombrado o eliminado (breaking change)
4. Crea un PR con descripción del cambio y referencia al frame de Figma.

---

## Principio de marca

> *"Hacemos que pagar se sienta simple, claro y humano."*

**Esencia:** Simple · Transparente · Humana  
**Concepto:** *Yo pago relax*  
**Tono:** cercano como WhatsApp, optimista sin exagerar, claro sin tecnicismos.

---

*Dinámico × Tafi — [hola@bydinamico.com](mailto:hola@bydinamico.com)*
