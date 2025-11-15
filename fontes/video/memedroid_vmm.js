const fetch = require('isomorphic-fetch');
const { JSDOM } = require('jsdom');

module.exports = async () => {

  let dados = await giro();

  for (; dados.listLength <= 0;) {
    dados = await giro();
  };

  let url = dados.list[dados.index].src;

  //console.log(dados.url);

  const sub = await generate(url);

  return {
    URL: url,
    ID: sub
  };

};

const giro = async () => {

  const randomMeme = Math.floor(Math.random() * 3) + 1;
  const meme = `https://pt.memedroid.com/user/view/KALZIN416?page=${randomMeme}`;

  const pag1 = `https://pt.memedroid.com/memes/latest`;

	const random2 = Math.floor(Math.random() * 4) + 1;
	const pag2 = `https://pt.memedroid.com/memes/top/day/${random2}`;

	const random3 = Math.floor(Math.random() * 28) + 1;
	const pag3 = `https://pt.memedroid.com/memes/top/week/${random3}`;

	const random4 = Math.floor(Math.random() * 60) + 1;
	const pag4 = `https://pt.memedroid.com/memes/top/month/${random4}`;

	const random5 = Math.floor(Math.random() * 1500) + 1;
	const pag5 = `https://pt.memedroid.com/memes/top/ever/${random5}`;

	const pag = [
    meme,
		pag1,
		pag2,
		pag3,
		pag4,
		pag5
	];

	const random = pag[Math.floor(Math.random() * pag.length)];

	const url = random;

  const dados = {};

  await fetch(url).then(res => res.text()).then(text => {

		const dom = new JSDOM(text);

		let list = (dom.window.document.querySelectorAll('.item-aux-container > .video-container > video > source', {
			contentType: "video/mp4"
		}));

		let index = Math.floor((Math.random() * list.length));

    dados.url = random;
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
    .split('rvideos').join('')
    .split('videos').join('')
    .split('memedroid').join('')
    .split('.com').join('')
    .split('.webm').join('')
    .split('.mp4').join('')
    .split('uploaded').join('')
    .split('.').join('');

  return ID;
  
};
