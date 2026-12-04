function base64(bytes){let s='';for(const b of bytes)s+=String.fromCharCode(b);return btoa(s)}
const editorAccessSetup='https://github.com/settings/personal-access-tokens/new?name=CK-12+guide+editor&target_name=zehralokhandwala-ck12&contents=write';
async function guideRequest(url,options){
  let response;
  try{response=await fetch(url,options);}catch{throw Error('Cannot reach GitHub. Check your internet connection or browser blocking, then try again. Your edit is still in the form.');}
  if(response.ok)return response;
  let detail={};try{detail=await response.json();}catch{}
  const code=response.status;
  if(code===401)throw Error('GitHub rejected this token (401). Use a personal access token, not your GitHub password. The token may be expired, revoked or copied incompletely. Open Editor access setup to create a replacement.');
  if(code===429 || (code===403 && (response.headers.get('x-ratelimit-remaining')==='0' || /rate limit/i.test(detail.message||''))))throw Error('GitHub request limit reached ('+code+'). Wait before trying again. Your edit is still in the form.');
  if(code===403)throw Error('GitHub denied access (403). The token needs Contents: Read and write for ck12-design-guide, and your GitHub account must have permission to edit this repository. Check whether the token requires organization approval or SSO authorization.');
  if(code===404)throw Error('GitHub could not access the guide with this token (404). Check that the token targets zehralokhandwala-ck12 and includes ck12-design-guide.');
  if(code===409)throw Error('A teammate saved first (409). Keep a copy of your edits, reload the guide and try again.');
  if(code===422)throw Error('GitHub could not accept this save (422). Repository rules or the file update may require attention. Your edit is still in the form.');
  throw Error('GitHub request failed ('+code+'). Try again later. Your edit is still in the form.');
}
function addEditorAccessCheck(container,token){
  const instructions=document.createElement('p');instructions.textContent='Use a GitHub personal access token for zehralokhandwala-ck12 / ck12-design-guide with Contents: Read and write. A GitHub password does not work here. Tokens are not saved in drafts.';
  const setup=document.createElement('a');setup.href=editorAccessSetup;setup.target='_blank';setup.rel='noopener';setup.textContent='Create or replace editor token';
  const check=document.createElement('button');check.type='button';check.textContent='Check access';
  const message=document.createElement('p');message.setAttribute('role','status');
  check.onclick=async()=>{if(!token.value.trim()){message.textContent='Enter your personal access token first.';return;}check.disabled=true;message.textContent='Checking GitHub access…';try{await guideRequest('https://api.github.com/repos/'+SpecChanges.repository+'/contents/contribute/published.js?ref=main',{headers:{Authorization:'Bearer '+token.value.trim(),Accept:'application/vnd.github+json'},cache:'no-store'});message.textContent='The token can read this guide. Saving also requires Contents: Read and write and repository edit permission.';}catch(error){message.textContent=error.message;}finally{check.disabled=false;}};
  container.append(instructions,setup,document.createTextNode(' '),check,message);
}
async function saveGuideChange(key,r,title){
  const endpoint='https://api.github.com/repos/'+SpecChanges.repository+'/contents/contribute/published.js';
    const headers={Authorization:'Bearer '+key,Accept:'application/vnd.github+json'};
    const response=await guideRequest(endpoint+'?ref=main',{headers,cache:'no-store'});
    const current=await response.json();
    let encoded=current.content;
    if(!encoded){
      const blob=await guideRequest('https://api.github.com/repos/'+SpecChanges.repository+'/git/blobs/'+current.sha,{headers,cache:'no-store'});
      encoded=(await blob.json()).content;
    }
    const source=new TextDecoder().decode(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)));
    const prefix='const REVIEWED_CHANGES = ';
    if(!source?.startsWith(prefix))throw Error('Reload the guide and try again.');
    const records=JSON.parse(source.trim().slice(prefix.length,-1));
    if(JSON.stringify(records)!==JSON.stringify(REVIEWED_CHANGES))throw Error('A teammate saved a change. Wait for the guide to update, then reload before editing.');
    
    const body={message:'Update guide: '+title,branch:'main',sha:current.sha,content:base64(new TextEncoder().encode(prefix+JSON.stringify([...records,r],null,2)+';\n'))};
    const saved=await guideRequest(endpoint,{method:'PUT',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(body)});
}
