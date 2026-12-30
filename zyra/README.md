# ZYRA ویب سائٹ: سیٹ اپ گائیڈ

## 1. GitHub
1. اپنے کمپیوٹر پر ZIP کو Extract کریں۔
2. github.com پر **Sign up** کر کے اکاؤنٹ بنائیں۔
3. **New repository** دبائیں، نام `zyra-store` رکھیں، **Create repository** دبائیں۔
4. **uploading an existing file** پر کلک کریں، `zyra` فولڈر کے **اندر** کی تمام فائلیں اور فولڈر کھینچ کر ڈالیں، پھر **Commit changes** دبائیں۔
5. چیک کریں کہ `build.js` سب سے باہر نظر آ رہی ہے (کسی دوسرے فولڈر کے اندر نہیں)۔

## 2. Cloudflare Pages
1. dash.cloudflare.com پر مفت اکاؤنٹ بنائیں۔
2. **Workers & Pages** ← **Create** ← **Pages** ← **Connect to Git** (بٹن کی جگہ تھوڑی مختلف ہو سکتی ہے؛ Pages والا راستہ چنیں)۔
3. GitHub کو اجازت دیں اور صرف `zyra-store` منتخب کریں۔
4. یہ Build settings لکھیں:
   - Framework preset: `None`
   - Build command: `node build.js`
   - Build output directory: `dist`
   - Production branch: `main`
5. **Environment variables** میں شامل کریں: نام `GITHUB_REPO`، قیمت `آپ-کا-username/zyra-store`
6. **Save and Deploy** دبائیں۔ آپ کو مفت `.pages.dev` ایڈریس ملے گا۔

## 3. Access token
1. GitHub میں: اپنی تصویر ← **Settings** ← **Developer settings** ← **Personal access tokens** ← **Fine-grained tokens** ← **Generate new token**
2. **Repository access**: **Only select repositories** ← `zyra-store`
3. **Permissions**: **Contents** کو **Read and write** کریں۔
4. **Generate token** دبا کر token کاپی کر لیں۔ یہ دوبارہ نظر نہیں آتا۔ کسی کو نہ بھیجیں۔ میعاد ختم ہونے پر نیا بنا لیں۔

## 4. Admin میں Login
`https://آپ-کی-سائٹ.pages.dev/admin/` کھولیں، **Sign In with Token** دبائیں اور token پیسٹ کریں۔ یہ موبائل کے browser میں بھی کھلتا ہے۔

## 5. Products
- **نیا product:** **Products** ← **New** (یا + بٹن)۔ نام، category، تصویر بھریں۔
  - رنگ یا size ہوں تو **Colours and sizes** میں رنگ شامل کریں، پھر اس کے اندر sizes۔ صرف رنگ ہو تو Size خالی چھوڑ دیں۔
  - دونوں نہ ہوں تو "only if no colours" والے خانوں میں price بھریں۔
- آخر میں **Save** دبائیں۔ 1 سے 3 منٹ میں سائٹ اپڈیٹ ہو جاتی ہے۔
- **قیمت / تصویر بدلنا:** product کھولیں، تبدیلی کریں، **Save**۔
- **چھپانا:** **Visible on website** بند کریں۔
- **حذف کرنا:** product کے مینو سے **Delete**۔
- **Daraz link:** **Daraz product link** میں اسی product کا پورا `https://` link ڈالیں۔ خالی ہو تو **Buy on Daraz** بٹن نظر نہیں آئے گا۔
- **نئی category:** **Categories** ← **New**۔ جس category میں products ہوں اسے حذف نہ کریں۔
- **نمبر، banner، About، Delivery، social links:** **Site settings**۔ Delivery اور Returns کا متن میں نے عمومی لکھا ہے؛ اپنی اصل پالیسی ضرور لکھیں۔
- Sample products کو اصلی products ڈالنے کے بعد حذف کر دیں۔

## 6. Bulk import (400 سے 500 products)
کمپیوٹر چاہیے۔
1. nodejs.org سے Node.js (LTS) install کریں۔
2. GitHub Desktop (desktop.github.com) سے repository کو کمپیوٹر پر **Clone** کریں۔
3. اس فولڈر میں `images` نام کا فولڈر بنا کر تصویریں رکھیں۔ **پہلے انہیں چھوٹا کر لیں** (تقریباً 1200px چوڑائی، 300KB سے کم؛ squoosh.app مفت ہے)۔ Import تصویریں خود چھوٹی نہیں کرتا۔
4. `sample-products.csv` کی طرح `products.csv` بنائیں (CSV UTF-8 میں save کریں)۔ ہر رنگ/size کی الگ سطر، نام ایک جیسا۔ ایک سے زیادہ تصویر: `a.jpg|b.jpg`
5. فولڈر میں Terminal کھولیں اور چلائیں: `node import.js products.csv images`
6. GitHub Desktop میں **Commit to main** پھر **Push origin**۔
- `images` فولڈر اور CSV کو commit نہ کریں (خانے سے tick ہٹا دیں)۔
- پہلے سے موجود product نہیں بدلتا۔ بدلنا ہو تو آخر میں `--overwrite` لگائیں۔
- Admin سے کام کرنے کے بعد computer پر کام سے پہلے **Pull origin** دبائیں۔

## 7. مفت plan کی حدیں
- Cloudflare Pages: مہینے میں 500 builds (ہر Save ایک build ہے)، سائٹ میں 20,000 فائلیں، ہر فائل 25MB تک۔
- GitHub: repository کو 1GB سے کم رکھنا بہتر ہے، اس لیے تصویریں چھوٹی رکھیں۔
- WhatsApp آرڈر آپ خود confirm کرتے ہیں؛ stock خود کم نہیں ہوتا۔

## 8. کچھ خراب ہو جائے تو
- **سائٹ اپڈیٹ نہیں ہوئی:** Cloudflare ← project ← **Deployments** ← ناکام build کا log دیکھیں۔ "Broken file" کے ساتھ فائل کا نام لکھا ہوگا۔
- **Admin login نہیں ہو رہا:** `GITHUB_REPO` کی spelling، token کی میعاد اور **Contents: Read and write** چیک کریں۔ variable بدلنے کے بعد **Retry deployment** کریں۔
- **پرانی حالت واپس لانی ہو:** Deployments میں پچھلے کامیاب build پر **Rollback** دبائیں۔
- پھر بھی مسئلہ ہو تو error کا screenshot مجھے بھیجیں۔
