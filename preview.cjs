const fs=require('node:fs'), {execFileSync}=require('node:child_process'),path=require('node:path')
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe'
for (const w of [1360,390,1280,1320,1340]){
const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'tb-view-'))
let url=require('node:url').pathToFileURL(path.resolve('index.html')).href
if(w===1280){
 const sample=path.join(dir,'example.html')
 const html=fs.readFileSync('index.html','utf8').replace('</html>', '<script>state.ready=true;state.firstName="Asha";state.branch="Civil";state.pick=3;state.solved={"Civil-1":true};render()</script></html>')
 fs.writeFileSync(sample,html)
 url=require('node:url').pathToFileURL(sample).href
}
if(w===1320){
 const sample=path.join(dir,'explorer.html')
 const html=fs.readFileSync('index.html','utf8').replace('</html>', '<script>state.branch="Electrical";state.pick=3;render();document.querySelector("header").hidden=true</script></html>')
 fs.writeFileSync(sample,html)
 url=require('node:url').pathToFileURL(sample).href
}
if(w===1340){
 const sample=path.join(dir,'placement.html')
 const html=fs.readFileSync('index.html','utf8').replace('</html>', '<script>document.querySelector("header").hidden=true;document.querySelectorAll("main > :not(#placement)").forEach(el=>el.hidden=true);document.querySelector("#records details").open=true</script></html>')
 fs.writeFileSync(sample,html)
 url=require('node:url').pathToFileURL(sample).href
}
if(w===390){
 const wrapper=path.join(dir,'frame.html')
 fs.writeFileSync(wrapper,'<style>body{margin:0}iframe{border:0}</style><iframe width="390" height="980" src="'+url+'"></iframe>')
 url=require('node:url').pathToFileURL(wrapper).href
}
execFileSync(chrome,['--headless','--disable-gpu','--hide-scrollbars','--disable-background-networking','--no-first-run','--user-data-dir='+dir,'--window-size='+w+',980','--screenshot='+path.resolve('preview-'+w+'.png'),url],{windowsHide:true,timeout:20000,stdio:'ignore'})
}

