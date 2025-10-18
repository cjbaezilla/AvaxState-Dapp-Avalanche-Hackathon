# 🏢 AvaxState

<div align="center">

![AvaxState Logo](./public/img/avaxstate.png)

**Plataforma DeFi para Inversión Inmobiliaria Fraccionada con Privacidad Garantizada**

[![Next.js](https://img.shields.io/badge/Next.js-15.3-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1-61dafb?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Avalanche](https://img.shields.io/badge/Avalanche-Fuji-E84142?logo=avalanche)](https://www.avax.network/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)

[Demo](#) • [Contratos](#-contratos-inteligentes) • [Documentación](#-tabla-de-contenidos)

</div>

---

## 📋 Tabla de Contenidos

- [Sobre el Proyecto](#-sobre-el-proyecto)
- [Características Principales](#-características-principales)
- [Fortalezas Técnicas](#-fortalezas-técnicas)
- [Contratos Inteligentes](#-contratos-inteligentes)
- [Stack Tecnológico](#-stack-tecnológico)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Sistema de Privacidad eERC20](#-sistema-de-privacidad-eerc20)
- [Flujo de Inversión](#-flujo-de-inversión)
- [Desarrollo](#-desarrollo)
- [Red de Prueba](#-red-de-prueba)
- [Créditos](#-créditos)

---

## 🎯 Sobre el Proyecto

**AvaxState** es una plataforma DeFi innovadora que democratiza el acceso a inversiones inmobiliarias mediante la tokenización fraccionada de propiedades. Construida sobre Avalanche C-Chain, AvaxState permite que cualquier persona pueda invertir en bienes raíces de alto valor con montos accesibles, mientras mantiene su privacidad financiera protegida.

### 🔍 Problema que Resuelve

- **Barreras de entrada altas**: Invertir en bienes raíces tradicionalmente requiere grandes capitales
- **Falta de liquidez**: Las inversiones inmobiliarias tradicionales son ilíquidas
- **Falta de privacidad**: Las transacciones blockchain públicas exponen información sensible
- **Complejidad**: Los procesos tradicionales son lentos y burocráticos

### 💡 Nuestra Solución

AvaxState ofrece:

1. **Fraccionalización de Activos**: Divide propiedades en tokens accesibles para todos
2. **Privacidad con eERC20**: Protege la información de inversiones mediante encriptación en blockchain
3. **Tokenización RWA**: Conecta activos del mundo real con el ecosistema DeFi
4. **Transparencia Auditaible**: Mantiene la transparencia blockchain sin comprometer la privacidad
5. **Ingresos Pasivos**: Los inversores reciben retornos periódicos proporcionales a su participación

---

## ✨ Características Principales

- 🏘️ **Inversión Fraccionada**: Invierte en propiedades de alto valor desde $1 USD
- 🔐 **Privacidad Garantizada con eERC20**: Transacciones confidenciales que protegen tu información
- 🌐 **Tokenización RWA**: Activos del mundo real tokenizados en blockchain
- 🔒 **Encriptación ElGamal**: Sistema criptográfico de curvas elípticas (secp256k1)
- 🌍 **Multi-idioma**: Soporte completo para Español e Inglés
- 🎨 **Interfaz Moderna**: UI/UX responsiva construida con TailwindCSS 4
- 👛 **Multi-wallet**: Conecta con cualquier wallet via RainbowKit
- 🌓 **Tema Claro/Oscuro**: Experiencia personalizable con next-themes
- 📊 **Dashboard en Tiempo Real**: Visualiza tus inversiones y participaciones
- 🔄 **Transacciones Transparentes**: Seguimiento completo en blockchain

---

## 💪 Fortalezas Técnicas

### 🛡️ Seguridad y Privacidad
- **Implementación eERC20**: Estándar de token con privacidad integrada para transacciones confidenciales
- **Criptografía ElGamal**: Encriptación homomórfica usando curvas elípticas secp256k1 (la misma que Ethereum)
- **Registro de Claves Públicas**: Sistema de clave pública/privada para cifrado de participaciones
- **Auditable y Privado**: Balance entre transparencia blockchain y privacidad del usuario

### 🏗️ Arquitectura Moderna
- **Next.js 15**: Framework React de última generación con App Router y Server Components
- **React 19**: Biblioteca UI más reciente con mejoras de rendimiento
- **TypeScript 5.5**: Type-safety completo en todo el proyecto
- **Componentes Modulares**: Arquitectura DRY/KISS con componentes reutilizables

### 🌐 Stack Web3 de Vanguardia
- **Wagmi v2**: Hooks React optimizados para Ethereum
- **RainbowKit 2.2**: Conexión multi-wallet con UX excepcional
- **Viem 2.38**: Librería TypeScript-first para interacción con Ethereum
- **TanStack Query**: Gestión de estado y caché para Web3

### 🎨 UI/UX Excepcional
- **TailwindCSS 4**: Utility-first CSS framework sin clases personalizadas
- **Lucide Icons**: Iconografía moderna y consistente
- **Next Themes**: Sistema de temas con soporte SSR
- **Diseño Responsivo**: Experiencia optimizada en todos los dispositivos

### 🧩 Código de Calidad
- **Custom Hooks**: Lógica de negocio modularizada y reutilizable
- **Context API**: Gestión de estado global (idioma, tema)
- **Type Safety**: Interfaces TypeScript para todos los contratos
- **Componentes Compartidos**: Header y Footer reutilizados (principios DRY)

---

## 📜 Contratos Inteligentes

Todos los contratos están desplegados en **Avalanche Fuji C-Chain Testnet**:

### 🏦 Fundraising Contract

```
0xD48eb3b8f4a95de26dA4691C6A773609Edcf2a14
```

🔗 **[Ver en Fuji Explorer](https://testnet.snowtrace.io/address/0xD48eb3b8f4a95de26dA4691C6A773609Edcf2a14)**

**Funcionalidades:**
- Creación de campañas de inversión inmobiliaria
- Gestión de contribuciones con USDC
- Emisión de tokens de participación (ShareTokenEERC20)
- Sistema de encriptación de montos con ElGamal
- Retiro de fondos por creadores de campañas
- Seguimiento de participaciones por usuario

### 💵 MockUSDC Contract

```
0x36E67D637bE0c334841faEe09D78e13258EB2DAa
```

🔗 **[Ver en Fuji Explorer](https://testnet.snowtrace.io/address/0x36E67D637bE0c334841faEe09D78e13258EB2DAa)**

**Propósito:**
- Token ERC20 de prueba que simula USDC en testnet
- Permite obtener tokens de prueba para realizar inversiones
- Compatible con el contrato Fundraising
- Facilita testing sin usar valor real

---

## 🛠️ Stack Tecnológico

### Frontend
- **Framework**: Next.js 15.3.3
- **UI Library**: React 19.1.0
- **Language**: TypeScript 5.5.4
- **Styling**: TailwindCSS 4.1.14
- **Icons**: Lucide React 0.545.0
- **Themes**: Next Themes 0.4.6

### Web3
- **Wagmi**: 2.15.6 - React Hooks para Ethereum
- **RainbowKit**: 2.2.8 - Conexión de wallets
- **Viem**: 2.38.1 - Interacción con contratos
- **TanStack Query**: 5.55.3 - Gestión de estado

### Criptografía
- **@noble/curves**: 2.0.1 - Curvas elípticas (secp256k1)
- **@noble/hashes**: 2.0.1 - Funciones hash criptográficas

### Blockchain
- **Red**: Avalanche Fuji C-Chain (Testnet)
- **Chain ID**: 43113
- **Smart Contracts**: Solidity (Fundraising, MockUSDC, ShareTokenEERC20)

### Utilities
- **clsx**: 2.1.1 - Utilidad para clases condicionales
- **tailwind-merge**: 3.3.1 - Merge inteligente de clases Tailwind
- **class-variance-authority**: 0.7.1 - Variantes de componentes

---

## 📦 Instalación y Configuración

### Prerrequisitos

- Node.js 20.x o superior
- npm o yarn
- Wallet compatible con Ethereum (MetaMask, Rainbow, etc.)
- AVAX de testnet Fuji (obtener del [faucet oficial](https://faucet.avax.network/))

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/avaxstate_dapp.git
cd avaxstate_dapp

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
# Crear archivo .env.local en la raíz del proyecto
echo "NEXT_PUBLIC_PROJECT_ID=tu_walletconnect_project_id" > .env.local

# 4. Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Variables de Entorno

Crea un archivo `.env.local`:

```env
# WalletConnect Project ID (obligatorio para RainbowKit)
NEXT_PUBLIC_PROJECT_ID=tu_project_id_aqui

# Obtén tu Project ID en: https://cloud.walletconnect.com/
```

---

## 🚀 Uso

### 1. Conectar Wallet

- Haz clic en el botón "Connect Wallet"
- Selecciona tu wallet preferida (MetaMask, Rainbow, Coinbase, etc.)
- Aprueba la conexión
- La red Avalanche Fuji C-Chain se agregará automáticamente

### 2. Obtener Tokens de Prueba

**AVAX (para gas fees):**
- Visita el [Avalanche Faucet](https://faucet.avax.network/)
- Ingresa tu dirección de wallet
- Selecciona "C-Chain" y completa el captcha
- Recibirás AVAX de prueba

**MockUSDC (para invertir):**
- En la interfaz de AvaxState, encontrarás tu balance de MockUSDC
- Si es 0, la plataforma te permitirá obtener tokens de prueba
- Usa el botón correspondiente para recibir MockUSDC

### 3. Explorar Propiedades

- Navega por las campañas activas en la sección "Propiedades Disponibles"
- Revisa los detalles: ubicación, precio total, ROI estimado, tokens disponibles
- Selecciona la propiedad en la que deseas invertir

### 4. Realizar una Inversión

**Paso 1: Registrar Clave Pública** (solo la primera vez)
- Genera y registra tu clave pública para encriptación
- Esta clave protege la privacidad de tus inversiones
- Solo necesitas hacer esto una vez por wallet

**Paso 2: Aprobar USDC**
- Autoriza al contrato Fundraising a usar tus tokens USDC
- Ingresa el monto que deseas invertir
- Confirma la transacción de aprobación

**Paso 3: Invertir**
- Ingresa el monto final de inversión
- La transacción se encriptará usando tu clave pública
- Confirma la inversión
- Recibirás tokens de participación (ShareTokenEERC20) encriptados

### 5. Monitorear tus Inversiones

- En cada tarjeta de propiedad verás "Tu Participación"
- Tus shares se calculan automáticamente
- Los ingresos se distribuyen proporcionalmente

---

## 📁 Estructura del Proyecto

```
avaxstate_dapp/
├── public/
│   ├── abi/                      # ABIs de contratos inteligentes
│   │   ├── Fundraising.json      # ABI del contrato principal
│   │   ├── MockUSDC.json         # ABI del token USDC de prueba
│   │   └── ShareTokenEERC20.json # ABI del token de participación
│   └── img/                      # Imágenes y assets
│       ├── avaxstate.png         # Logo principal
│       └── bg.png                # Background
│
├── src/
│   ├── components/               # Componentes React reutilizables
│   │   ├── Header.tsx            # Cabecera compartida (DRY)
│   │   ├── Footer.tsx            # Pie de página compartido (DRY)
│   │   ├── PropertyCard.tsx      # Tarjeta de propiedad
│   │   ├── NetworkInfo.tsx       # Información de la red
│   │   ├── MockUSDCBalance.tsx   # Balance de USDC
│   │   ├── LanguageSwitcher.tsx  # Selector de idioma
│   │   ├── ThemeToggle.tsx       # Cambio de tema
│   │   └── SocialIcons.tsx       # Iconos sociales
│   │
│   ├── contexts/                 # Context API para estado global
│   │   ├── LanguageContext.tsx   # Contexto de idioma (i18n)
│   │   └── ThemeContext.tsx      # Contexto de tema
│   │
│   ├── hooks/                    # Custom hooks para lógica Web3
│   │   ├── useActiveCampaigns.ts # Obtener campañas activas
│   │   ├── useCampaignDetails.ts # Detalles de una campaña
│   │   ├── useContribute.ts      # Realizar contribución
│   │   ├── useApproveUSDC.ts     # Aprobar USDC
│   │   ├── useRegisterPublicKey.ts # Registrar clave pública
│   │   ├── useUserShares.ts      # Shares del usuario
│   │   ├── useUSDCBalance.ts     # Balance USDC del usuario
│   │   └── useIsRegistered.ts    # Verificar si está registrado
│   │
│   ├── locales/                  # Traducciones i18n
│   │   ├── es.json               # Español
│   │   └── en.json               # Inglés
│   │
│   ├── pages/                    # Páginas Next.js
│   │   ├── _app.tsx              # App wrapper con providers
│   │   ├── _document.tsx         # Document HTML personalizado
│   │   └── index.tsx             # Página principal
│   │
│   ├── styles/
│   │   └── globals.css           # Estilos globales y Tailwind
│   │
│   ├── utils/                    # Utilidades
│   │   ├── encryption.ts         # Funciones de encriptación ElGamal
│   │   └── usdc.ts               # Utilidades USDC
│   │
│   └── wagmi.ts                  # Configuración Wagmi y RainbowKit
│
├── components.json               # Configuración shadcn/ui
├── next.config.js                # Configuración Next.js
├── postcss.config.mjs            # Configuración PostCSS
├── tailwind.config.js            # Configuración Tailwind
├── tsconfig.json                 # Configuración TypeScript
├── package.json                  # Dependencias y scripts
└── README.md                     # Este archivo
```

---

## 🔐 Sistema de Privacidad eERC20

### ¿Qué es eERC20?

**eERC20** (Encrypted ERC20) es un estándar de token que extiende ERC20 con capacidades de privacidad. A diferencia de los tokens ERC20 tradicionales donde todos los balances y transacciones son públicos, eERC20 permite:

- ✅ **Balances encriptados**: Solo el propietario puede ver su balance real
- ✅ **Transacciones confidenciales**: Los montos transferidos permanecen privados
- ✅ **Auditable por el usuario**: Cada usuario puede verificar sus propias transacciones
- ✅ **Cumplimiento regulatorio**: Compatible con requisitos de tokenización RWA

### Beneficios de Privacidad

1. **Protección Financiera**: Tus inversiones no son visibles públicamente
2. **Prevención de Front-Running**: Los montos encriptados previenen MEV
3. **Privacidad Personal**: Mantén confidencial tu patrimonio
4. **Seguridad Mejorada**: Reduce riesgos de ataques dirigidos

### ¿Cómo Funciona la Encriptación ElGamal?

AvaxState implementa el esquema criptográfico **ElGamal sobre curvas elípticas** usando la curva **secp256k1** (la misma que Ethereum y Bitcoin):

#### Proceso de Encriptación:

1. **Generación de Claves**:
   ```typescript
   // El usuario genera un par de claves
   privateKey = random(32 bytes)
   publicKey = privateKey × G (punto en la curva)
   ```

2. **Registro Público**:
   ```solidity
   // Se registra la clave pública en el contrato
   registerPublicKey(publicKeyX, publicKeyY)
   ```

3. **Encriptación del Monto**:
   ```typescript
   // Al contribuir, el monto se encripta
   r = random()  // ephemeral key
   c1 = r × G    // componente pública
   c2 = M + r × PublicKey  // monto encriptado
   ```

4. **Almacenamiento On-Chain**:
   ```solidity
   // Se almacenan las coordenadas encriptadas
   contribute(campaignId, amount, c1x, c1y, c2x, c2y)
   ```

5. **Desencriptación (Off-Chain)**:
   ```typescript
   // Solo el usuario con la clave privada puede descifrar
   M = c2 - privateKey × c1
   ```

#### Propiedades Criptográficas:

- **Homomorfismo Aditivo**: Permite sumar valores encriptados sin descifrarlos
- **Seguridad IND-CPA**: Resistente a ataques de texto plano elegido
- **Tamaño Compacto**: 4 valores uint256 por monto encriptado
- **Eficiente**: Operaciones rápidas sobre curvas elípticas

### Implementación Técnica

El código de encriptación se encuentra en `src/utils/encryption.ts` y utiliza:

- **@noble/curves**: Librería auditada para operaciones de curva elíptica
- **@noble/hashes**: Funciones hash criptográficas seguras
- **secp256k1**: Curva estándar con amplio soporte

---

## 🔄 Flujo de Inversión

### Diagrama del Proceso

```
┌─────────────────┐
│  1. Conectar    │
│     Wallet      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  2. Obtener     │
│   MockUSDC      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐      ┌──────────────────┐
│  3. Registrar   │◄─────┤ Primera vez?     │
│  Clave Pública  │      │ (una sola vez)   │
└────────┬────────┘      └──────────────────┘
         │
         ▼
┌─────────────────┐
│  4. Aprobar     │
│     USDC        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  5. Contribuir  │
│  (Encriptado)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  6. Recibir     │
│  Share Tokens   │
└─────────────────┘
```

### Desglose Detallado

#### Paso 1: Registro de Clave Pública (Una sola vez)

```typescript
// Generar clave pública desde tu wallet
const publicKey = generateMockPublicKey(userAddress);

// Registrar en el contrato ShareToken
await registerPublicKey(publicKey.x, publicKey.y);
```

**¿Por qué es necesario?**
- Permite encriptar tus participaciones
- Solo se hace una vez por wallet
- Tu clave privada nunca sale de tu navegador

#### Paso 2: Aprobación de USDC

```typescript
// Aprobar al contrato Fundraising
await approveUSDC(fundraisingAddress, amount);
```

**Estándar ERC20:**
- El contrato necesita permiso para mover tus tokens
- Puedes aprobar el monto exacto o un monto mayor

#### Paso 3: Contribución Encriptada

```typescript
// Encriptar el monto
const encrypted = generateEncryptedCoordinates(
  amount,
  publicKeyX,
  publicKeyY
);

// Contribuir con datos encriptados
await contribute(
  campaignId,
  amount,
  encrypted.c1x,
  encrypted.c1y,
  encrypted.c2x,
  encrypted.c2y
);
```

**Proceso:**
1. El monto se encripta usando ElGamal
2. Se transfieren los USDC al contrato
3. Se mintean ShareTokens encriptados
4. Los ShareTokens se asignan a tu dirección

#### Paso 4: Recepción de Tokens

- Recibes tokens **ShareTokenEERC20** proporcionales a tu inversión
- Tus shares están encriptados en blockchain
- Solo tú puedes ver el monto real con tu clave privada
- Los tokens representan propiedad fraccionada de la propiedad

---

## 👨‍💻 Desarrollo

### Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm run start

# Linting
npm run lint
```

### Desarrollo Local

1. **Hot Reload**: Los cambios se reflejan instantáneamente
2. **TypeScript**: Verificación de tipos en tiempo real
3. **TailwindCSS**: Recarga automática de estilos
4. **Wagmi Devtools**: Debugging de transacciones Web3

### Consideraciones

- Asegúrate de tener AVAX de testnet para gas fees
- Las transacciones en testnet pueden tardar unos segundos
- Usa el modo oscuro para mejor experiencia (opcional)
- Cambia de idioma según tu preferencia

### Testing con MockUSDC

El contrato MockUSDC permite:

```solidity
// Obtener tokens de prueba (si implementado)
mint(address to, uint256 amount)

// Verificar balance
balanceOf(address account)
```

---

## 🌐 Red de Prueba

### Avalanche Fuji C-Chain

AvaxState opera en la testnet oficial de Avalanche:

| Parámetro | Valor |
|-----------|-------|
| **Nombre** | Avalanche Fuji C-Chain |
| **Chain ID** | 43113 |
| **Símbolo** | AVAX |
| **RPC URL** | `https://api.avax-test.network/ext/bc/C/rpc` |
| **WebSocket** | `wss://api.avax-test.network/ext/bc/C/ws` |
| **Explorer** | https://testnet.snowtrace.io |

### Agregar Red Manualmente

Si necesitas agregar la red manualmente a tu wallet:

**MetaMask:**
1. Abrir MetaMask → Networks → Add Network
2. Ingresar los datos de la tabla anterior
3. Guardar

**Rainbow/Coinbase:**
- La red se agrega automáticamente al conectar

### Faucets

Obtén AVAX de prueba:

- **Faucet Oficial**: https://faucet.avax.network/
- **Solicitud**: 2 AVAX cada 24 horas
- **Requisito**: Completar captcha

### Explorador de Bloques

Verifica transacciones y contratos:

- **Snowtrace Testnet**: https://testnet.snowtrace.io
- Busca por dirección, transacción o bloque
- Visualiza el código de los contratos verificados

---

## 🎓 Recursos Adicionales

### Documentación

- [Next.js Docs](https://nextjs.org/docs)
- [Wagmi Documentation](https://wagmi.sh/)
- [RainbowKit Docs](https://www.rainbowkit.com/docs/introduction)
- [Avalanche Docs](https://docs.avax.network/)
- [TailwindCSS](https://tailwindcss.com/docs)

### Tutoriales

- [ElGamal Encryption](https://en.wikipedia.org/wiki/ElGamal_encryption)
- [Elliptic Curve Cryptography](https://www.certivox.com/blog/elliptic-curve-cryptography/)
- [secp256k1](https://en.bitcoin.it/wiki/Secp256k1)

### Comunidad

- [Avalanche Discord](https://discord.gg/avalancheavax)
- [Web3 Chile Community](#)

---

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si deseas mejorar AvaxState:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Guías de Contribución

- Mantén el código TypeScript type-safe
- Usa solo clases de TailwindCSS (no clases custom)
- Sigue los principios DRY y KISS
- Documenta funciones complejas
- Agrega traducciones en `es.json` y `en.json`

---

## 📄 Licencia

Este proyecto está bajo licencia MIT. Ver archivo `LICENSE` para más detalles.

---

## 👏 Créditos

### Desarrollado para

**Hackathon Web3 Chile 2024**

### Equipo

Proyecto desarrollado con ❤️ por el equipo de AvaxState

### Agradecimientos

- **Avalanche Foundation** por el soporte al ecosistema
- **RainbowKit** por la excelente UX de conexión de wallets
- **@noble/curves** por la librería criptográfica de alta calidad
- **Comunidad Web3 Chile** por el apoyo y feedback

### Tecnologías Utilizadas

Un agradecimiento especial a los proyectos open-source que hacen posible AvaxState:
- Next.js Team
- React Team
- Wagmi Contributors
- TailwindCSS Labs
- Avalanche Developers

---

## 📞 Contacto

- **Website**: [AvaxState](#)
- **Twitter**: [@AvaxState](#)
- **Discord**: [AvaxState Community](#)
- **Email**: contact@avaxstate.io

---

<div align="center">

**[⬆ Volver arriba](#-avaxstate)**

Hecho con ❤️ y ☕ en Chile 🇨🇱

</div>

