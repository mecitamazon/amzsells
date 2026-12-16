AMZSELLS.COM — VERCEL + STRIPE CHECKOUT KURULUM REHBERİ (3 DAKİKA)
==================================================================

1. Bu ZIP dosyasını bilgisayarınızda bir klasöre açın.
2. https://vercel.com adresine ücretsiz giriş yapın (GitHub ile bağlanmanız önerilir).
3. "Add New Project" → klasörü GitHub'a yükleyip seçin (veya Vercel CLI ile `npx vercel --prod` çalıştırın).
4. Proje ayarlarında **Settings → Environment Variables** bölümüne girin ve şu tek anahtarı ekleyin:
   - Name:  STRIPE_SECRET_KEY
   - Value: Stripe Dashboard → Developers → API Keys → Secret key (`sk_live_...` veya test için `sk_test_...`)
5. **Deployments → Redeploy** diyerek projeyi yeniden yayınlayın.
6. **Settings → Domains** bölümünden `amzsells.com` alan adınızı bağlayın (SSL otomatik aktif olur).

GÜVENLİK NOTU:
- Tüm 37 hizmet ve 3 paketin USD fiyatları `api/create-checkout-session.js` içinde sunucu tarafında doğrulanır.
- 2+ hizmette otomatik %10 indirim ve %50 ön ödeme seçeneği Stripe ekranına otomatik hesaplanarak aktarılır.
- Gizli anahtarınızı (`sk_live_...`) asla HTML dosyalarına yazmayın; yalnızca Vercel Environment Variables içine kaydedin.
