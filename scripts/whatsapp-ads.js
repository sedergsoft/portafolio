/**
 * Genera (y opcionalmente envía) anuncios de SedergSoft enfocados al público cubano.
 *
 * Uso:
 *   node scripts/whatsapp-ads.js           # imprime el anuncio
 *   node scripts/whatsapp-ads.js --send    # envía por WhatsApp Cloud API (si hay credenciales)
 *
 * Variables de entorno para envío (WhatsApp Cloud API):
 *   WHATSAPP_TOKEN=...
 *   WHATSAPP_PHONE_ID=...
 *   WHATSAPP_TO=535XXXXXXX,535YYYYYYY   (números destino, con código país)
 *
 * Sin credenciales, solo imprime y guarda el anuncio en scripts/ads-log.txt.
 */
const fs = require('fs');
const path = require('path');

const LINK = 'https://sedergsoft.dev/';
const WA = 'https://wa.me/79855091219';

const ADS = [
  `🇨🇺 ¿Tienes un negocio en Cuba y aún no tienes página web?

En SedergSoft te creamos tu sitio web profesional para que más clientes te encuentren, confíen en ti y te escriban directo por WhatsApp.

✅ Diseño moderno y rápido
✅ Se adapta al celular
✅ Botón de WhatsApp y formulario
✅ Ideal para mipymes, cafeterías, barberías, alojamientos y servicios

Dale a tu negocio la presencia que merece.
Mira aquí: ${LINK}
Escríbenos: ${WA}`,
  `🚀 Tu negocio en Cuba puede vender más con una web profesional.

En SedergSoft diseñamos sitios web claros, bonitos y hechos para conseguir clientes: landing, web corporativa o catálogo.

💡 Perfecto para emprendedores y mipymes cubanas.
📱 Funciona perfecto en móvil.
💬 Tus clientes te contactan en un toque.

Conoce SedergSoft: ${LINK}
WhatsApp: ${WA}`,
  `📣 Emprendedor cubano: tu negocio merece verse profesional en internet.

Con SedergSoft tienes una web llave en mano: diseño, desarrollo, SEO y publicación. Tú te enfocas en tu negocio; nosotros hacemos el resto.

Desde $490 USD.
Mira los planes: ${LINK}
Consulta por WhatsApp: ${WA}`,
  `🌐 ¿Vendes por redes pero te falta una web propia?

SedergSoft crea sitios web para negocios en Cuba que quieren dar el siguiente paso: más confianza, más alcance y más contactos reales.

✨ Web rápida
✨ Diseño a la medida
✨ WhatsApp integrado

Empieza hoy: ${LINK}
Habla con nosotros: ${WA}`,
];

function pickAd() {
  const slot = Math.floor(Date.now() / (2 * 60 * 60 * 1000));
  return ADS[slot % ADS.length];
}

async function sendWhatsApp(text) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_ID;
  const toList = (process.env.WHATSAPP_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (!token || !phoneId || toList.length === 0) {
    return { sent: false, reason: 'missing_credentials' };
  }

  const results = [];
  for (const to of toList) {
    const res = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to,
        type: 'text',
        text: { body: text },
      }),
    });
    const data = await res.json().catch(() => ({}));
    results.push({ to, ok: res.ok, status: res.status, data });
  }
  return { sent: true, results };
}

async function main() {
  const text = pickAd();
  const stamp = new Date().toISOString();
  const line = `\n[${stamp}]\n${text}\n`;

  const logPath = path.join(__dirname, 'ads-log.txt');
  fs.appendFileSync(logPath, line, 'utf8');

  console.log(text);

  if (process.argv.includes('--send')) {
    const out = await sendWhatsApp(text);
    console.log('\nSEND_RESULT=' + JSON.stringify(out));
  } else {
    console.log('\nSEND_RESULT=' + JSON.stringify({ sent: false, reason: 'no_send_flag' }));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
