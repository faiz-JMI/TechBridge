const fs = require('node:fs')
const {execFileSync} = require('node:child_process')
const {pathToFileURL} = require('node:url')
const path = require('node:path')
const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(),'tb-'))
const file = path.join(dir,'test.html')
function smoke(){
 const check=(ok,name)=>{if(!ok)throw Error(name)}
 const cards=()=>document.querySelectorAll('.card')
 const box=()=>$('#steps input')
 try {
 const theme=$('#themeToggle')
 const initial=document.documentElement.dataset.theme
 check(initial===(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),'system theme')
 for(const mode of ['dark','light','dark']){
  if(document.documentElement.dataset.theme!==mode)theme.click()
  check(theme.getAttribute('aria-pressed')===String(mode==='dark'),'theme button')
  check(getComputedStyle(document.documentElement).colorScheme===(mode==='dark'?'dark':'normal'),'native theme')
 }
 check(localStorage.getItem('techbridge.theme')==='dark','saved dark mode')
 check(document.documentElement.scrollWidth<=innerWidth,'page width '+innerWidth)
 check(document.querySelector('a[download]').href.includes('Lathe'),'csv')
 check(cards().length===4,'paths')
 const answers=()=>document.querySelectorAll('#answers button')
 for (const [index,key] of [1,2,0,1].entries()){
  cards()[index].click()
  answers()[(key+1)%3].click()
  check($('#reflect').hidden,'retry')
  answers()[key].click()
  check(!$('#reflect').hidden,'solution')
  $('#reflect button').click()
  check($('#ratings').textContent.includes(paths[index].title),'reflection')
 }

 check($all('#records details').length===12,'placement')
 const change=(el,val)=>{el.value=val;el.onchange({target:el})}
 for(const branch of ['Mechanical','Civil','Electrical']){
  change(placementBranch,branch)
  change($('#rule'),'+')
  check($('#records').textContent.includes('Info Edge'),'all branches')
  check($('#records').textContent.includes('Sieger')===(branch!=='Civil'),'battery role')
  check($('#records').textContent.includes('Simpliforge')===(branch==='Civil'),'civil role')
  check(!$('#records').textContent.includes('VIKAT'),'ECE is not Electrical')
 }
 change(placementBranch,'Mechanical')
 change($('#rule'),'all')
 $('#payTab').click()
 $('#annual').value='480000'
 $('#annual').dispatchEvent(new Event('input'))
 check($('#monthly').textContent.includes('40,000'),'fixed pay')
 $('#analyseTab').click()
 $('#example').click()
 $('#review').click()
 check($('#report').textContent.includes('₹12,000'),'local review')
 $('#clearJD').click()
 check(!$('#report').textContent,'clear')
 $('#placementTabs button').click()
 cards()[0].click()
 box().click()
 cards()[1].click()
 check(!box().checked,'separate progress')
 cards()[0].click()
 check(box().checked,'restore progress')
 answers()[1].click()
 time.value='1'
 time.onchange()
 check(!$('#reflect').hidden,'time preserves trial')
 check(document.querySelectorAll('#steps input').length===1,'time')
 $('#ask').click()
 check(chat.open,'open chat')
 ask('next')
 check($('#history').lastChild.textContent.includes('completed'),'completed')
 ask('salary')
 check($('#history').lastChild.textContent.includes('no verified'),'salary')
 ask('Am I eligible?')
 check($('#history').lastChild.textContent.includes('unknown'),'eligibility')
 $('#closeChat').click()
 cards()[2].click()
 time.value='5'
 time.onchange()
 check(document.querySelectorAll('#steps input').length===5,'long plan')
 check(JSON.parse(localStorage.getItem('techbridge.v2')).pick===2,'save')

 for(const branch of ['Civil','Electrical','Mechanical']){
  setup()
  $('#branch').value=branch
  $('#goal').value='3'
  $('#setup').requestSubmit()
  check(!$('#dashboard').hidden&&$('#badge').textContent.includes(branch.toUpperCase()),'dashboard')
  check($('#trialProgress').value===(branch==='Mechanical'?4:0),'branch separation')
  $('#tune').value=80;$('#tune').oninput()
  check($('#sandbox output').textContent.includes('0 false'),'threshold')
  for(let i=0;i<4;i++){
    cards()[i].click()
    const tabs=$all('#views button')
    tabs[0].click()
    check($('#careerBody').textContent.includes(projects[branch][i][0]),'project')
    tabs[1].click()
    check($all('.milestone').length===5,'roadmap')
    check(!$('.milestone input').checked,'separate roadmap')
    $('.milestone input').click()
    tabs[2].click()
    check($all('.resource a').length>=3,'resources')
    tabs[3].click()
    for(let k=0;k<4;k++)if(k!==i){
     $('#other').value=k
     $('#other').dispatchEvent(new Event('change'))
     check($('#careerBody').innerText.includes(projects[branch][k][0]),'compare')
    }
    check(document.documentElement.scrollWidth<=innerWidth,'comparison width')
    tabs[1].click()
    check($('.milestone input').checked,'roadmap restored')
    check($('#scenario').textContent.length>0,'simulation')
    answers()[[1,2,0,1][i]].click()
    check(!$('#reflect').hidden,'answer')
  }
  check($('#trialProgress').value===4,'trial progress')
 }

 const snapshot=JSON.stringify(state.done)
 $('#tune').dispatchEvent(new Event('change'))
 $('#annual').dispatchEvent(new Event('change'))
 check(JSON.stringify(state.done)===snapshot,'unrelated controls changed plan')
 $('#views button:nth-child(2)').click()
 $all('.milestone input')[1].click()
 time.value='3';time.onchange()
 $all('.milestone input')[2].click()
 check(JSON.stringify(state.done)===snapshot,'roadmap changed weekly tasks')
 for(const el of $all('#steps input'))if(!el.checked)el.click()
 check(nextStage()===2&&$('#continue').hasAttribute('data-map'),'resume roadmap')
 for(const el of $all('.milestone input'))if(!el.checked)el.click()
 check(nextStage()===3&&$('#continue').hash==='#placement','placement handoff')
 $('.saveDrive').click()
 check($('#savedList button').textContent.includes('Info Edge'),'bookmark')
 $('#savedList button').click()
 check($('#records details').open,'reopen')
 $('.saveDrive').click()
 check(!$('#savedList button'),'remove')
 const progress=JSON.stringify(state)
 theme.click()
 check(document.documentElement.dataset.theme==='light'&&localStorage.getItem('techbridge.theme')==='light','restore light mode')
 check(progress===JSON.stringify(state),'theme switch preserves progress')
 check(document.documentElement.scrollWidth<=innerWidth,'dashboard width')
 document.body.textContent='PASS'
 }catch(e){document.body.textContent='FAIL '+e.message}
}
const testPage=fs.readFileSync(process.argv.includes('--release')?'dist/index.html':'index.html','utf8').replace('</html>','<script>('+smoke+')()</script></html>')
fs.writeFileSync(file,testPage)
let target=file
if(process.argv.includes('--phone')){
 target=path.join(dir,'phone.html')
 fs.writeFileSync(target,'<iframe width="390" height="900" srcdoc="'+testPage.replaceAll('&','&amp;').replaceAll('"','&quot;')+'"></iframe><script>window.onload=()=>document.body.textContent=document.querySelector("iframe").contentDocument.body.textContent.slice(-110)</script>')
}
const result=execFileSync(process.env.BROWSER_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--window-size='+(process.env.WIDTH||1280)+',900','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+dir,'--dump-dom',pathToFileURL(target).href],{encoding:'utf8',timeout:20000,windowsHide:true,stdio:['ignore','pipe','ignore']})
console.log(result.slice(-130))
if(!result.includes('<body>PASS'))process.exitCode=1





