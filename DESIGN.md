# DESIGN.md — Klever Textile
## Konsept B · Charcoal Edge

> Bu doküman, Klever Textile web sitesinin yeniden tasarımı için tek kaynak olarak kullanılacak tasarım spesifikasyonudur. Geliştirici, tasarımcı veya AI agent, bu dosyayı okuyarak herhangi bir ek sözlü açıklamaya ihtiyaç duymadan siteyi inşa edebilmelidir.

---

## 1. Tasarım Felsefesi

**Charcoal Edge** konsepti şu üç ilke üzerine kuruludur:

1. **Otorite:** Koyu, yoğun renkler ve geniş boşluklar, firmanın sektördeki güçlü konumunu yansıtır.
2. **Zarafet:** Altın aksanlar ve serif tipografi, hospitality sektörünün premium beklentilerine hitap eder.
3. **Netlik:** Her sayfa tek bir birincil eyleme yönlendirir — teklif almak veya koleksiyona bakmak.

**Tasarım kararlarında her zaman şu soruyu sor:** *"Bir beş yıldızlı otel satın alma müdürü bu sayfaya girdiğinde güveniyor mu?"*

---

## 2. Renk Sistemi

### 2.1 Zemin Renkleri

| Token Adı | Hex | Kullanım Alanı |
|---|---|---|
| `color-bg-void` | `#111110` | Footer, en derin katman |
| `color-bg-primary` | `#1C1C1A` | Sayfa ana zemini, hero, nav |
| `color-bg-surface` | `#2A2A26` | Kartlar, hover yüzeyleri |
| `color-bg-elevated` | `#3A3A34` | Tooltip, dropdown, modal |
| `color-bg-cream` | `#F5F2ED` | Koleksiyon bölümleri, aydınlık seksiyon |
| `color-bg-cream-deep` | `#EDE9E2` | Krem hover, koleksiyon item bg |
| `color-bg-product` | `#D5CFC6` | Ürün fotoğraf placeholder, görsel bölgeler |

**Kural:** Sayfanın en az %65'i `color-bg-primary` (#1C1C1A) olmalıdır. `color-bg-cream` yalnızca koleksiyon grid bölümlerinde ve sayfa soluklanma noktalarında kullanılır.

### 2.2 Metin Renkleri

| Token Adı | Hex | Kullanım Alanı |
|---|---|---|
| `color-text-primary` | `#F0EDE8` | Ana metin, başlıklar (koyu zeminde) |
| `color-text-secondary` | `#B8B4AE` | Alt başlık, açıklama metni |
| `color-text-muted` | `#666660` | Meta bilgi, tarih, kategori |
| `color-text-disabled` | `#3A3A34` | Devre dışı durum |
| `color-text-dark` | `#1C1C1A` | Koyu metin (krem/altın zemin üzerinde) |

### 2.3 Altın Aksan Sistemi

| Token Adı | Hex | Kullanım Alanı |
|---|---|---|
| `color-gold-light` | `#F0D898` | Altın hover durumu |
| `color-gold-primary` | `#C4A96A` | CTA butonları, eyebrow etiketleri, border vurgu, stat bandı zemin |
| `color-gold-dark` | `#8B7355` | Basılı durum, ikincil buton |
| `color-gold-bronze` | `#5C4A32` | Derin gölge katmanı |

**Kural:** `color-gold-primary` asla geniş bir zemin rengi olarak kullanılmaz — yalnızca CTA bandı, tek satır eyebrow etiketi ve border aksan için kullanılır. Altın, ziraat alanı değil noktalama işaretidir.

### 2.4 Sistem Renkleri (Statü)

| Durum | Renk | Kullanım |
|---|---|---|
| Başarı | `#1D9E75` | Form onayı, gönderim başarısı |
| Hata | `#E24B4A` | Form validasyon hatası |
| Uyarı | `#EF9F27` | Stok uyarısı, bildirim |
| Bilgi | `#378ADD` | Tooltip, yardım metni |

### 2.5 Sınır (Border) Renkleri

