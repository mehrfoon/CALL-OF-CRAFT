import re, subprocess, pathlib, tempfile

p = pathlib.Path('game/index.html')
s = p.read_text(encoding='utf-8')

def r(old, new, count=1):
    global s
    found = s.count(old)
    assert found == count, f'{old!r}: expected {count}, found {found}'
    s = s.replace(old, new)

if 'fix.css' not in s:
    r('user-scalable=no">', 'user-scalable=no,viewport-fit=cover">')
    r('</style>', '</style>\n<link rel="stylesheet" href="./fix.css">')
    r('<div id="menu" class="menuRoot">', '<div id="menu" class="menuRoot"><div id="msg" role="status"></div>')
    r('src="/CALL-OF-CRAFT/game/', 'src="./', 3)
    r("if(start)start.addEventListener", "if(false)start.addEventListener")
    r("if(a)a.addEventListener('click',function(e){e.preventDefault();window.__mapFallback(0);});", '')
    # crash: knifeGroup assigned before its let declaration
    r('knifeGroup=null,', '')
    r('knifeGroup=new T.Group();cam.add(knifeGroup);', 'const knifeGroup=new T.Group();cam.add(knifeGroup);')
    r('cam.aspect=innerWidth/innerHeight;', 'cam.aspect=innerWidth/innerHeight;cam.zoom=cam.aspect<1?.75:1;')
    r("addEventListener('resize',size);size();", "addEventListener('resize',size);addEventListener('orientationchange',()=>setTimeout(size,250));if(window.visualViewport)visualViewport.addEventListener('resize',size);size();")
    # battle royale declared victory during the parachute drop
    r('if(!foes.length&&!networkMode){', "if(!foes.length&&!networkMode&&(gameMode!=='battle-royale'||brPhase==='ground')){")
    r('if(hp<=0){run=false;firing=false;', 'if(hp<=0){run=false;firing=false;profile.losses++;saveProfile();lobbyOperator.visible=true;')
    r('if(lobbyOperator)lobbyOperator.visible=false;rewardWin();', 'lobbyOperator.visible=true;rewardWin();')
    r('mapId=m;', "mapId=m;lobbyOperator.visible=false;$('msg').textContent='';")
    r('}catch(err){run=false;', '}catch(err){run=false;lobbyOperator.visible=true;')
    r("$('modePanel').appendChild(panel)};", "$('modePanel').appendChild(panel)};panel.style.display='grid';if(!$('botMatch')){const b=document.createElement('button');b.id='botMatch';b.className='goldAction';b.textContent='شروع با ربات‌ها (۷ به ۷)';b.onclick=()=>{networkMode=false;COC_LAN.close();gameMode='team';backLobby();start(0)};panel.prepend(b)}")
    r("$('squadPanel').style.display='flex'}", "$('squadPanel').style.display='flex';if($('lanControls'))$('lanControls').style.display='none'}")
    r('else{const labels={wins:', "else if(tab!=='profile'){const labels={wins:")
    r('e=>showHUD=e.target.checked;', "e=>{showHUD=e.target.checked;document.body.classList.toggle('noHud',!showHUD)};")
    s = s.rstrip() + '\n<script src="./account.js"></script>\n'

    j = pathlib.Path('android/app/src/main/java/com/callofcraft/MainActivity.java')
    t = j.read_text(encoding='utf-8')
    mark = 'webView.getSettings().setDomStorageEnabled(true);'
    assert t.count(mark) == 1
    # lets the file:// page load multiplayer-map.glb
    j.write_text(t.replace(mark, mark + '\n        webView.getSettings().setAllowFileAccessFromFileURLs(true);'), encoding='utf-8')
    p.write_text(s, encoding='utf-8')

scripts = re.findall(r'<script>(.*?)</script>', s, re.S)
scripts.append(pathlib.Path('game/account.js').read_text(encoding='utf-8'))
for code in scripts:
    f = pathlib.Path(tempfile.mkdtemp()) / 'check.js'
    f.write_text(code, encoding='utf-8')
    subprocess.run(['node', '--check', str(f)], check=True)
print('OK')
