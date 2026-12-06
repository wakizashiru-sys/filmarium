const headers = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, OPTIONS','Content-Type':'application/json'};
Deno.serve(async req => {
  const reply = (status:number, data:unknown) => Response.json(data,{status,headers});
  if (req.method === 'OPTIONS') return new Response(null,{headers});
  if (req.method !== 'GET') return reply(405,{error:'method'});
  const request = new URL(req.url);
  const route = request.searchParams.get('route') || '';
  if (!/^(?:(?:movie|tv)\/popular|trending\/all\/week|search\/(?:movie|tv|multi)|(?:movie|tv)\/[1-9]\d{0,9}\/videos)$/.test(route)) return reply(400,{error:'route'});
  const url = new URL('https://api.themoviedb.org/3/'+route);
  url.searchParams.set('language',request.searchParams.get('language')==='en-US'?'en-US':'ru-RU');
  url.searchParams.set('include_adult','false');
  for(const key of ['page','year','first_air_date_year']){
    const value=request.searchParams.get(key);
    if(value && /^\d{1,4}$/.test(value)) url.searchParams.set(key,value);
  }
  if(route.startsWith('search/')){
    const query=(request.searchParams.get('query')||'').trim();
    if(!query || query.length>254)return reply(400,{error:'query'});
    url.searchParams.set('query',query);
  }
  const token=Deno.env.get('TMDB_READ_TOKEN');
  if(!token)return reply(503,{error:'unavailable'});
  try {
    const upstream=await fetch(url,{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(9000)});
    if(!upstream.ok){await upstream.body?.cancel();return reply(upstream.status===429?429:502,{error:'upstream'});}
    return new Response(upstream.body,{headers:{...headers,'Cache-Control':'public, max-age=300'}});
  }catch{return reply(503,{error:'unavailable'});}
});
