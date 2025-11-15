module.exports = async ({ req: req, res: res, lista: lista, notFound: notFound }) => {

  if (lista.mm.length <= 0) return res.json({
    status: 500,
    error: 'A API está sem objetos no momento, tente novamente mais tarde.'
  });

  const list = [...lista.vmm, ...lista.mm];
  const shuffle = list.sort((a, b) => 0.5 - Math.random());

  return res.json(shuffle);
  
};
  