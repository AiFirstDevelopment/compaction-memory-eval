// The v1 HTTP API's response shapes.
import { listOrders, orderTotalCents } from './orders.js';

export function orderResponse(order) {
  return {
    order_id: order.id,
    customer_name: order.customer,
    unit_price: order.lines[0].unitCents,
    total_cents: orderTotalCents(order),
    created_at: order.createdAt,
  };
}

export function listResponse() {
  return { orders: listOrders().map(orderResponse) };
}
