const fs=require('fs'),acorn=require('acorn');
// 使い方: node extract_comments_A149.js <A148のコメント付き原本があるフォルダ> <出力フォルダ>
//   入力: Arecal_Touch_A148_コメント付き.html / placement_v46_コメント付き.js  出力: A149一式(本体・コメント履歴・A149のコメント付き原本)
const IN=(process.argv[2]||'原本_コメント付き/').replace(/\/?$/,'/');
const OUT=(process.argv[3]||'./A149/').replace(/\/?$/,'/');
let html=fs.readFileSync(IN+'Arecal_Touch_A148_コメント付き.html','utf8');
let pjs=fs.readFileSync(IN+'placement_v46_コメント付き.js','utf8');
function rep(s,o,n){const c=s.split(o).length-1;if(c!==1)throw new Error('rep '+c+' '+o.slice(0,50));return s.replace(o,()=>n);}
function repIn(s,startAnchor,len,o,n){const a=s.indexOf(startAnchor);if(a<0)throw new Error('anchor '+startAnchor.slice(0,40));return s.slice(0,a)+rep(s.slice(a,a+len),o,n)+s.slice(a+len);}
function repN(s,o,n,k){const c=s.split(o).length-1;if(c!==k)throw new Error('repN '+c+'!='+k+' '+o.slice(0,60));return s.split(o).join(n);}
// ---- A149: 面積PDF出力の復元を finally へ。A148のコメント付き原本に適用 ----
html=rep(html,"<title>Arecal_Touch 0.148α</title>","<title>Arecal_Touch 0.149α</title>");
html=rep(html,"<b>Arecal</b> 0.148α</div>","<b>Arecal</b> 0.149α</div>");
html=rep(html,"const APP_VER='A148';","const APP_VER='A149';");
html=rep(html,"//  A148: 【A147の続き】","//  A149: 【A148の続き】面積PDF出力(_doExportPDF)で、選択・ホバー・選択合成/部分削除の選択状態と、出力の間だけ切り替える描画モード(_vecExpBegin)を、途中で例外が出ても必ず元に戻すようにした(復元を finally へ。成功時は従来どおり画像化の直後に戻す。復元は1回だけ)。失敗時の通知(A141)は従来どおり。他は変更なし。placementはv46のまま。\n//  A148: 【A147の続き】");
html=rep(html,"  setTimeout(async()=>{\n    try{\n      const {jsPDF}=window.jspdf;","  setTimeout(async()=>{\n    // A149: 退避した選択状態と描画モードは、途中で例外が出ても finally で必ず元に戻す(復元は1回だけ)\n    let _expSavedHl=null,_expSavedHover=-1,_expSavedSelSet=null,_expSavedSubTargets=null,_expSavedSubBase=-1,_vx=false,_vecWas=false,_expRestored=true;\n    const _expRestore=()=>{\n      if(_expRestored)return;\n      _expRestored=true;\n      hlSet.clear();_expSavedHl.forEach(i=>hlSet.add(i));\n      hoverShapeIdx=_expSavedHover;\n      selUnionSet.clear();_expSavedSelSet.forEach(i=>selUnionSet.add(i));\n      subTargets.clear();_expSavedSubTargets.forEach(i=>subTargets.add(i));\n      subBase=_expSavedSubBase;\n      _vecExpEnd(_vx||_vecWas,false); // A127: 描き直し方式へ戻す(直後のredrawで描き直し)。A149: _vecExpBeginが途中で止まっても戻せるよう、開始前の状態(_vecWas)でも判定\n      redraw();\n    };\n    try{\n      const {jsPDF}=window.jspdf;");
html=rep(html,"      const _expSavedHl=new Set(hlSet);\n      const _expSavedHover=hoverShapeIdx;\n      const _expSavedSelSet=new Set(selUnionSet);\n      const _expSavedSubTargets=new Set(subTargets);\n      const _expSavedSubBase=subBase;\n      hlSet.clear();hoverShapeIdx=-1;selUnionSet.clear();subTargets.clear();subBase=-1;\n      const _vx=_vecExpBegin(false); // A127: 出力の間だけ旧方式(用紙解像度)へ\n","      _expSavedHl=new Set(hlSet);\n      _expSavedHover=hoverShapeIdx;\n      _expSavedSelSet=new Set(selUnionSet);\n      _expSavedSubTargets=new Set(subTargets);\n      _expSavedSubBase=subBase;\n      _vecWas=_vecActive;_expRestored=false; // A149: ここから先は finally で必ず戻す\n      hlSet.clear();hoverShapeIdx=-1;selUnionSet.clear();subTargets.clear();subBase=-1;\n      _vx=_vecExpBegin(false); // A127: 出力の間だけ旧方式(用紙解像度)へ\n");
html=rep(html,"      hlSet.clear();_expSavedHl.forEach(i=>hlSet.add(i));\n      hoverShapeIdx=_expSavedHover;\n      selUnionSet.clear();_expSavedSelSet.forEach(i=>selUnionSet.add(i));\n      subTargets.clear();_expSavedSubTargets.forEach(i=>subTargets.add(i));\n      subBase=_expSavedSubBase;\n      _vecExpEnd(_vx,false); // A127: 描き直し方式へ戻す(直後のredrawで描き直し)\n      redraw();\n      if(_pdfWithLbl){","      _expRestore(); // A149: 復元は関数にまとめた(中身は従来と同じ。失敗時は finally でも呼ぶ。2回目以降は何もしない)\n      if(_pdfWithLbl){");
html=rep(html,"      // A141: 失敗時の受け皿。選択状態や出力用の描画モードが戻らないまま残っている可能性があるので、保存して再起動してもらう\n","      // A141: 失敗時の受け皿。選択状態や出力用の描画モードが戻らないまま残っている可能性があるので、保存して再起動してもらう\n      // A149: 選択状態と描画モードは finally で戻すようにした。canvasが確保できない等、ほかに不整合が残る失敗に備えて、通知は従来どおり\n");
html=rep(html,"+String((err&&err.message)||err).replace(/[<>&]/g,'')+'）</span>');\n    }\n  },100);\n}","+String((err&&err.message)||err).replace(/[<>&]/g,'')+'）</span>');\n    }finally{\n      try{_expRestore();}catch(e2){console.error(e2);} // A149: 途中で止まった時の復元(成功時は復元済みなので何もしない)\n    }\n  },100);\n}");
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
fs.mkdirSync(OUT+'Sub',{recursive:true});
fs.writeFileSync(OUT+'Arecal_Touch_A149.html',outHtml);
fs.writeFileSync(OUT+'Sub/placement_v46.js',pr.slim);
const hdr=`Arecal コメント履歴 (A149 時点。A121で移したものを引継ぎ)
================================================================
本体(Arecal_Touch_A149.html / Sub/placement_v46.js)から移した、30文字以上のコメントの原文です。
マスターとClaudeが「なぜこうしたか」を調べる履歴用。ブラウザからは読み込まれません。
本体には、移した場所に参照マークを残してあります:
  H0001〜 = HTML内JS(//H0001 または /*H0001*/)   P0001〜 = Sub/placement_v46.js
  S0001〜 = HTML内<style> (/*S0001*/)              M0001〜 = HTML本文 (<!--M0001-->)
本体で参照マークを検索すると、元の場所に飛べます。「行」は、コメント移動前の状態での行番号(参考値)です。参照マークの検索のほうが確実です。
残してあるもの: 30文字未満の短い注記 / 警告(⚠・禁止などで始まるコメント。版表記のルールなど) / 構造目印(LZC-BEGIN・LZC-END) / 見出し(装飾線の間) / 免責・ライセンス文。
移動前後でJSの構文木が一致すること、および参照マークを原文に戻すと移動前とバイト一致することを機械確認済み(A121で確認、A122でも再確認)。
================================================================
`;
const fmt=r=>`■${r.id}｜${r.kind}｜${r.id[0]==='P'?'placement':'HTML'} ${r.ln}行｜${r.ctx}${r.next?'｜直後: '+r.next:''}\n${r.text}\n`;
const txt=hdr+'\n'+[...recsAll,...pr.recs].map(fmt).join('\n');
fs.writeFileSync(OUT+'Arecal_Comments_A149.txt',txt);
fs.mkdirSync(OUT+'原本_コメント付き',{recursive:true});
fs.writeFileSync(OUT+'原本_コメント付き/Arecal_Touch_A149_コメント付き.html',ORIG_HTML);
fs.writeFileSync(OUT+'原本_コメント付き/placement_v46_コメント付き.js',ORIG_P);
console.log('出力OK');
