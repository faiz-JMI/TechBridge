const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const dir=path.resolve('dist')
fs.mkdirSync(dir,{recursive:true})
assert.deepEqual(fs.readdirSync(dir).filter(x=>!['index.html','_headers'].includes(x)),[],'Use an empty dist folder')
const html=fs.readFileSync('index.html','utf8')
 .replace("const localAPI=location.origin==='http://127.0.0.1:3210'","const localAPI=false")
 .replace('Local scan available. Live AI requires Launch.cmd and a configured API key.','Local keyword scan. Text stays in this tab.')
 .replace('<meta charset="utf-8">',`<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'">`)
assert(html.includes('const localAPI=false'))
assert(!/sk-[a-zA-Z0-9_-]{25,}|OPENAI_API_KEY|127\.0\.0\.1|Launch\.cmd/.test(html))
for(const [,body] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new Function(body)
const ids=new Set(Array.from(html.matchAll(/\bid="([\w-]+)"/g),m=>m[1]))
for(const [,id] of html.matchAll(/href="#([\w-]+)"/g))assert(ids.has(id),'Missing target '+id)
fs.writeFileSync('dist/index.html',html)
fs.writeFileSync('dist/_headers',`/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Cache-Control: no-cache
`)
console.log('Static build ready in dist/')
