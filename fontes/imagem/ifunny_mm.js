const fetch = require('isomorphic-fetch');
const { JSDOM } = require('jsdom');

module.exports = async () => {

  let dados = await giro();

  const meme = async () => {

    for (; dados.listLength <= 0;) {
      dados = await giro();
    };

    let url = dados.list[dados.index].dataset.src;
    let title = dados.list[dados.index].alt;

    if (!title) title = null;
    if (title) {
      if (title.length > 30) title = title.slice(0, 30) + '...';
    }

    return {
      url: url,
      title: title
    };

  };

  let Meme = await meme();

  for (; !Meme.url;) {
    dados = await giro();
    Meme = await meme();
  }

  //console.log(dados.url);

  const sub = await generate(Meme.url);

  return {
    URL: Meme.url,
    ID: sub,
    title: Meme.title
  };

};

const giro = async () => {

  const random1 = Math.floor(Math.random() * 45) + 1;
  const pag1 = `https://br.ifunny.co/page${random1}`;

  const random2 = Math.floor(Math.random() * 4) + 1;
  const pag2 = `https://br.ifunny.co/top-memes/day/page${random2}`;

  const random3 = Math.floor(Math.random() * 4) + 1;
  const pag3 = `https://br.ifunny.co/top-memes/week/page${random3}`;

  const random4 = Math.floor(Math.random() * 4) + 1;
  const pag4 = `https://br.ifunny.co/top-memes/month/page${random4}`;

  const random5 = Math.floor(Math.random() * 4) + 1;
  const pag5 = `https://br.ifunny.co/top-memes/year/page${random5}`;

  const random6 = Math.floor(Math.random() * 980) + 1;
  const pag6 = `https://br.ifunny.co/animals-nature/page${random6}`;

  const random7 = Math.floor(Math.random() * 980) + 1;
  const pag7 = `https://br.ifunny.co/anime-manga/page${random7}`;

  const random8 = Math.floor(Math.random() * 980) + 1;
  const pag8 = `https://br.ifunny.co/art-creative/page${random8}`;

  const random9 = Math.floor(Math.random() * 980) + 1;
  const pag9 = `https://br.ifunny.co/cars/page${random9}`;

  const random10 = Math.floor(Math.random() * 980) + 1;
  const pag10 = `https://br.ifunny.co/celebrities/page${random10}`;

  const random11 = Math.floor(Math.random() * 980) + 1;
  const pag11 = `https://br.ifunny.co/gaming/page${random11}`;

  const random12 = Math.floor(Math.random() * 980) + 1;
  const pag12 = `https://br.ifunny.co/girls/page${random12}`;

  const random13 = Math.floor(Math.random() * 980) + 1;
  const pag13 = `https://br.ifunny.co/internet/page${random13}`;

  const random14 = Math.floor(Math.random() * 980) + 1;
  const pag14 = `https://br.ifunny.co/memes/page${random14}`;

  const random15 = Math.floor(Math.random() * 980) + 1;
  const pag15 = `https://br.ifunny.co/movies/page${random15}`;

  const random16 = Math.floor(Math.random() * 980) + 1;
  const pag16 = `https://br.ifunny.co/other/page${random16}`;

  const random17 = Math.floor(Math.random() * 980) + 1;
  const pag17 = `https://br.ifunny.co/politics/page${random17}`;

  const random18 = Math.floor(Math.random() * 980) + 1;
  const pag18 = `https://br.ifunny.co/science-tech/page${random18}`;

  const random19 = Math.floor(Math.random() * 980) + 1;
  const pag19 = `https://br.ifunny.co/sports/page${random19}`;

  const random20 = Math.floor(Math.random() * 980) + 1;
  const pag20 = `https://br.ifunny.co/tv-shows/page${random20}`;

  const pag = [
      pag1,
      pag2,
      pag3,
      pag4,
      pag5,
      pag6,
      pag7,
      pag8,
      pag9,
      pag10,
      pag11,
      pag12,
      pag13,
      pag14,
      pag15,
      pag16,
      pag17,
      pag18,
      pag19,
      pag20
  ];

  const random = pag[Math.floor(Math.random() * pag.length)];

  const url = random;

  const dados = {};

  await fetch(url, {
    headers: {
      'user-agent': 'iFunny/6.16.1(1119178) Android/10 (Xiaomi; Redmi Note 7 Pro; Xiaomi)'
    }
  }).then(res => res.text()).then(text => {

    const dom = new JSDOM(text);

    let list = (dom.window.document.querySelectorAll('._3ZEF > img[src]'));

    let index = Math.floor((Math.random() * list.length));

    dados.url = url;
    dados.list = list;
    dados.index = index;
    dados.listLength = list.length;

  });

  return dados;

};

const generate = (link) => {

  const ID = link.toLowerCase()
    .split('https://').join('')
    .split('/').join('')
    .split('img').join('')
    .split('images').join('')
    .split('ifunny.co').join('')
    .split('.com').join('')
    .split('.png').join('')
    .split('.jpg').join('')
    .split('.jpeg').join('')
    .split('.gif').join('')
    .split('.webp').join('')
    .split('.').join('');

  return ID;

};
