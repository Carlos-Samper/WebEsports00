# 🏛️ Taboo Gaming — Design System v1.0

---

## 🎯 Resumen de decisiones

- Fuente principal: Rajdhani  
- Fuente secundaria: Space Grotesk  
- Dorado: solo para detalles premium  
- Logo: siempre sobre fondo oscuro  
- Verde: con protagonismo real  
- Estética: oscuro, rúnico, premium, competitivo  
- Inspiración estructural: KOI (no copiar, solo lógica)

---

# 🧠 1. CONCEPTO DE MARCA

## Identidad
Taboo Gaming es:

- oscuro  
- rúnico  
- antiguo  
- premium  
- competitivo  
- arcano  
- no genérico  
- no IA  

## Keywords
Arcane · Ritual · Forbidden · Dark Energy · Runes · Premium Esports

---

# 🔤 2. TIPOGRAFÍA

## 🟣 Display / Branding — Rajdhani

font-family: 'Rajdhani', sans-serif;

### Uso
- Logo
- Hero
- Navegación
- Títulos

### Pesos
- 500 → navegación
- 600 → headings
- 700 → logo / hero

### Reglas
- text-transform: uppercase;
- letter-spacing: 0.08em (headings)
- letter-spacing: 0.12em (nav)
- letter-spacing: 0.15em (logo)

---

## ⚪ Texto / UI — Space Grotesk

font-family: 'Space Grotesk', sans-serif;

### Uso
- Párrafos
- Formularios
- Dashboard
- UI general

---

# 🎨 3. COLORES

## ⚫ Negros (base)

--black-950: #020304;
--black-900: #04060A;
--black-850: #070B12;
--black-800: #0A0E14;
--black-750: #0D1218;
--black-700: #11161D;
--black-650: #151B23;
--black-600: #1A2029;
---

## 🟣 Púrpura (energía)

--purple-300: #B08AE6;
--purple-400: #8C63C7;
--purple-500: #6E43A8;   /* COLOR BASE REAL */
--purple-550: #5E3892;
--purple-600: #4F2F7C;
--purple-700: #3B235C;
--purple-800: #28183F;

/* GLOW PURPURA (OJO DRAGON) */

---

## 🟢 Verde (rúnico — PROTAGONISTA)

--green-300: #5FAF84;
--green-400: #3E8F69;
--green-500: #2C6E52;   /* BASE REAL */
--green-550: #245A43;
--green-600: #1D4A37;
--green-700: #143326;
--green-800: #0D2219;

---

## 🟡 Dorado (premium)

--gold-300: #F2E3A2;
--gold-400: #E7CC73;
--gold-500: #D4AF37;   /* BASE */
--gold-600: #B8962E;
--gold-700: #8C6E23;

---

## ⚪ Texto

--text-primary: #E7E1D1  
--text-secondary: #A0A7B4  
--text-muted: #6B7280  
--text-inverse: #05070B  

---

# 🎯 4. DISTRIBUCIÓN DE COLOR

70% negro  
15% púrpura  
10% verde  
5% dorado  

---

# 🌫️ 5. EFECTOS

## Glow

--glow-purple: rgba(122, 63, 255, 0.5)  
--glow-purple-soft: rgba(122, 63, 255, 0.2)  

--glow-green: rgba(46, 159, 122, 0.3)  
--glow-green-soft: rgba(46, 159, 122, 0.16)  

--glow-gold: rgba(212, 175, 55, 0.18)  

---

## Sombras

--shadow-soft: 0 10px 30px rgba(0,0,0,0.35)  
--shadow-medium: 0 16px 40px rgba(0,0,0,0.45)  
--shadow-purple: 0 0 24px rgba(122,63,255,0.18)  
--shadow-green: 0 0 24px rgba(46,159,122,0.12)  

---

# 🌌 6. GRADIENTES

## Fondo principal

background:
radial-gradient(circle at 30% 20%, rgba(31,122,92,0.16), transparent 38%),
radial-gradient(circle at 70% 35%, rgba(122,63,255,0.14), transparent 36%),
linear-gradient(180deg, #05070B 0%, #0A0F14 100%);

---

## Gradientes

--gradient-purple: linear-gradient(135deg, #9B6BFF, #3A1F80)  
--gradient-green: linear-gradient(135deg, #2E9F7A, #0E3D2E)  
--gradient-arcane: linear-gradient(135deg, #1F7A5C, #3A1F80, #7A3FFF)  
--gradient-gold: linear-gradient(135deg, #F0DB96, #A8872F)  

---

# 🧱 7. COMPONENTES

## Botones

Primary:
- background: púrpura
- texto blanco

Secondary:
- borde verde
- fondo transparente

Premium:
- fondo dorado
- uso limitado

---

## Cards

- fondo oscuro medio
- borde suave
- uso limitado (MUY IMPORTANTE)

---

# 🧭 8. LAYOUT

## Público
- hero dominante
- bloques grandes
- editorial
- pocas cards
- imágenes grandes

## Privado
- sidebar
- funcional
- calendario central

---

# 📅 9. PLAYER SPACE

Landing = calendario

Eventos:
- púrpura → coaching
- verde → eventos
- dorado → importantes

---

# 🧩 10. LOGO

## Reglas
- siempre en fondo oscuro
- no modificar colores
- no usar sobre blanco

## Uso
- header → compacto
- hero → grande
- footer → institucional
- background → watermark sutil

---

# 📐 11. SPACING

Base:
8px

Escala:
8 / 16 / 24 / 32 / 48 / 64

---

# 🧠 12. BUENAS PRÁCTICAS

## ✅ Sí
- contraste fuerte
- espacio negativo
- títulos grandes
- composición editorial

## ❌ No
- exceso de cards
- exceso de glow
- saturar dorado
- muchas fuentes

---

# ⚙️ 13. CONSTANTES

export const BRAND_NAME = "Taboo Gaming";
export const BRAND_YEAR = 2026;

export const NAV = [
  { label: "Inicio", href: "/" },
  { label: "Roster", href: "/roster" },
  { label: "Talentos", href: "/talentos" },
  { label: "About", href: "/about" },
  { label: "Partners", href: "/partners" },
  { label: "Tryouts / Contacto", href: "/tryouts-contacto" },
  { label: "Player Space", href: "/login" },
];

---

# 🚨 14. PENDIENTES

- tagline oficial
- redes sociales
- nombre legal final
- copy del hero

---

# 🔥 15. ESTADO

✔ Sistema completo  
✔ Listo para implementar  
✔ Base profesional  

👉 Este documento es válido como base oficial de diseño Taboo Gaming