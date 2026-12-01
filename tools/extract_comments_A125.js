const fs=require('fs'),acorn=require('acorn');
const OUT='/mnt/user-data/outputs/';
let html=fs.readFileSync(OUT+'Arecal_Touch_A120.html','utf8');
let pjs=fs.readFileSync(OUT+'placement_v34.js','utf8');
function rep(s,o,n){const c=s.split(o).length-1;if(c!==1)throw new Error('rep '+c+' '+o.slice(0,50));return s.replace(o,n);}
// ---- A121へのバンプ(抽出前の原本に適用。検証はこの原本が基準) ----
html=rep(html,'<title>Arecal_Touch A120</title>','<title>Arecal_Touch A121</title>');
html=rep(html,'<b>Arecal</b> A120</div>','<b>Arecal</b> A121</div>');
html=rep(html,"const APP_VER='A120';","const APP_VER='A121';");
html=rep(html,'<script src="placement_v34.js"></script>','<script src="placement_v35.js"></script>');
const A121="//  A121: コメント整理(動作変更なし)。30文字以上のコメント(履歴・説明)を Arecal_Comments_A121.txt へ移し、本体には参照マーク(//H0001 など)を残した。警告・見出し・免責(ライセンス)・30文字未満の短い注記は本体に残す。移動前後でJSの構文木が一致することを機械確認済み。placement_v35.js(ARECALAY_VER 0.0111)\n";
const a='//  A086: dat(CalayMachineryData.dat)の遅延読込';
html=rep(html,a,A121+a);
pjs=rep(pjs,"const ARECALAY_VER = '0.0110'; // A120:","const ARECALAY_VER = '0.0111'; // A121: コメント整理(動作変更なし。30文字以上のコメントを Arecal_Comments_A121.txt へ移動)。(旧)A120:");
// ---- A122: Subフォルダ化(JS/CSS/DAT) ----
html=rep(html,'<title>Arecal_Touch A121</title>','<title>Arecal_Touch A122</title>');
html=rep(html,'<b>Arecal</b> A121</div>','<b>Arecal</b> A122</div>');
html=rep(html,"const APP_VER='A121';","const APP_VER='A122';");
html=rep(html,'<script src="clipper_6.4.2.2.js"></script>','<script src="Sub/clipper_6.4.2.2.js"></script>');
html=rep(html,'<link rel="stylesheet" href="arecal_touch.css">','<link rel="stylesheet" href="Sub/arecal_touch.css">');
html=rep(html,'<script src="placement_v35.js"></script>','<script src="Sub/placement_v36.js"></script>');
const A122="//  A122: ファイル構成の整理(動作変更なし)。JS・CSS・DATを Sub フォルダへまとめた。読み込み先を Sub/clipper_6.4.2.2.js・Sub/arecal_touch.css・Sub/placement_v36.js・Sub/CalayMachineryData.dat に変更(placement側のdat取得パスも ./Sub/CalayMachineryData.dat)。Explan・Explan_TB・Arecal_Manual.pdf は従来どおりHTMLと同じ階層。arecal_touch.css と clipper は中身を一切変えず場所だけ移動。コメント履歴は Arecal_Comments_A122.txt(A121の内容を引継ぎ)。placement_v36.js(ARECALAY_VER 0.0112)\n";
html=rep(html,A121,A121+A122);
pjs=rep(pjs,"const ARECALAY_VER = '0.0111'; // A121:","const ARECALAY_VER = '0.0112'; // A122: ファイル構成の整理(動作変更なし)。datの取得パスを ./Sub/CalayMachineryData.dat に変更。(旧)A121:");
pjs=rep(pjs,"fetch('./CalayMachineryData.dat', {cache:'no-cache'})","fetch('./Sub/CalayMachineryData.dat', {cache:'no-cache'})");
// ---- A123: Enterリピートの対象を拡大(選択合成・部分削除・距離測定・測点設置) ----
html=rep(html,'<title>Arecal_Touch A122</title>','<title>Arecal_Touch A123</title>');
html=rep(html,'<b>Arecal</b> A122</div>','<b>Arecal</b> A123</div>');
html=rep(html,"const APP_VER='A122';","const APP_VER='A123';");
html=rep(html,'<script src="Sub/placement_v36.js"></script>','<script src="Sub/placement_v37.js"></script>');
// 直前ツールの記録(開始した時点で記録)
html=rep(html,"function setSelUnionMode(on){","function setSelUnionMode(on){\n  if(on)_lastArecalTool='sel-union'; // A123: Enterリピート対象");
html=rep(html,"function setSubMode(on){","function setSubMode(on){\n  if(on)_lastArecalTool='sub'; // A123: Enterリピート対象");
html=rep(html,"function setSurveyMode(on){","function setSurveyMode(on){\n  if(on)_lastArecalTool='survey'; // A123: Enterリピート対象");
html=rep(html,"function setDistMode(on){","function setDistMode(on){\n  if(on&&!window._arecalayActive)_lastArecalTool='dist'; // A123: Enterリピート対象(配置モード側の距離測定は placement 側の _pmLastTool に記録)");
// Enterでの再開: 選択合成だけは、ボタンのクリックだと「2個以上ハイライト中は即合成」になるため、モード開始を直接呼ぶ
html=rep(html,"const _rb=document.getElementById(_lastArecalTool+'-btn');if(_rb)_rb.click();",
"if(_lastArecalTool==='sel-union'){setSelUnionMode(true);} // A123: ボタンだと2個以上ハイライト中は即合成になるのでモード開始を直接呼ぶ\n      else{const _rb=document.getElementById(_lastArecalTool+'-btn');if(_rb)_rb.click();}");
const A123="//  A123: Enterキーのリピート対象を拡大(動作変更あり)。従来は四角形・多角形だけが「直前に使ったツール」として記録され、選択合成・部分削除・距離測定・測点設置のあとにEnterを押すと、その前の四角形/多角形が起動したり(距離測定のあとは何も起きなかったり)していた。4ツールもモード開始時に記録するようにし、Enterで直前に使ったツールをもう一度始める(Arecal)。選択合成はボタンクリックだと「2個以上ハイライト中は即合成」になるため、Enterではモード開始を直接呼ぶ。Arecalay(配置モード)も距離測定を _pmLastTool に記録(Enterで距離測定をもう一度)。placement_v37.js(ARECALAY_VER 0.0113)。コメント履歴は Arecal_Comments_A123.txt\n";
html=rep(html,A122,A122+A123);
pjs=rep(pjs,"const ARECALAY_VER = '0.0112'; // A122:","const ARECALAY_VER = '0.0113'; // A123: 距離測定もEnterリピート対象に(_pmLastTool={mode:'dist'})。(旧)A122:");
pjs=rep(pjs,"window.setDistMode(!on);","if (!on) _pmLastTool = { mode: 'dist' }; // A123: 距離測定もEnterでリピートできるよう記録\n        window.setDistMode(!on);");
// ---- A124: 画面の版表記を「0.124α-P114」形式に変更 ----
html=rep(html,'<title>Arecal_Touch A123</title>','<title>Arecal_Touch 0.124α</title>');
html=rep(html,'<b>Arecal</b> A123</div>','<b>Arecal</b> 0.124α</div>');
const VERNOTE="// ⚠ 版表記のルール(変更しないこと。マスター決定): 画面の表示は「0.<APP_VERの数字3桁>α-P<ARECALAY_VERの下3桁>」。例: APP_VER='A124' と ARECALAY_VER='0.0114' → 「0.124α-P114」。\n// 先頭の「0.」は一生「1」にしない(完成版・熟成版と誤解されないようにするため)。α(旧「A」)とP(Placement=配置。旧「V」)の記号に意味は無い。引継ぎ・やり取りでは数字(124と114)だけを使う。\n// 内部のAPP_VER('A124')とファイル名(Arecal_Touch_A124.html / Sub/placement_v38.js)は従来どおり。表示を作るのは下の _appVerText() の1か所だけ。\n";
html=rep(html,"const APP_VER='A123';",VERNOTE+"const APP_VER='A124';");
html=rep(html,'<script src="Sub/placement_v37.js"></script>','<script src="Sub/placement_v38.js"></script>');
html=rep(html,"function _appVerText(){\n  var v=window._pmVersion;\n  if(!v) return APP_VER;\n  var n=Math.round(parseFloat(v)*10000);\n  if(!isFinite(n)) return APP_VER;\n  var s=String(n); while(s.length<3) s='0'+s;\n  return APP_VER+'.V'+s;\n}",
"function _appVerText(){\n  var a=parseInt(String(APP_VER).replace(/\\D/g,''),10);\n  if(!isFinite(a)) return APP_VER;\n  var as=String(a); while(as.length<3) as='0'+as;\n  var base='0.'+as+'α';\n  var v=window._pmVersion;\n  if(!v) return base;\n  var n=Math.round(parseFloat(v)*10000);\n  if(!isFinite(n)) return base;\n  var s=String(n); while(s.length<3) s='0'+s;\n  return base+'-P'+s;\n}");
html=rep(html,"document.title = _appDisplayName() + ' ' + APP_VER;","document.title = _appDisplayName() + ' ' + _appVerText();");
const A124="//  A124: 画面の版表記を「A123.V113」形式から「0.123α-P113」形式に変更(マスター決定)。先頭の「0.」は一生「1」にしない(完成版と誤解されないため)。α=旧「A」、P=Placement(配置。旧「V」)で記号に意味は無く、引継ぎでは数字だけを使う。表示を作る _appVerText() とタブ名(document.title)を変更。内部のAPP_VER('A124')とファイル名は従来どおり。この表記ルールは ⚠ のコメントとして本体HTML(APP_VERの直前)とplacement(ARECALAY_VERの直前)に残した。警告(⚠など)で始まるコメントは本体に残す設定に直した(それまでの抽出処理は、⚠始まりを残す判定が効いていなかった)。placement_v38.js(ARECALAY_VER 0.0114)。コメント履歴は Arecal_Comments_A124.txt\n";
html=rep(html,A123,A123+A124);
const PNOTE="// ⚠ 版表記のルール(変更しないこと): この数字の下3桁(0.0114 → 114)が画面の「0.124α-P114」の「P114」になる。先頭の「0.」は一生「1」にしない(マスター決定)。表示を作るのはHTML側の _appVerText()。ファイル名は placement_v38.js のように従来どおり。\n  ";
pjs=rep(pjs,"const ARECALAY_VER = '0.0113'; // A123:",PNOTE+"const ARECALAY_VER = '0.0114'; // A124: 画面の版表記を「0.124α-P114」形式に変更(コメント追加のみ。動作変更なし)。(旧)A123:");
// ---- A125: LZC-BEGIN/END の目印コメントを本体に残す(HTMLのみ。placementは v38 のまま) ----
html=rep(html,'<title>Arecal_Touch 0.124α</title>','<title>Arecal_Touch 0.125α</title>');
html=rep(html,'<b>Arecal</b> 0.124α</div>','<b>Arecal</b> 0.125α</div>');
html=rep(html,"const APP_VER='A124';","const APP_VER='A125';");
const A125="//  A125: コメント整理で本体から外れていた、低ズームキャッシュの目印コメント(LZC-BEGIN / LZC-END。Voldiaと同一に保つブロックの範囲を示す)を本体に戻した(動作変更なし)。コメント整理の抽出処理に「構造目印は本体に残す」条件を追加。HTMLのみの変更で、placementは v38(ARECALAY_VER 0.0114)のまま。コメント履歴は Arecal_Comments_A125.txt\n";
html=rep(html,A124,A124+A125);
const ORIG_HTML=html, ORIG_P=pjs;

