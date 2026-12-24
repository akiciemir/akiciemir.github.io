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
    My personal website.
    <br />
    <a href="#about-the-project"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/akiciemir/akiciemir.github.io/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/akiciemir/akiciemir.github.io/issues/new?labels=enhancement">Request Feature</a>
    <br />
    English | <a href="README.tr.md">Türkçe</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#about-the-project">About The Project</a><ul><li><a href="#built-with">Built With</a></li></ul></li>
    <li><a href="#getting-started">Getting Started</a><ul><li><a href="#installation">Installation</a></li></ul></li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<a id="about-the-project"></a>

## About The Project

My personal website, live at [akici.is-a.dev](https://akici.is-a.dev). A small house you walk through from the inside: my projects are on the laptop in the study, a short notebook about me is in the living room, and the attic, library, kitchen, workshop and balcony hold the rest.

### Features

- One static page: plain HTML, CSS and JavaScript, no build step.
- Rooms drawn as inline SVG. Walk with the doors, the menu, the arrow keys, the wheel or a swipe.
- Day and night: follows the system theme, the window or the menu button switches it.
- A memoji that changes with the room and the time of day, leans towards the pointer and reacts to clicks.
- A 3D shelf with the books I read, and a record player that uses YouTube's player and loads it only after a press.
- A drawn screen for each project instead of a screenshot.
- Works on phones and desktops, with a keyboard and with reduced motion.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<a id="built-with"></a>

### Built With

* [![HTML][HTML-badge]][HTML-url]
* [![CSS][CSS-badge]][CSS-url]
* [![JavaScript][JavaScript-badge]][JavaScript-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<a id="getting-started"></a>

## Getting Started

<a id="installation"></a>

### Installation

The page uses JavaScript modules, so serve the folder instead of opening the file:

```sh
python -m http.server
```

Run the tests with Node:

```sh
node --test tests/*.mjs
```

GitHub Pages publishes the `main` branch. `CNAME` points the site to `akici.is-a.dev`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<a id="usage"></a>

## Usage

All content is in `assets/js/content.js`. An item with an empty list (`entries`, `books` or `tracks`) is not drawn, and a room with no items left is not part of the house.

To add a room:

1. Add it to `ROOMS` in `assets/js/content.js`. The order in the list is the order of the rooms from left to right.
2. Draw it in `assets/js/rooms/<id>.js`: a list of pieces with a landscape and a portrait position. A piece whose `id` matches an item becomes clickable; `yields` lets a piece make room for a door. The file is loaded by its name.
3. Put the memoji poses named in `poses` and `taps` into `assets/img/memoji/` as 320×320 WebP files.
4. Give the room its colors in `assets/css/house.css` under `.room[data-room=<id>]`, once for day and once for night.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<a id="roadmap"></a>

## Roadmap

- [x] Projects with drawn screens
- [x] About notebook
- [x] House with seven rooms
- [x] Book shelf
- [ ] Songs for the record player
- [ ] Writing shelf

See the [open issues](https://github.com/akiciemir/akiciemir.github.io/issues) for a full list of proposed features (and known issues).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<a id="contributing"></a>

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, then:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'feat: add AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Top contributors:

<a href="https://github.com/akiciemir/akiciemir.github.io/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=akiciemir/akiciemir.github.io" alt="contrib.rocks image" />
</a>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<a id="license"></a>

## License

Distributed under the MIT License. See [`LICENSE.md`](LICENSE.md) for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<a id="contact"></a>

## Contact

Emir Akıcı - [akici.is-a.dev](https://akici.is-a.dev) - [@akiciemir](https://github.com/akiciemir)

Project Link: [https://github.com/akiciemir/akiciemir.github.io](https://github.com/akiciemir/akiciemir.github.io)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<a id="acknowledgments"></a>

## Acknowledgments

* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* [Img Shields](https://shields.io)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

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
