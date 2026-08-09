import type { CartItem, Order, OrderCustomer, PaymentMethod } from "./types";

/**
 * ينشئ كائن طلب جاهز، ويحفظه في قاعدة البيانات.
 * في الإنتاج يُستبدل جسم الدالة باستدعاء Supabase:
 * const { data } = await supabase.from("orders").insert({...}).select().single();
 */
export async function createOrder(
  items: CartItem[],
  subtotal: number,
  customer: OrderCustomer,
  paymentMethod: PaymentMethod
): Promise<Order> {
  const order: Order = {
    id: Math.random().toString(36).slice(2, 8).toUpperCase(),
    items,
    subtotal,
    customer,
    paymentMethod,
    status: "جديد",
    createdAt: new Date().toISOString(),
  };

  // نقطة الربط المستقبلية بقاعدة البيانات:
  // await supabase.from("orders").insert({
  //   id: order.id,
  //   customer_name: customer.fullName,
  //   customer_phone: customer.phone,
  //   governorate: customer.governorate,
  //   address: customer.address,
  //   payment_method: paymentMethod,
  //   items: items,
  //   subtotal: subtotal,
  //   status: "جديد",
  // });

  return order;
}
