import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { readdir, readFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const base = 'http://127.0.0.1:4321/poortvliet/';
async function routes(dir='dist', rel=''){
 const result=[];
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,entry.name), r=rel+entry.name;
  if(entry.isDirectory()) result.push(...await routes(path,r+'/'));
  else if(entry.name==='index.html') result.push(rel);
  else if(entry.name==='404.html') result.push(r);
 }
 return result;
}
async function verifyMail(page, subject, expected) {
 const submit = page.getByRole('button',{name:'Open ingevulde e-mail'});
 await submit.click();
 assert(await page.locator('[data-mail-retry]').isHidden());
 await page.getByLabel('Naam',{exact:true}).fill('Test & Controle');
 await page.getByLabel('E-mailadres',{exact:true}).fill('voorbeeld@example.org');
 // Inspect the mail draft without invoking a mail client or sending a request.
 await page.locator('[data-mail-retry]').evaluate(link=>link.addEventListener('click',event=>event.preventDefault()));
 await submit.click();
 const mail = new URL(await page.locator('[data-mail-retry]').getAttribute('href'));
 assert.equal(mail.protocol,'mailto:');
 assert.equal(mail.pathname,'info@jpoortvliet.nl');
 assert.equal(mail.searchParams.get('subject'),subject);
 for(const text of [...expected,'Test & Controle','voorbeeld@example.org']) assert(mail.searchParams.get('body').includes(text));
}

const engine = process.env.TEST_BROWSER === 'webkit' ? webkit : chromium;
const browser = await engine.launch();
try{
 const all=await routes();
 await mkdir('test-results',{recursive:true});
 assert(all.length>=31,'Expected at least 31 HTML routes');
 for(const width of [320,390,430,768,1024,1440,1920]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  await context.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:4321/')?route.continue():route.abort());
  const page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  for(const path of all){
   const response=await page.goto(base+path,{waitUntil:'domcontentloaded'});
   assert(response?.ok(), 'HTTP error '+path);
   assert.equal(await page.locator('h1').count(),1,path+' h1');
   assert(await page.locator('main').isVisible(),path+' main');
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
   if(overflow){const offenders=await page.evaluate(()=>[...document.querySelectorAll('body *')].map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'',right:Math.round(e.getBoundingClientRect().right)})).filter(e=>e.right>innerWidth+2).slice(0,12));console.error('Overflow details:',offenders);await page.screenshot({path:'test-results/overflow-'+width+'.png',fullPage:true});}
   assert(!overflow,'Horizontal overflow '+width+' '+path);
  }
  await page.goto(base);
  assert.equal(await page.locator('.expertise-block').count(),4,'Expected four editorial service groups');
  assert.equal(await page.locator('.service-num').count(),0,'No numbered service cards on homepage');
  await page.screenshot({path:'test-results/home-'+width+'.png',fullPage:true});
  if(width<=800){
   const menu=page.getByRole('button',{name:'Menu'});
   await menu.click();assert.equal(await menu.getAttribute('aria-expanded'),'true');
   await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');
  }
  await page.locator('.index-drawing summary').click();
  const glass = page.locator('.plate a[aria-label="Glasbewassing"]');
  await glass.locator('.plate-zone').click();
  await page.waitForURL(base+'diensten/glasbewassing/');
  await page.goto(base+'diensten/');
  await page.locator('#service-query').fill('datacenter');
  assert(await page.locator('[data-catalog-item]:visible').count()>0);
  await page.locator('#service-query').fill('zzzzonbekend');
  assert(await page.locator('[data-finder-empty]').isVisible());
  await page.locator('[data-reset]').click();
  assert.equal(await page.locator('[data-catalog-item]:visible').count(),17);
  await page.goto(base+'faq/');
  await page.locator('#faq-query').fill('zzzzonbekend');
  assert(await page.locator('[data-empty]').isVisible());
  await page.locator('#faq-query').fill('prijs');
  assert(await page.locator('[data-question]:visible').count()>0);
  await page.goto(base+'historie/');
  await page.locator('[data-era]').last().click();
  assert.equal(await page.locator('[data-history-panel]:visible').count(),1);
  assert.equal(await page.locator('[data-era]').last().getAttribute('aria-pressed'),'true');
  await page.goto(base+'offerte/?dienst=cleanrooms');
  assert(await page.locator('input[data-slug="cleanrooms"]').isChecked(),'Service selection preserved from detail page');
  await page.goto(base+'offerte/');
  const next=page.locator('[data-next]');
  await next.click();assert(await page.locator('[data-step]').first().isVisible());
  await page.locator('select[name="Locatietype"]').selectOption('Kantoor');
  await next.click();
  await next.click();assert((await page.locator('[data-message]').textContent()).includes('dienst'));
  await page.locator('input[name="Dienst"]').first().check();
  await next.click();await next.click();
  assert((await page.locator('[data-result]').textContent()).includes('Kantoor'));
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-download]').click()]);
  assert.equal(download.suggestedFilename(),'poortvliet-aanvraag.txt');
  const file=await download.path();assert((await readFile(file,'utf8')).includes('Kantoor'));
  await verifyMail(page,'Offerteaanvraag',['Kantoor','Dienst','Start','Frequentie']);
  await page.goto(base+'pre-scan/');
  await page.locator('select[name="Locatietype"]').selectOption('Kantoor');
  await next.click();await next.click();await page.locator('input[name="Signaal"]').first().check();await next.click();
  assert((await page.locator('[data-result]').textContent()).includes('Onduidelijke werkinstructies'));
  assert((await page.locator('[data-result]').textContent()).includes('6/35'));
  await verifyMail(page,'Vervolgafspraak na pre-scan',['Kantoor','6/35','Laag risico','Onduidelijke werkinstructies','Verbeterpunten']);
  assert.deepEqual(errors,[],'Browser errors at '+width);
  await context.close();
  console.log('PASS: '+width+'px — '+all.length+' routes and interaction checks');
 }
 // Verify native cross-document navigation with animations enabled.
 const motion=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'no-preference'});
 await motion.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:4321/')?route.continue():route.abort());
 await motion.addInitScript(()=>{window.addEventListener('pagereveal',event=>{document.documentElement.dataset.transitionSeen=String(Boolean(event.viewTransition));});});
 const moving=await motion.newPage();
 await moving.goto(base);
 await moving.locator('.section-rule a').first().click();
 await moving.waitForURL(base+'diensten/');
 await moving.locator('#service-query').waitFor({state:'visible'});
 if(await moving.evaluate(()=>'onpagereveal' in window)){
   await moving.waitForFunction(()=>document.documentElement.dataset.transitionSeen==='true',{},{timeout:10000});
 }
 await moving.goBack();await moving.waitForURL(base);
 assert.equal(await moving.locator('.expertise-block').count(),4,'Back navigation restores homepage');
 await motion.close();
 console.log('PASS: native page navigation and transition activation');
 const noJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:900}});
 await noJs.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:4321/')?route.continue():route.abort());
 const page=await noJs.newPage();
 await page.goto(base+'diensten/');assert.equal(await page.locator('[data-catalog-item]:visible').count(),17);
 await page.goto(base+'offerte/');assert(await page.locator('noscript a').isVisible());
 await noJs.close();
 console.log('PASS: no-JS fallbacks. External images and forms intentionally not tested.');
}finally{await browser.close();}
