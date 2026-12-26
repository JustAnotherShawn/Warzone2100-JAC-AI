// Drive the offline tool just like a player. Confirm each one-field example and capture the actual editor.
const fs=require('node:fs'),path=require('node:path'),url=require('node:url'),assert=require('node:assert/strict')
const {chromium}=require(process.argv[2]||'playwright'), root=path.join(__dirname,'..')
const archive=path.resolve(process.argv[4]||'dist/JAC-Commanders-24.wz')
const out=path.resolve(process.argv[5]||'dist/examples')
const pics=path.join(root,'docs/commanders/images')
const roster=require(path.join(root,'pack/multiplay/skirmish/jac/roster.json'))
const lessons=require(path.join(root,'docs/commanders/lessons.json'))
;(async()=>{
 const browser=await chromium.launch({headless:true,...(process.argv[3]?{executablePath:process.argv[3]}:{})})
 fs.mkdirSync(out,{recursive:true})
 try {
  const context=await browser.newContext({offline:true,viewport:{width:1510,height:1380},acceptDownloads:true})
  const pg=await context.newPage(),errors=[]
  pg.setDefaultTimeout(3500)
  pg.on('pageerror',e=>errors.push(String(e)));pg.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
  for(const d of lessons) {
   const [key,,,field,val,,,,variant]=d,base=key==='random'?'warlord':key
   await pg.goto(url.pathToFileURL(path.join(root,'Commander Workshop.html')).href)
   await pg.setInputFiles('#file',archive)
   await pg.waitForSelector('#editor')
   if(base!=='warlord')await pg.click('button[data-id="'+base+'"]')
   assert.equal(await pg.inputValue('#v-'+field),String(roster[base][field]))
   await pg.fill('#name',variant)
   await pg.fill('#v-'+field,String(val))
   assert.equal(await pg.inputValue('#slug'),variant.toLowerCase())
   assert.equal(await pg.inputValue('#style'),base)
   assert(await pg.locator('#commit').isEnabled(),key)
   await pg.locator('#editor').screenshot({path:path.join(pics,key+'-edit.png'),animations:'disabled'})
   await pg.click('#commit')
   const pending=pg.waitForEvent('download')
   await pg.click('#download')
   const dl=await pending
   await dl.saveAs(path.join(out,key+'.wz'))
   await dl.delete()
   if(key==='warlord')await pg.locator('#desk').screenshot({path:path.join(pics,'workshop.png')})
  }
  assert.deepEqual(errors,[])
  console.log(lessons.length,'workshop lessons captured and versioned copies downloaded offline')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
