# Guía de Usuario - AvaxState

## ¿Qué es AvaxState?

AvaxState es una plataforma que te permite invertir en propiedades inmobiliarias de forma fraccionada. En lugar de necesitar millones para comprar un edificio completo, puedes comprar "tokens" que representan pequeñas participaciones en propiedades reales.

Lo interesante es que toda tu información de inversión está protegida con tecnología de encriptación (eERC20), lo que significa que nadie puede ver cuánto has invertido excepto tú.

## Antes de empezar

Vas a necesitar:
- **Una wallet de criptomonedas** (como MetaMask, Coinbase Wallet, o WalletConnect)
- **AVAX** (la moneda nativa de Avalanche) para pagar las comisiones de transacción
- **USDC** (la moneda con la que inviertes en las propiedades)

La plataforma funciona en la red **Avalanche Fuji Testnet** (una red de pruebas), así que no necesitas dinero real para probarla.

## Flujo de inversión

```mermaid
graph TD
    A[Entrar a avaxstate.com] --> B[Conectar Wallet]
    B --> C{¿Primera vez con esta wallet?}
    C -->|Sí| D[Registrar Clave Pública]
    C -->|No| E[Elegir propiedad]
    D --> E
    E --> F[Ingresar monto en USDC]
    F --> G[Aprobar USDC]
    G --> H[Confirmar inversión]
    H --> I[Recibir tokens de participación]
    I --> J[Ver tu portafolio]
    
    style A fill:#667eea
    style B fill:#667eea
    style D fill:#f6ad55
    style G fill:#48bb78
    style H fill:#48bb78
    style I fill:#38b2ac
```

## Paso a paso detallado

### 1. Conectar tu Wallet

Cuando entras a la plataforma, verás un botón que dice **"Conecta Tu Billetera"** o **"Connect Wallet"**.

- Haz clic ahí y elige tu wallet favorita
- La plataforma te va a pedir que agregues la red **Avalanche Fuji** a tu wallet (esto es automático, solo tienes que aprobar)
- Una vez conectado, verás tu dirección en la esquina superior derecha

**Tip:** La primera vez que te conectas, tu wallet va a pedirte permiso para conectarse con AvaxState. Esto es normal y seguro.

### 2. Registrar tu Clave Pública (solo la primera vez)

Este paso solo lo haces **una vez por wallet**. Es fundamental porque permite que tus inversiones se encripten en la blockchain.

#### ¿Por qué es necesario?

La plataforma utiliza un sistema llamado **eERC20** (ERC20 encriptado), que es como un token normal pero con superpoderes de privacidad. Para que funcione, necesitas registrar una "clave pública" que sirve para:

- Encriptar la cantidad de tokens que recibes
- Proteger tu información de inversión
- Permitir que solo tú puedas ver tus participaciones reales

Imagínate que es como darle a la plataforma tu "buzón" personal para que pueda enviarte correspondencia encriptada.

#### ¿Cómo se hace?

Cuando intentas invertir por primera vez, la plataforma te va a mostrar un botón que dice **"1. Registrar Clave Pública"**.

1. Haz clic en el botón
2. Tu wallet te pedirá que confirmes la transacción (esto cuesta un poco de AVAX en comisiones)
3. Espera a que se confirme (suele tardar unos segundos)
4. Listo, ya puedes invertir

**Importante:** Esta clave se genera automáticamente basándose en tu dirección de wallet. No necesitas hacer nada especial ni guardar contraseñas.

### 3. Elegir una propiedad

Baja en la página hasta la sección **"Propiedades Disponibles"**. Vas a ver varias opciones con:

- **Foto de la propiedad**
- **Ubicación** (ej: Santiago Centro, Chile)
- **Descripción** (tipo de propiedad)
- **Valor Total** (cuánto vale la propiedad completa)
- **Tokens Disponibles** (cuántos tokens aún puedes comprar)
- **ROI Estimado** (la rentabilidad anual esperada)
- **Tu Participación** (cuántos tokens ya tienes de esa propiedad)

Cada propiedad es una "campaña" de inversión. Puedes invertir en una o en varias, tú decides.

### 4. Invertir en una propiedad

Una vez que elegiste la propiedad:

#### a) Ingresa el monto

- Escribe cuánto USDC quieres invertir
- Puedes hacer clic en **"MAX"** para invertir todo tu saldo disponible
- La plataforma te dirá si tienes suficiente saldo o si el monto excede lo disponible

#### b) Aprobar el gasto de USDC

Este es un paso obligatorio en blockchain. Básicamente, le estás diciendo al contrato de USDC: "Está bien que la plataforma AvaxState gaste hasta X cantidad de mis USDC".

