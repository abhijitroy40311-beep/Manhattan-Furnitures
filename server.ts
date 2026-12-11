import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  buildWhatsAppUrl,
  getContactWhatsAppMessage,
  getCustomizationWhatsAppMessage,
  validateContactForm,
  validateCustomizationForm,
  type ContactFormData,
  type CustomizationFormData,
} from './src/utils/showroomLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface StoredEnquiry {
  enquiryId: string;
  type: 'contact' | 'customization';
  receivedAt: string;
  payload: Record<string, string>;
}

const enquiriesLog: StoredEnquiry[] = [];

function persistEnquiry(entry: StoredEnquiry): void {
  enquiriesLog.push(entry);
  try {
    const dataDir = path.resolve(__dirname, '.data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const logPath = path.join(dataDir, 'enquiries.json');
    fs.writeFileSync(logPath, JSON.stringify(enquiriesLog, null, 2), 'utf8');
  } catch {
    // Non-fatal in read-only deployment environments; in-memory record retained.
  }
}

function generateEnquiryId(prefix: string): string {
  const randomSegment = Math.random().toString(36).substring(2, 6).toUpperCase();
  const timeSegment = Date.now().toString().slice(-4);
  return `${prefix}-${timeSegment}${randomSegment}`;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'manhattan-furnitures' });
  });

  app.post('/api/enquiry', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const type = body?.type;

    if (type === 'contact') {
      const data: ContactFormData = {
        fullName: typeof body.fullName === 'string' ? body.fullName : '',
        phone: typeof body.phone === 'string' ? body.phone : '',
        email: typeof body.email === 'string' ? body.email : '',
        interest: typeof body.interest === 'string' ? body.interest : '',
        message: typeof body.message === 'string' ? body.message : '',
      };

      const errors = validateContactForm(data);
      if (Object.keys(errors).length > 0) {
        return res.status(400).json({
          ok: false,
          message: 'Please correct the highlighted fields and try again.',
          errors,
        });
      }

      const enquiryId = generateEnquiryId('MF');
      const receivedAt = new Date().toISOString();
      persistEnquiry({
        enquiryId,
        type: 'contact',
        receivedAt,
        payload: {
          fullName: data.fullName.trim(),
          phone: data.phone.trim(),
          email: data.email.trim(),
          interest: data.interest.trim(),
          message: data.message.trim(),
        },
      });

      return res.status(200).json({
        ok: true,
        enquiryId,
        receivedAt,
        whatsappUrl: buildWhatsAppUrl(getContactWhatsAppMessage(data)),
      });
    }

    if (type === 'customization') {
      const data: CustomizationFormData = {
        customerName: typeof body.customerName === 'string' ? body.customerName : '',
        phone: typeof body.phone === 'string' ? body.phone : '',
        category: typeof body.category === 'string' ? body.category : '',
        material: typeof body.material === 'string' ? body.material : '',
        colour: typeof body.colour === 'string' ? body.colour : '',
        sizeRequirements:
          typeof body.sizeRequirements === 'string' ? body.sizeRequirements : '',
        message: typeof body.message === 'string' ? body.message : '',
      };

      const errors = validateCustomizationForm(data);
      if (Object.keys(errors).length > 0) {
        return res.status(400).json({
          ok: false,
          message: 'Please complete the required customization details.',
          errors,
        });
      }

      const enquiryId = generateEnquiryId('MFC');
      const receivedAt = new Date().toISOString();
      persistEnquiry({
        enquiryId,
        type: 'customization',
        receivedAt,
        payload: {
          customerName: data.customerName.trim(),
          phone: data.phone.trim(),
          category: data.category.trim(),
          material: data.material.trim(),
          colour: data.colour.trim(),
          sizeRequirements: data.sizeRequirements.trim(),
          message: data.message.trim(),
        },
      });

      return res.status(200).json({
        ok: true,
        enquiryId,
        receivedAt,
        whatsappUrl: buildWhatsAppUrl(getCustomizationWhatsAppMessage(data)),
      });
    }

    return res.status(400).json({
      ok: false,
      message: 'Unsupported enquiry type.',
    });
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (
      process.env.APP_URL ||
      `${req.protocol}://${req.get('host') || 'localhost:3000'}`
    ).replace(/\/$/, '');

    const routes = [
      '/',
      '/collections',
      '/customization',
      '/about',
      '/gallery',
      '/contact',
      '/privacy-policy',
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <changefreq>${route === '/' || route === '/collections' ? 'weekly' : 'monthly'}</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.type('application/xml').send(xml);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Manhattan Furnitures server listening on http://localhost:${PORT}`);
  });
}

startServer();