| Token Adı | Değer | Kullanım |
|---|---|---|
| `color-border-subtle` | `rgba(255,255,255,0.06)` | Koyu zemin üzerinde ince ayırıcı |
| `color-border-default` | `rgba(255,255,255,0.10)` | Kart sınırları, bölüm ayırıcıları |
| `color-border-strong` | `rgba(255,255,255,0.20)` | Hover durumu, odak durumu |
| `color-border-gold` | `#C4A96A` | CTA butonu sınırı, vurgulanan kart |
| `color-border-cream` | `rgba(0,0,0,0.08)` | Krem zemin üzerinde ayırıcı |

---

## 3. Tipografi Sistemi

### 3.1 Font Aileleri

```
Birincil (Başlıklar):  Georgia, "Times New Roman", serif
İkincil (UI):          "Inter", system-ui, -apple-system, sans-serif
Yedek:                 system-ui, sans-serif
```

**Alternatif (ücretli):** Birincil için `Playfair Display` veya `Cormorant Garamond` kullanılabilir. Ağırlık: Regular (400) ve Medium (500) yeterlidir — Bold (700) hiçbir yerde kullanılmaz.

**Kural:** İki font ailesi, iki ağırlık. Asla üçüncü bir aile eklenmez.

### 3.2 Tipografi Ölçeği

| Rol | Aile | Boyut | Ağırlık | Satır Yüksekliği | Letter Spacing |
|---|---|---|---|---|---|
| `display` | Serif | 52–64px | 300 | 1.05 | -0.02em |
| `heading-xl` | Serif | 40px | 300 | 1.1 | -0.01em |
| `heading-lg` | Serif | 28–32px | 400 | 1.2 | 0 |
| `heading-md` | Serif | 22–24px | 400 | 1.3 | 0 |
| `heading-sm` | Sans | 16–18px | 500 | 1.4 | 0 |
| `body-lg` | Sans | 16px | 400 | 1.7 | 0 |
| `body-md` | Sans | 14px | 400 | 1.65 | 0 |
| `body-sm` | Sans | 12px | 400 | 1.6 | 0 |
| `eyebrow` | Sans | 10–11px | 400 | 1.4 | 0.16em |
| `caption` | Sans | 11px | 400 | 1.5 | 0.04em |
| `button` | Sans | 10–11px | 500 | 1 | 0.10em |
| `nav` | Sans | 11px | 400 | 1 | 0.05em |

### 3.3 Tipografi Kullanım Kuralları

