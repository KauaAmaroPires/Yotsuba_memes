const max = 2000;

module.exports = (lista) => {

  if (lista.vmm.length > max) {

    const dif = lista.vmm.length - max;

    const array = [];

    for (let i = 0; i < lista.vmm.length; i++) {
      if (i >= dif) {

        const obj = lista.vmm[i];

        obj.ID = i - dif + 1;

        array.push(obj);

      };
    };

    lista.vmm = array;

  };

  if (lista.mm.length > max) {

    const dif = lista.mm.length - max;

    const array = [];

    for (let i = 0; i < lista.mm.length; i++) {
      if (i >= dif) {

        const obj = lista.mm[i];

        obj.ID = i - dif + 1;

        array.push(obj);

      };
    };

    lista.mm = array;

  };

  require('./fontes/video/twitter_vmm')(lista);

  console.log(`=================================================================\nVideomeme => ${lista.vmm.length}\nMeme => ${lista.mm.length}\n=================================================================`);

};
