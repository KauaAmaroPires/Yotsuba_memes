module.exports = async ({ req: req, res: res, lista: lista, notFound: notFound }) => {

  const lock = notFound || false;

  const fontes = [
    'memedroid_vmm',
    'ifunny_vmm'
  ];

  const font = fontes[Math.floor(Math.random() * fontes.length)];

  const link = await require(`../fontes/video/${font}`)();

  const filter = await lista.vmm.filter(x => split(x.URL) === split(link.URL)).length;

  if (filter === 0) {
    const sub = link.ID;
    lista.vmm.push({
      URL: link.URL,
      ID: lista.vmm.length + 1,
      SUBID: sub,
      type: 'VID',
      status: 200
    });
  }

  const random = lista.vmm[Math.floor(Math.random() * lista.vmm.length)];

  random.status = 200;

  if (!lock) {
    res.json(random);
  };

}

const split = (url) => {
   return url.toLowerCase()
     .split('.mp4').join('')
     .split('.webm').join('');
};
