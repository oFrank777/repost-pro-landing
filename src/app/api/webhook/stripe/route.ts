import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  // @ts-ignore
  apiVersion: '2023-10-16', 
});

const resend = new Resend(process.env.RESEND_API_KEY);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SERVICE_ROLE_KEY as string
);

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature') as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );
  } catch (err: any) {
    return NextResponse.json({ error: `Fallo de Firma Webhook: ${err.message}` }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const customerEmail = session.customer_details?.email;

    if (session.payment_status === 'paid' && customerEmail) {
      const chunk1 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const chunk2 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const licenseKey = `PRO-${chunk1}-${chunk2}`;

      const { error } = await supabase
        .from('licenses')
        .insert({
          key: licenseKey,
          status: 'active',
          // @ts-ignore
          max_devices: 2,
          customer_email: customerEmail,
          expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          config_payload: { version: "1.0", features: ["fast-mode", "stealth"] }
        });

      if (error) {
        console.error('Error crítico al escribir en Supabase:', error);
        return NextResponse.json({ error: 'Fallo al guardar en BD' }, { status: 500 });
      }

      try {
        await resend.emails.send({
          from: 'Repost PRO <onboarding@resend.dev>',
          to: customerEmail,
          subject: '🚀 Tu Licencia PRO de Repost PRO Enterprise',
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #333;">
              <h1 style="color: #fe2c55;">¡Bienvenido a la Élite, ${customerEmail}!</h1>
              <p>Tu pago ha sido confirmado. Aquí tienes tu acceso exclusivo:</p>
              
              <div style="background: #f4f4f4; padding: 15px; border-radius: 8px; border-left: 4px solid #fe2c55; margin: 20px 0;">
                <p style="margin: 0; font-size: 12px; color: #666;">CÓDIGO DE LICENCIA:</p>
                <h2 style="margin: 5px 0; font-family: monospace; letter-spacing: 2px;">${licenseKey}</h2>
              </div>
              
              <p><b>Cómo activar:</b><br/>
              1. Abre la extensión TikTok Repost PRO.<br/>
              2. Pega este código en la zona de "Licencia PRO".<br/>
              3. ¡Disfruta de limpiezas ilimitadas!</p>
              
              <p style="font-size: 12px; color: #999; margin-top: 40px;">
                Si tienes dudas, contáctanos en: theultimate_warrior2015@outlook.com
              </p>
            </div>
          `
        });
        console.log(`[EMAIL] Licencia enviada exitosamente a ${customerEmail}`);
      } catch (emailError) {
        console.error('Fallo al enviar email con Resend:', emailError);
      }
    }
  }

  return NextResponse.json({ status: 'ok' }, { status: 200 });
}
