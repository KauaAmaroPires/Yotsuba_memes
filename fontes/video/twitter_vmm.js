const puppeteer = require('puppeteer');
//const memes = [];
let requests = 0;

async function autoScroll(page) {
    await page.evaluate(async () => {
      await new Promise((resolve, reject) => {
        let totalHeight = 0;
        const distance = 100;
        const timer = setInterval(() => {
          var scrollHeight = document.body.scrollHeight;
          window.scrollBy(0, distance);
          totalHeight += distance;
          if (totalHeight >= scrollHeight) {
            clearInterval(timer);
            resolve();
          }
        }, 5000);
      });
    }).catch(e => {});
}

module.exports = async (lista) => {

    let lock = false;

    const browser = await puppeteer.launch({
        headless: true,
        //headless: 'chrome',
        //slowMo: 350,
        //waitForInitialPage: true,
        args: ['--disable-notifications', '--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    await page.setViewport({
        width: 1366,
        height: 768,
    });

    const event = page.on("response", async (response) => {
        const url = response.url();
        if (response.request().resourceType() === "media" && !url.includes('1495787159894302720')) {
            const sub = await generate(url);
            const filter = await lista.vmm.filter(x => x.SUBID === sub).length;
            if (sub && filter === 0) {
                requests += 1;
                //memes.push(url);
                //console.log(lista);
                lista.vmm.push({
                    URL: url,
                    ID: lista.vmm.length + 1,
                    SUBID: sub,
                    type: 'VID',
                    status: 200
                });
                if (requests >= 1000) await EventStop();
            };
        };
    });

    page.on('error', () => {});

    async function EventStop() {
        lock = true;
        page.removeAllListeners(event);
        //console.log(memes);
        browser.disconnect();
        await browser.close();
    };

    await page.goto('https://twitter.com/woodszin7', { 
        timeout: 0,
        waitUntil: 'networkidle0'
    }).catch(e => {
        if (!e.message.includes('has disconnected!')) console.log(e);
    });

    await autoScroll(page);
    browser.disconnect();
    await browser.close();
    //if (!lock) console.log(memes);

};

const generate = async (link) => {

    const ID = link ? link.toLowerCase()
        .split('https://').join('')
        .split('.webm').join('')
        .split('.mp4').join('')
        .split('/')[2] : false;

    return ID;
    
};