module.exports = async ({ req: req, res: res, lista: lista, notFound: notFound }) => {

  if (lista.vmm.length <= 0) return res.json({
    status: 500,
    error: 'A API está sem objetos no momento, tente novamente mais tarde.'
  });

  let ID = req.params.id || 0;

  ID = Number(ID);

  if (isNaN(ID)) ID = 0;

  ID = Math.floor(ID);

  if (ID <= 0 || ID > lista.vmm.length) return res.json({
    status: 400,
    error: 'ID informado não e válido.',
    objetos: lista.vmm.length
  });

  return res.json(lista.vmm[ID - 1]);

};
