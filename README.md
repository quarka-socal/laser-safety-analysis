# Laser Safety Analysis · Lazer Emniyet Analizi

Lazer tehlike analizi için çevrimdışı kullanılabilen Android uygulaması ve tek dosyalık PC sürümü. İki sürümün hesap motoru ve arayüzü aynıdır.
**MPE**, **NOHD / ENOHD**, **optik yoğunluk (OD)**, **EN 207 / EN 208** hesaplarını yapar.
Lazer emniyet gözlüğü seçimi, deri korumasının belirlenmesi ve lazer kaynaklı göz hasarının ilk tespitine yönelik **Amsler Grid testi** için laboratuvar ve sahada kullanılabilir.


> Sonuçlar girilen verilere dayanır ve yetkin bir lazer güvenlik sorumlusunun değerlendirmesinin yerine geçmez.

## İndir

[Sürümler (Releases)](../../releases) sayfasından:

- **Android** (Android 11 ve üstü): `LaserSafetyAnalysis-<sürüm>.apk`. Dosyayı telefonda açıp kurun; telefon bir kez
  "bilinmeyen kaynaklardan yükleme" izni ister.
- **PC** (Windows, Linux, macOS): `LaserSafetyAnalysis-<sürüm>.html`. Tarayıcıyla açın; kurulum ve internet gerekmez. Linux'ta Firefox,
  Windows'ta Chrome ile denendi; macOS ve Edge denenmedi. Chrome tüm yerel HTML dosyalarının kayıtlarını ortak tutar: ayrıntı ve
  öneriler için [OKUBENI.md](OKUBENI.md) → "Kayıtlar ve dosya yolu".
  Linux'ta uygulama menüsü ve masaüstü kısayolu için kaynak koddaki `tools/kisayol-kur.sh`.
- `SHA256SUMS.txt`: dosyaların bütünlüğünü `sha256sum -c SHA256SUMS.txt` ile doğrulayabilirsiniz.
- APK imza sertifikası (1.6.0'dan itibaren): `C=US, O=Android, CN=Android Debug`, SHA-256
  `09014ea88483b89050e6a622fd596a93350806323ba794db1588340b1ed4ea00` (`apksigner verify --print-certs` ile denetlenir).
  APK, geliştiricinin Android hata ayıklama anahtarıyla imzalanmış dağıtım (release) derlemesidir; uygulamanın kendisi hata
  ayıklanamaz. Telefonunuzda farklı anahtarla imzalı bir sürüm varsa (ör. eski GitHub sürümü 1.5.2, `CN=S.OCAL`) üzerine
  kurulmaz: önce **Envanter → JSON dışa aktar** ile yedek alın, uygulamayı kaldırın, 1.6.0'ı kurun ve JSON'u içe aktarın.

## Özellikler

- Sınır değerler: ICNIRP 2013 (IEC 60825-1:2014 Ek A ve ANSI Z136.1-2014 ile uyumlu) ve 2006/25/AT Ek II; varsayılan olarak
  en koruyucusu belirler
- Sürekli, tek darbe ve tekrarlı darbe; Kural 1–3 ve C_P; dürbünle bakış (ENOHD), atmosferik zayıflama, türbülans payı
- EN 207 / EN 208 işaretlemesi, mesafe–OD grafiği, yazdırılabilir rapor (PDF), lazer envanteri (JSON, CSV)
- Lazere takılı mercek (göz ve deri tehlike mesafesi, odakta OD) ve fiber optik çıkış; fiber ucuna büyüteç veya mikroskopla bakış
- Amsler Grid testi: gerçek 5 mm kareler (30 cm'den ≈ 1°; PC'de kartla ekran ayarı), iki göz, belirtiler, test geçmişi, A4 rapor, kâğıt ızgara
- Türkçe / English, açık ve koyu tema
- Her açılışta 64 vektörlük öz-denetim; EasyHaz LSO 2014 ile çapraz doğrulama (ayrıntılar [OKUBENI.md](OKUBENI.md))

## Güvenlik ve gizlilik

- Android uygulaması hiçbir izin istemez: internet bağlantısı yoktur, veriler yalnız cihazda kalır, bulut yedeği ve cihaz
  aktarımı kapalıdır.
- Harici kütüphane, analitik ya da reklam yoktur. Sayfada İçerik Güvenlik Politikası (CSP) yalnız gömülü betiklere izin verir.
- Siber güvenlik değerlendirmesi, saldırı denemeleri ve kalan riskler: [GUVENLIK.md](GUVENLIK.md)

## Kaynak koddan

```bash
node --test test/*.test.js       # testler (Node 18 ve üstü)
node tools/build-single.js       # tek dosya: dist/LazerEmniyet.html
```

Android derlemesi, imzalama ve doğrulama: [OKUBENI.md](OKUBENI.md) → "Android sürümü". Yöntem, doğrulama ve klasör yapısı da
OKUBENI.md'dedir. Geliştirmek için depoyu çatallayıp (fork) değişikliğinizi pull request olarak gönderebilirsiniz; hesap
motorundaki her değişiklikte bütün testlerin geçmesi ve açılış öz-denetiminin 64/64 kalması beklenir.

## Lisans

GNU Genel Kamu Lisansı sürüm 3 ya da sonrası ([LICENSE](LICENSE)). Copyright © 2026 S.OCAL

---

## English

Offline laser hazard analysis (MPE, NOHD/ENOHD, optical density, EN 207 / EN 208 eyewear, diffuse reflection, skin, lens and
fibre hazards, including viewing a fibre tip through a magnifier or microscope) and an Amsler grid test for a quick first eye check in the field. Exposure limits follow ICNIRP 2013
(IEC 60825-1:2014 Annex A) and Directive 2006/25/EC; the more protective set applies by default.

- **Android** (11+): the app requests no permissions and has no network access; data stay on the device.
- **PC**: a single HTML file that runs offline in a browser; tested with Firefox on Linux and Chrome on Windows. Chrome shares
  the saved data of all local HTML files, so keep a single copy of the program and do not open untrusted local HTML files in the same Chrome profile.
- Turkish and English user interface. Downloads are on the [Releases](../../releases) page.
- APK signing certificate SHA-256 (from 1.6.0): `09014ea88483b89050e6a622fd596a93350806323ba794db1588340b1ed4ea00`
  (`CN=Android Debug`: a non-debuggable release build signed with the developer's Android debug key). Version 1.5.2 was signed
  with a different key (`CN=S.OCAL`); if it is installed, export the inventory as JSON, uninstall it, install 1.6.0 and import the JSON.
- Development: the source is the HTML/JS files and the `android/` folder; run `node --test test/*.test.js` and
  `node tools/build-single.js` (Node 18+). Fork the repository and send changes as pull requests.
- Security assessment: [GUVENLIK.md](GUVENLIK.md) (Turkish).

Results depend on the data entered and do not replace the assessment of a competent laser safety officer.
Licence: GPL-3.0-or-later. Developer: S.OCAL.
