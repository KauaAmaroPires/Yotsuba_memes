module.exports = async ({ req: req, res: res, lista: lista, notFound: notFound }) => {

  const lock = notFound || false;

  const fontes = [
    'memedroid_mm',
    'ifunny_mm'
  ];

  const font = fontes[Math.floor(Math.random() * fontes.length)];

  const link = await require(`../fontes/imagem/${font}`)();

  const filter = await lista.mm.filter(x => split(x.URL) === split(link.URL)).length;

  if (filter === 0) {
    const sub = link.ID;
    lista.mm.push({
      title: link.title,
      URL: link.URL,
      ID: lista.mm.length + 1,
      SUBID: sub,
      type: 'IMG',
      status: 200
    });
  }

  const random = lista.mm[Math.floor(Math.random() * lista.mm.length)];

  random.status = 200;

  if (!lock) {
    res.json(random);
  };

}

const split = (url) => {
   return url.toLowerCase()
     .split('.png').join('')
     .split('.jpg').join('')
     .split('.jpeg').join('')
     .split('.gif').join('')
     .split('.webm').join('');
};
