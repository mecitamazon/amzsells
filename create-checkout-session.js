// Vercel Serverless Function — AMZSells.com Stripe Checkout (Zero Dependencies)
const CATALOG = {
  "amz-setup": {
    "title": "Amazon US Hesap Açılışı & Güvenli Kurulum",
    "priceUSD": 279
  },
  "amz-listing-opt": {
    "title": "Amazon SEO Metin & Liste Optimizasyonu",
    "priceUSD": 249
  },
  "amz-visual-stack": {
    "title": "7’li Amazon Ürün Görseli, İnfografik & Lifestyle Seti",
    "priceUSD": 289
  },
  "amz-aplus-design": {
    "title": "Amazon A+ Content (EBC) & Brand Story Tasarımı",
    "priceUSD": 239
  },
  "amz-keyword-audit": {
    "title": "Derinlemesine Anahtar Kelime, Backend SEO & ASIN Denetimi",
    "priceUSD": 129
  },
  "amz-flatfile-var": {
    "title": "Parent-Child Varyasyon Kurulumu & Flat File Katalog Yükleme",
    "priceUSD": 149
  },
  "amz-fba-shipment": {
    "title": "Amazon FBA Sevkiyat Planı, FNSKU Barkod & Depo Hazırlığı",
    "priceUSD": 109
  },
  "amz-ungating": {
    "title": "Kategori & Marka Onayı (Ungating) Evrak Hazırlık Danışmanlığı",
    "priceUSD": 159
  },
  "amz-fba-audit": {
    "title": "Seller Central Gider, Stranded Stok & FBA İade (Reimbursement) Denetimi",
    "priceUSD": 169
  },
  "amz-product": {
    "title": "FBA / Private Label Ürün, Pazar & Kârlılık Analizi",
    "priceUSD": 239
  },
  "amz-launch": {
    "title": "Amazon Brand Registry & Lansman Danışmanlığı",
    "priceUSD": 449
  },
  "us-tm-search": {
    "title": "Kapsamlı USPTO Marka Benzerlik & Tescil Uygunluk Taraması",
    "priceUSD": 89
  },
  "us-trademark-prep": {
    "title": "USPTO ABD Marka Tescili (Trademark) Ön Tarama & Dosya Hazırlığı",
    "priceUSD": 249
  },
  "us-tm-brand-registry": {
    "title": "Pending Trademark ile Hızlı Amazon Brand Registry Kaydı",
    "priceUSD": 149
  },
  "us-tm-office-action": {
    "title": "USPTO Office Action Yanıtı & Specimen (Kullanım Kanıtı) Düzeltme",
    "priceUSD": 209
  },
  "us-tm-sou-renewal": {
    "title": "Statement of Use (SOU), Marka Devri (Assignment) & Section 8 Yenileme",
    "priceUSD": 139
  },
  "web-corporate": {
    "title": "Modern Kurumsal Web Sitesi (SEO & WhatsApp Entegreli)",
    "priceUSD": 169
  },
  "web-landing": {
    "title": "24 Saatte Yüksek Dönüşümlü Landing Page",
    "priceUSD": 89
  },
  "web-woo": {
    "title": "WooCommerce Kurulum, Para Birimi & Teknik/SEO Revizesi",
    "priceUSD": 139
  },
  "web-shopify": {
    "title": "Shopify D2C Marka Mağazası Kurulumu (Amazon MCF Uyumlu)",
    "priceUSD": 279
  },
  "web-speed-seo": {
    "title": "Web Sitesi Hız (Core Web Vitals) & Teknik SEO Optimizasyonu",
    "priceUSD": 109
  },
  "pl-winning-360": {
    "title": "360° Kârlı Private Label Ürün Araştırma & Üretici Eşleştirme",
    "priceUSD": 379
  },
  "b2b-supplier": {
    "title": "Teyitli Üretici & Private Label Tedarikçi Araştırma Raporu",
    "priceUSD": 219
  },
  "pl-idea-validation": {
    "title": "Tek Ürün Doğrulama, Patent/IP Ön Tarama & Kârlılık Simülasyonu",
    "priceUSD": 119
  },
  "pl-alibaba-sourcing": {
    "title": "Global (Alibaba / Türkiye) Numune, MOQ & DDP Lojistik Pazarlık Paketi",
    "priceUSD": 169
  },
    "bank-us-mercury-relay": {
    "name": "ABD Ticari Banka Hesabı Açılışı (Mercury / Relay)",
    "priceUSD": 129
  },
  "bank-payoneer-amazon": {
    "name": "Payoneer & Amazon US Tahsilat Hesabı Kurulumu",
    "priceUSD": 109
  },
  "bank-wise-business": {
    "name": "Wise Business Çoklu Döviz & Tedarikçi Ödeme Kurulumu",
    "priceUSD": 129
  },
  "bank-stripe-pos": {
    "name": "Stripe USD Sanal POS & Ödeme Hesabı Kurulumu",
    "priceUSD": 169
  },
  "bank-multi-backup": {
    "name": "Çoklu Banka & Ödeme Yedeklilik Paketi (Mercury/Relay + Wise + Payoneer)",
    "priceUSD": 289
  },
  "bundle-us-launch": {
    "name": "Amazon US Mağaza, FBA & Banka Hesabı Başlangıç Paketi",
    "priceUSD": 479
  },
  "bundle-amazon-scale": {
    "name": "Amazon ABD Listing, A+ & Marka Büyüme Paketi",
    "priceUSD": 709
  },
  "bundle-tr-growth": {
    "title": "Dijital Vitrin, E-Ticaret & İhracat Başlangıç Paketi",
    "priceUSD": 319
  }
};

