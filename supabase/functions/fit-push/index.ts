// Deploy via Supabase CLI. Never put API secrets in public/.
Deno.serve(async (req) => {
  const origin = Deno.env.get('FIT_SITE_ORIGIN') || '';
  const cors = {'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'};
  const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}});
  if(req.headers.get('Origin')!==origin||!origin) return reply({message:'Origem não autorizada'},403);
  if(req.method==='OPTIONS')return new Response(null,{headers:cors});
  if(req.method!=='POST')return reply({message:'Método inválido'},405);
  const auth=req.headers.get('Authorization')||'';
  if(!auth.startsWith('Bearer '))return reply({message:'Login obrigatório'},401);
  try{
    const supa=Deno.env.get('SUPABASE_URL'),anon=Deno.env.get('SUPABASE_ANON_KEY');
    const check=await fetch(`${supa}/rest/v1/rpc/fit_is_admin`,{method:'POST',headers:{Authorization:auth,apikey:anon||'','Content-Type':'application/json'},body:'{}'});
    if(!check.ok||await check.json()!==true)return reply({message:'Acesso negado'},403);
    const {title,body,when}=await req.json();
    if(typeof title!=='string'||!title.trim()||title.length>80||typeof body!=='string'||!body.trim()||body.length>240)return reply({message:'Mensagem inválida'},400);
    const app=Deno.env.get('FIT_ONESIGNAL_APP_ID'),key=Deno.env.get('FIT_ONESIGNAL_API_KEY');
    if(!app||!key)return reply({message:'Configure OneSignal no servidor'},503);
    if(when!==null&&when!==undefined&&(!Number.isFinite(Date.parse(when))||Date.parse(when)<=Date.now()))return reply({message:'Horário inválido'},400);
    const payload={app_id:app,target_channel:'push',included_segments:['Subscribed Users'],headings:{en:title,pt:title},contents:{en:body,pt:body},url:origin+'/',...(when?{send_after:when}:{})};
    const r=await fetch('https://api.onesignal.com/notifications',{method:'POST',headers:{Authorization:`Key ${key}`,'Content-Type':'application/json'},body:JSON.stringify(payload)});
    const data=await r.json();if(!r.ok||!data.id)return reply({message:'OneSignal não aceitou o envio; confira configuração e inscritos.'},502);
    return reply({id:data.id});
  }catch{return reply({message:'Erro ao processar solicitação'},500)}
});
