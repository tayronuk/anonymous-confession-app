# Anonim İtiraf Uygulaması (Itiraf)

[English](README.md)

Android, iOS ve web için anonim itiraf uygulaması. Gönderiler 24 saat sonra kaybolur. React Native (Expo), TypeScript ve Supabase ile yazıldı.

Uygulamanın arayüzü İngilizce.

| Akış | Profil |
|---|---|
| <img src="docs/feed.png" width="300" alt="Anonim itiraflar, oy düğmeleri ve her gönderinin kalan süresi"> | <img src="docs/profile.png" width="300" alt="Kod adı, karma ve rütbe görünen profil"> |

(Ekran görüntülerindeki gönderiler örnektir.)

## Neler yapıyor

- E-postayla kayıt olursun ama diğerleri yalnızca `User_7C41E` gibi rastgele bir kod adı görür.
- Her gönderide kalan süre yazar. 24 saat dolunca kimse okuyamaz.
- Gönderilere artı ya da eksi oy verilir. Eksi oy arttıkça gönderi soluklaşır.
- Başkalarından gelen artı oylar karma, karma da rütbe kazandırır.
- Gönderiye "Kütüphane" ya da "Kafe" gibi bir yer eklenebilir.

## Çalıştırma

Node.js 20 ya da üstü ve ücretsiz bir [Supabase](https://supabase.com) projesi gerekir.

1. Kur:
   ```bash
   git clone https://github.com/tayronuk/anonymous-confession-app.git
   cd anonymous-confession-app
   npm install
   ```
2. Supabase'de SQL editörünü aç ve `lib/supabase/schema.sql` dosyasını çalıştır.
3. `.env.example` dosyasını `.env` adıyla kopyala, proje adresini ve anon anahtarını yaz.
4. `npx expo start` çalıştır. QR kodu Expo Go ile okut ya da web sürümü için `w` tuşuna bas.

Supabase'de e-posta onayı açıksa yeni kullanıcılar giriş yapmadan önce e-postalarındaki bağlantıya tıklamalıdır.

## Oylar nasıl korunuyor

Uygulama yalnızca `post_votes` tablosuna yazar. Sayaçları ve karmayı bir veritabanı tetikleyicisi günceller; kullanıcıların bu sütunları değiştirme izni yoktur. Kurallar `lib/supabase/schema.sql` içindedir.

## Henüz bitmeyenler

- Vault sekmesi gece yarısı ile 04.00 arasında açılır ama içi henüz boştur.
- Akış sesli gönderi çalabilir ama ses kaydetme ekranı yoktur.
- Eski gönderiler silinmez, gizlenir. Gerekirse zamanlanmış bir görevle temizle.
- Şikâyet ve denetim özelliği yoktur. Gerçek kullanıcılara açmadan önce ekle.
