const express = require('express');
const cors = require('cors');
const app = express();
const { token } = require('./util/token.json');

app.use(cors());

app.use((req, res, next) => {
  var headers = {
    authorization: req.headers.authorization || 'TOKEN_NOT_FOUND'
  };
  if (!token.includes(headers.authorization)) {
    return res.json({
      status: 401,
      error: 'Solicitação não autorizada.'
    });
  }
  next();
});

const lista = {
  vmm: [],
  mm: []
};

app.get(['/meme', '/mm'], (req, res) => {
  require('./functions/imagem')({ req: req, res: res, lista: lista, notFound: false });
});

app.get(['/searchmm/:id', '/searchmeme/:id', '/smm/:id'], (req, res) => {
  require('./functions/searchmm')({ req: req, res: res, lista: lista, notFound: false });
});

app.get(['/videomeme', '/vmm'], (req, res) => {
  require('./functions/videos')({ req: req, res: res, lista: lista, notFound: false });
});

app.get(['/searchvmm/:id', '/searchvideomeme/:id', '/svmm/:id'], (req, res) => {
  require('./functions/searchvmm')({ req: req, res: res, lista: lista, notFound: false });
});

app.get(['/memelist', '/list'], (req, res) => {
  require('./functions/list')({ req: req, res: res, lista: lista, notFound: false });
});

app.use((req, res) => {
  return res.json({
    status: 404,
    error: 'Função inexistente.'
  });
});

const PORT = 3000;

app.listen(process.env.PORT || 3000, async () => {
  console.log('servidor on');
  setInterval(() => require('./util/temp_meme')(lista), 8.64e+7);
  setInterval(() => {
    require('./functions/videos')({ lista: lista, notFound: true });
    require('./functions/imagem')({ lista: lista, notFound: true });
  }, 20000);
  require('./fontes/video/twitter_vmm')(lista);
});

process.on("multipleResolves", (type, promise, reason) => {
  //console.log(`Vários erros identificados:\n\n` + type, promise, reason);
});

process.on("unhandRejection", (reason, promise) => {
  //console.log(`Erros identificado:\n\n` + reason, promise);
});

process.on("uncaughtException", (error, origin) => {
  console.log(`Erros identificado:\n\n` + error, origin);
});

process.on("uncaughtExceptionMonitor", (error, origin) => {
  console.log(`Erros identificado:\n\n` + error, origin);
});
