import { formatUnits, parseUnits } from 'viem';

/**
 * Convierte un string de entrada del usuario a formato de contrato (6 decimales)
 * @param amount - Cantidad como string (ej: "100.50")
 * @returns BigInt con 6 decimales
 */
export function parseUSDC(amount: string): bigint {
  return parseUnits(amount, 6);
}

/**
 * Convierte de formato de contrato (6 decimales) a string legible
 * @param amount - BigInt con 6 decimales
 * @returns String formateado (ej: "100.5")
 */
export function formatUSDC(amount: bigint): string {
  return formatUnits(amount, 6);
}

/**
 * Formatea como pesos chilenos (sin decimales)
 * @param usdcAmount - BigInt con 6 decimales
 * @returns String formateado (ej: "$850.000.000")
 */
export function formatCLP(usdcAmount: bigint): string {
  const value = parseFloat(formatUnits(usdcAmount, 6));
  
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Formatea como USDC con símbolo
 * @param usdcAmount - BigInt con 6 decimales
 * @returns String formateado (ej: "100.50 USDC")
 */
export function formatUSDCWithSymbol(usdcAmount: bigint): string {
  const formatted = formatUSDC(usdcAmount);
  return `${formatted} USDC`;
}

/**
 * Calcula el porcentaje de progreso
 * @param raised - Monto recaudado
 * @param total - Monto total objetivo
 * @returns Porcentaje (0-100)
 */
export function calculateProgress(raised: bigint, total: bigint): number {
  if (total === 0n) return 0;
  return Number((raised * 10000n) / total) / 100;
}