1. Haz clic en **"2. Aprobar USDC"**
2. Tu wallet te pedirá confirmar (esto cuesta un poco de AVAX)
3. Espera a que se confirme

**Nota:** Esto NO transfiere tus USDC todavía, solo da permiso para que la plataforma los pueda usar cuando tú lo decidas.

#### c) Confirmar la inversión

Ahora sí, el momento de la verdad:

1. Haz clic en **"3. Invertir"**
2. Tu wallet te pedirá confirmar la transacción
3. La plataforma procesará tu inversión y te enviará los tokens de participación encriptados
4. Verás un mensaje de éxito: **"¡Contribución exitosa!"**

### 5. Ver tus inversiones

En cada tarjeta de propiedad, verás una sección que dice **"Tu Participación"** con la cantidad de tokens que tienes.

Estos tokens representan tu parte proporcional de la propiedad. Por ejemplo:
- Si la propiedad tiene 10,000 tokens totales y tú tienes 100, eres dueño del 1% de esa propiedad
- Eso significa que cuando la propiedad genere ingresos por arriendos, recibirás el 1% de esas ganancias

## Preguntas frecuentes

### ¿Cuánto cuesta invertir?

Puedes invertir desde cualquier monto (incluso 1 USDC), siempre y cuando haya tokens disponibles.

### ¿Qué pasa con mis tokens?

Los tokens quedan en tu wallet, pero están "encriptados" en el contrato. Solo tú puedes ver cuántos tienes realmente gracias a la clave pública que registraste.

### ¿Puedo vender mis tokens?

En esta versión de la plataforma (testnet), los tokens no son transferibles entre usuarios. En una versión futura, podrías vender tus participaciones a otros inversores.

### ¿Cómo recibo las ganancias?

Las ganancias se distribuirían proporcionalmente según tus tokens. El administrador de cada campaña sería quien distribuye los fondos.

### ¿Por qué necesito aprobar USDC cada vez?

Tecnicamente solo necesitas aprobar una vez, pero si inviertes más de lo que aprobaste, tendrás que hacer una nueva aprobación. Por eso la plataforma te muestra los dos botones juntos para mayor facilidad.

### ¿Es seguro?

La plataforma usa contratos inteligentes auditados y el estándar eERC20 para privacidad. Sin embargo, recuerda que esto es una red de prueba (testnet), así que no inviertas dinero real aquí.

## Tecnología detrás de escena

Para los curiosos, esto es lo que pasa cuando inviertes:

### Sistema de encriptación

AvaxState usa **criptografía de curvas elípticas** (específicamente secp256k1, la misma de Ethereum) para encriptar tus balances:

1. Cuando registras tu clave pública, se genera un par de claves basándose en tu dirección de wallet
2. Cuando inviertes, el monto se encripta usando un esquema llamado **ElGamal**
3. El contrato guarda las coordenadas encriptadas (c1x, c1y, c2x, c2y)
4. Solo alguien con tu clave privada puede desencriptar y ver el monto real

### Contratos inteligentes

La plataforma usa tres contratos principales:

- **Fundraising.sol**: Gestiona las campañas de inversión
- **ShareTokenEERC20.sol**: Token encriptado que representa tus participaciones
- **MockUSDC.sol**: Token de prueba USDC para la testnet

### Red Avalanche Fuji

Es una red de pruebas súper rápida (transacciones en 1-2 segundos) y barata. Perfecta para probar aplicaciones DeFi sin gastar dinero real.

## Consejos útiles

- **Empieza con poco**: Haz tu primera inversión pequeña para entender cómo funciona
- **Diversifica**: No pongas todo en una sola propiedad
- **Lee la descripción**: Cada propiedad tiene características diferentes (ubicación, tipo, ROI)
- **Revisa tu saldo AVAX**: Necesitas AVAX para pagar las comisiones de transacción (gas fees)
- **Usa el botón MAX con cuidado**: Asegúrate de dejar algo de USDC por si quieres invertir en otra propiedad

## ¿Problemas?

### "Insufficient balance"
No tienes suficiente USDC. Necesitas conseguir USDC en la testnet primero.

### "Error al registrar clave pública"
Probablemente rechazaste la transacción en tu wallet, o no tienes suficiente AVAX para el gas. Intenta de nuevo.

### "Error al aprobar USDC"
Lo mismo que arriba. Revisa que tengas AVAX para pagar las comisiones.

### "El monto excede el objetivo de la campaña"
Estás intentando invertir más de lo que queda disponible en esa propiedad. Reduce el monto o usa el botón MAX.

### "Please check your connection and that you're on the correct network"
Asegúrate de estar conectado a **Avalanche Fuji C-Chain** (Chain ID: 43113).

---

**¿Listo para empezar?** Conecta tu wallet y haz tu primera inversión inmobiliaria en blockchain 🏠🚀

