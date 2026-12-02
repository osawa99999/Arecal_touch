const fs=require('fs'),acorn=require('acorn');
// 使い方: node extract_comments_A126.js <A125のコメント付き原本があるフォルダ> <出力フォルダ>
//   入力: Arecal_Touch_A125_コメント付き.html / placement_v38_コメント付き.js  出力: A126一式(本体・コメント履歴・A126のコメント付き原本)
const IN=(process.argv[2]||'原本_コメント付き/').replace(/\/?$/,'/');
const OUT=(process.argv[3]||'./A126/').replace(/\/?$/,'/');
let html=fs.readFileSync(IN+'Arecal_Touch_A125_コメント付き.html','utf8');
let pjs=fs.readFileSync(IN+'placement_v38_コメント付き.js','utf8');
function rep(s,o,n){const c=s.split(o).length-1;if(c!==1)throw new Error('rep '+c+' '+o.slice(0,50));return s.replace(o,()=>n);}
function repIn(s,startAnchor,len,o,n){const a=s.indexOf(startAnchor);if(a<0)throw new Error('anchor '+startAnchor.slice(0,40));return s.slice(0,a)+rep(s.slice(a,a+len),o,n)+s.slice(a+len);}
// ---- A126: 面積表の書き出しの不具合修正(抽出前の原本に適用。検証はこの原本が基準) ----
html=rep(html,"<title>Arecal_Touch 0.125α</title>","<title>Arecal_Touch 0.126α</title>");
html=rep(html,"<b>Arecal</b> 0.125α</div>","<b>Arecal</b> 0.126α</div>");
html=rep(html,"const APP_VER='A125';","const APP_VER='A126';");
html=rep(html,"//  A086: dat(CalayMachineryData.dat)の遅延読込","//  A126: 面積表(Excel・PDF)の書き出しの不具合を修正(動作変更あり。Arecal_FuzzTestの破綻テストで発覚)。(1)穴が外周の辺・角に点で触れる／同じ頂点を2回通る形で、三角分割が失敗してExcel・PDFの面積が半分になるなどの不具合を修正。triangulateShapeの前段で、点接触を持つ形状だけClipper(StrictlySimple)で「点でしか繋がっていない部分」に分け、まだ接触が残る部分は接触点を通る直線(水平→垂直→重心方向→斜め)で切って接触を解消してから、従来の三角分割(_triangulateCore=従来のtriangulateShape)へ渡す。_earClipTriangles・_mergeHolesIntoOuterは無変更。面積0の三角形は出力しない。(2)縮尺を変えたあとにUndo/Redoすると、古い縮尺の面積が戻って画面とExcelが食い違う不具合を修正(undo・redoの直後に_recalcAllAreas)。(3).arela読込時に、保存されている面積が現在の縮尺での計算値とズレていたら、ダイアログで警告して「再計算する」を選べるようにした(_staleAreaCheck。過去に壊れて保存されたファイル用)。(4)classifyPathsの入れ子(外周>穴>島>島の穴)で、穴を最も内側の外周に割り当てるよう修正(穴の中に穴ができていた)。(5)三角分割図のPDFが約9.8MBになる不具合を修正(jsPDFに compress:true)。(6)長方形とみなす許容角を0.5°→0.01°に変更(傾いた台形がW×Hで出力されて式と答えが合わなかった。0.01°を超える台形は三角形に割る)。マスター決定: 穴の中の穴・一筆書きで折り返したドーナツはルール外として扱わない。部分削除で削除範囲に選んだ図形に穴があっても、穴は無視して外周のみを削除エリアにする(現行動作のまま)。placementはv38のまま(ARECALAY_VER 0.0114)。\n//  A086: dat(CalayMachineryData.dat)の遅延読込");
html=rep(html,"function triangulateShape(sh,mode){\n  mode=mode||'tri';","// 点接触(穴が外周/他の穴に1点以上触れる、同じ頂点を2回通る)の検出。見つけた接触点を返す(無ければnull)\nfunction _ptOnSegOpen(p,a,b){\n  const dx=b.x-a.x,dy=b.y-a.y,L2=dx*dx+dy*dy;\n  if(L2<1e-12)return false;\n  const t=((p.x-a.x)*dx+(p.y-a.y)*dy)/L2;\n  if(t<=1e-9||t>=1-1e-9)return false;\n  return Math.hypot(a.x+t*dx-p.x,a.y+t*dy-p.y)<1e-6;\n}\nfunction _findPinch(outer,holes){\n  const rings=[outer].concat(holes||[]);\n  const eq=(p,q)=>Math.abs(p.x-q.x)<1e-6&&Math.abs(p.y-q.y)<1e-6;\n  for(const r of rings){for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++)if(eq(r[i],r[j]))return r[i];}\n  for(let a=0;a<rings.length;a++)for(let b=0;b<rings.length;b++){\n    const rb=rings[b];\n    for(const p of rings[a]){\n      for(let i=0;i<rb.length;i++){\n        const s=rb[i],e=rb[(i+1)%rb.length];\n        if(a===b&&(p===s||p===e))continue;\n        if(a!==b&&eq(p,s))return p;\n        if(_ptOnSegOpen(p,s,e))return p;\n      }\n    }\n  }\n  return null;\n}\n// Clipper(StrictlySimple)が返す輪郭の列を「外周+穴」のグループ列にする。\n// PolyTreeの親子判定は点接触で間違うことがあるため使わず、輪郭同士の包含を面積で判定する\n// (穴=逆向きで、かつ別の輪郭に完全に含まれるもの。点で触れているだけの逆向き輪郭は別領域の外周)\nfunction _groupsFromPaths(paths,SF){\n  const toP=path=>path.map(q=>({x:q.X/SF,y:q.Y/SF}));\n  const rings=paths.map(p=>({p,a:ClipperLib.Clipper.Area(p)})).filter(r=>Math.abs(r.a)>0);\n  if(!rings.length)return [];\n  const sgn=rings.reduce((m,r)=>Math.abs(r.a)>Math.abs(m.a)?r:m,rings[0]).a>0?1:-1; // 最大の輪郭の向き=外周の向き\n  const inter=(A,B)=>{\n    const c=new ClipperLib.Clipper();\n    c.AddPath(A,ClipperLib.PolyType.ptSubject,true);\n    c.AddPath(B,ClipperLib.PolyType.ptClip,true);\n    const s=new ClipperLib.Paths();\n    c.Execute(ClipperLib.ClipType.ctIntersection,s,ClipperLib.PolyFillType.pftNonZero,ClipperLib.PolyFillType.pftNonZero);\n    return s.reduce((q,x)=>q+ClipperLib.Clipper.Area(x),0);\n  };\n  const parent=rings.map(()=>-1);\n  rings.forEach((r,i)=>{\n    if(Math.sign(r.a)===sgn)return; // 外周の向きのものは穴ではない\n    let best=-1;\n    rings.forEach((q,j)=>{\n      if(j===i||Math.sign(q.a)!==sgn||Math.abs(q.a)<=Math.abs(r.a))return;\n      if(Math.abs(inter(r.p,q.p))>=Math.abs(r.a)*0.999&&(best<0||Math.abs(q.a)<Math.abs(rings[best].a)))best=j;\n    });\n    parent[i]=best;\n  });\n  const groups=[];const idx=new Map();\n  rings.forEach((r,i)=>{\n    if(Math.sign(r.a)===sgn||parent[i]<0){ // 外周(向き逆でも親が無ければ別領域の外周として向きを揃える)\n      const pts=toP(r.p);\n      idx.set(i,groups.length);groups.push({outer:Math.sign(r.a)===sgn?pts:pts.reverse(),holes:[]});\n    }\n  });\n  rings.forEach((r,i)=>{if(Math.sign(r.a)!==sgn&&parent[i]>=0&&idx.has(parent[i]))groups[idx.get(parent[i])].holes.push(toP(r.p));});\n  return groups;\n}\n// 領域(外周-穴)をClipperで「点でしか繋がっていない部分ごと」に分け、外周+穴のグループ列にする。\n// 穴が外周に1点だけ触れる等、まだ接触点が残るグループは、その点を通る水平線(だめなら垂直線)で切って接触を解消する\nfunction _splitByClipper(outer,holes,_depth){\n  _depth=_depth||0;\n  const SF=1000;\n  const toC=p=>p.map(q=>({X:Math.round(q.x*SF),Y:Math.round(q.y*SF)}));\n  const region=(o,hs,clipRect)=>{\n    const c=new ClipperLib.Clipper();\n    c.StrictlySimple=true;\n    c.AddPath(toC(o),ClipperLib.PolyType.ptSubject,true);\n    (hs||[]).forEach(h=>c.AddPath(toC(h),ClipperLib.PolyType.ptClip,true));\n    const ps=new ClipperLib.Paths();\n    if(!c.Execute(ClipperLib.ClipType.ctDifference,ps,ClipperLib.PolyFillType.pftNonZero,ClipperLib.PolyFillType.pftNonZero))return null;\n    if(!clipRect)return ps;\n    const c3=new ClipperLib.Clipper();\n    c3.StrictlySimple=true;\n    c3.AddPaths(ps,ClipperLib.PolyType.ptSubject,true);\n    c3.AddPath(clipRect,ClipperLib.PolyType.ptClip,true);\n    const out=new ClipperLib.Paths();\n    c3.Execute(ClipperLib.ClipType.ctIntersection,out,ClipperLib.PolyFillType.pftNonZero,ClipperLib.PolyFillType.pftNonZero);\n    return out;\n  };\n  const ps0=region(outer,holes,null);\n  if(!ps0)return null;\n  const groups=_groupsFromPaths(ps0,SF);\n  const result=[];\n  groups.forEach(g=>{\n    const pin=_depth<8?_findPinch(g.outer,g.holes):null;\n    if(!pin){result.push(g);return;}\n    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;\n    g.outer.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);});\n    const L=(Math.max(x1-x0,y1-y0)+10)*4;\n    const cx=g.outer.reduce((s,p)=>s+p.x,0)/g.outer.length,cy=g.outer.reduce((s,p)=>s+p.y,0)/g.outer.length;\n    // 接触点を通る直線で2つに切る。水平→垂直→重心方向→斜めの順に試し、両側に領域が残る最初のものを使う\n    const angs=[0,Math.PI/2,Math.atan2(cy-pin.y,cx-pin.x),Math.PI/4,3*Math.PI/4,Math.PI/6,Math.PI/3,2*Math.PI/3,5*Math.PI/6];\n    const cut=ang=>{\n      const dx=Math.cos(ang),dy=Math.sin(ang),nx=-dy,ny=dx;\n      return [1,-1].map(sg=>{\n        const poly=[{x:pin.x-L*dx,y:pin.y-L*dy},{x:pin.x+L*dx,y:pin.y+L*dy},{x:pin.x+L*dx+sg*L*nx,y:pin.y+L*dy+sg*L*ny},{x:pin.x-L*dx+sg*L*nx,y:pin.y-L*dy+sg*L*ny}];\n        const ps=region(g.outer,g.holes,toC(poly));\n        return ps?_groupsFromPaths(ps,SF):[];\n      });\n    };\n    let halves=null;\n    for(const ang of angs){const h=cut(ang);if(h[0].length&&h[1].length){halves=h;break;}}\n    if(!halves){result.push(g);return;} // 切れなかった場合はそのまま(従来処理)\n    halves[0].concat(halves[1]).forEach(pg=>{\n      const sub=_splitByClipper(pg.outer,pg.holes,_depth+1);\n      if(sub)sub.forEach(s=>result.push(s));else result.push(pg);\n    });\n  });\n  return result;\n}\nfunction triangulateShape(sh,mode){\n  mode=mode||'tri';\n  const outer=getOuter(sh),holes=getHoles(sh);\n  let pieces=null;\n  if(outer&&outer.length>=3&&_findPinch(outer,holes)){\n    const groups=_splitByClipper(outer,holes);\n    if(groups&&groups.length){\n      pieces=[];\n      groups.forEach(g=>{pieces=pieces.concat(_triangulateCore({type:'poly',outer:g.outer,holes:g.holes,name:sh&&sh.name},mode));});\n    }\n  }\n  if(!pieces)pieces=_triangulateCore(sh,mode);\n  return pieces.filter(p=>p.area>1e-9); // 面積0の三角形は出力しない\n}\nfunction _triangulateCore(sh,mode){\n  mode=mode||'tri';");
html=rep(html,"const st=JSON.parse(undoStack.pop());\n  shapes=st.shapes||st; surveyPts=st.surveyPts||surveyPts;","const st=JSON.parse(undoStack.pop());\n  shapes=st.shapes||st; surveyPts=st.surveyPts||surveyPts;\n  _recalcAllAreas(); // A126: 縮尺変更後に戻しても、現在の縮尺で面積を再計算する(古い縮尺の面積が戻らないように)");
html=rep(html,"const st=JSON.parse(redoStack.pop());\n  shapes=st.shapes||st; surveyPts=st.surveyPts||surveyPts;","const st=JSON.parse(redoStack.pop());\n  shapes=st.shapes||st; surveyPts=st.surveyPts||surveyPts;\n  _recalcAllAreas(); // A126: redoも同様に、現在の縮尺で面積を再計算する");
html=rep(html,"function pushUndo(){","// 全図形の面積を、現在の縮尺で幾何から再計算する(Undo/Redoで古い縮尺の面積が戻らないようにする)\nfunction _recalcAllAreas(){\n  shapes.forEach(sh=>{\n    sh.area=Math.max(0,calcAreaPts(getOuter(sh))-getHoles(sh).reduce((s,h)=>s+calcAreaPts(h),0));\n  });\n}\n// 読込直後に、保存されている面積が現在の縮尺での計算値と合っているかを調べ、合っていなければ警告して再計算を選ばせる\nfunction _staleAreaCheck(){\n  try{\n    if(!shapes.length)return;\n    let n=0,sumOld=0,sumNew=0;\n    shapes.forEach(sh=>{\n      const calc=Math.max(0,calcAreaPts(getOuter(sh))-getHoles(sh).reduce((s,h)=>s+calcAreaPts(h),0));\n      const old=sh.area||0;\n      sumOld+=old;sumNew+=calc;\n      if(Math.abs(calc-old)>0.001&&Math.abs(calc-old)>Math.abs(calc)*0.001)n++;\n    });\n    if(!n)return;\n    const dn=Math.round(scaleDenom*100)/100;\n    customConfirm(\n      `⚠ 面積のズレを検出しました\\n\\n現在の縮尺(1/${dn})で計算し直すと、${n}件の図形で\\n画面の面積と合いません。\\n画面の合計 ${sumOld.toFixed(3)} m² → 再計算後 ${sumNew.toFixed(3)} m²\\n（Excel出力は再計算後の値になります）\\n\\n画面の面積を再計算しますか？`,\n      ()=>{_recalcAllAreas();updSidebar();redraw();toast('✅ 面積を再計算しました',3000);},\n      ()=>{toast('⚠ 画面の面積とExcel出力の面積がズレる可能性があります',4000);},\n      '再計算する','そのままにする');\n  }catch(e){console.warn('[A126] 面積チェック失敗',e);}\n}\nfunction pushUndo(){");
html=rep(html,"                _curRS=_effVecScale(pg);\n","                _curRS=_effVecScale(pg);\n                _staleAreaCheck(); // A126: _curRS確定後に面積チェック\n");
html=rep(html,"            .catch(()=>{/* 非致命的：pdfDocが無くても既存の図形編集・保存は可能 */});\n        }\n      };","            .catch(()=>{/* 非致命的：pdfDocが無くても既存の図形編集・保存は可能 */});\n        }else{_staleAreaCheck();} // A126: PDFが無い場合の面積チェック\n      };");
html=rep(html,"      applyArecData(data);\n      toast(`📂 ${shapes.length}件読込完了`);","      applyArecData(data);\n      toast(`📂 ${shapes.length}件読込完了`);\n      _staleAreaCheck(); // A126: 読込後の面積チェック");
html=rep(html,"      const sample=samplePoints[i];\n      for(const r of result){\n        if(ptInPolyStrict(sample.x,sample.y,r.outer,SF)){r.holes.push(p);break;}\n      }","      const sample=samplePoints[i];\n      // A126: 入れ子(外周>穴>島>島の穴)では、穴を「最初に見つかった外周」ではなく「それを含む最も内側(面積最小)の外周」に割り当てる\n      let best=null,bestA=Infinity;\n      for(const r of result){\n        if(ptInPolyStrict(sample.x,sample.y,r.outer,SF)){\n          let a=0;const q=r.outer;\n          for(let k=0;k<q.length;k++){const l=(k+1)%q.length;a+=q[k].x*q[l].y-q[l].x*q[k].y;}\n          a=Math.abs(a)/2;\n          if(a<bestA){bestA=a;best=r;}\n        }\n      }\n      if(best)best.holes.push(p);");
html=rep(html,"const doc=new jsPDF({orientation:landscape?'l':'p',unit:'mm',format:'a4'});","const doc=new jsPDF({orientation:landscape?'l':'p',unit:'mm',format:'a4',compress:true}); // A126: 圧縮を有効に(無圧縮だと三角分割図PDFが約9.8MBになる)");
html=rep(html,"const ANGLE_TOL=0.5*Math.PI/180; // 0.5°の許容誤差","const ANGLE_TOL=0.01*Math.PI/180; // A126: 長方形とみなす許容角 0.5°→0.01°(傾いた台形をW×Hで出すと式と答えが合わなくなるため)");
html=repIn(html,'function customConfirm(msg,onYes,onNo){',3500,'>キャンセル</button>`',">${noLabel||'キャンセル'}</button>`");
html=repIn(html,'function customConfirm(msg,onYes,onNo){',3500,'>OK</button>`',">${yesLabel||'OK'}</button>`");
html=rep(html,'function customConfirm(msg,onYes,onNo){','function customConfirm(msg,onYes,onNo,yesLabel,noLabel){');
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
fs.writeFileSync(OUT+'Arecal_Touch_A126.html',outHtml);
fs.writeFileSync(OUT+'Sub/placement_v38.js',pr.slim);
const hdr=`Arecal コメント履歴 (A126 時点。A121で移したものを引継ぎ)
================================================================
本体(Arecal_Touch_A126.html / Sub/placement_v38.js)から移した、30文字以上のコメントの原文です。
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
fs.writeFileSync(OUT+'Arecal_Comments_A126.txt',txt);
fs.mkdirSync(OUT+'原本_コメント付き',{recursive:true});
fs.writeFileSync(OUT+'原本_コメント付き/Arecal_Touch_A126_コメント付き.html',ORIG_HTML);
fs.writeFileSync(OUT+'原本_コメント付き/placement_v38_コメント付き.js',ORIG_P);
console.log('出力OK');
