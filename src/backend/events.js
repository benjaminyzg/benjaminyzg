import { fetch } from 'wix-fetch';
import { getSecret } from 'wix-secrets-backend';

async function notifySaas(eventType, order) {
  const webhookUrl = await getSecret('SAAS_WEBHOOK_URL');
  const webhookSecret = await getSecret('SAAS_WEBHOOK_SECRET');

  const payload = {
    event: eventType,
    orderId: order._id || order.id,
    planId: order.planId,
    planName: order.planName,
    memberEmail: order.buyer?.email || '',
    memberId: order.buyer?.memberId || '',
    status: order.status,
    timestamp: new Date().toISOString()
  };

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-wix-webhook-secret': webhookSecret
      },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.error(`Failed to notify SaaS (${eventType}):`, err);
  }
}

export function wixPricingPlans_onOrderPurchased(event) {
  return notifySaas('order.purchased', event.data.order);
}

export function wixPricingPlans_onOrderCanceled(event) {
  return notifySaas('order.canceled', event.data.order);
}