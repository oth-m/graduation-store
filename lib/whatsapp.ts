import type { Order, Product } from "./types";
import { formatIQD } from "./format-currency";

export interface CustomizationChoice {
  size?: string;
  colorName?: string;
  customText?: string;
  hasLogo?: boolean;
}

/**
 * يبني رسالة واتساب جاهزة تحتوي على كل تفاصيل المنتج والتخصيص المطلوب.
 */
export function buildWhatsAppOrderLink(
  whatsappNumber: string,
  product: Product,
  choice: CustomizationChoice
): string {
  const lines = [
    `مرحباً، أريد طلب المنتج التالي:`,
    ``,
    `🛍️ *${product.name}*`,
    `💰 السعر: ${formatIQD(product.price)}`,
  ];

  if (choice.size) lines.push(`📏 القياس: ${choice.size}`);
  if (choice.colorName) lines.push(`🎨 اللون: ${choice.colorName}`);
  if (choice.customText) lines.push(`✍️ النص المطبوع: "${choice.customText}"`);
  if (choice.hasLogo) lines.push(`🖼️ مرفق شعار/لوغو للطباعة (سيتم إرساله في الشات)`);

  lines.push(``, `الرجاء تأكيد توفر الطلب وتفاصيل التوصيل 🙏`);

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${whatsappNumber}?text=${message}`;
}

/**
 * يبني رسالة واتساب تُرسل لصاحب المتجر بكامل تفاصيل الطلب عند تأكيده من صفحة الدفع.
 */
export function buildOrderNotificationLink(whatsappNumber: string, order: Order): string {
  const lines = [
    `📦 *طلب جديد #${order.id}*`,
    ``,
    `👤 الاسم: ${order.customer.fullName}`,
    `📱 الهاتف: ${order.customer.phone}`,
    `📍 المحافظة: ${order.customer.governorate}`,
    `🏠 العنوان: ${order.customer.address}`,
    `💳 طريقة الدفع: ${order.paymentMethod === "cod" ? "الدفع عند الاستلام" : "تحويل زين كاش / طيف"}`,
    ``,
    `🛍️ المنتجات:`,
  ];

  order.items.forEach((item) => {
    const details = [item.size, item.colorName, item.customText ? `نص: "${item.customText}"` : null, item.hasLogo ? "مع شعار" : null]
      .filter(Boolean)
      .join(" - ");
    lines.push(`• ${item.name} × ${item.quantity} ${details ? `(${details})` : ""} — ${formatIQD(item.price * item.quantity)}`);
  });

  lines.push(``, `💰 الإجمالي: ${formatIQD(order.subtotal)}`);

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${whatsappNumber}?text=${message}`;
}
