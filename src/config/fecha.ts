/** Fecha en formato DD/MM/AAAA (en UTC, para que no se corra un día). */
export function fechaCorta(f: Date): string {
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${dos(f.getUTCDate())}/${dos(f.getUTCMonth() + 1)}/${f.getUTCFullYear()}`;
}
