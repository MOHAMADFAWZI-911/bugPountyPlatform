# BugBounty MVP

نسخة MVP منصة Bug Bounty بميزات أساسية: users, KYC upload, programs, reports, 2FA, learning hub، multilingual.

## متطلبات
- Docker & docker-compose
- AWS EC2 instance (Amazon Linux 2 أو Ubuntu)
- قم بنسخ `.env.example` لـ `.env` وتعديل القيم (خاصّة JWT_SECRET وOPENAI_API_KEY إن وُجد).

## خطوات تشغيل محلي (أو على EC2)
1. انسخ repo على الخادم:
   ```bash
   git clone ... && cd bugbounty-mvp
   cp .env.example .env
   # عدّل قيم .env حسب الحاجة
   ```

2. شغّل docker-compose:
   ```bash
   docker-compose up --build -d
   ```

3. افتح المتصفح:
   - Frontend: `http://<EC2_PUBLIC_IP>:3000`
   - Backend API: `http://<EC2_PUBLIC_IP>:4000/api`

## ملاحظات أمان ونشر
- حالياً DB يتم مزامنته أتوماتيكياً عبر sequelize.sync — في الإنتاج استخدم migrations.
- تأكد من تغيير JWT_SECRET وتهيئة SSL وأمن شبكات EC2 (Security Groups).
- للحصول على OCR & AI: ضع مفاتيح OPENAI_API_KEY أو دمج AWS Rekognition/GCP Vision.

## ماذا يحتوي الـ MVP
- تسجيل / تسجيل دخول + 2FA.
- رفع مستند KYC (مخزن مؤقتًا).
- إنشاء برامج باونتي (company/admin).
- تقديم تقارير مع فحص تكرار بسيط وتقدير شدة بواسطة heuristic أو OpenAI لو متوفر.
- Learning hub بعرض كورسات.
- Admin dashboard لمراجعة KYC.

## تطوير لاحق
نقدر نضيف:
- بوابات دفع فعلية (Fawry, Vodafone Cash, PayPal، Payoneer).
- Webhooks، مستودع ملفات آمن (S3)، وملفات التحويل.
- Caching/Queue jobs (Bull + Redis).
- Rate limiting, WAF, CSP, logging مركزي (ELK).