function encodeForm(obj, prefix) {
  const pairs = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === 'object' && !Array.isArray(v)) {
      pairs.push(encodeForm(v, key));
    } else if (Array.isArray(v)) {
      v.forEach((item, idx) => {
        if (typeof item === 'object' && item !== null) {
          pairs.push(encodeForm(item, `${key}[${idx}]`));
        } else {
          pairs.push(`${encodeURIComponent(`${key}[${idx}]`)}=${encodeURIComponent(String(item))}`);
        }
      });
    } else {
      pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`);
    }
  }
  return pairs.filter(Boolean).join('&');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return res.status(500).json({ error: 'STRIPE_SECRET_KEY ortam değişkeni tanımlı değil.' });
  }

  try {
    const { items = [], promoCode = '', isSplitPay = false, refCode = '', customer = {} } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Sepetiniz boş.' });
    }

    let totalQty = 0;
    const validated = [];
    for (const raw of items) {
      const sku = CATALOG[raw.id];
      const qty = Math.max(1, Math.min(20, parseInt(raw.qty, 10) || 1));
      if (!sku) {
        return res.status(400).json({ error: `Geçersiz hizmet kodu: ${raw.id}` });
      }
      totalQty += qty;
      validated.push({ id: raw.id, title: sku.title, priceUSD: sku.priceUSD, qty });
    }

    const hasDiscount = totalQty >= 2 || String(promoCode).trim().toUpperCase() === 'AMZ10';
    const discountMultiplier = hasDiscount ? 0.9 : 1.0;
    const splitMultiplier = isSplitPay ? 0.5 : 1.0;
    const totalMultiplier = discountMultiplier * splitMultiplier;

    const line_items = validated.map((item) => {
      const unitCents = Math.round(item.priceUSD * 100 * totalMultiplier);
      const suffix = [
        hasDiscount ? '%10 Paket İndirimi' : '',
        isSplitPay ? '%50 Ön Ödeme' : ''
      ].filter(Boolean).join(' · ');

      return {
        price_data: {
          currency: 'usd',
          unit_amount: unitCents,
          product_data: {
            name: suffix ? `${item.title} (${suffix})` : item.title
          }
        },
        quantity: item.qty
      };
    });

    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const origin = process.env.SITE_URL || `${proto}://${host}`;

    const safeMeta = {
      brand: 'AMZSells (amzsells.com)',
      ref_code: String(refCode || '').slice(0, 60),
      customer_name: String(customer.name || '').slice(0, 120),
      customer_phone: String(customer.phone || '').slice(0, 60),
      meeting_slot: String(customer.slot || '').slice(0, 80),
      notes: String(customer.notes || '').slice(0, 450),
      discount_applied: hasDiscount ? '10%' : 'none',
      split_pay: isSplitPay ? '50% upfront' : '100% full'
    };

    const payload = {
      mode: 'payment',
      customer_email: customer.email || undefined,
      line_items,
      success_url: `${origin}/?payment=success&ref=${encodeURIComponent(refCode || 'AMZ')}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?payment=cancel`,
      metadata: safeMeta,
      payment_intent_data: {
        description: `AMZSells.com Sipariş ${refCode || ''}`.trim(),
        metadata: safeMeta
      }
    };

    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: encodeForm(payload)
    });

    const stripeData = await stripeRes.json();
    if (!stripeRes.ok) {
      return res.status(stripeRes.status).json({ error: stripeData.error?.message || 'Stripe hatası oluştu.' });
    }

    return res.status(200).json({ url: stripeData.url, id: stripeData.id });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Sunucu hatası.' });
  }
}
