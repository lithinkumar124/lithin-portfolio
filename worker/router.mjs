const projects=new Set(['contextlens','signalsense','clusterlab','evalstudio','roadwatch','accesslens','fitmirror','relayops']);
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export async function route(request,env){
 const url=new URL(request.url),path=url.pathname;
 if(path==='/resources/road-model.onnx'){
  if(!['GET','HEAD'].includes(request.method))return json({error:'Method not allowed'},405);
  const upstream=await fetch('https://github.com/Tamer1020/road-damage-detection/releases/download/v0.1.0/road_damage_640.onnx',{cf:{cacheEverything:true,cacheTtl:86400}});
  if(!upstream.ok)return json({error:'The upstream model is temporarily unavailable'},502);
  return new Response(request.method==='HEAD'?null:upstream.body,{headers:{'Content-Type':'application/octet-stream','Cache-Control':'public,max-age=86400','X-Content-Type-Options':'nosniff'}});
 }
 if(path==='/api/health')return json({status:'ok',database:env.DB?'connected':'unavailable'});
 if(!path.startsWith('/api/'))return null;
 const match=path.match(/^\/api\/projects\/([^/]+)\/experiments(?:\/([a-f0-9-]{36}))?$/);
 if(!match||!projects.has(match[1]))return json({error:'Endpoint not found'},404);
 const key=request.headers.get('X-Workspace-Key')||'';
 if(!/^[a-f0-9-]{36}$/.test(key))return json({error:'A browser workspace key is required'},401);
 if(!env.DB)return json({error:'Database unavailable'},503);
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));const owner=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join(''),project=match[1],id=match[2];
 try{
  if(request.method==='GET'&&!id){const result=await env.DB.prepare('SELECT id,name,created_at FROM experiments WHERE owner=? AND project=? ORDER BY created_at DESC LIMIT 25').bind(owner,project).all();return json({experiments:result.results});}
  if(request.method==='GET'&&id){const row=await env.DB.prepare('SELECT id,name,payload,created_at FROM experiments WHERE id=? AND owner=? AND project=?').bind(id,owner,project).first();return row?json({...row,payload:JSON.parse(row.payload)}):json({error:'Experiment not found'},404);}
  if(request.method==='POST'&&!id){
   const origin=request.headers.get('Origin');if(origin&&origin!==url.origin)return json({error:'Cross-origin writes are not allowed'},403);
   if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Use application/json'},415);
   const reader=request.body?.getReader();if(!reader)return json({error:'Missing request body'},400);const chunks=[];let size=0;
   while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>524288){await reader.cancel();return json({error:'Experiment exceeds 512 KB'},413);}chunks.push(value);}
   const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
   let body;try{body=JSON.parse(new TextDecoder().decode(bytes));}catch{return json({error:'Invalid JSON'},400);}
   if(typeof body.name!=='string'||!body.name.trim()||body.name.length>120||!body.payload||typeof body.payload!=='object'||Array.isArray(body.payload))return json({error:'Provide a name and experiment payload'},400);
   const count=await env.DB.prepare('SELECT count(*) AS total FROM experiments WHERE owner=? AND project=?').bind(owner,project).first();if(count.total>=25)return json({error:'This workspace has reached its limit of 25 saved experiments for this project'},409);
   const row={id:crypto.randomUUID(),name:body.name.trim(),created_at:new Date().toISOString()};await env.DB.prepare('INSERT INTO experiments(id,owner,project,name,payload,created_at) VALUES(?,?,?,?,?,?)').bind(row.id,owner,project,row.name,JSON.stringify(body.payload),row.created_at).run();return json(row,201);
  }
  return json({error:'Method not allowed'},405);
 }catch{return json({error:'Could not access saved experiments. Please try again.'},500);}
}
