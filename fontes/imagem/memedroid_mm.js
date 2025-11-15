const fetch = require('isomorphic-fetch');
const { JSDOM } = require('jsdom');

module.exports = async () => {

  let dados = await giro();

  for (; dados.listLength <= 0;) {
    dados = await giro();
  };

  let url = dados.list[dados.index].src;
  let title = dados.list[dados.index].alt
    .split(' - meme').join('')
    .split('"').join('')
    .split("'").join('')
    .split('(').join('')
    .split(')').join('')
    .split('[').join('')
    .split(']').join('');

  if (!title) title = null;
  if (title.length > 30) title = title.slice(0, 30) + '...';

  //console.log(dados.url);

  const sub = await generate(url);

  return {
    URL: url,
    ID: sub,
    title: title
  };

};

const giro = async () => {

  const random1 = Math.floor(Math.random() * 211) + 1
  const pag1 = `https://pt.memedroid.com/memes/tag/meme/${random1}`

  const random2 = Math.floor(Math.random() * 83) + 1
  const pag2 = `https://pt.memedroid.com/memes/tag/memes/${random2}`

  const random3 = Math.floor(Math.random() * 15) + 1
  const pag3 = `https://pt.memedroid.com/memes/tag/shitpost/${random3}`

  const random4 = Math.floor(Math.random() * 40) + 1
  const pag4 = `https://pt.memedroid.com/memes/tag/Brasil/${random4}`

  const random5 = Math.floor(Math.random() * 14) + 1
  const pag5 = `https://pt.memedroid.com/memes/tag/engracado/${random5}`

  const random6 = Math.floor(Math.random() * 5) + 1
  const pag6 = `https://pt.memedroid.com/memes/tag/Jogo/${random6}`

  const random7 = Math.floor(Math.random() * 3) + 1
  const pag7 = `https://pt.memedroid.com/memes/tag/Game/${random7}`

  const random8 = Math.floor(Math.random() * 5) + 1
  const pag8 = `https://pt.memedroid.com/memes/tag/zoeira/${random8}`

  const random9 = Math.floor(Math.random() * 20) + 1
  const pag9 = `https://pt.memedroid.com/memes/tag/Humor/${random9}`

  const random10 = Math.floor(Math.random() * 75) + 1
  const pag10 = `https://pt.memedroid.com/memes/tag/memedroid/${random10}`

  const random11 = Math.floor(Math.random() * 15) + 1
  const pag11 = `https://pt.memedroid.com/memes/tag/ifunny/${random11}`

  const pag12 = `https://pt.memedroid.com/memes/latest`;

  const random13 = Math.floor(Math.random() * 4) + 1;
  const pag13 = `https://pt.memedroid.com/memes/top/day/${random13}`;

  const random14 = Math.floor(Math.random() * 28) + 1;
  const pag14 = `https://pt.memedroid.com/memes/top/week/${random14}`;

  const random15 = Math.floor(Math.random() * 60) + 1;
  const pag15 = `https://pt.memedroid.com/memes/top/month/${random15}`;

  const random16 = Math.floor(Math.random() * 1500) + 1;
  const pag16 = `https://pt.memedroid.com/memes/top/ever/${random16}`;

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
      pag16
  ];

  const random = pag[Math.floor(Math.random() * pag.length)];

  const url = random;

  const dados = {};

  await fetch(url).then(res => res.text()).then(text => {

    const dom = new JSDOM(text);

    let list = (dom.window.document.querySelectorAll('.item-aux-container > a > picture > img[src]'));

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
    .split('images').join('')
    .split('memedroid').join('')
    .split('.com').join('')
    .split('.png').join('')
    .split('.jpg').join('')
    .split('.jpeg').join('')
    .split('.gif').join('')
    .split('.webp').join('')
    .split('uploaded').join('')
    .split('.').join('');

  return ID;

};
