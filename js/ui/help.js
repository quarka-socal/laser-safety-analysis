/*
 * Lazer Emniyet — yardım metni
 */
(function (root) {
  'use strict';
  const LE = (root.LE = root.LE || {});

  function html(st) {
    if (LE.i18n && LE.i18n.lang() === 'en') return htmlEn(st);
    return `
<p><b>Lazer Emniyet Analizi</b>, bir lazerin göz ve deri için oluşturduğu tehlikeyi hesaplar: maksimum izin verilen maruziyet (MPE),
göz tehlike mesafesi (NOHD) ve dürbünle bakıştaki karşılığı (ENOHD), gerekli optik yoğunluk (OD), EN 207 / EN 208 göz koruyucu seviyeleri,
yaygın yansıma, deri, lazere takılı mercek ve fiber optik çıkış tehlikeleri. Uygulama internet bağlantısı gerektirmez; veriler yalnız bu cihazda saklanır.</p>

<h3>Kullanım</h3>
<ol>
  <li><b>Lazer parametreleri</b> bölümünde dalga boyu, çalışma modu ve güç ya da enerji girilir. Ondalık ayırıcı olarak virgül ya da nokta,
  bilimsel gösterim için <span class="mono">1e-9</span> ya da <span class="mono">2×10^-4</span> kullanılabilir. Her alanın altındaki gri satır,
  girdinin hangi değer ve birimle yorumlandığını gösterir; özellikle birim seçimleri (ör. Hz ile kHz) bu satırdan denetlenmelidir.</li>
  <li><b>Işın</b> bölümünde çap ve ıraksama, üretici verisindeki ölçütle (çoğunlukla 1/e²) girilir; program değerleri 1/e ölçütüne çevirir.
  Çap–ıraksama tutarlılığı satırı, girişlerin fiziksel olarak tutarlı olup olmadığını gösterir (aşağıya bakınız).</li>
  <li>Sonuçlar her değişiklikte yeniden hesaplanır. Sol üstteki <b>☰</b> menüsünde <b>Yeni analiz</b>, <b>Örnekler</b>, <b>Envantere kaydet</b> (Ctrl+S),
  <b>Envanter</b>, yazdırılabilir <b>Rapor</b> (PDF), <b>Amsler Grid testi</b> ve Android uygulamasında <b>Çıkış</b>; sağ üstteki <b>⋮</b> menüsünde Yardım,
  Ayarlar ve Hakkında bulunur. Çıkış uygulamayı kapatır; envanter ve son analiz kayıtlı kalır.</li>
  <li>Örnek lazerler alanları birimleriyle birlikte doldurur. Bir örnekten başlanıp değerler değiştirildiğinde birimler örnekteki gibi kalır;
  bu nedenle her alanın birimi ayrıca denetlenmelidir.</li>
  <li>Ekranın sade kalması için açıklamalar gizlidir; alanın yanındaki <span class="mono">i</span> düğmesine ya da sonuçlardaki <b>Açıklama</b> satırına
  dokunularak açılır. Ayarlar'da (⋮ → Ayarlar) tema (açık ya da koyu), dil (Türkçe ya da İngilizce) ve açıklamaların her zaman gösterilmesi seçilebilir;
  seçimler bu cihazda saklanır. İlk açılışta tema, cihazın o anki görünüm ayarına göre belirlenir; sonradan cihaz ayarı değişse de
  seçilen tema değişmez. Android uygulamasında onay pencereleri, açılır listeler ve sistem çubukları da bu seçimi izler.</li>
</ol>

<h3>Mesafe–OD grafiğinin okunması</h3>
<ul>
  <li>Mesafe ekseni <b>logaritmiktir</b>: koyu çizgiler 10'un katlarını (10 cm, 1 m, 10 m …), soluk çizgiler ara değerleri gösterir.
  OD de logaritmik bir büyüklüktür (OD 3, 1000 kat zayıflatma demektir); ışın ölçüm açıklığından büyüdükten sonra mesafe 10 katına çıktıkça
  gerekli OD yaklaşık 2 azalır.</li>
  <li>Sıfırın üstü gerekli OD'dir; altındaki <b>yeşil bant</b> maruziyetin MPE'nin altında kaldığı bölgedir. Bir eğrinin sıfır çizgisini kestiği
  nokta o eğrinin tehlike mesafesidir (NOHD, ENOHD ve türbülans paylı NOHD kesik dikey çizgilerle işaretlidir).</li>
  <li><b>Değer okuma</b>: imleç grafiğin üzerine getirilerek ya da parmakla dokunup sürüklenerek seçilen mesafede her eğrinin değeri görüntülenir
  (MPE aşılıyorsa gerekli OD, aşılmıyorsa maruziyetin MPE'ye oranı). Klavyede grafiğe Sekme (Tab) tuşuyla gelinir; ←/→ ile ilerlenir (Shift ile
  10 adım), Home/End uçlara gider, Esc okumayı kapatır. Değerler çizimden okunmaz; hesap motoru tarafından o mesafe için yeniden hesaplanır.</li>
</ul>

<h3>Sınır değer setleri</h3>
<ul>
  <li><b>En koruyucu (önerilen, varsayılan)</b>: ICNIRP 2013 ve 2006/25/AT birlikte uygulanır. Her setin kuralları kendi ölçüm açıklığı,
  darbe gruplama süresi ve Kural 3 tanımıyla ayrı ayrı değerlendirilir; en kısıtlayıcı sonuç belirleyicidir. Sonuç tablolarında belirleyici
  sınırın hangi setten geldiği gösterilir.</li>
  <li><b>ICNIRP 2013 / IEC 60825-1:2014 Ek A</b>: güncel bilimsel sınırlar (ANSI Z136.1-2014 ile uyumlu).</li>
  <li><b>2006/25/AT Ek II</b>: AB yapay optik radyasyon direktifinin çalışanlar için bağlayıcı maruziyet sınır değerleri. Çalışma ve Sosyal Güvenlik
  Bakanlığı'nın yapay optik radyasyon rehberi (2019) bu direktifin uygulama kılavuzu esas alınarak hazırlanmıştır. Set, ICNIRP 2000 kuşağı
  sınırlarına dayanır: kısa darbe retina sınırı 5·10⁻³·C_E J/m² (ICNIRP 2013'te 2·10⁻³), 1200–1400 nm'de C_C = 8, α_max = 100 mrad (sabit),
  Kural 3'te tüm termal sınırlara C_P = N^−0,25 (N: maruziyet süresindeki darbe sayısı; T_min içindeki darbeler tek darbe sayılır).</li>
</ul>

<h3>Standart maruziyet süreleri</h3>
<ul>
  <li>Görünür bölge (400–700 nm): <b>0,25 s</b> — kazara bakış; göz kırpma ve kaçınma tepkisi.</li>
  <li>Görünmez kızılötesi (≥ 700 nm): <b>10 s</b> — kazara bakış; göz hareketleri daha uzun süreli sabit bakışı sınırlar.</li>
  <li>UV (&lt; 400 nm): <b>30 000 s</b> — tam vardiya (birikimli fotokimyasal etki).</li>
  <li>Yaygın yansıma: <b>600 s</b> (ayar ve hizalama sırasında bakış). Kasıtlı ya da uzun süreli bakış öngörülüyorsa süre artırılmalıdır.</li>
</ul>

<h3>Işın girişleri ve çap–ıraksama tutarlılığı</h3>
<ul>
  <li>Hesaplar, lazer güvenliği standartlarının kullandığı 1/e ölçütüyle (gücün %63'ünü içeren çap) yapılır; Gauss ışında 1/e² değerleri √2'ye bölünür.</li>
  <li>NOHD ıraksamayla ters orantılıdır. Veri sayfalarında ıraksama çoğunlukla bir üst sınır olarak verilir (ör. "&lt; 1 mrad"); bu değerin
  kullanılması tehlike mesafesini olduğundan kısa gösterebilir.</li>
  <li>Tutarlılık satırı, girilen çap × ıraksama çarpımının aynı çaptaki kırınım sınırlı Gauss ışınınınkine oranını (M² karşılığını) gösterir;
  bu değer hesaplara girmez. 1'den küçük bir değer giriş hatasıdır. Değer lazerin veri sayfasındaki M²'den belirgin biçimde büyükse ıraksama
  büyük olasılıkla bir üst sınırdır; tehlike mesafesi veri sayfası M²'sinden hesaplanan ıraksamayla (φ = 2·M²·λ / (π·d), 1/e) ya da
  "En kötü durum" düğmesiyle yazılan kırınım sınırı ıraksamasıyla da değerlendirilmelidir.</li>
</ul>

<h3>Mercek (lens-on-laser)</h3>
<ul>
  <li>Işın yoluna konan bir mercek ışını odakta toplar; ışın odaktan sonra yaklaşık b/f tam açısıyla ıraksar (b: mercekteki ışın çapı,
  f: odak uzaklığı). Göz tehlike mesafesi, ışın o mesafede ölçüm açıklığından çok büyükse ANSI Z136.1 formülüne eşittir: (f / b)·√(4·Φ / (π·MPE)); düşük güçte
  açıklık ortalaması nedeniyle formülden kısadır (bkz. Fiber optik çıkış). Tehlike mesafesi çıplak
  ışınınkinden çok kısadır; ancak odak yakınında ışınım çok yüksektir.</li>
  <li>Mesafeler odaktan, ıraksak mercekte (f &lt; 0) sanal odaktan ölçülür; mercekten ölçülen karşılıkları ayrıca verilir. Göz tehlike
  mesafesinin yanında deri tehlike mesafesi, odakta (ıraksak mercekte mercek çıkışında) gerekli OD, deri MPE katı ve tepe ışınım da hesaplanır.</li>
  <li>Odak lekesi d₀ ≈ 2·M²·λ·f / (π·b) yalnız odak çevresindeki değerleri etkiler; tehlike mesafeleri pratikte değişmez. Veri sayfası M²'si
  girilmezse M² = 1 alınır (en küçük leke, en yüksek tepe değer). Tepe değerin kullanıldığı kriterlerde (UV, 1400 nm üstü ve 1064 nm kısa darbede
  göz ön bölümü) gereğinden büyük bir M², odaktaki gerekli OD'yi olduğundan düşük gösterir.</li>
  <li>Odak çevresindeki yanıcı malzemeler tutuşabilir; odak bölgesi muhafaza içine alınmalı ve ışın yanmaz bir ışın durdurucuda sonlandırılmalıdır.</li>
</ul>

<h3>Fiber optik çıkış</h3>
<ul>
  <li>Fiberle iletilen lazerlerde konnektör söküldüğünde ya da fiber koptuğunda fiber ucundan çıkan ışının tehlike mesafesi hesaplanır.
  Çok modlu fiberde 1/e tam ıraksama 2·NA / 1,7 alınır (ANSI Z136.1; kapalı formül NOHD = (1,7 / NA)·√(Φ / (π·MPE))). Tek modlu fiberde
  Gauss uzak alan varsayılır; 1/e² yarı açısı θ = 2·λ / (π·MFD) olur. Lazerin tüm gücünün fiberden çıktığı ve fiber ucunun nokta kaynak olduğu
  varsayılır (muhafazakâr).</li>
  <li>Tehlike mesafeleri ölçüm açıklığı üzerinden ortalanmış ışınımla bulunur; kapalı formüller ise ışının tepe ışınımını kullanır. Işın tehlike
  mesafesinde açıklıktan çok büyükse ikisi aynı sonucu verir. Düşük güçte ışın bu mesafede açıklık boyutunda kaldığından hesaplanan mesafe formülden
  kısadır (ör. 632,8 nm, 1 mW, NA 0,22 çok modlu fiber: 1,37 cm; formül 2,73 cm). Mercekte de durum aynıdır.</li>
  <li><b>Optik aletle bakış</b>: fiber ucunun büyüteç ya da inceleme mikroskobuyla kontrolünde alet, ışının geniş bir koni içindeki kısmını
  toplayarak göze iletir; çıplak gözle güvenli bir uç aletle bakıldığında tehlikeli olabilir. Maruziyet Φ·τ·(toplama konisindeki güç oranı) /
  (ölçüm açıklığının alanı) olarak hesaplanır. Mikroskopta koni objektifin sayısal açıklığıyla (sin θ = NA), büyüteçte (fiber ucu odak
  düzleminde) tan θ = min(D_açıklık, D_büyüteç) / (2·f) ile belirlenir. Sonuç mesafeye bağlı değildir. Cam optikler 302,5 nm altını ve
  4 µm üstünü geçirmediğinden bu aralığın dışında değerlendirme yapılmaz.</li>
</ul>

<h3>Terimler</h3>
<dl>
  <dt>MPE / MSD</dt><dd>Maksimum izin verilen maruziyet (ICNIRP, IEC, ANSI) / maruziyet sınır değeri (2006/25/AT). İki terim aynı kavramı ifade eder;
  bu programda ikisi birlikte "MPE" olarak gösterilir.</dd>
  <dt>NOHD / ENOHD</dt><dd>Işın içi bakışta maruziyetin MPE'ye düştüğü mesafe; ENOHD dürbünle bakış içindir (varsayılan 7×50: objektif 50 mm,
  büyütme 7,1×, geçirgenlik görünür bölgede %90, UV ve kızılötesinde %70). 302,5–4000 nm'de uygulanır (IEC 60825-1:2014 Koşul 1); bu aralığın
  dışında cam optikler ışını geçirmez. Optik, girişte M × (ölçüm açıklığı) çaplı bölgeyi göze taşır: retina için 50 mm, kornea için (1 mm açıklık)
  ≈ 7 mm; bu değerler IEC Koşul 1 ölçüm açıklıklarıyla aynıdır.</dd>
  <dt>NHZ</dt><dd>Nominal tehlike bölgesi: doğrudan, yansıyan ya da saçılan ışınımın MPE'yi aştığı alan. Bu programda yaygın (Lambert) yansıma için
  hesaplanan tehlike mesafesi "yaygın yansıma NHZ" olarak verilir.</dd>
  <dt>NSHD</dt><dd>Deri tehlike mesafesi: ışın içinde deri maruziyetinin deri MPE'sine düştüğü mesafe.</dd>
  <dt>OD</dt><dd>Gerekli optik yoğunluk, OD = log₁₀(maruziyet / MPE). "En kötü durum" gücün tamamının ölçüm açıklığından geçtiğini varsayar.</dd>
  <dt>M²</dt><dd>Işın kalitesi parametresi: ışının çap × ıraksama çarpımının, aynı dalga boyundaki kırınım sınırlı Gauss ışınınınkine oranı.
  Bu programda yalnız mercek hesabında odak lekesinin büyüklüğü için kullanılır.</dd>
  <dt>LB (EN 207)</dt><dd>Avrupa lazer koruyucu gözlük koruma seviyesi. Çalışma modları: D sürekli dalga (&gt; 0,25 s), I darbeli (1 µs – 0,25 s),
  R Q-anahtarlı (1 ns – 1 µs), M mod kilitli (≤ 1 ns). Tekrarlı darbede hem darbe (I/R/M) hem ortalama güç (D) seviyesi sağlanmalıdır.
  400–1400 nm'de darbe enerji yoğunluğu N^¼ ile çarpılır; N sayım penceresindeki darbe sayısıdır (EN 207 Ek B: 5 s; varsayılan 10 s daha
  muhafazakârdır).</dd>
  <dt>RB (EN 208)</dt><dd>Görünür ışınla ayar (hizalama) gözlüğü; ışını göz kırpma tepkisinin koruduğu düzeye indirir. Doğrudan ışına bakış
  amacıyla kullanılmaz.</dd>
  <dt>Kurallar 1–3</dt><dd>Tekrarlı darbede: (1) tek darbe sınırı, (2) her darbe grubunun T süresi için sınırı (alt gruplar dahil),
  (3) retina termal sınırına uygulanan C_P çarpanı. Tᵢ (5 µs / 13 µs) içindeki darbeler tek darbe sayılır.</dd>
</dl>

<h3>Atmosferik türbülans (sintilasyon) payı</h3>
<p>Açık havada uzun ışın yollarında sıcaklık farklarının oluşturduğu türbülans hücreleri zayıf ve anlık mercekler gibi davranır;
ışın içinde sıcak noktalar oluşur ve yerel ışınım ortalamanın üstüne çıkabilir. Seçenek açıkken (varsayılan) ışınım 10 kat, yani
<b>+1 OD</b> pay kabul edilir ve ek sonuç olarak verilir: türbülans paylı NOHD, gözlem mesafesinde OD, önerilen en az OD (+1) ve EN 207
seviyeleri (+1). Standart (paysız) sonuçlar değişmez.</p>
<ul>
  <li>Ölçüm açıklığına giren enerji ışının toplam enerjisini aşamaz; bu nedenle mesafeye bağlı değerler "gücün tamamı göz bebeğinde" üst sınırıyla kırpılır.</li>
  <li>Kaynaklar farklı yaklaşımlar içerir: ICNIRP 2013 sintilasyon sıcak noktalarının 3,5 mm ve üstü ortalama açıklıklarında nadiren önemli artış
  yarattığını, ANSI Z136.6-2015 Ek C tehlike değerlendirmesinin değişmediğini belirtir; İngiltere askerî yönergesi JSP 390 ise tehlike mesafesini
  en çok 2,66 katına çıkarır (uzak alanda ≈ ×7 ışınım, ≈ +0,85 OD). +1 OD bu değerin yukarı yuvarlanmış, muhafazakâr karşılığıdır.</li>
  <li>Kapalı ortamdaki kısa ışın yollarında bu pay gerekmez; seçenek kapatılabilir.</li>
</ul>

<h3>Muhafazakâr seçimler</h3>
<ul>
  <li>Standartlar arasında fark bulunan yerlerde daha koruyucu değer: 302–315 nm (IEC/ANSI sürekli C₂ ile ICNIRP basamaklarının küçüğü),
  1200–1400 nm (ANSI 2014 kornea/lens sınırı ek ikili sınır olarak).</li>
  <li>1 mm'den küçük ışınlarda UV/IR göz (t &lt; 0,35 s) ve deri için açıklık ortalaması yerine tepe değer (ICNIRP dipnotları).</li>
  <li>Varsayılanlar: nokta kaynak, atmosferik zayıflama yok, Gauss/karesel ışın büyümesi, EN 207 için 10 s darbe sayımı penceresi,
  mercek odak lekesinde M² = 1, fiber ucunda nokta kaynak ve kayıpsız iletim.</li>
</ul>

<h3>Doğrulama</h3>
<ul>
  <li>Açılış öz-denetimi: <b>${st.passed}/${st.total}</b> test vektörü (ICNIRP tablolarından elle hesaplanmış değerler ve yayımlanmış örnekler).</li>
  <li>Geliştirme testleri (<span class="mono">node --test</span>): Kentek EasyHaz LSO 2014 (ANSI Z136.1-2014) çalışma kitabıyla 400 rastgele vaka ×
  4 mesafe ve 2176 noktalık MPE taramasında karşılaştırılmıştır; hiçbir çıktıda daha az koruyucu sonuç vermez. Farklar OKUBENI.md'de belgelenmiştir.</li>
  <li>2006/25/AT seti, EasyHaz'ın 2010 tarihli 12 örnek dosyasındaki (ANSI Z136.1-2007 ≈ ICNIRP 2000) MPE, OD, NOHD, mercek, fiber ve
  yaygın yansıma sonuçlarıyla birebir karşılaştırılmıştır.</li>
  <li>Mercek ve fiber hesapları ayrıca ANSI Z136.1 kapalı formülleri ve OSHA Teknik El Kitabı'ndaki mercekli Nd:YAG örneğiyle karşılaştırılmıştır.</li>
</ul>

<h3>Amsler Grid testi</h3>
<ul>
  <li>Lazer maruziyeti şüphesinde merkezi görmeyi her göz için ayrı ayrı yoklayan hızlı bir saha testidir (☰ → Amsler Grid testi).
  Kareler gerçek boyutta 5 mm çizilir; telefon yaklaşık 30 cm uzakta tutulduğunda her kare yaklaşık 1°'dir (Amsler 1953: 10 × 10 cm, 20 × 20 kare).</li>
  <li>Ekran ölçüsü Android'in bildirdiği piksel yoğunluğundan alınır; bir banka ya da kimlik kartıyla (85,60 × 53,98 mm) doğrulanabilir.
  Tarayıcıda kart ayarı yapılmadan karelerin boyutu 5 mm olmayabilir.</li>
  <li>Bozuk, eksik ya da karanlık görülen kareler dokunularak işaretlenir. İşaret ya da belirti varsa sonuç "bulgu var" olarak kaydedilir:
  aynı gün göz hekimine başvurulmalı ve olay lazer güvenlik sorumlusuna bildirilmelidir.</li>
  <li>Normal sonuç hasarı dışlamaz (duyarlılık sınırlıdır; Crossland ve Rubin 2007). Sonuçlar bu cihazda saklanır, aynı kişinin önceki testiyle
  karşılaştırılır ve PDF olarak yazdırılabilir. Gerçek boyutlu kâğıt ızgara da yazdırılabilir.</li>
</ul>

<h3>Kapsam dışı</h3>
<ul>
  <li>Lazer sınıflandırması (AEL hesabı), çoklu dalga boyu toplama, taramalı ışınlar, darbe grupları (burst) ve aynasal yansıma geometrisi.</li>
  <li>Sonuçlar girilen verilere dayanır. Bu yazılım, yetkin bir lazer güvenlik sorumlusunun değerlendirmesinin yerine geçmez.</li>
</ul>
<p class="muted">Uygulama ${LE.APP_VERSION || ''} · hesap motoru ${LE.analysis.ENGINE_VERSION}.</p>`;
  }

  function htmlEn(st) {
    return `
<p><b>Laser Safety Analysis</b> calculates the hazard of a laser to the eye and skin: maximum permissible exposure (MPE),
nominal ocular hazard distance (NOHD) and its counterpart for viewing with binoculars (ENOHD), required optical density (OD),
EN 207 / EN 208 eyewear levels, diffuse reflection, skin, lens-on-laser and fibre output hazards. The application needs no internet connection;
data are stored only on this device.</p>

<h3>Use</h3>
<ol>
  <li>In <b>Laser parameters</b> enter the wavelength, operating mode and power or energy. A comma or a dot can be used as the decimal mark and
  <span class="mono">1e-9</span> or <span class="mono">2×10^-4</span> for scientific notation. The grey line under each field shows the value and unit
  with which the input was interpreted; the unit selections (e.g. Hz versus kHz) in particular should be checked on this line.</li>
  <li>In <b>Beam</b> enter the diameter and divergence in the definition used in the manufacturer's data (usually 1/e²); the program converts them to 1/e.
  The diameter–divergence consistency line shows whether the inputs are physically consistent (see below).</li>
  <li>The results are recalculated after every change. The <b>☰</b> menu at the top left holds <b>New analysis</b>, <b>Examples</b>, <b>Save to inventory</b> (Ctrl+S),
  <b>Inventory</b>, the printable <b>Report</b> (PDF), the <b>Amsler grid test</b> and, in the Android app, <b>Exit</b>; the <b>⋮</b> menu at the top right
  holds Help, Settings and About. Exit closes the app; the inventory and the last analysis remain saved.</li>
  <li>The example lasers fill in the fields together with their units. If an example is used as a starting point and the values are changed, the units
  remain as set by the example; the unit of every field should therefore be checked separately.</li>
  <li>To keep the screen calm, explanations are hidden; they are opened by tapping <span class="mono">i</span> next to a field or the <b>Explanation</b> line
  in the results. In Settings (⋮ → Settings) the theme (light or dark), the language (Turkish or English) and showing all explanations can be selected;
  the choices are stored on this device. On first start the theme follows the appearance setting of the device at that moment; later changes of
  the device setting do not change the selected theme. In the Android app, confirmation dialogs, drop-down lists and the system bars follow this choice too.</li>
</ol>

<h3>Reading the distance–OD chart</h3>
<ul>
  <li>The distance axis is <b>logarithmic</b>: dark lines mark the decades (10 cm, 1 m, 10 m …), faint lines intermediate values.
  OD is a logarithmic quantity as well (OD 3 means attenuation by 1000); once the beam is larger than the limiting aperture, the required OD falls by about 2
  for every tenfold increase in distance.</li>
  <li>Above zero is the required OD; the <b>green band</b> below is the region where the exposure stays below the MPE. The point where a curve crosses the zero
  line is the hazard distance of that curve (NOHD, ENOHD and the NOHD with the scintillation margin are marked with dashed vertical lines).</li>
  <li><b>Reading values</b>: hovering over the chart or touching and dragging shows the value of every curve at the selected distance (the required OD if the MPE
  is exceeded, otherwise the exposure-to-MPE ratio). With the keyboard, Tab moves to the chart, ←/→ step along it (Shift for 10 steps), Home/End go to the ends
  and Esc closes the readout. Values are not read from the drawing; the calculation engine recalculates them for that distance.</li>
</ul>

<h3>Limit sets</h3>
<ul>
  <li><b>Most protective (recommended, default)</b>: ICNIRP 2013 and 2006/25/EC are applied together. The rules of each set are evaluated separately with
  the set's own limiting aperture, pulse grouping time and Rule 3; the most restrictive result governs. The result tables show which set governs.</li>
  <li><b>ICNIRP 2013 / IEC 60825-1:2014 Annex A</b>: current scientific limits (consistent with ANSI Z136.1-2014).</li>
  <li><b>2006/25/EC Annex II</b>: binding occupational exposure limit values of the EU artificial optical radiation directive. The artificial optical radiation
  guide of the Turkish Ministry of Labour and Social Security (2019) is based on the implementation guide of this directive. The set rests on the
  ICNIRP 2000 generation of limits: short-pulse retinal limit 5·10⁻³·C_E J/m² (2·10⁻³ in ICNIRP 2013), C_C = 8 at 1200–1400 nm, α_max = 100 mrad (fixed),
  Rule 3 with C_P = N^−0.25 for all thermal limits (N: number of pulses in the exposure duration; pulses within T_min count as one pulse).</li>
</ul>

<h3>Standard exposure durations</h3>
<ul>
  <li>Visible (400–700 nm): <b>0.25 s</b> — accidental viewing; blink and aversion response.</li>
  <li>Invisible infrared (≥ 700 nm): <b>10 s</b> — accidental viewing; eye movements limit longer fixation.</li>
  <li>UV (&lt; 400 nm): <b>30 000 s</b> — full working day (cumulative photochemical effect).</li>
  <li>Diffuse reflection: <b>600 s</b> (viewing during adjustment and alignment). Where intentional or prolonged viewing is foreseeable, the duration should be increased.</li>
</ul>

<h3>Beam inputs and diameter–divergence consistency</h3>
<ul>
  <li>The calculations use the 1/e definition of the laser safety standards (the diameter containing 63% of the power); for a Gaussian beam 1/e² values are divided by √2.</li>
  <li>The NOHD is inversely proportional to the divergence. Data sheets usually give the divergence as an upper bound (e.g. "&lt; 1 mrad"); using that value
  can make the hazard distance too short.</li>
  <li>The consistency line shows the ratio of the entered diameter × divergence to that of a diffraction-limited Gaussian beam of the same diameter (the M² equivalent);
  this value is not used in the calculations. A value below 1 is an input error. If the value is clearly larger than the M² in the laser's data sheet, the divergence
  is most likely an upper bound; the hazard distance should also be evaluated with the divergence calculated from the data-sheet M² (φ = 2·M²·λ / (π·d), 1/e)
  or with the diffraction-limited divergence entered by the "Worst case" button.</li>
</ul>

<h3>Lens on the laser (lens-on-laser)</h3>
<ul>
  <li>A lens placed in the beam brings it to a focus; after the focus the beam diverges with a full angle of about b/f (b: beam diameter at the lens,
  f: focal length). If the beam at that distance is much larger than the limiting aperture, the eye hazard distance equals the ANSI Z136.1 formula (f / b)·√(4·Φ / (π·MPE));
  at low power it is shorter than the formula because of aperture averaging (see Fibre optic output). The hazard distance is much shorter
  than that of the bare beam, but the irradiance near the focus is very high.</li>
  <li>Distances are measured from the focus, and for a diverging lens (f &lt; 0) from the virtual focus; the corresponding distances from the lens are also given.
  Besides the eye hazard distance, the skin hazard distance, the required OD at the focus (at the lens exit for a diverging lens), the multiple of the skin MPE
  and the peak irradiance are calculated.</li>
  <li>The focal spot d₀ ≈ 2·M²·λ·f / (π·b) affects only the values near the focus; the hazard distances practically do not change. If no data-sheet M² is entered,
  M² = 1 is used (smallest spot, highest peak value). For criteria that use the peak value (UV, above 1400 nm, and the anterior segment for short pulses at 1064 nm),
  an unduly large M² makes the required OD at the focus too low.</li>
  <li>Flammable materials near the focus can ignite; the focal region should be enclosed and the beam terminated in a non-combustible beam stop.</li>
</ul>

<h3>Fibre optic output</h3>
<ul>
  <li>For fibre-delivered lasers, the hazard distance of the beam leaving the fibre tip after a connector is disconnected or the fibre breaks is calculated.
  For a multimode fibre the 1/e full divergence is taken as 2·NA / 1.7 (ANSI Z136.1; closed-form NOHD = (1.7 / NA)·√(Φ / (π·MPE))). For a single-mode fibre
  a Gaussian far field is assumed, with the 1/e² half-angle θ = 2·λ / (π·MFD). All of the laser power is assumed to leave the fibre and the fibre tip is treated
  as a point source (conservative).</li>
  <li>Hazard distances are found with the irradiance averaged over the limiting aperture, whereas the closed-form formulas use the peak irradiance of the beam.
  If the beam at the hazard distance is much larger than the aperture, both give the same result. At low power the beam at that distance is still about the size
  of the aperture, so the calculated distance is shorter than the formula (e.g. 632.8 nm, 1 mW, NA 0.22 multimode fibre: 1.37 cm; formula 2.73 cm). The same applies to the lens.</li>
  <li><b>Viewing with an optical instrument</b>: when the fibre tip is inspected with a magnifier or an inspection microscope, the instrument collects the part
  of the beam within a wide cone and delivers it to the eye; a tip that is safe to the naked eye can be hazardous through an instrument. The exposure is calculated
  as Φ·τ·(fraction of power in the collection cone) / (area of the limiting aperture). For a microscope the cone is set by the numerical aperture of the objective
  (sin θ = NA), for a magnifier (with the fibre tip in its focal plane) by tan θ = min(D_aperture, D_magnifier) / (2·f). The result does not depend on distance.
  Glass optics do not transmit below 302.5 nm or above 4 µm, so no evaluation is made outside this range.</li>
</ul>

<h3>Terms</h3>
<dl>
  <dt>MPE / ELV</dt><dd>Maximum permissible exposure (ICNIRP, IEC, ANSI) / exposure limit value (2006/25/EC). Both terms express the same concept;
  this program shows both as "MPE".</dd>
  <dt>NOHD / ENOHD</dt><dd>Distance at which the intrabeam exposure falls to the MPE; ENOHD is for viewing with binoculars (default 7×50: 50 mm objective,
  magnification 7.1×, transmittance 90% in the visible, 70% in the UV and infrared). Applied at 302.5–4000 nm (IEC 60825-1:2014 Condition 1); outside this range
  glass optics do not transmit the beam. The optics carry a region of diameter M × (limiting aperture) at the entrance to the eye: 50 mm for the retina and
  ≈ 7 mm for the cornea (1 mm aperture); these are the same as the IEC Condition 1 apertures.</dd>
  <dt>NHZ</dt><dd>Nominal hazard zone: the space within which direct, reflected or scattered radiation exceeds the MPE. In this program the hazard distance calculated
  for a diffuse (Lambertian) reflection is given as the "diffuse reflection NHZ".</dd>
  <dt>NSHD</dt><dd>Nominal skin hazard distance: the distance at which the intrabeam skin exposure falls to the skin MPE.</dd>
  <dt>OD</dt><dd>Required optical density, OD = log₁₀(exposure / MPE). "Worst case" assumes that all of the power passes the limiting aperture.</dd>
  <dt>M²</dt><dd>Beam quality parameter: the ratio of the diameter × divergence product of the beam to that of a diffraction-limited Gaussian beam at the same wavelength.
  In this program it is used only in the lens calculation, for the size of the focal spot.</dd>
  <dt>LB (EN 207)</dt><dd>European protection level of laser protective eyewear. Operating modes: D continuous wave (&gt; 0.25 s), I pulsed (1 µs – 0.25 s),
  R Q-switched (1 ns – 1 µs), M mode-locked (≤ 1 ns). For repetitive pulses both the pulse (I/R/M) and the average power (D) levels must be met.
  At 400–1400 nm the pulse energy density is multiplied by N^¼, where N is the number of pulses in the counting window (EN 207 Annex B: 5 s; the default 10 s is
  more conservative).</dd>
  <dt>RB (EN 208)</dt><dd>Alignment eyewear for visible beams; it reduces the beam to the level protected by the blink reflex. It is not intended for viewing the direct beam.</dd>
  <dt>Rules 1–3</dt><dd>For repetitive pulses: (1) single-pulse limit, (2) limit for every pulse group over the time T (including sub-groups),
  (3) the correction factor C_P applied to the retinal thermal limit. Pulses within Tᵢ (5 µs / 13 µs) count as a single pulse.</dd>
</dl>

<h3>Atmospheric turbulence (scintillation) margin</h3>
<p>Over long outdoor beam paths, turbulence cells caused by temperature differences act as weak, momentary lenses;
hot spots form in the beam and the local irradiance can exceed the average. When the option is on (default) a margin of a tenfold irradiance, i.e.
<b>+1 OD</b>, is applied and given as an additional result: NOHD with the margin, OD at the observation distance, minimum recommended OD (+1) and EN 207
levels (+1). The standard results without the margin are unchanged.</p>
<ul>
  <li>The energy entering the limiting aperture cannot exceed the total beam energy; distance-dependent values are therefore capped at "all of the power in the pupil".</li>
  <li>The sources take different approaches: ICNIRP 2013 notes that scintillation hot spots rarely give a significant increase for averaging apertures of 3.5 mm and above,
  ANSI Z136.6-2015 Annex C states that the hazard evaluation is unchanged, while the UK military guideline JSP 390 increases the hazard distance by up to
  2.66× (≈ ×7 irradiance in the far field, ≈ +0.85 OD). +1 OD is the rounded-up, conservative equivalent of this value.</li>
  <li>The margin is not needed for short indoor beam paths; the option can be switched off.</li>
</ul>

<h3>Conservative choices</h3>
<ul>
  <li>Where the standards differ, the more protective value: 302–315 nm (smaller of the continuous IEC/ANSI C₂ and the ICNIRP steps),
  1200–1400 nm (ANSI 2014 cornea/lens limit as an additional dual limit).</li>
  <li>For beams smaller than 1 mm, the peak value instead of the aperture average for the UV/IR eye (t &lt; 0.35 s) and the skin (ICNIRP footnotes).</li>
  <li>Defaults: point source, no atmospheric attenuation, Gaussian/quadrature beam growth, 10 s pulse-counting window for EN 207,
  M² = 1 for the focal spot of a lens, point source and lossless transmission at the fibre tip.</li>
</ul>

<h3>Validation</h3>
<ul>
  <li>Start-up self-test: <b>${st.passed}/${st.total}</b> test vectors (values calculated by hand from the ICNIRP tables and published examples).</li>
  <li>Development tests (<span class="mono">node --test</span>): compared with the Kentek EasyHaz LSO 2014 (ANSI Z136.1-2014) workbook in 400 random cases ×
  4 distances and a 2176-point MPE scan; no output is less protective. The differences are documented in OKUBENI.md.</li>
  <li>The 2006/25/EC set was compared one-to-one with the MPE, OD, NOHD, lens, fibre and diffuse reflection results of the 12 EasyHaz example files
  from 2010 (ANSI Z136.1-2007 ≈ ICNIRP 2000).</li>
  <li>The lens and fibre calculations were also compared with the ANSI Z136.1 closed-form formulas and with the Nd:YAG lens-on-laser example of the OSHA Technical Manual.</li>
</ul>

<h3>Amsler grid test</h3>
<ul>
  <li>A quick field test of the central vision of each eye after a suspected laser exposure (☰ → Amsler grid test).
  The squares are drawn 5 mm wide at true size; with the phone held about 30 cm away each square subtends about 1° (Amsler 1953: 10 × 10 cm, 20 × 20 squares).</li>
  <li>The screen size is taken from the pixel density reported by Android and can be checked with a bank or ID card (85.60 × 53.98 mm).
  In a browser the squares may not be 5 mm until the card calibration has been done.</li>
  <li>Squares seen as distorted, missing or dark are marked by tapping. If there is any mark or symptom, the result is recorded as abnormal: an eye doctor must be seen
  the same day and the incident reported to the laser safety officer.</li>
  <li>A normal result does not rule out injury (the sensitivity is limited; Crossland and Rubin 2007). Results are stored on this device, compared with the same
  person's previous test and can be printed as PDF. An actual-size paper grid can also be printed.</li>
</ul>

<h3>Out of scope</h3>
<ul>
  <li>Laser classification (AEL), multi-wavelength summation, scanning beams, pulse bursts and specular reflection geometry.</li>
  <li>The results depend on the data entered. This software does not replace the assessment of a competent laser safety officer.</li>
</ul>
<p class="muted">Application ${LE.APP_VERSION || ''} · calculation engine ${LE.analysis.ENGINE_VERSION}.</p>`;
  }

  LE.help = { html };
})(typeof globalThis !== 'undefined' ? globalThis : this);
