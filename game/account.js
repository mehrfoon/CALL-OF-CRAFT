// Local (on-device) sign up / sign in. Not a server account.
(function(){
  const load=()=>{try{return JSON.parse(localStorage.getItem('cocAccounts')||'{}')}catch(e){return {}}};
  const store=a=>localStorage.setItem('cocAccounts',JSON.stringify(a));
  let user=null;
  async function hash(text){
    if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
    let h=5381;for(const c of text)h=(h*33^c.charCodeAt(0))>>>0;return 'x'+h;
  }
  const baseSave=saveProfile;
  saveProfile=function(){baseSave();if(user){const a=load();if(a[user]){a[user].profile=profile;store(a)}}};
  const enter=$('enterLobby'),name=$('firstPlayerName');
  const pass=document.createElement('input');
  pass.type='password';pass.id='playerPass';pass.className='firstPlayerName';pass.placeholder='رمز عبور (حداقل ۴ نویسه)';
  name.placeholder='نام کاربری';name.after(pass);
  const reg=document.createElement('button');reg.id='registerBtn';reg.textContent='ثبت نام';
  enter.textContent='ورود و شروع';enter.after(reg);
  document.querySelector('.gateNameHint').textContent='حساب فقط روی همین دستگاه ذخیره می‌شود';
  async function go(isNew){
    const n=name.value.trim(),pw=pass.value;
    if(n.length<2||pw.length<4)return alert('نام حداقل ۲ و رمز حداقل ۴ نویسه باشد.');
    const a=load(),key='u:'+n.toLowerCase();
    if(isNew){
      if(a[key])return alert('این نام قبلاً ثبت شده؛ ورود را بزن.');
      const salt=String(Math.random()).slice(2);
      // The first account keeps the progress already saved on this device.
      const base=Object.keys(a).length?JSON.parse(JSON.stringify(profileDefault)):profile;
      base.name=n.slice(0,18);
      a[key]={salt,hash:await hash(salt+pw),profile:base};store(a);
    }else if(!a[key]||a[key].hash!==await hash(a[key].salt+pw))return alert('نام یا رمز اشتباه است. اگر حساب نداری، ثبت نام کن.');
    user=key;profile=a[key].profile;saveProfile();pass.value='';
    requestLandscape();$('entryGate').style.display='none';backLobby();renderProfile();
  }
  enter.onclick=()=>go(false);
  reg.onclick=()=>go(true);
  const out=document.createElement('button');out.className='goldAction';out.textContent='خروج از حساب';
  out.onclick=()=>{saveProfile();user=null;backLobby();$('lobby').style.display='none';$('entryGate').style.display='flex'};
  $('settingsPanel').appendChild(out);
})();