// ---- 判定ルール ----
const LICENSE=/免責|著作権|Copyright|©|ライセンス|License|利用規約/i;
const LICENSE_STRICT=/Copyright|©|All rights reserved|著作権表示/i;
function isLicense(u,text){ if(LICENSE_STRICT.test(text))return true; if(u.kind==='block'&&LICENSE.test(text.slice(0,400)))return true; return false; }
const DECOR=/^[\s=\-─━■□▼▲◆◇●○★☆#*_~・.]{3,}$/;       // 装飾線のみ
const WARNSTART=/^\s*(⚠|!!|警告|注意[:：]|WARNING|NEVER|DO NOT|禁止|厳禁|変更厳禁|触るな|消すな|FIXME|TODO)/i;
const MINLEN=30;
const stats={};const KEPT=[];
function bump(k){stats[k]=(stats[k]||0)+1;}

// ---- JS処理 ----
function processJS(src,prefix,state,absOffset,lineAt){
  const comments=[];
  const ast=acorn.parse(src,{ecmaVersion:'latest',ranges:true,onComment:comments});
  const lineStart=p=>src.lastIndexOf('\n',p-1)+1;
  const standalone=c=>/^[ \t]*$/.test(src.slice(lineStart(c.start),c.start));
  // 行頭 // の連続をrunにまとめる
  const items=[];let i=0;
  while(i<comments.length){
    const c=comments[i];
    if(c.type==='Line'&&standalone(c)){
      let run=[c];
      while(i+1<comments.length){
        const n=comments[i+1];
        if(n.type==='Line'&&standalone(n)&&/^\n[ \t]*$/.test(src.slice(run[run.length-1].end,n.start))) {run.push(n);i++;} else break;
      }
      items.push({kind:'line',cs:run});
    } else if(c.type==='Line'){ items.push({kind:'trail',cs:[c]}); }
    else items.push({kind:'block',cs:[c]});
    i++;
  }
  // runを 装飾線/警告開始 で分割
  const units=[];
  for(const it of items){
    if(it.kind!=='line'){units.push(it);continue;}
    let cur=[];
    const flush=()=>{if(cur.length){units.push({kind:'line',cs:cur});cur=[];}};
    for(const c of it.cs){
      const body=c.value;
      if(DECOR.test(body)){flush();units.push({kind:'line',cs:[c],decor:true});}
      else if(WARNSTART.test(body)){flush();cur=[c];cur.warn=true;}
      else cur.push(c);
    }
    flush();
  }
  // 警告開始で始まった連続(cur.warn)は flush時に失われるので再判定
  const top=ast.body;
  function ctxOf(pos){
    for(const n of top){ if(pos>=n.start&&pos<n.end){
      if(n.type==='FunctionDeclaration')return '関数 '+n.id.name;
      if(n.type==='VariableDeclaration')return '宣言 '+(n.declarations[0].id.name||'(分割代入)');
      return '式/文 '+src.slice(n.start,n.start+30).replace(/\s+/g,' ');}}
    const nx=top.find(n=>n.start>=pos);
    if(!nx)return '(末尾)';
    if(nx.type==='FunctionDeclaration')return '直後の関数 '+nx.id.name;
    if(nx.type==='VariableDeclaration')return '直後の宣言 '+(nx.declarations[0].id.name||'(分割代入)');
    return '直後 '+src.slice(nx.start,nx.start+30).replace(/\s+/g,' ');
  }
  // 見出し判定: 前後が装飾線のunit
  const moved=[];
  for(let k=0;k<units.length;k++){
    const u=units[k];
    const first=u.cs[0],last=u.cs[u.cs.length-1];
    const text=src.slice(first.start,last.end);
    const body=u.cs.map(c=>c.value.trim()).join('\n').trim();
    if(u.decor){bump('残:装飾線');continue;}
    if(body.length<MINLEN){bump('残:30字未満');continue;}
    if(/^\s*=+\s*LZC-(BEGIN|END)/.test(u.cs[0].value)){bump('残:構造目印(LZC)');continue;}
    if(isLicense(u,text)){bump('残:免責/ライセンス');KEPT.push(['免責',text.slice(0,70).replace(/\n/g,' ')]);continue;}
    if(WARNSTART.test(u.cs[0].value.replace(/^[\s*]+/,''))){bump('残:警告');continue;}
    const pv=units[k-1],nx=units[k+1];
    if(u.kind==='line'&&pv&&pv.decor&&nx&&nx.decor&&u.cs.length<=3){bump('残:見出し');continue;}
    moved.push({u,first,last,text});
  }
  // 置換(後ろから)
  let out=src;const recs=[];
  moved.forEach((m,idx)=>{});
  // ID採番は先頭から
  moved.forEach(m=>{m.id=prefix+String(++state.n).padStart(4,'0');});
  for(let k=moved.length-1;k>=0;k--){
    const m=moved[k];
    const mark=(m.u.kind==='block')?'/*'+m.id+'*/':'//'+m.id;
    out=out.slice(0,m.first.start)+mark+out.slice(m.last.end);
  }
  for(const m of moved){
    const abs=absOffset+m.first.start;
    const ln1=lineAt(abs),ln2=lineAt(absOffset+m.last.end);
    const after=src.slice(m.last.end).split('\n').slice(m.u.kind==='trail'?1:0).find((l,ix)=>ix>=(m.u.kind==='trail'?0:1)&&l.trim()&&!/^\s*\/\//.test(l))||'';
    recs.push({id:m.id,text:m.text,kind:m.u.kind==='line'?'行頭//':m.u.kind==='trail'?'行末//':'/*ブロック*/',ln:ln1===ln2?String(ln1):ln1+'〜'+ln2,ctx:ctxOf(m.first.start),next:after.trim().slice(0,60),mark:(m.u.kind==='block')?'/*'+m.id+'*/':'//'+m.id});
  }
  return {slim:out,recs,ast};
}
function stripAST(src){return JSON.stringify(acorn.parse(src,{ecmaVersion:'latest',ranges:true}),(k,v)=>(k==='start'||k==='end'||k==='range'||k==='loc')?undefined:v);}

// ---- HTMLをセグメント分割 ----
function lineAtFactory(text){const idx=[0];for(let i=0;i<text.length;i++)if(text[i]==='\n')idx.push(i+1);return p=>{let lo=0,hi=idx.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(idx[m]<=p)lo=m;else hi=m-1;}return lo+1;};}
const hl=lineAtFactory(ORIG_HTML);
const segRe=/(<script(?![^>]*\bsrc)[^>]*>)([\s\S]*?)(<\/script>)|(<style[^>]*>)([\s\S]*?)(<\/style>)/g;
let outHtml='',last=0,m,st={n:0},recsAll=[],jsPairs=[];
let sc=0;
const styleSt={n:0},mkSt={n:0};
function markupComments(seg,absOff){
  // <!-- --> のうち30字以上(スクリプト外)
  return seg.replace(/<!--([\s\S]*?)-->/g,(all,body,off)=>{
    const t=body.trim();
    if(t.length<MINLEN||LICENSE.test(t)||DECOR.test(t)){bump('HTML:残');return all;}
    const id='M'+String(++mkSt.n).padStart(4,'0');
    recsAll.push({id,text:all,kind:'<!-- -->',ln:String(hl(absOff+off)),ctx:'HTML本文',next:'',mark:'<!--'+id+'-->'});
    return '<!--'+id+'-->';
  });
}
function cssComments(css,absOff){
  // 文字列を考慮した走査
  let o='',i=0;
  while(i<css.length){
    const ch=css[i];
    if(ch==='"'||ch==="'"){let j=i+1;while(j<css.length&&css[j]!==ch){if(css[j]==='\\')j++;j++;}o+=css.slice(i,j+1);i=j+1;continue;}
    if(ch==='/'&&css[i+1]==='*'){
      const e=css.indexOf('*/',i+2);const all=css.slice(i,e+2);const body=all.slice(2,-2).trim();
      if(body.length<MINLEN||LICENSE.test(body)||DECOR.test(body)||WARNSTART.test(body)){bump('CSS:残');o+=all;}
      else{const id='S'+String(++styleSt.n).padStart(4,'0');recsAll.push({id,text:all,kind:'CSS /* */',ln:String(hl(absOff+i)),ctx:'HTML内<style>',next:css.slice(e+2).split('\n').find(l=>l.trim())?.trim().slice(0,60)||'',mark:'/*'+id+'*/'});o+='/*'+id+'*/';}
      i=e+2;continue;
    }
    o+=ch;i++;
  }
  return o;
}
while((m=segRe.exec(ORIG_HTML))){
  const pre=ORIG_HTML.slice(last,m.index);
  outHtml+=markupComments(pre,last);
  if(m[1]){ // script
    const bodyOff=m.index+m[1].length;
    const r=processJS(m[2],'H',st,bodyOff,hl);
    r.recs.forEach(x=>{x.where='本体script#'+(++sc>0?0:0)});
    recsAll.push(...r.recs);
    jsPairs.push([m[2],r.slim,'inline script @'+hl(bodyOff)]);
    outHtml+=m[1]+r.slim+m[3];
  } else {
    const bodyOff=m.index+m[4].length;
    outHtml+=m[4]+cssComments(m[5],bodyOff)+m[6];
  }
  last=m.index+m[0].length;
}
outHtml+=markupComments(ORIG_HTML.slice(last),last);
const pl=lineAtFactory(ORIG_P);
const pr=processJS(ORIG_P,'P',{n:0},0,pl);
jsPairs.push([ORIG_P,pr.slim,'placement']);

// ---- 検証1: JS構文木一致 ----
let ok=true;
for(const [a,b,name] of jsPairs){
  const same=stripAST(a)===stripAST(b);
  console.log('AST一致',name,same?'OK':'NG');ok=ok&&same;
}
// ---- 検証2: 完全復元(参照マークを原文に戻すと元とバイト一致) ----
function restore(slim,recs){
  let s=slim;
  for(const r of recs){const c=s.split(r.mark).length-1;if(c!==1){console.log('マーク重複/欠落',r.id,c);ok=false;continue;}s=s.replace(r.mark,()=>r.text);}
  return s;
}
const htmlRecs=recsAll;
const rh=restore(outHtml,htmlRecs);
console.log('HTML完全復元',rh===ORIG_HTML?'OK(バイト一致)':'NG');ok=ok&&rh===ORIG_HTML;
const rp=restore(pr.slim,pr.recs);
console.log('placement完全復元',rp===ORIG_P?'OK(バイト一致)':'NG');ok=ok&&rp===ORIG_P;
// ---- 検証3: 参照マークが他の場所に出現していないか(restoreで1回のみ=確認済み)、構文チェック ----
fs.writeFileSync('/tmp/slim_p.js',pr.slim);
// ---- サイズ ----
const b=s=>Buffer.byteLength(s,'utf8');
console.log('HTML',b(ORIG_HTML),'→',b(outHtml),'(',(100-b(outHtml)/b(ORIG_HTML)*100).toFixed(1),'%減)');
console.log('placement',b(ORIG_P),'→',b(pr.slim),'(',(100-b(pr.slim)/b(ORIG_P)*100).toFixed(1),'%減)');
console.log('移動件数 HTML内JS',recsAll.filter(r=>r.id[0]==='H').length,'CSS',recsAll.filter(r=>r.id[0]==='S').length,'HTMLコメント',recsAll.filter(r=>r.id[0]==='M').length,'placement',pr.recs.length);
KEPT.forEach(k=>console.log('  残:',k[0],k[1]));
console.log('残した内訳',JSON.stringify(stats));
if(!ok){console.log('★検証NG: 出力せず');process.exit(1);}
// ---- 出力 ----
fs.writeFileSync(OUT+'A125/Arecal_Touch_A125.html',outHtml);
fs.writeFileSync(OUT+'A125/Sub/placement_v38.js',pr.slim);
const hdr=`Arecal コメント履歴 (A125 時点。A121で移したものを引継ぎ)
================================================================
本体(Arecal_Touch_A125.html / Sub/placement_v38.js)から移した、30文字以上のコメントの原文です。
マスターとClaudeが「なぜこうしたか」を調べる履歴用。ブラウザからは読み込まれません。
本体には、移した場所に参照マークを残してあります:
  H0001〜 = HTML内JS(//H0001 または /*H0001*/)   P0001〜 = Sub/placement_v38.js
  S0001〜 = HTML内<style> (/*S0001*/)              M0001〜 = HTML本文 (<!--M0001-->)
本体で参照マークを検索すると、元の場所に飛べます。「行」は、コメント移動前の状態での行番号(参考値)です。参照マークの検索のほうが確実です。
残してあるもの: 30文字未満の短い注記 / 警告(⚠・禁止などで始まるコメント。版表記のルールなど) / 構造目印(LZC-BEGIN・LZC-END) / 見出し(装飾線の間) / 免責・ライセンス文。
移動前後でJSの構文木が一致すること、および参照マークを原文に戻すと移動前とバイト一致することを機械確認済み(A121で確認、A122でも再確認)。
================================================================
`;
const fmt=r=>`■${r.id}｜${r.kind}｜${r.id[0]==='P'?'placement':'HTML'} ${r.ln}行｜${r.ctx}${r.next?'｜直後: '+r.next:''}\n${r.text}\n`;
const txt=hdr+'\n'+[...recsAll,...pr.recs].map(fmt).join('\n');
fs.writeFileSync(OUT+'A125/Arecal_Comments_A125.txt',txt);
fs.mkdirSync(OUT+'A125/原本_コメント付き',{recursive:true});
fs.writeFileSync(OUT+'A125/原本_コメント付き/Arecal_Touch_A125_コメント付き.html',ORIG_HTML);
fs.writeFileSync(OUT+'A125/原本_コメント付き/placement_v38_コメント付き.js',ORIG_P);
console.log('出力OK');
