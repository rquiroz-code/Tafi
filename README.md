# Tafi Design System

**`@tafi/ui`** — React component library for Tafi, a Panamanian fintech BNPL platform. Built from the Tafi Design System v1.0 (Figma: *Tafi — BrandSystem* + *Tafi — Core Components V1.0*).

Maintained by [Dinámico](https://bydinamico.com) × Tafi · 2026

---

## What's in this repo

```
├── src/                  # React component library (@tafi/ui)
│   ├── styles.css        # Design tokens + all component styles — import once
│   ├── index.ts          # Package entry — re-exports all components
│   └── components/       # 12 component modules
│       ├── Button.tsx
│       ├── Modal.tsx
│       ├── Form.tsx       # TextField, Select, TextArea, Checkbox, Radio, Toggle
│       ├── Menu.tsx
│       ├── Badge.tsx      # Badge + Chip
│       ├── Stepper.tsx    # Numeric stepper + Progress stepper
│       ├── Slider.tsx
│       ├── Tabs.tsx       # Pill tabs + Underline tabs
│       ├── Alert.tsx
│       ├── List.tsx       # List + TableItem (transaction rows)
│       ├── Card.tsx       # StatCard, ActionCard, PromoCard, CreditCard
│       └── Toast.tsx      # useToast hook + TfBanner
├── project/              # HTML/CSS design prototype (reference)
│   ├── index.html        # Design system hub
│   ├── brand-system.html # Brand foundations hub
│   ├── product-components.html  # All 12 components documented
│   ├── foundations.html  # Colors, type, spacing, radii, shadows
│   ├── brand-strategy.html
│   ├── components.html   # Brand components (logo, shapes)
│   ├── templates.html
│   ├── colors_and_type.css      # Design tokens as CSS variables
│   ├── components.css           # Component styles
│   └── assets/logos/    # SVG logo files + tafi-logo.js
└── package.json          # @tafi/ui library config
```

---

## Install

```bash
# Once published to npm:
npm install @tafi/ui

# Or link locally:
npm link
```

Import the styles **once** in your app entry:

```tsx
import '@tafi/ui/styles.css';
```

Wrap your app with the toast provider if you use `useToast`:

```tsx
import { TfToastProvider } from '@tafi/ui';

function App() {
  return (
    <TfToastProvider>
      {/* your app */}
    </TfToastProvider>
  );
}
```

> **Fonts:** The design system uses **Goldplay Alt** (display, licensed) and **Be Vietnam Pro** (body, Google Fonts). Add to your HTML `<head>`:
> ```html
> <link rel="preconnect" href="https://fonts.googleapis.com" />
> <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet" />
> ```
> Serve the Goldplay Alt `.otf` files (in `project/fonts/`) from your own CDN and add the `@font-face` declarations.

---

## Components

### TfButton

```tsx
import { TfButton } from '@tafi/ui';

// Variants
<TfButton variant="primary">Abrir mi cuenta</TfButton>
<TfButton variant="secondary">Ver beneficios</TfButton>
<TfButton variant="dark">Ingresar</TfButton>
<TfButton variant="ghost">Cancelar</TfButton>
<TfButton variant="outline">Descargar extracto</TfButton>
<TfButton variant="danger">Eliminar cuenta</TfButton>

// Sizes
<TfButton size="sm">Small</TfButton>
<TfButton size="lg">Large</TfButton>

// States
<TfButton loading>Cargando…</TfButton>
<TfButton disabled>Deshabilitado</TfButton>
<TfButton block>Continuar</TfButton>

// Icon-only
<TfButton variant="secondary" iconOnly aria-label="Notificaciones">
  <BellIcon />
</TfButton>
```

| Prop | Type | Default |
|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'dark' \| 'ghost' \| 'outline' \| 'danger'` | `'primary'` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `loading` | `boolean` | `false` |
| `block` | `boolean` | `false` |
| `iconOnly` | `boolean` | `false` |
| + all `<button>` HTML attributes | | |

---

### TfModal

```tsx
import { TfModal, TfButton } from '@tafi/ui';

<TfModal
  open={open}
  onClose={() => setOpen(false)}
  title="Pide tu tarjeta física"
  description="Llega en 5 días hábiles a tu domicilio, es gratis."
  tone="brand"
  icon={<CardIcon />}
>
  <TfModal.Actions>
    <TfButton variant="ghost" onClick={() => setOpen(false)}>Ahora no</TfButton>
    <TfButton variant="primary">Pedir tarjeta</TfButton>
  </TfModal.Actions>
</TfModal>
```

| Prop | Type | Notes |
|---|---|---|
| `open` | `boolean` | Required |
| `onClose` | `() => void` | Required. Called on Escape key and overlay click |
| `title` | `string` | |
| `description` | `string` | |
| `wide` | `boolean` | max-width 560px vs 440px |
| `tone` | `'brand' \| 'success' \| 'error' \| 'warning'` | Colors the icon background |
| `icon` | `ReactNode` | Shown above the title |

---

### Form

```tsx
import { TfTextField, TfSelect, TfTextArea, TfCheckbox, TfRadio, TfToggle } from '@tafi/ui';

<TfTextField
  label="Email"
  value={email}
  onChange={setEmail}
  placeholder="juana@tafi.com"
  helper="Usamos este email para iniciar sesión."
/>

// Error state
<TfTextField
  label="Cédula"
  value={cedula}
  onChange={setCedula}
  error="Revisa el número de documento."
/>

// With icon
<TfTextField
  label="Buscar"
  leadingIcon={<SearchIcon />}
  placeholder="Buscar beneficios, comercios…"
/>

<TfSelect
  label="País"
  value={country}
  onChange={setCountry}
  options={[
    { value: 'PA', label: 'Panamá' },
    { value: 'CR', label: 'Costa Rica' },
    { value: 'CO', label: 'Colombia' },
  ]}
/>

<TfCheckbox checked={terms} onChange={setTerms}>
  Acepto los términos y condiciones
</TfCheckbox>

<TfRadio checked={type === 'persona'} onChange={() => setType('persona')} name="type" value="persona">
  Soy persona física
</TfRadio>

<TfToggle on={notifications} onChange={setNotifications}>
  Notificaciones push
</TfToggle>
```

---

### TfMenu

```tsx
import { TfMenu, TfButton } from '@tafi/ui';

<TfMenu trigger={<TfButton variant="ghost" iconOnly aria-label="Más"><MoreIcon /></TfButton>}>
  <TfMenu.Section>
    <TfMenu.Item icon={<UserIcon />} onSelect={() => navigate('/profile')}>
      Mi perfil
    </TfMenu.Item>
    <TfMenu.Item icon={<SettingsIcon />} shortcut="⌘," onSelect={() => navigate('/settings')}>
      Configuración
    </TfMenu.Item>
  </TfMenu.Section>
  <TfMenu.Section>
    <TfMenu.Item icon={<LogoutIcon />} variant="danger" onSelect={logout}>
      Cerrar sesión
    </TfMenu.Item>
  </TfMenu.Section>
</TfMenu>
```

Closes on outside click and Escape key.

---

### TfBadge & TfChip

```tsx
import { TfBadge, TfChip } from '@tafi/ui';

// Badges — passive labels
<TfBadge tone="brand">Nuevo</TfBadge>
<TfBadge tone="success" dot>Aprobado</TfBadge>
<TfBadge tone="warning" dot>Pendiente</TfBadge>
<TfBadge tone="error" dot>Rechazado</TfBadge>
<TfBadge tone="info">En revisión</TfBadge>
<TfBadge tone="neutral">Borrador</TfBadge>
<TfBadge tone="dark">Pro</TfBadge>
<TfBadge tone="solid-brand">Premium</TfBadge>

// Chips — interactive filters
<TfChip active={filter === 'all'} onClick={() => setFilter('all')}>Todos</TfChip>
<TfChip active={filter === 'in'} onClick={() => setFilter('in')}>Ingresos</TfChip>

// Removable chips
<TfChip active removable onRemove={() => clearFilter('month')}>Este mes</TfChip>
```

---

### TfStepper & TfProgressStepper

```tsx
import { TfStepper, TfProgressStepper } from '@tafi/ui';

// Quantity stepper (cuotas, amounts)
<TfStepper value={cuotas} onChange={setCuotas} min={1} max={12} />

// Onboarding progress
<TfProgressStepper
  current={2}  // 0-indexed
  steps={['Datos personales', 'Verificación', 'Domicilio', 'Listo']}
/>
```

---

### TfSlider

```tsx
import { TfSlider, TfSliderTrack } from '@tafi/ui';

// Native range input
<TfSlider value={amount} onChange={setAmount} min={1000} max={10000} step={500} />

// Custom visual track
<TfSliderTrack value={62} max={100} labels={['B/. 0', 'B/. 5,000', 'B/. 10,000']} />
```

---

### TfTabs

```tsx
import { TfTabs } from '@tafi/ui';

// Pill variant — compact filters
<TfTabs variant="pill" value={view} onChange={setView}>
  <TfTabs.Tab value="all">Todo</TfTabs.Tab>
  <TfTabs.Tab value="in">Ingresos</TfTabs.Tab>
  <TfTabs.Tab value="out">Gastos</TfTabs.Tab>
</TfTabs>

// Underline variant — page hierarchy
<TfTabs variant="underline" value={tab} onChange={setTab}>
  <TfTabs.Tab value="movements" count={128}>Movimientos</TfTabs.Tab>
  <TfTabs.Tab value="benefits" count={12}>Beneficios</TfTabs.Tab>
  <TfTabs.Tab value="cards" count={3}>Tarjetas</TfTabs.Tab>
</TfTabs>
```

---

### TfAlert

```tsx
import { TfAlert } from '@tafi/ui';

<TfAlert tone="info" title="Verificá tu identidad">
  Necesitamos una foto de tu cédula para activar las transferencias.
</TfAlert>

<TfAlert tone="success" title="Se acreditó tu salario">
  Recibiste B/. 4,800 de Dinámico, S.A.
</TfAlert>

<TfAlert tone="warning" title="Tu tarjeta vence en 30 días" dismissible onDismiss={ack} />

<TfAlert tone="error" title="No pudimos procesar la transferencia">
  El Cuenta ingresado no corresponde a una cuenta activa.
</TfAlert>
```

Default icons are included per tone. Pass `icon` prop to override.

---

### TfList & TfTableItem

```tsx
import { TfList, TfTableItem } from '@tafi/ui';

<TfList>
  <TfList.Divider>Hoy · 17 abril</TfList.Divider>

  <TfTableItem
    avatar="M"
    title="Transferencia recibida"
    subtitle="De Martín Gutiérrez · 14:32"
    value="+ B/. 85.00"
    valueTone="success"
    valueSub="USD"
  />

  <TfTableItem
    avatar={<DollarIcon />}
    avatarTone="icon"
    title="Mercadolibre"
    subtitle="Compra online · 09:15 · 3 cuotas"
    value="– B/. 124.50"
    selected
  />
</TfList>
```

---

### Cards

```tsx
import { TfStatCard, TfActionCard, TfPromoCard, TfCreditCard } from '@tafi/ui';

// KPI stat
<TfStatCard
  label="Ingresos del mes"
  value="B/. 12,483"
  trend="↑ 12% vs. marzo"
/>
<TfStatCard
  label="Gastos del mes"
  value="B/. 7,421"
  trend="↑ 8% vs. marzo"
  trendDown
/>

// Action entry point
<TfActionCard
  icon={<LockIcon />}
  title="Bóveda de ahorro"
  description="Creá tu primera meta y ahorrá sin darte cuenta."
  cta="Empezar →"
  onClick={openVault}
/>

// Promo / dark card
<TfPromoCard
  tag="Promo"
  title={<>Pide tu tarjeta física<br/>y lleva Tafi a todos lados.</>}
  description="Gratis, llega en 5 días hábiles."
>
  <TfButton variant="primary">Pedir tarjeta</TfButton>
</TfPromoCard>

// Credit card visual
<TfCreditCard
  variant="dark"
  number="4509  ••••  ••••  3921"
  holder="Juana Pérez"
  expiry="12/29"
/>
<TfCreditCard variant="rosa" number="4509  ••••  ••••  8823" holder="Juana Pérez" expiry="05/30" />
```

---

### Toast & Banner

```tsx
import { useToast, TfBanner } from '@tafi/ui';

// Inside a component wrapped by TfToastProvider
function MyComponent() {
  const toast = useToast();

  const handleSave = async () => {
    await save();
    toast.success('Contacto guardado', {
      description: 'Martín Gutiérrez ya está en tus favoritos.',
    });
  };

  const handleError = () => {
    toast.error('No se pudo enviar', {
      description: 'Revisa tu conexión e inténtalo de nuevo.',
      action: { label: 'Reintentar', onClick: retry },
    });
  };

  // All tones: success · error · warning · info · brand
}

// Persistent banner (top of screen)
<TfBanner tone="warning">
  <strong>Mantenimiento programado.</strong>{' '}
  Las transferencias estarán pausadas el domingo de 02:00 a 04:00 hs.
</TfBanner>
```

Toasts auto-dismiss after 4 seconds (configurable via `duration` option).

---

## Design tokens

All tokens are CSS custom properties. Import `styles.css` once and use them anywhere:

```css
/* Colors */
--color-primary-tafi-05: #FF80B2;  /* Tafi Pink — primary CTA */
--color-primary-tafi-07: #D9266E;  /* active/pressed */
--color-primary-dark: #1B1819;
--color-secondary-lime: #BAF15B;
--color-secondary-blue: #61A6FA;
--color-success: #10B77F;
--color-error:   #CF2541;

/* Semantic shortcuts */
--fg1: /* primary text */
--fg2: /* secondary text */
--fg3: /* tertiary / muted */
--brand: /* = --color-primary-tafi-05 */
--border: /* = --color-gray-07 */

/* Typography */
--font-family-display: "Goldplay Alt", ...;  /* headlines */
--font-family-body:    "Be Vietnam Pro", ...; /* UI copy */

/* Spacing */
--spacing-xs: 4px; --spacing-s: 8px; --spacing-m: 16px;
--spacing-l: 24px; --spacing-xl: 32px; --spacing-xxl: 48px;

/* Radii */
--radius-s: 8px; --radius-m: 12px; --radius-l: 16px;
--radius-xl: 24px; --radius-full: 9999px;

/* Shadows */
--shadow-s: ...; --shadow-m: ...; --shadow-l: ...;
--shadow-brand: 0px 8px 24px rgba(235, 71, 137, 0.25);
```

Full token reference: [`src/styles.css`](src/styles.css) and [`project/colors_and_type.css`](project/colors_and_type.css).

---

## Build

```bash
npm install
npm run build      # outputs to dist/
npm run typecheck  # TypeScript check
```

Build output:
- `dist/index.es.js` — ESM bundle
- `dist/index.cjs.js` — CommonJS bundle
- `dist/index.d.ts` — TypeScript declarations
- `dist/styles.css` — All styles (import in consumer app)

---

## Brand

| Attribute | Value |
|---|---|
| Company | Tafi — fintech BNPL, Panamá |
| Brand values | Transparente · Acompañamiento · Simplicidad |
| Tone | Conversacional, friendly, WhatsApp-like |
| Primary color | Tafi Pink `#FF80B2` (40% of palette) |
| Secondary | Blue `#61A6FA` · Lime `#BAF15B` · Violet `#B7A6FD` |
| Display font | Goldplay Alt (licensed) |
| Body font | Be Vietnam Pro (Google Fonts) |
| Design source | Figma: *Tafi — BrandSystem* + *Tafi — Core Components V1.0* |

---

## License

Private — Dinámico × Tafi · All rights reserved.
