const {makeServer,origin}=require('./server.cjs')
const assert=require('node:assert/strict')
const test=require('node:test')
test('local API contract, no external requests',async()=>{
 let seen
 const server=makeServer('mock',async(url,opts)=>{
  seen={url,...JSON.parse(opts.body)}
  if(seen.text){
   const answer={summary:'Review',question:'Confirm batch?',branch:[1],batch:[],grades:[],skills:[],pay:[seen.input.includes('wrong')?77:2],location:[]}
   return {ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify(answer)}]}]})}
  }
  if(seen.input[1].content==='fail')return {ok:false}
  return {ok:true,json:async()=>({output:[{type:'reasoning'},{content:[{type:'output_text',text:'Test reply'}]}]})}
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 // Use a disposable port, preserving the Host and Origin expected by the local server.
 const http=require('node:http')
 function send(body,source=origin){
  return new Promise((resolve,reject)=>{
   const req=http.request({hostname:'127.0.0.1',port:server.address().port,path:body.jd?'/api/placement':'/api/chat',method:'POST',headers:{Host:new URL(origin).host,Origin:source,'Content-Type':'application/json'}},res=>{
    let text='';res.on('data',c=>text+=c);res.on('end',()=>resolve([res.statusCode,JSON.parse(text)]))
   })
   req.on('error',reject);req.end(JSON.stringify(body))
  })
 }
 try{
  const data={context:'Civil, semester 3',messages:[{role:'user',content:'What is a false alarm?'}]}
  assert.deepEqual(await send(data),[200,{answer:'Test reply'}])
  assert.equal(seen.store,false)
  assert.equal(seen.url,'https://api.openai.com/v1/responses')
  assert.ok(seen.input[0].content.includes('Civil'))
  assert.equal((await send(data,'https://example.org'))[0],403)
  assert.equal((await send({}))[0],400)
  data.messages[0].content='fail'
  assert.equal((await send(data))[0],502)

  const jd='Civil only\nCTC 4 LPA'
  for(const branch of ['Civil','Mechanical','Electrical']){
   const [status,body]=await send({jd,branch})
   assert.equal(status,200)
   assert.deepEqual(body.evidence,[['Civil only'],[],[],[],['CTC 4 LPA'],[]])
   assert.equal(seen.text.format.strict,true)
  }
  assert.equal((await send({jd:'wrong',branch:'Civil'}))[0],502)
  assert.equal((await send({jd,branch:'X'}))[0],400)
 }finally{server.close()}
})
