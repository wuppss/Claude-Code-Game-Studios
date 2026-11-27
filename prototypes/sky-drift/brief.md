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

After play: Guzel, soyle bir degisiklik yapalim, araba her basista drift yonunu degistirsin. Ayrica bunun matematigini hesapla ve arabayi daha hizli yap. Oyun addictive olmali.
After play: Soyle yapalim: Ne tarafa basarsak araba oraya dogru kaysin. Duz yollari kaldir veya cok daha azalt. Bu oyun SADECE BIR DRIFT OYUNU.
After play: Simdi: Bu oyun rahatlatici olacak. Oyuncuyu cok, hatta zor bile olmamali. Yollar genis olsun, bazilari hafif egimli olsun. Gibi gibi.
After play: Oyunu gelistirmeye devam et. (Seçilenler: Prototipte devam; Değişen manzara, Toplanacak ışıklar, Araba ve renk seçimi, Günlük görevler)

**Pitch:** Gökyüzünde, bulutların arasında kıvrılan sonsuz bir yolda araba kendi gidiyor; sen sadece basılı tutup uzun, yumuşak driftlerle virajları alıyor ve combo'yu büyütüyorsun.

**Genre:** endless drift (racing + endless runner) · hyper-casual

**Controls:** Ekranın sol yarısına basılı tut → araba sola kayar; sağ yarısına basılı tut → sağa kayar. Bırak → araba tutunur ve düzelir. İki taraf arasında doğrudan geçiş de olur. Masaüstünde ← → (ya da A / D). Fren yok, gaz yok: sadece drift.

**Question:** Tek parmakla basılı tut-bırak drifti, sonsuz bir gökyüzü yolunda 3-5 dakika "bir tur daha" dedirtiyor mu?

**Hooks:** Sadece drift: yol neredeyse hiç düzlüğü olmayan, art arda gelen virajlardan oluşur; sola ya da sağa basılı tutup uzun, akıcı kaymalarla akarsın. Çıkışa hizalı bırakış "Kusursuz" sayılır, drift sürdükçe combo çarpanı büyür. Yol gökyüzünde asılı: kenardan çıkmak boşluğa düşmek.

**Intent:** soft or no failure *(you said: "zor bile olmamali")*

## Look and references
- Look: Pastel low-poly gökyüzü dünyası, çocuksu değil, sakin ve zarif. Palet: gökyüzü şeftaliden lavantaya yumuşak gradyan; yol koyu yumuşak grafit; araba sıcak mercan (en parlak öğe); yol kenarı ve tehlike kırık-beyaz şerit; combo ışığı nane yeşili. Gölgeler serin mor, ışık sıcak. Şekiller: yuvarlak hatlı ama yetişkin bir araba; yollar ve köprü ayakları keskin kenarlı; bulutlar yumuşak katmanlı. Ayrıntı araba, lastik izi ve drift dumanında; arka plan sade. İmza: drift atarken lastiklerden pastel bir iz kalır ve combo büyüdükçe izin rengi ısınır. Every figure drawn, no emoji, no plain circles. *(inferred (strong))*
- References: art of rally (yukarıdan stilize low-poly, sakin renkler) *(guessed)*, Alto's Odyssey (rahatlatıcı gökyüzü gradyanı ve akış hissi) *(guessed)*
- View: 3D · Camera: yukarıdan çapraz (~55°), arabanın biraz arkasında, önündeki yolu gösterir; hız arttıkça hafifçe uzaklaşır.

## First minute
45 metrelik kısa bir girişten sonra (araba 18 m/sn) yol hemen kıvrılmaya başlar. Ekranda "Viraj sağa: sağa basılı tut" yazar ve sağ köşedeki düğme parlar. Oyuncu basar, araba kayar, iz bırakır, virajı alır; bırakır, araba düzelir. Hemen ardından sola dönen viraj gelir, sonra neredeyse düzlüksüz uzun bir S: sağ, sol, sağ... Combo x3-x4'e çıkar, iz renk değiştirir, çıkışa hizalı bırakış "Kusursuz!" verir. ~15 saniyede dar bir köprünün üstünde de virajlar sürer. Kancanın oturduğu an budur.

