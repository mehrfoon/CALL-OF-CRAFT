(function(){
  const api={socket:null,id:null,team:0,hostAddress:null,connected:false,onPacket:null,onStatus:null};
  function status(text){if(api.onStatus)api.onStatus(text);}
  function connect(address){
    return new Promise((resolve,reject)=>{
      try{
        const clean=String(address||'').trim().replace(/^ws:\/\//,'').replace(/\/$/,'');
        if(!clean)throw new Error('آدرس میزبان را وارد کن');
        if(api.socket){try{api.socket.close()}catch(e){}}
        const ws=new WebSocket('ws://'+(clean.includes(':')?clean:clean+':8765'));
        api.socket=ws;let settled=false;
        ws.onopen=()=>{api.connected=true;api.hostAddress=clean;status('دریافت شناسه اتاق...')};
        ws.onmessage=e=>{
          let packet;try{packet=JSON.parse(e.data)}catch(err){return}
          if(packet.type==='welcome'){api.id=packet.id;api.team=Number(packet.team)||0;status('به اتاق متصل شدی');if(!settled){settled=true;resolve(true)}return}
          if(packet.type==='relay'&&packet.from!==api.id&&api.onPacket)api.onPacket(packet.from,packet.data);
          if(packet.type==='peer-count')status('بازیکنان متصل: '+packet.count+'/۸');
          if(packet.type==='peer-left'&&api.onPacket)api.onPacket(packet.id,{type:'left'});
        };
        ws.onerror=()=>{status('اتصال برقرار نشد؛ هات‌اسپات و IP را بررسی کن');if(!settled){settled=true;reject(new Error('اتصال LAN ناموفق بود'))}};
        ws.onclose=()=>{api.connected=false;status('ارتباط قطع شد')};
      }catch(e){reject(e)}
    });
  }
  api.host=async function(){
    if(!window.AndroidLan||!window.AndroidLan.startHost)throw new Error('میزبان LAN فقط در نسخه APK فعال است');
    const address=window.AndroidLan.startHost();
    if(!address||address.startsWith('ERROR:'))throw new Error(address||'سرور محلی اجرا نشد');
    await connect(address);
    return address;
  };
  api.join=connect;
  api.send=function(data){if(api.socket&&api.socket.readyState===WebSocket.OPEN)api.socket.send(JSON.stringify(data))};
  api.close=function(){if(api.socket){api.socket.close();api.socket=null}api.connected=false};
  api.getId=function(){return api.id};
  api.getTeam=function(){return api.team};
  api.isConnected=function(){return api.connected};
  window.COC_LAN=api;
})();