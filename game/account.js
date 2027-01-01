// First launch asks only for a player name. No account, password, sign-in or sign-out.
(function(){
  const saved=(()=>{try{return JSON.parse(localStorage.getItem('cocProfile')||'null')}catch(e){return null}})();
  const gate=$('entryGate'),lobby=$('lobby'),name=$('firstPlayerName'),enter=$('enterLobby');
  const hasName=!!(saved&&typeof saved.name==='string'&&saved.name.trim().length>=2&&saved.name!=='OPERATOR');
  if(hasName){
    profile.name=saved.name;
    gate.style.display='none';
    lobby.style.display='block';
    renderProfile();
  }else{
    gate.style.display='flex';
    lobby.style.display='none';
    name.placeholder='نام بازیکن را وارد کن';
    const hint=document.querySelector('.gateNameHint');
    if(hint)hint.textContent='فقط بار اول نامت را وارد کن؛ دفعات بعد مستقیم وارد بازی می‌شوی.';
  }
  enter.onclick=()=>{
    const n=name.value.trim();
    if(n.length<2){name.focus();alert('نام بازیکن حداقل ۲ حرف باشد.');return}
    profile.name=n.slice(0,18);
    saveProfile();
    requestLandscape();
    gate.style.display='none';
    lobby.style.display='block';
    if(typeof lobbyOperator!=='undefined'&&lobbyOperator)lobbyOperator.visible=true;
    renderProfile();
  };
})();