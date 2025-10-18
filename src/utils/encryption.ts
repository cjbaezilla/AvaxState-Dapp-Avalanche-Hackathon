/**
 * Implementación de criptografía de curvas elípticas usando @noble/curves
 * Utiliza secp256k1, la misma curva que Ethereum/Avalanche
 */

import { secp256k1 } from '@noble/curves/secp256k1.js';
import { randomBytes, bytesToHex, hexToBytes } from '@noble/hashes/utils.js';
import { keccak_256 } from '@noble/hashes/sha3.js';

export interface PublicKey {
  x: bigint;
  y: bigint;
}

export interface EncryptedCoordinates {
  c1x: bigint;
  c1y: bigint;
  c2x: bigint;
  c2y: bigint;
}

/**
 * Convierte bytes de clave pública uncompressed a coordenadas
 */
function publicKeyBytesToCoordinates(publicKeyBytes: Uint8Array): PublicKey {
  // Los primeros 65 bytes: 0x04 + 32 bytes X + 32 bytes Y
  const x = BigInt('0x' + bytesToHex(publicKeyBytes.slice(1, 33)));
  const y = BigInt('0x' + bytesToHex(publicKeyBytes.slice(33, 65)));
  return { x, y };
}

/**
 * Convierte coordenadas a bytes de clave pública uncompressed
 */
function coordinatesToPublicKeyBytes(x: bigint, y: bigint): Uint8Array {
  const publicKeyBytes = new Uint8Array(65);
  publicKeyBytes[0] = 0x04; // Prefix para uncompressed
  
  const xHex = x.toString(16).padStart(64, '0');
  const yHex = y.toString(16).padStart(64, '0');
  
  publicKeyBytes.set(hexToBytes(xHex), 1);
  publicKeyBytes.set(hexToBytes(yHex), 33);
  
  return publicKeyBytes;
}

/**
 * Genera una clave pública derivada de la dirección Ethereum del usuario
 * Usa keccak256 para generar una clave privada determinística (solo para demo)
 * @param userAddress - Dirección Ethereum del usuario
 * @returns Clave pública (coordenadas x, y)
 */
export function generateMockPublicKey(userAddress: string): PublicKey {
  // Generar clave privada determinística a partir de la dirección
  const addressBytes = new TextEncoder().encode(userAddress.toLowerCase());
  const hash = keccak_256(addressBytes);
  
  // Generar punto público en la curva usando getPublicKey
  const publicKeyBytes = secp256k1.getPublicKey(hash, false); // false = uncompressed
  
  return publicKeyBytesToCoordinates(publicKeyBytes);
}

/**
 * Genera una clave pública real desde una clave privada
 * @param privateKey - Clave privada (32 bytes)
 * @returns Clave pública (coordenadas x, y)
 */
export function generatePublicKey(privateKey: Uint8Array): PublicKey {
  const publicKeyBytes = secp256k1.getPublicKey(privateKey, false); // false = uncompressed
  
  return publicKeyBytesToCoordinates(publicKeyBytes);
}

/**
 * Genera una clave privada aleatoria segura
 * @returns Clave privada de 32 bytes
 */
export function generatePrivateKey(): Uint8Array {
  return randomBytes(32);
}

/**
 * Encripta un monto usando el esquema de ElGamal en curva elíptica
 * @param amount - Monto a encriptar
 * @param publicKeyX - Coordenada X de la clave pública del destinatario
 * @param publicKeyY - Coordenada Y de la clave pública del destinatario
 * @returns Coordenadas encriptadas (c1 = r*G, c2 = M + r*PublicKey)
 */
export function generateEncryptedCoordinates(
  amount: bigint,
  publicKeyX: bigint,
  publicKeyY: bigint
): EncryptedCoordinates {
  // Generar r aleatorio (ephemeral key)
  const r = randomBytes(32);
  
  // c1 = r * G (generador de la curva)
  const c1Bytes = secp256k1.getPublicKey(r, false);
  const { x: c1x, y: c1y } = publicKeyBytesToCoordinates(c1Bytes);
  
  // Calcular secreto compartido: r * PublicKey usando ECDH
  const recipientPublicKeyBytes = coordinatesToPublicKeyBytes(publicKeyX, publicKeyY);
  const sharedSecret = secp256k1.getSharedSecret(r, recipientPublicKeyBytes, false);
  const { x: sharedX, y: sharedY } = publicKeyBytesToCoordinates(sharedSecret);
  
  // c2 = M + r*PublicKey (añadimos el monto al secreto compartido)
  // Orden del campo para el módulo
  const p = BigInt('0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F');
  
  const c2x = (sharedX + amount) % p;
  const c2y = (sharedY + amount) % p;
  
  return {
    c1x,
    c1y,
    c2x,
    c2y,
  };
}

/**
 * Verifica si un punto está en la curva secp256k1
 * @param x - Coordenada X
 * @param y - Coordenada Y
 * @returns true si el punto está en la curva
 */
export function isPointOnCurve(x: bigint, y: bigint): boolean {
  try {
    const pointBytes = coordinatesToPublicKeyBytes(x, y);
    // Intentar crear una clave privada dummy y verificar la validez del punto público
    const testPrivKey = randomBytes(32);
    // Si getSharedSecret no lanza error, el punto es válido
    secp256k1.getSharedSecret(testPrivKey, pointBytes);
    return true;
  } catch {
    return false;
  }
}