## Challenge
Rahatlatıcı, zor değil. Yollar geniş (11 m, köprüler 8 m), bazı bölümler %3-7 eğimle yumuşakça tırmanır ya da iner. Araba bırakınca güçlü bir tutunmayla yola hizalanır. İlk ~20 saniye virajlar 45-90°, aralarında 6-8 m'lik geçişler var; ~400 m'den sonra virajlar 120°'ye kadar keskinleşir, geçişler ~5 m'ye iner, ara sıra aynı yöne viraj çifti ve geniş virajlar (sweeper) gelir. Hız 18'den yavaşça 30 m/sn'ye çıkar. 3 can var: yoldan düşen araba bir sonraki düz geçişte yola geri gelir, sadece combo sıfırlanır; üçüncü düşüşte run biter. Combo 1,5 saniyeden uzun drift atmazsan sıfırlanır.

## Core loop
- Araba kendi gider; yol durmadan kıvrılır; oyuncu virajın yönüne basılı tutar (sol / sağ).
- Drift sürdükçe ve kenara yakın kaydıkça combo çarpanı büyür; puan anında çarpanla eklenir.
- Çıkışta doğru anda bırakınca "Kusursuz" (+1 çarpan); fazla tutarsa ya da erken bırakırsa yoldan çıkıp düşer.
- Run biter → skor, en iyi skor, en iyi combo, rekora kalan → tek dokunuşla tekrar.
- Leads: racing leads handling (kayma, dönüş hissi); endless-runner leads the generated path, the speed, the score and death. *(inferred (strong))*

## Goal & fail state
- Hedef: en yüksek skor (mesafe + drift puanı × combo); en iyi skor, en iyi combo ve rekor mesafe saklanır.
- Fail: yumuşak. Her düşüş bir can götürür ve araba yola geri gelir; 3 can bitince run biter.

## Features
- [x] Otomatik ilerleyen araba ve basılı tut-bırak drift (uzun, yumuşak, kolay tutulur kolay bırakılır)
- [x] Gökyüzünde sonsuz yol: elle yapılmış parçalar (viraj, S, köprü, düzlük) her run'da yeni sırayla; ilk kısım hep güvenli
- [x] Combo: drift süresi ve kenara yakınlıkla büyüyen çarpan; puan anında eklenir, drift durursa çarpan sıfırlanır
- [x] Hız adım adım artar; kamera açılır, rüzgar sesi yükselir (azaltılmış hareketle kısılır)
- [x] Yoldan düşme, skor ekranı, en iyi skor, tek dokunuşla yeniden başlama
- [x] 3 can: düşünce araba bir sonraki düz geçişte yola geri gelir (kalpler sol üstte)
- [x] Geniş yollar (11 m, köprü 8 m) ve yumuşakça tırmanan ya da inen eğimli bölümler; araba eğimde burnunu kaldırır
- [x] Rahatlatıcı ses: yavaşça nefes alan yumuşak bir akor, daha sessiz motor
- [x] Değişen manzara: her 900 m'de şafak → öğle → gün batımı → gece (yıldızlar), yumuşak geçişlerle
- [x] Işıklar: her virajın iç çizgisinde 2-6 ışık; toplanınca puan ve kalıcı para
- [x] Garaj: ışıklarla 4 araba (Coupe, Roadster, GT, Ralli), 7 boya, 4 iz rengi açılır ve seçilir
- [x] Günlük görevler: her gün 3 görev (kusursuz, combo, mesafe, ışık, drift, düşmeden git), ışıkla ödül
- [x] Drift izi ve dumanı, combo ile ısınan renk; motor sesi drift'te değişir
- [x] Telefon tarayıcısında dokunmatik kontrol (basılı tut)
- [x] Sola / sağa basılı tut: o yöne kay (ekranın iki yarısı, ← →), köşelerde iki yön düğmesi
- [x] Neredeyse düzlüksüz yol: virajlar arasında 3-8 m'lik geçişler, sweeper ve aynı yöne viraj çiftleri
- [x] Kusursuz bırakış: çıkışla hizalı bırakınca anında +1 çarpan
- [x] Rekor mesafe çizgisi yolda; skor kartında rekora kalan puan

## Your systems
- drift · in the slice
- sola / sağa drift · in the slice
- değişen manzara · in the slice
- ışıklar (para) · in the slice
- garaj: araba ve renk seçimi · in the slice
- günlük görevler · in the slice
- combo · in the slice
- kıvrımlar ve köprüler (yol üretimi) · in the slice
- otomatik ilerleme · in the slice

## Keep
-

## Avoid
- Çocuksu görünüm
- Oyuncuya direksiyon, gaz ya da fren kontrolü (oyuncu sadece drift yapar)

## Out of scope
- Güçlendirmeler (mıknatıs, kalkan): change it after play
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
