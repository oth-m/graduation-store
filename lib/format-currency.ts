/**
 * ينسّق الأرقام كعملة دينار عراقي بالشكل: 25,000 د.ع
 */
export function formatIQD(amount: number): string {
  const formatted = new Intl.NumberFormat("en-US").format(Math.round(amount));
  return `${formatted} د.ع`;
}
