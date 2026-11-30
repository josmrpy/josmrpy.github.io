import access from "../assets/thumbs/articles/access.webp";
import ccwa from "../assets/thumbs/articles/ccwa.webp";
import delfino from "../assets/thumbs/articles/delfino.webp";
import georgetown from "../assets/thumbs/articles/georgetown.webp";
import expotec from "../assets/thumbs/articles/expotec.webp";
import pjcaribe from "../assets/thumbs/articles/pjcaribe.webp";
import pjgys from "../assets/thumbs/articles/pjgys.webp";

// image: a remote URL (string) or an imported local image from src/assets.
// Add another article object here when you have a real page to feature.
export const ARTICLES = [
  {
    title: "Connecting Communities Through Tech and Leadership",
    source: "Georgetown University, CIED",
    date: "Sep 2026",
    summary:
      "Case study on my Youth Ambassadors exchange in Cleveland and how it inspired Moody, an app I built for neurodivergent communication.",
    image: georgetown,
    url: "https://cied.georgetown.edu/case-studies/josimar-madrigal/",
  },
  {
    title:
      "De Limón a Georgetown: Josimar Madrigal convirtió un intercambio estudiantil en proyectos de tecnología y accesibilidad",
    lang: "es",
    source: "Delfino.cr",
    date: "Sep 2026",
    summary:
      "Profile of my Youth Ambassadors experience and the accessibility, robotics, and community service projects I developed after returning to Limón.",
    image: delfino,
    url: "https://delfino.cr/2026/09/de-limon-a-georgetown-josimar-madrigal-convirtio-un-intercambio-estudiantil-en-proyectos-de-tecnologia-y-accesibilidad",
  },
  {
    title: "56 Limón students formed Parlamento Joven Caribe 2024",
    source: "Ministerio de Educación Pública",
    date: "Sep 2024",
    summary:
      "MEP coverage of Parlamento Joven Caribe 2024, the legislative simulation where I represented my school.",
    image: pjcaribe,
    url: "https://www.mep.go.cr/noticias/56-estudiantes-limonenses-conformaron-parlamento-joven-caribe-2024",
  },
  {
    title: "Parlamento Joven Guía y Scout 2026",
    source: "Asamblea Legislativa Costa Rica, YouTube",
    date: "Aug 2026",
    summary:
      "Official recap from Costa Rica's Legislative Assembly of the youth civic program I took part in alongside 54 other students nationwide.",
    image: pjgys,
    url: "https://youtu.be/3w737d1_8CI",
  },
  {
    title: "CCWA welcomes Youth Ambassadors from Latin America",
    source: "Cleveland Council on World Affairs, Facebook",
    date: "Nov 2025",
    summary:
      "Post from my host organization in Cleveland about the Youth Ambassadors delegation I was part of, including host families, campus visits, and cultural exchange.",
    image: ccwa,
    url: "https://www.facebook.com/WorldWideCleveland/posts/1227281619432972/",
  },
  {
    title: "Expotécnica 2025: I judged 3 unforgettable STEAM projects",
    source: "Randy Valverde, YouTube",
    date: "Dec 2025",
    summary:
      "A STEAM judge's recap of the Expotécnica 2025 finals, featuring Moody, the app I built as one of the three standout projects.",
    image: expotec,
    url: "https://youtu.be/sL6j53F78GY",
  },
  {
    title: "Limonenses reciben becas para aprender inglés",
    lang: "es",
    source: "U.S. Embassy San Jose",
    date: "Mar 2024",
    summary:
      "Coverage of the 28 Limón students selected for the Access English scholarship program, which I was selected for in 2024.",
    image: access,
    url: "https://cr.usembassy.gov/es/limonenses-reciben-becas-para-aprender-ingles/",
  },
];
