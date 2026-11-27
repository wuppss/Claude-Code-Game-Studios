# Game Brief: Sky Drift *(guessed)*

## In your words
> Amac su, hyper casual, endless bir drift oyunu. Yollar gokyuzunde gidecek, kivrimlar, kopruler falan olacak, ve biz sadece drift yaparak ileri gidecegiz. Araba zaten otamatik olarak ilerliyor olacak, biz sadece drift yapacagiz.

1. Kontrol: olagan (basılı tut = virajın içine drift)
2. Kaybetme: olagan (yoldan düşen araba gökyüzünden düşer, run biter, tek dokunuşla yeniden başlar)
3. Toplanacaklar: combo
4. His: yakici, uzun, yumusak kaymalar, rahatlatici ve addictive
5. Görünüm: olagan, A secenegi, pastel, rahatlatici tonlar ama cocuksu degil (kamera yukarıdan çapraz)
6. Zorluk: olagan (yavaş başlar, hızlanır; ilk keskin viraj / dar köprü ~30 sn)
7. Kapsam: olagan (baştan sona kısa bir oyun)

**Pitch:** Gökyüzünde, bulutların arasında kıvrılan sonsuz bir yolda araba kendi gidiyor; sen sadece basılı tutup uzun, yumuşak driftlerle virajları alıyor ve combo'yu büyütüyorsun.

**Genre:** endless drift (racing + endless runner) · hyper-casual

**Controls:** Ekrana basılı tut → araba virajın içine doğru kayar (drift); bırak → düzelir. Masaüstünde fare tıkı veya Boşluk. Başka kontrol yok, fren yok.

**Question:** Tek parmakla basılı tut-bırak drifti, sonsuz bir gökyüzü yolunda 3-5 dakika "bir tur daha" dedirtiyor mu?

**Hooks:** Tek parmakla uzun, akıcı driftler; driftin her saniyesi combo'yu büyütür, ve yol gökyüzünde asılı: kenardan çıkmak boşluğa düşmek.

**Intent:**

## Look and references
- Look: Pastel low-poly gökyüzü dünyası, çocuksu değil, sakin ve zarif. Palet: gökyüzü şeftaliden lavantaya yumuşak gradyan; yol koyu yumuşak grafit; araba sıcak mercan (en parlak öğe); yol kenarı ve tehlike kırık-beyaz şerit; combo ışığı nane yeşili. Gölgeler serin mor, ışık sıcak. Şekiller: yuvarlak hatlı ama yetişkin bir araba; yollar ve köprü ayakları keskin kenarlı; bulutlar yumuşak katmanlı. Ayrıntı araba, lastik izi ve drift dumanında; arka plan sade. İmza: drift atarken lastiklerden pastel bir iz kalır ve combo büyüdükçe izin rengi ısınır. Every figure drawn, no emoji, no plain circles. *(inferred (strong))*
- References: art of rally (yukarıdan stilize low-poly, sakin renkler) *(guessed)*, Alto's Odyssey (rahatlatıcı gökyüzü gradyanı ve akış hissi) *(guessed)*
- View: 3D · Camera: yukarıdan çapraz (~55°), arabanın biraz arkasında, önündeki yolu gösterir; hız arttıkça hafifçe uzaklaşır.

## First minute
Düz bir yolda başlar, ekranda "Basılı tut". İlk yumuşak viraj gelir; oyuncu basılı tutar, araba kayar, iz bırakır, virajı alır; bırakır, araba düzelir, "+1 Drift". Sonra birbirine bağlı iki viraj: oyuncu bırakmadan iki virajı tek drift'te bağlar, combo x2, x3 büyür, iz renk değiştirir, kamera hafifçe açılır. İlk ~40 saniyede, ilk köprüden önceki uzun S-virajında tek drift'le x5'e çıkıp combo'yu bankaya yazdırdığı an kancanın oturduğu andır.

## Challenge
İlk 15-20 saniye güvenli: geniş, yavaş virajlar. ~30 saniyede ilk keskin viraj ve ilk dar köprü. Hız adım adım artar; virajlar sıklaşıp keskinleşir; dar köprüler, ters yönlü S'ler, kısa düzlükler. Yoldan çıkan araba boşluğa düşer, run biter, tek dokunuşla yeniden başlar. Combo drift bitince bankaya yazılır; drift sırasında düşersen birikmiş combo kaybolur (risk-ödül). *(provisional)*

## Core loop
- Araba kendi gider; viraj yaklaşır; oyuncu basılı tutup drift'e girer.
- Drift uzadıkça ve kenara yakın kaydıkça combo çarpanı büyür.
- Doğru anda bırakınca araba düzelir ve combo puana eklenir; fazla tutarsa veya erken bırakırsa yoldan çıkıp düşer.
- Run biter → skor ve en iyi skor → tek dokunuşla tekrar.
- Leads: racing leads handling (kayma, dönüş hissi); endless-runner leads the generated path, the speed, the score and death. *(inferred (strong))*

## Goal & fail state
- Hedef: en yüksek skor (mesafe + bankaya yazılan combo'lar); en iyi skor saklanır.
- Fail: yoldan düşmek run'ı bitirir.

## Features
- [x] Otomatik ilerleyen araba ve basılı tut-bırak drift (uzun, yumuşak, kolay tutulur kolay bırakılır)
- [x] Gökyüzünde sonsuz yol: elle yapılmış parçalar (viraj, S, köprü, düzlük) her run'da yeni sırayla; ilk kısım hep güvenli
- [x] Combo: drift süresi ve kenara yakınlıkla büyüyen çarpan; bırakınca bankaya, düşünce kaybolur
- [x] Hız adım adım artar; kamera açılır, rüzgar sesi yükselir (azaltılmış hareketle kısılır)
- [x] Yoldan düşme, skor ekranı, en iyi skor, tek dokunuşla yeniden başlama
- [x] Drift izi ve dumanı, combo ile ısınan renk; motor sesi drift'te değişir
- [x] Telefon tarayıcısında dokunmatik kontrol (basılı tut)

## Your systems
- drift · in the slice
- combo · in the slice
- kıvrımlar ve köprüler (yol üretimi) · in the slice
- otomatik ilerleme · in the slice

## Keep
-

## Avoid
- Çocuksu görünüm
- Oyuncuya direksiyon, gaz ya da fren kontrolü (oyuncu sadece drift yapar)

## Out of scope
- Kazanılan paranın araba ve görünümlere harcanması: add it as a feature
- Görevler ve günlük hedefler: add it as a feature
- Güçlendirmeler (mıknatıs, kalkan): change it after play
- İlerledikçe değişen manzara (gün batımı, gece): change it after play
- Online skor tablosu: needs a server: not built yet
- Unity sürümü: taslak oynandıktan sonra /setup-engine
- Platform: phone: it runs in a phone's browser, with no touch kit yet: touch controls are built from your words, and no check plays them.

## Build order
1. Slice: araba + drift + sonsuz yol parçaları + combo + düşme ve yeniden başlama — başı ve sonu olan kısa bir run.
2. Hız eğrisi ve parça zorluğu ayarı.
3. His katmanı: iz, duman, ses, kamera açılması.

---
**Kill condition:** iki ayar turundan sonra drift hâlâ "kendi kendine oluyor" ya da "rastgele düşüyorum" hissi veriyorsa. *(guessed)*

**Who it's for / what they feel:** telefonda kısa molalarda oynayan, rahatlamak isteyen ama skorunu geçmek için "bir tur daha" diyen oyuncular. *(guessed)*

**Games you love / don't:**
