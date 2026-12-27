export async function products(){
 const res=await fetch('https://7-11howhowfun.netlify.app/',{signal:AbortSignal.timeout(25000),redirect:'error'})
 if(!res.ok)throw Error('來源網站無法連線')
 const html=await res.text()
 const match=html.match(/const\s+productDatabase\s*=\s*(\[.*?\])\s*\.map\s*\(/s)
 if(!match)throw Error('來源格式已變更')
 const rows=JSON.parse(match[1])
 if(!rows.length||!rows.every(r=>Array.isArray(r)&&r.length>=3&&r.slice(0,3).every(v=>typeof v==='string'&&v.trim())))throw Error('資料不完整')
 return rows.map(([id,name,pma])=>[id,name,pma])
}
export default async function(){
 try{return Response.json(await products(),{headers:{'Cache-Control':'no-store'}})}
 catch{return new Response('載入失敗',{status:502})}
}
export const config={path:'/api/products'}
