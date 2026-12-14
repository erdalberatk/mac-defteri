<p align="center">
  <img src="chefsoft-logo.svg" width="96" alt="ChefSoft logosu">
</p>

<h1 align="center">🏐 Maç Defteri</h1>

<p align="center">
  Voleybol antrenörleri için telefonda çalışan, internetsiz maç istatistik defteri.<br>
  <b>Bir ChefSoft yapımıdır.</b>
</p>

<p align="center">
  <a href="https://erdalberatk.github.io/mac-defteri/"><b>▶ Canlı demo</b></a> ·
  <a href="#english">English</a>
</p>

---

## Neden?

Bu uygulama bir voleybol antrenörünün gerçek ihtiyacından doğdu. Antrenör maçı izlerken oyuncuların aldığı sayıları, yaptığı hataları ve servislerini kâğıda yazıyordu. Maç Defteri bu işi telefona taşıyor: **iki dokunuşla kayıt**, maç sonunda **hazır rapor**.

## Özellikler

- **Canlı giriş:** Oyuncuya dokun, sonra eyleme dokun. Skor ve set kendiliğinden ilerler.
- **Kâğıttan giriş:** Kâğıda tutulan sayıları maç ya da set sonunda tablo halinde hızlıca gir (telefonda sayı klavyesi açılır).
- **Maç ayarları:** Rakip, tarih, saha ve tür bilgisi. Format seçimi (3 / 5 set ya da serbest), set puanı ve son set puanı ayarlanabilir.
- **Kadro ve oyuncu değişikliği:** İlk 6, yedekler ve libero. Alttan açılan kaydırmalı listeden tek dokunuşla oyuncu değişikliği yapılır. Değişiklik o anki skorla birlikte kayda geçer.
- **"Nasıl gidiyor?":** Seçilen oyuncunun maç boyunca ve set set yaptıkları.
- **Özelleştirilebilir eylemler:** Ace, blok, smaç, hata... Antrenör eylem ve kategori ekleyip düzenleyebilir, silebilir. Her eylemin etkisi de seçilebilir: bize sayı, rakibe sayı ya da etkisiz.
- **Rapor:** Oyuncu tabloları ve WhatsApp'a yapıştırılabilir maç özeti.
- **Geri al:** Yanlış girilen kaydı tek dokunuşla geri al.
- **Gizlilik:** Tüm veriler yalnızca antrenörün telefonunda kalır, hiçbir sunucuya gönderilmez.
- Açık ve koyu tema, kısa bir açılış animasyonu.

## Ekran görüntüleri

<p align="center">
  <img src="screenshots/canli.jpg" width="240" alt="Canlı giriş: solda sahadaki oyuncular, sağda eylemler">
  <img src="screenshots/degistir.jpg" width="240" alt="Oyuncu değişikliği: alttan açılan kaydırmalı yedek listesi">
  <img src="screenshots/rapor.jpg" width="240" alt="Maç raporu: set sonuçları ve özet">
</p>
<p align="center"><sub>Canlı giriş · Oyuncu değişikliği · Rapor</sub></p>

## Teknik

- Tek dosyalık **HTML + CSS + saf JavaScript**. Çerçeve ya da kütüphane kullanılmadı.
- Telefon öncelikli tasarım; veriler tarayıcının `localStorage` alanında saklanır.
- Eski kayıtlar yeni sürüme otomatik taşınır (veri sürüm geçişi).

## Yol haritası

- Geçmiş maçlar arşivi ve sezon istatistikleri
- Yedeği indirme ve yedekten geri yükleme
- Uygulama gibi kurulabilme ve tamamen çevrimdışı çalışma (PWA)
- İleride: futbol ve basketbol

## Telif

© 2026 ChefSoft – Tüm hakları saklıdır.
Kodu incelemekte serbestsiniz; ancak izin alınmadan kopyalanamaz, değiştirilemez, dağıtılamaz ve ticari amaçla kullanılamaz.

---

<a id="english"></a>

## 🇬🇧 English

**Maç Defteri** ("Match Notebook") is an offline, phone-first volleyball statistics app built for a real coach who used to track matches on paper.

- **Live entry:** two taps per rally (player → action). Score and sets update automatically.
- **Bulk entry from paper notes**, using a numeric keypad.
- **Match setup:** best-of-3, best-of-5 or free format, with configurable set points.
- **Lineup with libero:** substitutions from a swipeable bottom sheet, each logged with the score at the time.
- **Per-player stats**, including a set-by-set breakdown.
- **Customizable actions and categories**, each with a configurable point effect.
- **Match report** and a WhatsApp-ready summary.
- **Privacy:** all data stays on the device.

Built with plain HTML, CSS and vanilla JavaScript in a single file; no frameworks.

© 2026 ChefSoft – All rights reserved. The code is public for viewing only. Copying, modification, redistribution or commercial use requires permission.
