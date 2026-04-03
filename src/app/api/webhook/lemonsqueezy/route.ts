import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import crypto from 'crypto';

const resend = new Resend(process.env.RESEND_API_KEY);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SERVICE_ROLE_KEY as string
);

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get('x-signature') as string;
    const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;

    if (!secret || !signature) {
       return NextResponse.json({ error: 'Configuración de seguridad incompleta' }, { status: 400 });
    }

    // VERIFICACIÓN DE SEGURIDAD LEMONSQUEEZY
    const hmac = crypto.createHmac('sha256', secret);
    const digest = hmac.update(body).digest('hex');

    if (signature !== digest) {
      return NextResponse.json({ error: 'Firma de LemonSqueezy no válida' }, { status: 401 });
    }

    const payload = JSON.parse(body);
    const eventName = payload.meta.event_name;

    // Solo procesar si la orden ha sido completada (pagada)
    if (eventName === 'order_created') {
      const attributes = payload.data.attributes;
      const customerEmail = attributes.user_email;

      if (customerEmail) {
        // GENERACIÓN DE LLAVE PRO
        const chunk1 = Math.random().toString(36).substring(2, 6).toUpperCase();
        const chunk2 = Math.random().toString(36).substring(2, 6).toUpperCase();
        const licenseKey = `PRO-LS-${chunk1}-${chunk2}`;

        // GUARDAR EN SUPABASE
        const { error } = await supabase
          .from('licenses')
          .insert({
            key: licenseKey,
            status: 'active',
            max_devices: 2,
            customer_email: customerEmail,
            expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            config_payload: { source: "LemonSqueezy", tier: "PRO" }
          });

        if (error) {
          console.error('Error guardando licencia:', error);
          return NextResponse.json({ error: 'Error de base de datos' }, { status: 500 });
        }

        // ENVIAR EMAIL DE BIENVENIDA
        await resend.emails.send({
          from: 'Repost PRO <onboarding@resend.dev>',
          to: customerEmail,
          subject: '🚀 ¡Tu Acceso PRO para Repost PRO Enterprise!',
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 12px;">
              <h1 style="color: #fe2c55; text-align: center;">¡Bienvenido al Equipo PRO!</h1>
              <p>Tu pago ha sido procesado exitosamente vía LemonSqueezy.</p>
              
              <div style="background: #fdf2f4; padding: 25px; border-radius: 12px; border: 2px dashed #fe2c55; margin: 25px 0; text-align: center;">
                <p style="margin: 0 0 10px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #fe2c55;">CÓDIGO DE LICENCIA:</p>
                <h2 style="margin: 0; font-family: 'Courier New', monospace; font-size: 28px; letter-spacing: 5px; font-weight: 800;">${licenseKey}</h2>
              </div>
              
              <p><b>Siguientes Pasos:</b></p>
              <ol style="line-height: 1.6;">
                <li>Abre tu extensión en Chrome.</li>
                <li>Pega este código en la sección de activación.</li>
                <li>Recarga tu página de TikTok y ¡listo!</li>
              </ol>
              
              <p style="font-size: 12px; color: #999; border-top: 1px solid #eee; pt: 20px; margin-top: 40px;">
                Cualquier duda o soporte escríbenos a: theultimate_warrior2015@outlook.com
              </p>
            </div>
          `
        });

        console.log(`[LS_WEBHOOK] Licencia PRO enviada a: ${customerEmail}`);
      }
    }

    return NextResponse.json({ received: true }, { status: 200 });

  } catch (err: any) {
    console.error('Webhook Error:', err.message);
    return NextResponse.json({ error: 'Fallo interno del Webhook' }, { status: 500 });
  }
}