- `display` ve `heading-xl/lg/md` → her zaman serif, her zaman `color-text-primary` (#F0EDE8) koyu zeminde
- `eyebrow` → her zaman `text-transform: uppercase`, her zaman `color-gold-primary` (#C4A96A) koyu zeminde; krem zeminde `color-text-muted`
- Serif başlıklar içinde tek bir kelime veya kısa bir ifade `color: #C4A96A` ile altın renk alabilir — bu vurgu tüm sayfada en fazla 1–2 kez kullanılır
- `button` → her zaman `text-transform: uppercase`, her zaman `letter-spacing: 0.10em`
- Metinler asla `font-weight: 700` veya daha yüksek almaz
- Minimum okunabilir font boyutu: `12px`

---

## 4. Aralık & Boyut Sistemi

### 4.1 Spacing Scale (8px tabanlı)

```
space-1:   4px
space-2:   8px
space-3:  12px
space-4:  16px
space-5:  20px
space-6:  24px
space-8:  32px
space-10: 40px
space-12: 48px
space-16: 64px
space-20: 80px
space-24: 96px
space-32: 128px
```

### 4.2 Sayfa Genişliği & Kenar Boşlukları

```
Max içerik genişliği:  1280px
Geniş ekran padding:    80px (her iki yan)
Orta ekran padding:     48px
Tablet padding:         32px
Mobil padding:          20px
```

### 4.3 Border Radius

```
radius-sm:   4px   → Etiket, rozet, pill
radius-md:   8px   → Input, buton, küçük kart
radius-lg:  12px   → Kart, panel
radius-xl:  20px   → Modal, büyük yüzey
radius-full: 9999px → Tam yuvarlak (avatar)
```

---

## 5. Bileşen Kütüphanesi

### 5.1 Butonlar

#### Birincil Buton (Altın)
```
Zemin:           #C4A96A
Metin:           #1C1C1A  (koyu)
Font:            button scale (11px, 500, uppercase, 0.10em)
Padding:         12px 28px
Border-radius:   0px  ← KESİN KURAL: köşeler yok
Border:          none
Hover zemin:     #F0D898
Hover metin:     #1C1C1A
Active zemin:    #8B7355
Transition:      background 150ms ease
```

#### İkincil Buton (Çerçeveli Altın)
```
Zemin:           transparent
Metin:           #C4A96A
Border:          0.5px solid #C4A96A
Padding:         11px 28px
Border-radius:   0px
Hover zemin:     rgba(196,169,106,0.08)
Hover border:    1px solid #C4A96A
```

#### Hayalet Buton (Ghost)
```
Zemin:           transparent
Metin:           #B8B4AE
Border:          none
Padding:         0
Text-decoration: underline
Text-underline-offset: 4px
Hover metin:     #F0EDE8
```

**Kural:** Hiçbir buton `border-radius` almaz. Düz köşeler, konseptin sertlik ve güven hissini destekler.

### 5.2 Navigasyon

```
Zemin:                 #161614  (nav-bg)
Yükseklik:             64px
İç padding:            0 80px (desktop)
Logo font:             Sans, 14px, 500, letter-spacing: 0.14em
Logo renk:             #F0EDE8
Nav link font:         11px, 400, letter-spacing: 0.06em
Nav link renk:         #666660
Nav link hover:        #F0EDE8 (150ms ease)
Nav link aktif:        #F0EDE8, border-bottom: 1px solid #C4A96A
CTA buton:             İkincil Buton (altın çerçeveli)
Ayırıcı:               border-bottom: 0.5px solid rgba(255,255,255,0.07)
Scroll davranışı:      sticky top: 0, z-index: 100
Scroll sonrası:        zemin rgba(22,22,20,0.95), backdrop-filter: blur(8px)
```

### 5.3 Kartlar

#### Ürün Kartı (Koleksiyonlar sayfası)
```
Zemin:             #1C1C1A
Border:            0.5px solid rgba(255,255,255,0.08)
Hover border:      0.5px solid rgba(196,169,106,0.40)
Padding:           0 (görsel tam genişlik, metin ayrı bölge)
Görsel alan:       Aspect-ratio 2/3, zemin #2A2A26
Metin bölgesi:     padding 16px
Ürün adı:          heading-sm (16px, 500), #F0EDE8
Kategori:          eyebrow (10px, #C4A96A)
Transition:        border-color 150ms ease
Cursor:            pointer
```

#### Sektör Kartı
```
Zemin:             transparent
Border:            0.5px solid rgba(255,255,255,0.10)
Hover zemin:       rgba(255,255,255,0.03)
Hover border:      0.5px solid rgba(196,169,106,0.30)
Padding:           16px 20px
Başlık:            body-md (14px, 500), #F0EDE8
Alt metin:         caption (11px), #666660
Transition:        150ms ease
```

#### Referans / Vaka Çalışması Kartı
```
Zemin:             #2A2A26
Border:            0.5px solid rgba(255,255,255,0.08)
Padding:           24px
Logo alanı:        yükseklik 32px, opacity: 0.7 (hover: 1.0)
Başlık:            heading-sm, #F0EDE8
Metin:             body-sm, #B8B4AE
Alt bağlantı:      button style, #C4A96A
```

### 5.4 Form Elemanları

```
Input zemin:       #2A2A26
Input border:      0.5px solid rgba(255,255,255,0.12)
Input focus:       border: 0.5px solid #C4A96A, outline: none
Input metin:       body-md, #F0EDE8
Placeholder:       #666660
Input padding:     12px 16px
Input height:      48px
Input radius:      0px  ← köşesiz
Label:             caption (11px, 0.08em), #B8B4AE, uppercase
Label margin-bottom: 8px
Hata durumu:       border: 0.5px solid #E24B4A
Hata mesajı:       12px, #E24B4A, margin-top 6px
Select:            aynı input stili + custom arrow SVG (#C4A96A)
Textarea:          aynı input stili, min-height: 120px, resize: vertical
```

### 5.5 Ayırıcı & Bölüm Sınırları

```
Koyu bölüm ayırıcı:   border-bottom: 0.5px solid rgba(255,255,255,0.07)
Krem bölüm ayırıcı:   border-bottom: 0.5px solid rgba(0,0,0,0.08)
Dikey ayırıcı:        0.5px solid rgba(255,255,255,0.10)
Stat bandı border:    hiçbir border yok, renk değişimi yeterli
```

---

## 6. Sayfa Yapısı & Layout

### 6.1 Sayfa Hiyerarşisi

```
/                          → Anasayfa
/koleksiyonlar             → Tüm koleksiyonlar (filtrelenebilir)
/koleksiyonlar/[slug]      → Ürün detay sayfası
/sektor/[slug]             → Sektör özel açılış sayfaları
/referanslar               → Logo duvarı + vaka çalışmaları
/hakkimizda                → Marka hikayesi + atölye
/teklif-al                 → Çok adımlı teklif formu
/surdurulebilirlik         → Faz 2
/blog                      → Faz 2
```

### 6.2 Anasayfa Bölüm Sırası

```
1. NAV BAR          — sticky, 64px, #161614
2. HERO             — iki kolon, sol metin + sağ görsel, min-height: 85vh
3. STAT BANDI       — 4 rakam, #C4A96A zemin, tam genişlik
4. SEKTÖRLER        — başlık sol + 2x3 grid sağ, #1C1C1A zemin
5. KOLEKSİYONLAR   — 4'lü grid, #F5F2ED zemin (krem seksiyon)
6. REFERANSLAR      — logo şeridi, #1C1C1A zemin
7. CTA BANDI        — tek mesaj + tek buton, #C4A96A zemin
8. FOOTER           — #111110 zemin
```

### 6.3 Hero Bölümü Detayı

```
Zemin:             #1C1C1A
Min-height:        85vh
Grid:              1fr 1fr
Sol padding:       80px
Sağ:               tam görsel (object-fit: cover)
Eyebrow:           "Hospitality · Premium Üniforma" — 10px, gold, uppercase
Başlık:            display scale (52px), serif, font-weight: 300
Başlık italik vurgu: color: #C4A96A, font-style: normal
Alt metin:         body-md (14px), #B8B4AE, max-width: 380px
Buton grubu:       Birincil + Ghost, gap: 20px
Görsel:            Mutlaka gerçek üretim/otel fotoğrafı — placeholder kabul edilmez
Görsel overlay:    linear-gradient(to right, #1C1C1A 0%, transparent 30%)
```

### 6.4 Stat Bandı

```
Zemin:              #C4A96A (altın)
Padding:            20px 80px
Grid:               repeat(4, 1fr)
Bölüm ayırıcı:      0.5px solid rgba(28,28,20,0.20), sağ kenarda
Sayı:               24px, 500, #1C1C1A
Etiket:             9px, uppercase, letter-spacing: 0.12em, rgba(28,28,20,0.65)
İçerik örnekleri:   "200+ Tamamlanan Proje", "18 Yıllık Deneyim",
                    "40+ Ülkeye İhracat", "5★ Otel Zincirleri"
```

### 6.5 Sektörler Bölümü

```
Zemin:              #1C1C1A
Padding:            80px
Grid:               160px (başlık) + 1fr (kart grid)
Gap:                48px
Başlık:             heading-lg (28px), serif, #F0EDE8
Başlıktaki vurgu:   italic, #C4A96A, serif
Kart grid:          repeat(3, 1fr), gap: 8px
Kart yapısı:        Sektör Kartı bileşeni (bkz. 5.3)
Son kart:           "Tümünü gör →" linki, 11px, #C4A96A
Sektör listesi:     Otel & Resort, Fine Dining, Spa & Wellness,
                    Havacılık, Kurumsal, Sağlık
```

### 6.6 Koleksiyonlar Bölümü (Anasayfada)

```
Zemin:              #F5F2ED
Padding:            80px
Header:             başlık sol + "Tümünü gör →" sağ, flex space-between
Başlık:             heading-md (24px), serif, #1C1C1A
Grid:               repeat(4, 1fr), gap: 12px
Kart:               Ürün Kartı bileşeni (bkz. 5.3)
Hover:              görsel üzerinde hafif koyu overlay (%20)
Görsel:             aspect-ratio 2/3, #D5CFC6 placeholder
```

### 6.7 Referans Logo Şeridi

```
Zemin:              #1C1C1A
Padding:            28px 80px
Layout:             flex, space-between, align-items: center
Sol etiket:         "Referanslar" — 9px, uppercase, #444440
Logolar:            flex, gap: 32px, grayscale filter, opacity: 0.5
Logo hover:         grayscale(0), opacity: 1.0, 200ms ease
Logo yüksekliği:    28px (tek standart boyut)
```

### 6.8 CTA Bandı

```
Zemin:              #C4A96A
Padding:            64px 80px
Text-align:         center
Başlık:             heading-lg (28px), serif, #1C1C1A
Alt metin:          body-md (14px), rgba(28,28,20,0.65)
Buton:              Birincil Buton — zemin #1C1C1A, metin #C4A96A
Buton hover zemin:  #2A2A26
Mesaj:              "Projeniz için teklif alın."
Alt mesaj:          "48 saat içinde size özel fiyat ve koleksiyon önerisi"
```

### 6.9 Footer

```
Zemin:              #111110
Padding:            24px 80px
Layout:             flex, space-between, align-items: center
Logo:               14px, 500, letter-spacing: 0.14em, #3A3A34
Linkler:            flex, gap: 24px, 11px, #333330
Link hover:         #666660, 150ms
Telif hakkı:        11px, #2A2A26 (çok soluk — dekoratif)
```

---

## 7. Sayfa Özel Tasarımları

### 7.1 Koleksiyonlar Sayfası

```
Başlık bölümü:
  Zemin:            #1C1C1A
  Padding:          80px 80px 48px
  Eyebrow:          "Tüm Koleksiyonlar"
  Başlık:           heading-xl, serif

Filtre çubuğu:
  Zemin:            #161614
  Padding:          16px 80px
  Sticky:           top: 64px (nav altında)
  Filtreler:        Sektör, Ürün Tipi, Kumaş — pill butonlar
  Pill aktif:       zemin #C4A96A, metin #1C1C1A
  Pill pasif:       zemin transparent, border gold, metin #666660
  Sonuç sayısı:     sağda, "124 ürün" — 11px, #666660

Ürün grid:
  Zemin:            #1C1C1A
  Padding:          48px 80px 80px
  Grid:             repeat(auto-fill, minmax(260px, 1fr)), gap: 2px
  Not:              2px grid gap — görsel bir mozaik dokusu oluşturur
```

### 7.2 Sektör Sayfaları (örnek: Otel & Resort)

```
Hero:
  Zemin:            tam ekran fotoğraf
  Overlay:          rgba(28,28,20,0.65)
  Min-height:       70vh
  Eyebrow:          "Sektör · Otel & Resort"
  Başlık:           display scale (52px), serif, beyaz
  Alt metin:        body-lg, rgba(255,255,255,0.70)
  Buton:            İkincil (altın çerçeveli)

İçerik bölümü:
  Özellikler tablosu: "Bu sektörde ne sunuyoruz" — 2 kolon grid
  Ürün önerileri:   4'lü ürün grid (Ürün Kartı bileşeni)
  Proje örnekleri:  tam genişlik fotoğraf + kısa açıklama (alternatif satır düzeni)
  CTA:              sayfanın altında Teklif Al bandı
```

### 7.3 Teklif Al (Çok Adımlı Form)

```
Genel yapı:
  Zemin:            #1C1C1A
  Max-width:        640px
  Margin:           0 auto
  Padding:          80px 0

Adım göstergesi:
  Üstte yatay çizgi, aktif adım altın nokta
  4 adım: Sektör → Ürün → Detaylar → İletişim
  Font: caption (11px), uppercase

Adım 1 — Sektör seçimi:
  Büyük kart seçim grid'i (2x3)
  Her kart: ikon + sektör adı + kısa açıklama
  Seçili kart border: 1px solid #C4A96A

Adım 2 — Ürün seçimi:
  Filtreli ürün listesi (seçilen sektöre göre önceden filtreli)
  Çoklu seçim, seçili ürünler altın rozet alır

Adım 3 — Detaylar:
  Adet tahmini (slider)
  Özel tasarım gereksinimi (textarea)
  Tercih edilen teslimat tarihi (date input)
  Kumaş tercihi (dropdown)

Adım 4 — İletişim:
  Ad Soyad, Şirket Adı, E-posta, Telefon
  KVKK onay checkbox
  Gönder butonu: tam genişlik, Birincil Buton

Gönderim sonrası:
  Başarı mesajı: "Talebiniz alındı. 48 saat içinde dönüş yapacağız."
  İkincil eylem: "Koleksiyonları incelemeye devam et →"
```

---

## 8. Animasyon & Geçiş Sistemi

```
Genel geçiş:       150ms ease
Hover geçişi:      150ms ease (renk, opaklık)
Sayfa geçişi:      fade 200ms
Scroll animasyon:  intersection observer, aşağıdan yukarı, translateY(20px) → 0
Scroll eşiği:      element %10 görünür olduğunda tetiklenir
Animasyon süresi:  400ms ease-out
Stagger:           grid elemanları 50ms aralıklarla
Nav scroll:        backdrop-filter 200ms ease

Azaltılmış hareket:
  @media (prefers-reduced-motion: reduce) {
    tüm animasyonlar: none
    tüm geçişler: 0ms
  }
```

---

## 9. Görsel İçerik Kuralları

### 9.1 Fotoğraf Tarzı

- **Zorunlu:** Gerçek üretim, gerçek otel ortamı, gerçek personel
- **Renk tonu:** Sıcak ve doğal — aşırı filtre yok, stüdyo sıcaklığı yok
- **Kontrast:** Yüksek kontrast — koyu arka planlar üzerinde iyi durmalı
- **Aspect ratio'lar:** Hero 16:9 veya 3:2 · Ürün 2:3 · Sektör kartı 3:2

### 9.2 Görsel Overlay Kuralları

- Hero: `linear-gradient(to right, #1C1C1A 0%, rgba(28,28,20,0.4) 50%, transparent 100%)`
- Sektör sayfası hero: `rgba(28,28,20,0.65)` düz overlay
- Koleksiyon grid hover: `rgba(28,28,20,0.20)` overlay, 200ms ease

### 9.3 Logo ve Marka Varlıkları

- Site logosu: `KLEVER` — sadece metin, sans-serif, 500 ağırlık, letter-spacing: 0.14em
- Favicon: Siyah zemin üzerine altın "K" monogramı
- Referans logoları: SVG tercih edilir, PNG kullanılacaksa beyaz veya transparan versiyon

---

## 10. Responsive Tasarım

### 10.1 Breakpoint'ler

```
xs:   < 480px   → Küçük mobil
sm:   480–767px → Mobil
md:   768–1023px → Tablet
lg:   1024–1279px → Küçük masaüstü
xl:   ≥ 1280px  → Masaüstü (tasarım hedefi)
```

### 10.2 Grid Değişimleri

| Bileşen | xl | lg | md | sm |
|---|---|---|---|---|
| Hero | 1fr 1fr | 1fr 1fr | 1 kolon | 1 kolon |
| Sektör grid | 3 kolon | 3 kolon | 2 kolon | 1 kolon |
| Koleksiyon grid | 4 kolon | 3 kolon | 2 kolon | 2 kolon |
| Stat bandı | 4 kolon | 4 kolon | 2 kolon | 2 kolon |
| Form | 640px max | 640px max | tam | tam |

### 10.3 Mobil Özel Kurallar

```
Nav:
  Logo + hamburger menü ikonu (3 yatay çizgi, #F0EDE8)
  Menü açıldığında: tam ekran overlay, #1C1C1A zemin
  Menü item'ları: heading-sm, dikey liste, 24px gap

Hero:
  Tek kolon
  Fotoğraf: başlığın üzerinde, max-height: 45vh
  Başlık font boyutu: 36px

Padding:
  Tüm bölümler: 20px yatay padding

Stat bandı:
  2x2 grid
```

---

## 11. Erişilebilirlik

```
Renk kontrastı:
  Normal metin (14px+):   min 4.5:1 WCAG AA
  Büyük metin (18px+):    min 3:1
  #F0EDE8 / #1C1C1A:     oran ~14:1 ✓
  #C4A96A / #1C1C1A:      oran ~6.2:1 ✓

Odak durumları:
  outline: 2px solid #C4A96A
  outline-offset: 3px
  Hiçbir odak stili gizlenemez

Klavye navigasyon:
  Tab sırası mantıklı ve lineer olmalı
  Skip to content linki: sayfanın en üstünde, görünmez ama tab ile erişilebilir

Görsel alternatifler:
  Tüm ürün görselleri: anlamlı alt metin (ör: "Klever otel front office üniforma, krem renk")
  Dekoratif görseller: alt=""
  Referans logoları: alt="[Otel Adı] logosu"

Formlar:
  Her input'un bir <label>'ı olmalı (görünür veya sr-only)
  Hata mesajları: role="alert"
  Zorunlu alanlar: aria-required="true"

Animasyon:
  prefers-reduced-motion: reduce — tüm geçişler ve animasyonlar devre dışı
```

---

## 12. SEO & Meta

```html
<!-- Anasayfa örneği -->
<title>Klever Textile — Otel ve Hospitality Üniforma Tasarımı</title>
<meta name="description"
  content="Otel, restoran ve spa için özel tasarım personel giyim koleksiyonları.
           Kurumsal kimliğinizi kumaşa taşıyoruz. Teklif alın.">
<meta property="og:title"    content="Klever Textile">
<meta property="og:image"    content="/og-image.jpg">  <!-- 1200x630px -->
<meta property="og:type"     content="website">
<meta name="robots"          content="index, follow">
<link rel="canonical"        href="https://klevertextile.com/">
```

**Yapısal veri:** Ürün sayfaları için `Product` schema, Referans kartları için `Organization` schema eklenebilir (faz 2).

---

## 13. Uygulama Öncelikleri

### Faz 1 (MVP)
1. Global stil sistemi (renk token'ları, tipografi, spacing)
2. Nav + Footer bileşenleri
3. Anasayfa (tüm bölümler)
4. Koleksiyonlar listesi sayfası
5. Teklif Al formu (çok adımlı)
6. Mobil responsive

### Faz 2
1. Sektör özel sayfalar (6 adet)
2. Ürün detay sayfası
3. Referanslar & vaka çalışmaları sayfası
4. Hakkımızda sayfası
5. Arama işlevselliği

### Faz 3
1. Sürdürülebilirlik sayfası
2. Blog / İlham bölümü
3. Çoklu dil desteği (TR + EN)
4. Online katalog PDF indirme

---

## 14. Kontrol Listesi (Agent / Geliştirici)

Bir bileşen veya sayfa teslim edilmeden önce aşağıdaki her madde kontrol edilmelidir:

- [ ] Tüm renkler token listesinden mi kullanılıyor (hardcoded hex yok)?
- [ ] Hiçbir buton `border-radius` almıyor mu?
- [ ] Büyük başlıklar serif, UI elemanları sans?
- [ ] `font-weight: 700` veya üzeri kullanılmadı mı?
- [ ] Tüm eyebrow etiketleri `uppercase + letter-spacing: 0.16em`?
- [ ] `color-gold-primary` (#C4A96A) geniş zemin olarak kullanılmadı mı?
- [ ] Dark bölümde metin rengi `#F0EDE8` veya türevleri mi?
- [ ] Tüm görsellerde anlamlı `alt` metni var mı?
- [ ] Odak durumları altın outline ile görünür mü?
- [ ] `prefers-reduced-motion` tanımlı mı?
- [ ] Mobil breakpoint'te nav hamburger menüye geçiyor mu?
- [ ] Hero bölümünde gerçek fotoğraf var mı (placeholder yok)?
- [ ] Teklif formu 4 adımlı mı ve adım göstergesi çalışıyor mu?
- [ ] Sayfa yüklenme süresi < 2.5s (LCP hedefi)?
