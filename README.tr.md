<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![License][license-shield]][license-url]

<br />
<div align="center">
  <a href="https://github.com/akiciemir/akiciemir.github.io">
    <img src="assets/svg/favicon.svg" alt="Logo" width="80" height="80">
  </a>

  <h3 align="center">akici.is-a.dev</h3>

  <p align="center">
    Kişisel sitem.
    <br />
    <a href="#about-the-project"><strong>Belgelere göz at »</strong></a>
    <br />
    <br />
    <a href="https://github.com/akiciemir/akiciemir.github.io/issues/new?labels=bug">Hata Bildir</a>
    &middot;
    <a href="https://github.com/akiciemir/akiciemir.github.io/issues/new?labels=enhancement">Özellik İste</a>
    <br />
    <a href="README.md">English</a> | Türkçe
  </p>
</div>

<details>
  <summary>İçindekiler</summary>
  <ol>
    <li><a href="#about-the-project">Proje Hakkında</a><ul><li><a href="#built-with">Kullanılan Teknolojiler</a></li></ul></li>
    <li><a href="#getting-started">Başlarken</a><ul><li><a href="#installation">Kurulum</a></li></ul></li>
    <li><a href="#usage">Kullanım</a></li>
    <li><a href="#roadmap">Yol Haritası</a></li>
    <li><a href="#contributing">Katkı</a></li>
    <li><a href="#license">Lisans</a></li>
    <li><a href="#contact">İletişim</a></li>
    <li><a href="#acknowledgments">Teşekkürler</a></li>
  </ol>
</details>

<a id="about-the-project"></a>

## Proje Hakkında

Kişisel sitem, [akici.is-a.dev](https://akici.is-a.dev) adresinde yayında. İçeriden gezilen küçük bir ev: projelerim çalışma odasındaki laptopta, benimle ilgili kısa bir defter salonda, gerisi de çatı katı, kütüphane, mutfak, atölye ve balkonda.

### Özellikler

- Tek bir statik sayfa: düz HTML, CSS ve JavaScript, derleme adımı yok.
- Satır içi SVG ile çizilmiş odalar. Kapılarla, menüyle, ok tuşlarıyla, tekerlekle ya da kaydırarak gezilir.
- Gündüz ve gece: sistem temasına uyar, pencere ya da menüdeki düğme değiştirir.
- Odaya ve günün saatine göre değişen, imlece doğru eğilen ve tıklamaya tepki veren bir memoji.
- Okuduğum kitapların durduğu 3B bir raf ve YouTube oynatıcısını yalnızca basılınca yükleyen bir plak çalar.
- Her proje için ekran görüntüsü yerine çizilmiş bir ekran.
- Telefonda ve masaüstünde, klavyeyle ve azaltılmış hareketle çalışır.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

<a id="built-with"></a>

### Kullanılan Teknolojiler

* [![HTML][HTML-badge]][HTML-url]
* [![CSS][CSS-badge]][CSS-url]
* [![JavaScript][JavaScript-badge]][JavaScript-url]

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

<a id="getting-started"></a>

## Başlarken

<a id="installation"></a>

### Kurulum

Sayfa JavaScript modülleri kullanır, bu yüzden dosyayı doğrudan açmak yerine klasörü bir sunucuyla yayınlayın:

```sh
python -m http.server
```

Testleri Node ile çalıştırın:

```sh
node --test tests/*.mjs
```

GitHub Pages `main` dalını yayınlar. `CNAME` siteyi `akici.is-a.dev` adresine bağlar.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

<a id="usage"></a>

## Kullanım

Bütün içerik `assets/js/content.js` dosyasındadır. Listesi (`entries`, `books` ya da `tracks`) boş olan eşya çizilmez, eşyası kalmayan oda eve dahil edilmez.

Oda eklemek için:

1. Odayı `assets/js/content.js` içindeki `ROOMS` listesine ekleyin. Listedeki sıra, odaların soldan sağa sırasıdır.
2. `assets/js/rooms/<id>.js` içinde çizin: yatay ve dikey konumu olan parçaların listesi. `id` değeri bir eşyayla aynı olan parça tıklanabilir olur; `yields` bir parçanın kapıya yer açmasını sağlar. Dosya adıyla yüklenir.
3. `poses` ve `taps` içinde adı geçen memoji pozlarını 320×320 WebP olarak `assets/img/memoji/` içine koyun.
4. Odanın renklerini `assets/css/house.css` içinde `.room[data-room=<id>]` altında, gündüz ve gece için ayrı ayrı verin.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

<a id="roadmap"></a>

## Yol Haritası

- [x] Çizilmiş ekranlı projeler
- [x] About defteri
- [x] Yedi odalı ev
- [x] Kitap rafı
- [ ] Plak çalar için şarkılar
- [ ] Yazı rafı

Önerilen özelliklerin (ve bilinen sorunların) tam listesi için [açık issue'lara](https://github.com/akiciemir/akiciemir.github.io/issues) bakın.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

<a id="contributing"></a>

## Katkı

Katkılarınızı bekliyoruz. Önce [CONTRIBUTING.md](CONTRIBUTING.md) dosyasını (İngilizce) okuyun, sonra:

1. Projeyi fork edin
2. Özellik dalınızı açın (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: add AmazingFeature'`)
4. Dalı push edin (`git push origin feature/AmazingFeature`)
5. Bir Pull Request açın

### En çok katkı verenler:

<a href="https://github.com/akiciemir/akiciemir.github.io/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=akiciemir/akiciemir.github.io" alt="contrib.rocks image" />
</a>

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

<a id="license"></a>

## Lisans

MIT lisansıyla dağıtılır. Ayrıntılar için [`LICENSE.md`](LICENSE.md) dosyasına bakın.

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

<a id="contact"></a>

## İletişim

Emir Akıcı - [akici.is-a.dev](https://akici.is-a.dev) - [@akiciemir](https://github.com/akiciemir)

Proje Bağlantısı: [https://github.com/akiciemir/akiciemir.github.io](https://github.com/akiciemir/akiciemir.github.io)

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

<a id="acknowledgments"></a>

## Teşekkürler

* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* [Img Shields](https://shields.io)

<p align="right">(<a href="#readme-top">başa dön</a>)</p>

[contributors-shield]: https://img.shields.io/github/contributors/akiciemir/akiciemir.github.io.svg?style=for-the-badge
[contributors-url]: https://github.com/akiciemir/akiciemir.github.io/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/akiciemir/akiciemir.github.io.svg?style=for-the-badge
[forks-url]: https://github.com/akiciemir/akiciemir.github.io/network/members
[stars-shield]: https://img.shields.io/github/stars/akiciemir/akiciemir.github.io.svg?style=for-the-badge
[stars-url]: https://github.com/akiciemir/akiciemir.github.io/stargazers
[issues-shield]: https://img.shields.io/github/issues/akiciemir/akiciemir.github.io.svg?style=for-the-badge
[issues-url]: https://github.com/akiciemir/akiciemir.github.io/issues
[license-shield]: https://img.shields.io/github/license/akiciemir/akiciemir.github.io.svg?style=for-the-badge
[license-url]: https://github.com/akiciemir/akiciemir.github.io/blob/main/LICENSE.md
[HTML-badge]: https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white
[HTML-url]: https://developer.mozilla.org/docs/Web/HTML
[CSS-badge]: https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white
[CSS-url]: https://developer.mozilla.org/docs/Web/CSS
[JavaScript-badge]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[JavaScript-url]: https://developer.mozilla.org/docs/Web/JavaScript
