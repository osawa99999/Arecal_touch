/**
 * ================================================================
 *  AreCal (placement.js) — 免責事項および利用上の注意
 * ================================================================
 *  本ソフトウェア（AreCalの配置モード拡張）は、大崎建設株式会社
 *  ICT推進室が独自に開発したものであり、同社内での使用を
 *  目的としています。
 *
 *  ・本ソフトウェアは現状のまま提供されるものとし、その動作、精度、完全性
 *    についていかなる保証も行いません。
 *  ・本ソフトウェアの使用または使用不能により生じた、直接的・間接的損害
 *    （データの損失、業務の中断、計算結果の誤りに起因する損害等を含みます
 *    がこれらに限りません）について、開発者および開発元は一切の責任を負い
 *    ません。使用は利用者ご自身の責任において行ってください。
 *  ・本ソフトウェアの著作権は開発元に帰属します。開発元の事前の許可なく、
 *    本ソフトウェア（本ファイルおよび関連する一式のファイルを含みます）を
 *    複製、転載、再配布すること、ならびに改変・翻案の上で二次的著作物を
 *    作成し利用・頒布することを固く禁じます。
 * ================================================================
 *
 * placement.js — AreCal 配置モード拡張 (ARECALAY_VER は下の const を参照)
 * 変更履歴(v0.0067以前〜A041までの詳細)は Arecal_Touch_変更履歴.md に移動した(A049)。
 */
(function () {
  'use strict';

  const ARECALAY_VER = '0.0110'; // A120: Arela保存・読込の起動モード用に、配置モード中かどうかをHTML側から読める window._pmIsActive を追加(動作変更なし)。(旧)A109: ツールのキャンセル時に「↩ ○○をキャンセル」を全経路で表示(矢印/線/円/テキスト/図形/距離計測/入出力/入れ替え/テキスト入力)。(旧)A105: 入出力メニューの暗転中は作業エリア全体でホバー処理を止める。(旧)A104: 上部テキスト窓(#status-bar)の上では下の図形のホバー処理をしない。(旧)A094: 左UI下部の横幅・ボタンの見た目を面積モードに統一。(旧)A093: グリップのホバーツールチップ・カーソル統一(ホバー=パー/ドラッグ中=グー)・左UI下部の並び替え。(旧)A092: 図形選択ダイアログをEscキーで閉じられるように(右クリックと同じ)。(旧)A090: 選択中オブジェクトの点滅をやめ、常時表示の太い縁取り(ハロー)に変更。種別表示の「半透明」と選択が衝突して表示が崩れる問題を解消(線・矢印・円・テキスト・機械の全5種)。(旧)A089: 右UIの操作ガイドの「レイアウトモード」を「配置モード」に統一(画面上の名称は「面積モード」「配置モード」の2つ)。(旧)A086: dat(重機データ)の遅延読込に対応(HTML側のwindow.ARECAL_DAT_LAZYがtrueなら起動時に読まず、_pmEnsureMachinery()で読む。読込の二重実行防止。配置モードに入る時にdat未読込なら待つ)。(旧)A080: ①重機等の寸法をiPad等のRS縮小(_curRS)に追従(_getMachScale/_pxToM) ②iPad/Androidの文字入力ダイアログ対策(画面外に出る・文字が反映されない)。それ以外無変更 / (旧)A077: PDF出力のSTEP見出しをjsPDFの実テキストからcanvas描画(画像)へ変更(PDFに実テキストを残さない)。それ以外無変更 / (旧)A076: 制限付きPDF(パスワード保護)対応(PDF出力前の専用注意表示、出力範囲に図形・配置オブジェクトが無い場合の出力中止)。それ以外無変更 / (旧)A073: 先頭の免責コメントの名称をAreCalに統一したのみ(コメントのみ。ロジック無変更) / (旧)A072: 画面表示の名称統一のみ(Arecalay→「配置モード」、AreCal→「面積モード」/Arecal)。ロジック無変更 / (旧)A069: 表示順序ヒントの文字サイズ(.68em)・色(#888)・中央揃えをArecal側に統一のみ / (旧)A068: 文言の改行位置を固定(表示順序ヒント/操作ガイド矢印キー行/評価・要望ツールチップ)のみ。ロジック無変更 / (旧)A065: 表示文言の送り仮名統一(読込)のみ。ロジック無変更 / (旧)A057: ①Androidの長押しで発火するcontextmenuを右クリック扱いしない(touch/penでは無視) ②配置モードのパネル見出しのバージョン表記を削除(左上ロゴ横に表示済みのため) / (旧)A052: ①図形/矢印/線/円/テキストは1個配置するごとにツール終了(連続配置を廃止)+Enterで直前のツールをリピート ②種別表示の色付き丸を白丸に統一 / (旧)A051: dat読込に進捗イベント(arecalay:machinery-progress)と段階別の所要時間(timing)を追加。読込自体のロジック(fetch→GZIP展開→JSON.parse)は不変 / (旧)A050: ①キャンセル後に「図形」ボタンのONが残る不具合を修正(syncToolBtnsに図形ボタンを追加) ②Space押しっぱなし状態の固着対策(タッチ/ペンのpointerdownで解除、keydown/keyupにe.key判定を併用) / (旧)A049: ヘッダの変更履歴を外部mdへ移動(動作変更なし) / (旧)A048: 円・線の既定色を矢印と同じCOLORS[0]に戻した(DEF_RED廃止。色循環で元の色に戻らない問題の回避) / (旧)A046: タッチ操作時は仮想線/仮想重機(プレビュー)を出さない+線・矢印の1点目でトースト案内 / (旧)A045: 表示順序のヒント文をマウス/タッチで出し分け(移動ボタンはHTML側CSSでマウス時に非表示) / (旧)A043: 線の仮想線(1点目の後のプレビュー)と始点ドットを赤に / dat読込の所要時間ログ追加 / (旧)A042: 円・線の既定色を赤(DEF_RED)に / Arecalay→Arecal復帰時に操作ガイド・全体表示ボタンの表示を再適用 / (旧)A041: dat自動読込の失敗理由ログ+1回再試行 / (旧)A039: 新規配置クリック・矢印/線/円/テキスト移動にも作図エリア外拒否を拡張 / (旧)A038: 作図エリア外ドロップ拒否(endDrag) / (旧)A037: window._pmResetAll追加(新PDF開始時の全消去)
  // (旧コメント) // A019(AreCal_Touch): デッドコード整理。_drawFills/_drawStrokesの
  // polygon解析重複を_forEachSvgPolygonへ共通化(挙動変更無し)
  window._pmVersion = ARECALAY_VER;
  const COLORS      = ['#ff4081','#e8a020','#188C1C','#1B3EAB','#aaaaaa','#ff8c00','#111111'];
  // A048: 円・線の既定色は矢印と同じCOLORS[0]。(A042〜A047のDEF_REDは廃止。COLORS外の色だと、色ドットで色循環した後に元の色へ戻れないため)
  const PM_UNDO_MAX = 30;
  
  const ARROW_LW    = [7, 14, 21, 33, 57, 90];  // v0.0055: 呼称0(index0)を新設。太さは元に戻す（矢じりだけ拡大方針に変更）
  const LINE_LW     = [4, 7, 10, 14, 21, 33, 57, 90];   // v0.0055: 呼称0(index0)を新設。線を7段階化(3~7は矢印の太さ1~5と同じ値)
  const TEXT_FS     = [20, 40, 56, 80, 112, 160]; // v0.0048: 呼称0のサイズを20pxに変更(index0=呼称0)

  let placementMode = false;
  let pmIoMenuOpen = false, pmIoWriteOpen = false; // v0.0408: 入出力メニュー統一用
  let _pmExporting  = false; // true の間は編集補助線(複写の黄色連結バー等)を描画しない
  // PDF出力時のArecalayオブジェクト(ベクトル)の線の太さ。1=細い/2=中間(デフォルト)/3=太い
  // 従来の固定線幅(0.5 / 0.8)が「3=太い」の見た目に相当するため、1.0を基準に縮小する比率で管理
  let pmLineWeightLevel = 2;
  const PM_LINE_WEIGHT_RATIO = {1: 0.5, 2: 0.75, 3: 1.0};

  // 選択中オブジェクトの強調表示(A090): 点滅をやめ、常時表示の「太い縁取り(ハロー)」に変更。
  // 点滅は選択中の不透明度を上書きするため、種別表示の「半透明」と衝突して表示が崩れていた。
  // ハローは本体の不透明度(種別表示の半透明など)には一切触れず、本体の下に別描画する。色・太さはここの2変数で調整できる。
  let PM_SELECT_HALO_COLOR = 'rgba(255,176,0,.75)'; // 縁取りの色(琥珀色)
  let PM_SELECT_HALO_PX    = 8;                     // 縁取りの追加の太さ(画面px・ズームに依らず一定)。本体の線幅にこの分を足す
  let _pmHaloPass = false;                          // 機械(SVG)のハロー描画中だけtrue
  function _haloExtra() { const {zoom} = getState(); return PM_SELECT_HALO_PX / Math.max(zoom, 0.005); }
  function _haloArrow(s, t, lw, dir) {
    const ex = _haloExtra();
    pmCtx.save();
    pmCtx.globalAlpha = 1;
    pmCtx.strokeStyle = PM_SELECT_HALO_COLOR; pmCtx.fillStyle = PM_SELECT_HALO_COLOR;
    pmCtx.lineWidth = lw + ex; pmCtx.lineCap = 'round'; pmCtx.lineJoin = 'round';
    pmCtx.beginPath(); pmCtx.moveTo(s.cx, s.cy); pmCtx.lineTo(t.cx, t.cy); pmCtx.stroke();
    const hw = Math.max(21, lw * 3.3), hwA = 0.52; // drawArrowRawと同じ矢じり寸法
    const heads = dir === 'rev' ? [[t, s]] : dir === 'both' ? [[s, t], [t, s]] : [[s, t]];
    heads.forEach(([f, to]) => {
      const a = Math.atan2(to.cy - f.cy, to.cx - f.cx);
      pmCtx.beginPath();
      pmCtx.moveTo(to.cx, to.cy);
      pmCtx.lineTo(to.cx - hw * Math.cos(a - hwA), to.cy - hw * Math.sin(a - hwA));
      pmCtx.lineTo(to.cx - hw * Math.cos(a + hwA), to.cy - hw * Math.sin(a + hwA));
      pmCtx.closePath(); pmCtx.fill(); pmCtx.stroke();
    });
    pmCtx.restore();
  }
  let annotMode     = null;
  let _pmLastTool   = null; // A052: Enterキーでリピートする「直前に使ったツール」{mode, assetId?}
  let arrowStart    = null;
  let lineStart     = null;
  // 矢印の「向き変更ヒント」トースト：連続で出るとウザいので前回表示から一定時間は再表示しない
  let _lastArrowDirToastAt = 0;
  let _lastLineStyleToastAt = 0; // 線の「線種変更ヒント」トースト用(同じクールダウン時間を流用)
  const ARROW_DIR_TOAST_COOLDOWN_MS = 5 * 60 * 1000; // 5分
  let previewPos    = null;
  let steps         = [[],[],[],[],[]];
  let currentStep   = 0;
  let annCounter    = 0;
  let pmUndoStack   = [];
  let pmRedoStack   = [];
  let spaceHeld     = false;
  let pixelScale    = 1;
  let pdfCvLeft     = 0;
  let pdfCvTop      = 0;
  let pmCpad        = 0; // v0.0411: 17) syncPmCvで確定する実際の描画オフセット量(draw-cv追従時のみ_CPAD、それ以外0)
  let _pmLastMouseCX = null, _pmLastMouseCY = null; // v0.0413: 3) 距離測定ゴムラインをpmCv側に描画するための現在マウス位置
  let selectedUuids = new Set();
  // A014: 更追4対応。Arecal同様の「選択→移動ボタン→対象選択」スワップ方式の入れ替え機能。
  let _pmReorderActive  = false;
  let _pmReorderPickUuid = null;
  let defArrowStep  = 1;
  let defLineStep   = 1;
  let defTextStep   = 1;
  let defTextColor  = COLORS[5]; // テキストの前回使用色を記憶して次回のデフォルトにする
  let machineryData = {};
  let selectedAssetId = null;
  let _mpLastCat    = 'all'; // オブジェクト選択モーダルの前回カテゴリーを記憶
  let _mpLastDiv    = 'all'; // オブジェクト選択モーダルの前回区分を記憶
  let _mpThumbLevel = 1;     // オブジェクト選択モーダルのサムネイル倍率(1/1.5/2)

  let hoverUuid     = null;
  let dragState     = null;
  let _pmGripTipEl  = null; // A093: グリップホバー用ツールチップ要素(#pm-grip-tip)

  let lastClickMs   = 0;
  let lastClickUuid = null;

  let pmCv = null, pmCtx = null;
  // v0.0466: syncPmCvはrAFループから毎フレーム(placementMode中は無条件で永久に)呼ばれるため、
  // 同じ静的なcanvas要素(#pdf-cv/#draw-cv、ページ内で1個だけ・再生成されない)への
  // getElementByIdをフレーム毎に行うのは無駄。一度だけ取得してキャッシュする(挙動は不変)。
  let _pmPdfElCache = null, _pmDrawCvCache = null;
  // v0.0467: startPmLoopが「変化の有無に関わらず毎フレーム無条件で描画し続ける」問題への対応。
  // 個別のミューテーション箇所を全て洗い出す(見落としリスクが高い)代わりに、
  // 「ユーザー操作は必ず何らかのDOMイベントを伴う」という前提のもと、幅広いイベント種別の
  // 発生時刻だけを記録し、直近_PM_IDLE_GRACE_MS以内に何かしら操作があった場合のみ
  // syncPmCv()+renderPmLayer()を実行する。操作が無ければ完全に描画をスキップする(要件：
  // 「全く触ってない状態では止める」)。ドラッグ・ホバー追従中はpointermove自体が
  // 継続発火し続けるため、動きが必要な間は従来通り毎フレーム描画される。
  let _pmLastActive = 0;
  const _PM_IDLE_GRACE_MS = 400;
  function _pmMarkActive(){ _pmLastActive = performance.now(); }
  let pmRightPanel = null, pmLeftPanel = null;

  function hookSetStatus() {
    if (typeof window.setStatus === 'function' && !window._origSetStatus) {
      window._origSetStatus = window.setStatus;
      window.setStatus = function(msg) {
        if (!msg || msg === '') {
          if (placementMode) {
            window._origSetStatus('🏗 配置モード');
          } else {
            window._origSetStatus('📐 面積モード ｜ ツールを選択してください');
          }
        } else {
          window._origSetStatus(msg);
        }
      };
      window.setStatus('');
    }
  }

  function applyTheme(isArecalay) {
    const themeStyleId = 'arecalay-theme-style';
    let styleEl = document.getElementById(themeStyleId);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = themeStyleId;
      document.head.appendChild(styleEl);
    }
    
    if (isArecalay) {
      styleEl.innerHTML = `
        :root {
          --blue: #4caf50 !important;
        }
        #status-bar {
          background: #1b3320 !important;
          border-bottom: 2px solid #4caf50 !important;
          color: #dcedc8 !important;
        }
        #tot-wrap {
          background: rgba(76, 175, 80, 0.1) !important;
        }
        #union-btn {
          background: rgba(76, 175, 80, 0.18) !important;
          color: #a5d6a7 !important;
        }
        /* A008: マスター指摘 — AreCal本体側でA003にて全:hoverルールをsticky hover対策として
           @media(hover:hover)で囲ったが、この#union-btn:hoverはArecalayテーマ適用時に
           !important付きで後から上書きするため、メディアクエリの外にあると対策が効かなく
           なってしまう(Arecalayモード中だけ症状がぶり返す)。同じ対策をここにも適用する。 */
        @media (hover:hover) and (pointer:fine){
          #union-btn:hover {
            background: rgba(76, 175, 80, 0.4) !important;
            color: #fff !important;
          }
        }
        .sc-badge {
          background: rgba(76, 175, 80, 0.2) !important;
          color: #a5d6a7 !important;
        }
        #sh-list li.selected {
          background: #1b3320 !important;
          border-left-color: #81c784 !important;
        }
        .sh-area {
          color: #a5d6a7 !important;
        }
      `;
    } else {
      styleEl.innerHTML = ``;
    }
  }

  function getPaperScale() {
    // v0.0411: 17) pmCvはdraw-cv追従でサイズが拡張(_CPAD込み)されたため、
    // 紙面サイズの基準は従来通りpdf-cv(実PDFページ寸法)から取る
    const pdfEl = document.getElementById('pdf-cv');
    if (!pdfEl || !pdfEl.width) return 1;
    return Math.max(Math.min(pdfEl.width, pdfEl.height) / 2000, 0.1);
  }

  function init() {
    hookSetStatus();
    buildPmCanvas();
    buildRightPanel();
    buildLeftPanel();
    registerEvents();
    startPmLoop();
    window._pmSaveData          = pmSaveJSON;
    window._pmLoadData          = pmLoadJSON;
    window._pmBuildSaveData     = buildPmSaveData;
    window._pmApplyData         = applyPmData;
    window._pmToggle            = togglePlacementMode;
    window._pmIsActive          = () => !!placementMode; // A120: Arela保存時のモード記録・読込時のモード切替判定用
    window._pmLoadMachineryFile = loadMachineryFile;
    window._pmMachineryCount    = () => Object.keys(machineryData).length;
    window._pmEnsureMachinery   = () => tryAutoLoadMachinery(); // A086: dat遅延読込(HTML側から呼ぶ。読込済み/読込中なら何もしない)
    // A008: マスター指摘 — AreCal本体の常設キャンセルボタン(追1対応、A003)はAreCal側の状態
    // (drawing/distMode等)しか見ておらず、Arecalay側だけがキャンセル可能な状態(注釈モード中・
    // 機器ピッカー表示中・入出力メニュー展開中)ではボタンが表示されないままだった。
    // AreCal側のポーリング判定にこれを組み込めるよう公開する。
    window._pmHasCancelable     = () => !!(annotMode || pmIoMenuOpen || document.getElementById('pm-machinery-picker') || _pmReorderActive);
    // A014: 更追4対応。AreCal側から、Arecalayの入れ替えモードを強制終了できるよう公開
    // (モード切替(AreCal⇄Arecalay)時に暗転オーバーレイが残留するのを防ぐため)。
    window._pmEndReorderMode    = _pmEndReorderMode;
    // A037: 新PDF開始時の全消去(AreCal側のloadPDF(file,true)から呼ばれる)
    window._pmResetAll          = pmResetAllForNewPdf;
    // A086: 遅延読込モード(window.ARECAL_DAT_LAZY)では起動時に読まない(PDF読込後などにHTML側が_pmEnsureMachineryで読む)
    if (!window.ARECAL_DAT_LAZY) tryAutoLoadMachinery();
  }

  // v0.0027: Dat読込状況の変化をAreCal本体側(#dat-gate)へ知らせるイベント
  function _pmAnnounceMachineryStatus() {
    const count = Object.keys(machineryData).length;
    window.dispatchEvent(new CustomEvent('arecalay:machinery-status', {detail:{count, timing: window._datTiming || null}})); // A051: timing=段階別所要時間(診断用)
    return count;
  }

  // v0.0053: 重機データ(.dat)がGZIP圧縮されている場合に自動展開してからテキスト化する共通ヘルパー。
  // 先頭2バイトがGZIPマジックナンバー(0x1f,0x8b)かどうかで、圧縮版/従来の生テキスト版を自動判別する
  // (=旧来の非圧縮.datファイルも引き続きそのまま読み込める)。
  async function _decodeMachineryBytes(buf) {
    const bytes = new Uint8Array(buf);
    const isGzip = bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;
    if (isGzip) {
      if (typeof DecompressionStream !== 'function') {
        throw new Error('このブラウザはGZIP展開(DecompressionStream)に対応していません');
      }
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      const blob = await new Response(stream).blob();
      return await blob.text();
    }
    return new TextDecoder('utf-8').decode(bytes);
  }

  // A051: 起動画面(AreCal本体の#dat-gate)に進捗バーを出すため、本体を少しずつ読みながら進捗イベントを飛ばす。
  // 総量が分かるのは、Content-Lengthがあり、かつサーバーが追加圧縮(Content-Encoding)をしていない場合だけ
  // (追加圧縮があると、届くバイト数とContent-Lengthの単位が食い違うため)。分からない時はtotal=0(=不確定表示)。
  async function _readBodyWithProgress(resp, prog) {
    const len   = parseInt(resp.headers.get('content-length') || '0', 10) || 0;
    const enc   = resp.headers.get('content-encoding');
    const total = (len > 0 && !enc) ? len : 0;
    if (!resp.body || typeof resp.body.getReader !== 'function') {
      prog('download', 0, 0);
      return await resp.arrayBuffer();
    }
    const reader = resp.body.getReader();
    const chunks = []; let loaded = 0;
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      chunks.push(r.value); loaded += r.value.length;
      prog('download', loaded, total);
    }
    const out = new Uint8Array(loaded); let o = 0;
    for (const c of chunks) { out.set(c, o); o += c.length; }
    return out.buffer;
  }
  // A051: 重い同期処理(JSON.parse等)の前に、画面(進捗バーの文言)を1回描画させるための待ち。
  // タブが非表示でrequestAnimationFrameが止まっていても詰まらないよう、60msの保険付き。
  function _yieldPaint() {
    return new Promise(res => {
      let done = false; const f = () => { if (!done) { done = true; res(); } };
      try { requestAnimationFrame(() => setTimeout(f, 0)); } catch (_) {}
      setTimeout(f, 60);
    });
  }

  // v0.0054: 正規表現([\s\S]*の貪欲マッチ)をやめ、indexOf/lastIndexOfによる軽量な切り出しに変更。
  // 実測では正規表現でも指数関数的な遅延(ReDoS)は発生しない([\s\S]*は入れ子の量指定子が無いため該当しない)が、
  // indexOf方式の方が桁違いに高速(9MB級でも1ms未満)かつ今後データが増えても安全なため採用。
  function _extractMachineryObjectText(text) {
    const kw = 'MACHINERY_DATA';
    const kwPos = text.indexOf(kw);
    if (kwPos < 0) return null;
    const open = text.indexOf('{', kwPos);
    if (open < 0) return null;
    const close = text.lastIndexOf('}');
    if (close < open) return null;
    return text.substring(open, close + 1);
  }

  // A041: 失敗理由をconsole.warnに残す(旧: catch(_)で握りつぶしており、「見つかりません」の原因が追えなかった)。
  // 通信エラー・HTTP 5xx/408/429のみ1.5秒後に1回だけ再試行する(一時的な通信不調対策)。404や、読めたが
  // MACHINERY_DATAが無い場合は再試行しても無意味なので即「見つからない」扱い(file://運用では毎回fetch失敗するため、
  // その場合は再試行分1.5秒だけゲートの「読込中」表示が長くなる)。
  // A086: datの読込は常に1本にまとめる(読込中に別の場所から呼ばれても同じ読込を待つ／読込済みなら通信しない)。
  // 旧: Arela読込の保険などから呼ばれると、datを二重にダウンロードしてしまう恐れがあった。
  let _machInflight = null;
  function tryAutoLoadMachinery(isRetry) {
    if (isRetry === true) return _tryAutoLoadMachineryImpl(true);
    if (Object.keys(machineryData).length > 0) return Promise.resolve();
    if (_machInflight) return _machInflight;
    _machInflight = _tryAutoLoadMachineryImpl(false).finally(() => { _machInflight = null; });
    return _machInflight;
  }
  async function _tryAutoLoadMachineryImpl(isRetry) {
    let failReason = null, retryable = false;
    // A043: 「読込が遅い」原因の切り分け用に、段階ごとの所要時間(ms)をconsole.infoへ出す。
    // t1=応答ヘッダ到着(通信待ち) / t2=本体ダウンロード完了 / t3=GZIP展開+テキスト化 / t4=JSON.parse+移行
    const _t0 = performance.now(); let _t1=0,_t2=0,_t3=0,_t4=0,_size=0,_hdr='',_textLen=0; // _t0=ページ起動(navigationStart)からの経過ms
    const _prog = (phase, loaded, total) => { // A051: 起動画面の進捗バー用
      try { window.dispatchEvent(new CustomEvent('arecalay:machinery-progress', {detail:{phase, loaded:loaded||0, total:total||0}})); } catch (_) {}
    };
    try {
      _prog('wait');
      const resp = await fetch('./CalayMachineryData.dat', {cache:'no-cache'});
      _t1 = performance.now();
      _hdr = 'cache-control=' + resp.headers.get('cache-control') + ' / etag=' + (resp.headers.get('etag')?'有':'無') + ' / age=' + resp.headers.get('age') + ' / status=' + resp.status;
      if (resp.ok) {
        const buf  = await _readBodyWithProgress(resp, _prog);
        _t2 = performance.now(); _size = buf.byteLength;
        _prog('decode'); await _yieldPaint();
        const text = await _decodeMachineryBytes(buf);
        _t3 = performance.now(); _textLen = text.length;
        _prog('parse'); await _yieldPaint();
        const objText = _extractMachineryObjectText(text);
        if (objText) { machineryData = _migrateMachineryCategories(JSON.parse(objText)); _t4 = performance.now(); }
        else failReason = 'ファイルは読めたがMACHINERY_DATAが見つからない';
      } else {
        failReason = 'HTTP ' + resp.status;
        retryable = (resp.status >= 500 || resp.status === 408 || resp.status === 429);
      }
    } catch(err) {
      // file:// 運用など、fetchが失敗する環境では手動読込(#dat-gate)に委ねる
      failReason = String((err && err.message) || err);
      retryable = true;
    }
    {
      const f = x => Math.round(x);
      console.info('[A043] dat読込: 合計' + f(performance.now()-_t0) + 'ms'
        + (_t1 ? ' (通信待ち' + f(_t1-_t0) + ' / DL' + (_t2? f(_t2-_t1):'-') + ' / 展開' + (_t3? f(_t3-_t2):'-') + ' / parse' + (_t4? f(_t4-_t3):'-') + ')' : '')
        + ' size=' + _size + 'B ' + _hdr + (isRetry ? ' [再試行]' : ''));
      if (_t4) { // A051: 成功時のみ、段階別の所要時間(秒)を保存→statusイベントで起動画面へ(「遅い」の原因切り分け用)
        window._datTiming = { startAt:_t0/1000, wait:(_t1-_t0)/1000, dl:(_t2-_t1)/1000, unzip:(_t3-_t2)/1000, parse:(_t4-_t3)/1000,
                              total:(_t4-_t0)/1000, size:_size, textLen:_textLen, retry:!!isRetry };
      }
    }
    if (failReason && Object.keys(machineryData).length === 0) {
      console.warn('[A041] CalayMachineryData.dat の自動読込に失敗: ' + failReason + (isRetry ? '（再試行後）' : ''));
      if (retryable && !isRetry) {
        await new Promise(r => setTimeout(r, 1500));
        return _tryAutoLoadMachineryImpl(true);
      }
    }
    _pmAnnounceMachineryStatus();
  }

  function buildPmCanvas() {
    pmCv = document.createElement('canvas');
    pmCv.id = 'pm-cv';
    Object.assign(pmCv.style, {
      position:'absolute', display:'none', left:'0', top:'0',
      zIndex:'11', pointerEvents:'none', transformOrigin:'0 0',
      willChange:'transform' // v0.0051: iOS Safariでの再描画コンポジット不具合対策(AreCal側draw-cvと同じ対応)
    });
    const cvw = document.getElementById('cv-wrap');
    if (cvw) cvw.appendChild(pmCv);
    else document.body.appendChild(pmCv);
    pmCtx = pmCv.getContext('2d');
  }

  function syncPmCv() {
    const pdfEl = _pmPdfElCache || (_pmPdfElCache = document.getElementById('pdf-cv'));
    if (!pdfEl || !pmCv) return;
    // v0.0411: 17) 画面外表示エリア拡張(Arecalay側)
    // pmCvの「見た目サイズ・位置・変形」はAreCal本体のdraw-cv(_CPAD分拡張済み)に追従させる。
    // ただし pdfCvLeft/pdfCvTop/pixelScale は従来通り pdf-cv 基準のまま変更しない
    // (ann.x/ann.y等の格納座標はpdf-cv原点基準で保存されているため、ここを変えると
    //  マウス→格納座標の変換(hitTestCSS/getLogical等)が全てズレる。過去に事故った箇所)。
    // 描画時のオフセットはrenderPmLayer側でpmCtx.translate(pmCpad,pmCpad)として個別に加える。
    const dCv = _pmDrawCvCache || (_pmDrawCvCache = document.getElementById('draw-cv'));
    const refEl = dCv || pdfEl;
    if (pmCv.width  !== refEl.width)  pmCv.width  = refEl.width;
    if (pmCv.height !== refEl.height) pmCv.height = refEl.height;
    if (pmCv.style.width  !== refEl.style.width)  pmCv.style.width  = refEl.style.width;
    if (pmCv.style.height !== refEl.style.height) pmCv.style.height = refEl.style.height;
    if (pmCv.style.left   !== refEl.style.left)   pmCv.style.left   = refEl.style.left;
    if (pmCv.style.top    !== refEl.style.top)    pmCv.style.top    = refEl.style.top;
    pmCv.style.transform = refEl.style.transform;
    pmCpad = dCv ? (typeof _CPAD !== 'undefined' ? _CPAD : 0) : 0;

    const pr = pdfEl.getBoundingClientRect();
    pdfCvLeft  = pr.left;
    pdfCvTop   = pr.top;
    pixelScale = pr.width > 0 ? pdfEl.width / pr.width : 1;
  }

  function startPmLoop() {
    (function loop() {
      requestAnimationFrame(loop);
      if (!placementMode) return;
      // v0.0467: 直近_PM_IDLE_GRACE_MS以内に操作が無ければ、この回の描画をスキップして
      // 完全にアイドル状態にする(バッテリー・発熱対策)。
      if (performance.now() - _pmLastActive > _PM_IDLE_GRACE_MS) return;
      syncPmCv();
      renderPmLayer();
    })();
  }

  function buildRightPanel() {
    const sb = document.getElementById('sb');
    if (!sb) return;
    pmRightPanel = document.createElement('div');
    pmRightPanel.id = 'pm-right-panel';
    pmRightPanel.style.cssText = 'display:none;padding:0;padding-bottom:144px;';
    pmRightPanel.innerHTML = `
      <div class="card" style="border-left:3px solid #4caf50;">
        <h4 style="margin:0 0 8px;font-size:.82em;color:#4caf50;
                   display:flex;justify-content:space-between;align-items:center;">
          <span>🏗 配置モード</span>
          
        </h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
          <button id="pm-arrow-btn">↗ 矢印</button>
          <button id="pm-text-btn">💬 テキスト</button>
          <button id="pm-line-btn">📏 線</button>
          <button id="pm-circle-btn"><span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:transparent;border:2px solid #cacaca;margin-right:3px;vertical-align:-1px;"></span>円</button>
          <button id="pm-dist-btn">📐 距離測定</button>
          <button id="pm-machinery-btn">🏗 図形</button>
          <button id="pm-io-btn" style="grid-column:1/-1;">📁 入出力</button>
        </div>
        <!-- v0.0408: AreCal本体の入出力メニューと同じ見た目・挙動に統一 -->
        <div id="pm-io-menu" style="display:none;margin-top:6px;border:1px solid #446;border-radius:6px;overflow:hidden;">
          <div style="display:flex;gap:0;">
            <button class="io-top-btn" id="pm-io-read-btn" style="flex:1;border-radius:0;border:none;border-right:1px solid #446;">📥 読込</button>
            <button class="io-top-btn" id="pm-io-write-btn" style="flex:1;border-radius:0;border:none;">📤 書出</button>
          </div>
          <div id="pm-io-write-sub" style="display:none;padding:4px;">
            <button class="io-sub-btn" id="pm-save-btn"
              style="background:rgba(30,80,180,.22);border-color:#3060b060;color:#80b0f0;">
              💾 保存（Arela）</button>
            <button class="io-sub-btn" id="pm-pdf-btn"
              style="background:rgba(60,140,60,.18);border-color:#3a7a3a;color:#80e080;">
              🖨 PDF出力</button>
          </div>
        </div>

        <div id="pm-arrow-default-ctrl" style="display:none;margin-top:8px;
          border-top:1px solid #2a2a2a;padding-top:6px;">
          <div style="font-size:.74em;color:#CACACA;margin-bottom:4px;">デフォルト太さ</div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button id="pm-arrow-step-dn" style="width:22px;height:22px;font-size:.9em;display:inline-flex;align-items:center;justify-content:center;padding:0;">◀</button>
            <span id="pm-arrow-step-lbl" style="flex:1;text-align:center;font-size:.8em;color:#4caf50;line-height:22px;">1</span>
            <button id="pm-arrow-step-up" style="width:22px;height:22px;font-size:.9em;display:inline-flex;align-items:center;justify-content:center;padding:0;">▶</button>
          </div>
        </div>

        <div id="pm-line-default-ctrl" style="display:none;margin-top:8px;
          border-top:1px solid #2a2a2a;padding-top:6px;">
          <div style="font-size:.74em;color:#CACACA;margin-bottom:4px;">デフォルト太さ</div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button id="pm-line-step-dn" style="width:22px;height:22px;font-size:.9em;display:inline-flex;align-items:center;justify-content:center;padding:0;">◀</button>
            <span id="pm-line-step-lbl" style="flex:1;text-align:center;font-size:.8em;color:#4caf50;line-height:22px;">1</span>
            <button id="pm-line-step-up" style="width:22px;height:22px;font-size:.9em;display:inline-flex;align-items:center;justify-content:center;padding:0;">▶</button>
          </div>
        </div>

        <div id="pm-text-default-ctrl" style="display:none;margin-top:8px;
          border-top:1px solid #2a2a2a;padding-top:6px;">
          <div style="font-size:.74em;color:#CACACA;margin-bottom:4px;">デフォルト文字サイズ</div>
          <div style="display:flex;align-items:center;gap:6px;">
            <button id="pm-text-step-dn" style="width:22px;height:22px;font-size:.9em;display:inline-flex;align-items:center;justify-content:center;padding:0;">◀</button>
            <span id="pm-text-step-lbl" style="flex:1;text-align:center;font-size:.8em;color:#4caf50;line-height:22px;">1</span>
            <button id="pm-text-step-up" style="width:22px;height:22px;font-size:.9em;display:inline-flex;align-items:center;justify-content:center;padding:0;">▶</button>
          </div>
        </div>

        <div style="margin-top:8px;border-top:1px solid #2a2a2a;padding-top:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-size:.74em;color:#CACACA;">面積モード図形の濃度</span>
            <span id="pm-opacity-val" style="font-size:.74em;color:#4caf50;">50%</span>
          </div>
          <input type="range" id="pm-opacity-slider"
            min="0" max="100" value="50" step="5"
            style="width:100%;accent-color:#4caf50;height:4px;cursor:pointer;">
        </div>
      </div>

      <div id="pm-copy-area" style="display:none;margin-top:6px;padding:6px;
        border:1px solid #2a4a2a;border-radius:4px;background:rgba(76,175,80,.08);">
        <div style="font-size:.72em;color:#7ec87e;margin-bottom:5px;">
          <span id="pm-sel-count">0</span>件選択中</div>
        <button id="pm-copy-btn" style="width:100%;padding:6px;font-size:.76em;
          background:rgba(76,175,80,.2);border:1px solid #4caf50;
          color:#4caf50;border-radius:4px;cursor:pointer;">📋 他のSTEPにコピー</button>
      </div>

      <!-- A009: 6番対応。AreCal本体側(op-guide-pc/op-guide-touch)と同じ考え方で、PC向け(キーボード
           前提)文言とタッチ向け文言を分けて用意し、JS側(タッチ検出)で出し分ける。 -->
      <div id="pm-layout-info" class="card" style="font-size:.7em;line-height:1.9;color:#CACACA;">
        <b style="color:#CACACA;">操作ガイド（配置モード）</b><br>
        クリック：図形を選択<br>
        ドラッグ：グリップを掴んで移動・変形<br>
        矢印キー：選択中を微調整移動<br>（Shiftで大きく）<br>
        Del/Backspace：選択中の図形を削除<br>
        <span style="color:#CACACA;font-size:1.15em;line-height:1.5;">面積モードで描いた図形は<br>このモードでは操作不可</span>
      </div>
      <div id="pm-layout-info-touch" class="card" style="font-size:.7em;line-height:1.9;color:#CACACA;display:none;">
        <b style="color:#CACACA;">操作ガイド（配置モード・タッチ）</b><br>
        タップ：図形を選択<br>
        ドラッグ：グリップを掴んで移動・変形<br>
        <span style="color:#CACACA;font-size:1.15em;line-height:1.5;">面積モードで描いた図形は<br>このモードでは操作不可</span>
      </div>

      <!-- A009: 更追6対応。AreCal本体側にはあるのにArecalay側に無かった全体表示ボタンを追加。 -->
      <button id="pm-fit-btn" style="width:100%;margin-top:4px;padding:7px;
        background:rgba(33,150,243,.15);border:1px solid #2196f3;
        color:#7cc0ff;border-radius:4px;font-size:.8em;cursor:pointer;">🔍 全体表示</button>

      <button id="pm-clear-btn" style="width:100%;margin-top:4px;padding:7px;
        background:rgba(200,50,50,.15);border:1px solid #c03030;
        color:#ff6060;border-radius:4px;font-size:.8em;cursor:pointer;">🗑 全消去</button>

      <div class="card" style="padding:8px;margin-top:6px;">
        <button id="pm-feedback-btn"
          title="配置モードに関する評価・要望・バグ報告をお願いします。&#10;回答数によって今後の開発継続が決まります"
          onclick="window.open('https://docs.google.com/forms/d/e/1FAIpQLSe82_50OHAm-0qFG0e2rEeaOMYjyev3mmmlN0O7m-1sMQAJRA/viewform?usp=dialog','_blank')"
          style="width:100%;background:rgba(255,180,0,.15);border-color:#c8a000;color:#ffd060;font-size:.78em;padding:6px;">
          📝 評価・要望・バグ報告
        </button>
      </div>
    `;
    const _togWrap = document.getElementById('mode-toggle-wrap');
    if (_togWrap) {
      sb.insertBefore(pmRightPanel, _togWrap);
      _togWrap.style.background = '#242424'; 
      _togWrap.style.boxShadow = '0 -4px 10px rgba(0,0,0,0.4)';
    } else {
      sb.appendChild(pmRightPanel);
    }

    pmRightPanel.querySelector('#pm-arrow-btn').onclick     = () => _pmToggleToolBtn('arrow'); // A109
    pmRightPanel.querySelector('#pm-text-btn').onclick      = () => _pmToggleToolBtn('text'); // A109
    pmRightPanel.querySelector('#pm-line-btn').onclick      = () => _pmToggleToolBtn('line'); // A109
    pmRightPanel.querySelector('#pm-circle-btn').onclick    = () => _pmToggleToolBtn('circle'); // A109
    // A003(AreCal_Touchマスター実機報告): 矢印/線/円/テキストはsetAnnotMode()のトグルで
    // 再タップ=キャンセルになっているのに、図形(機器)ボタンだけopenMachineryPickerを毎回
    // 無条件に呼んでいたため、開いている状態で再タップすると毎回ダイアログが再生成されて
    // しまっていた(キャンセルにならない)。既に開いている時はcloseMachineryPickerを呼ぶよう修正。
    // A031: マスター報告「Arecalayの図形/入出力ボタンで距離測定がキャンセルされない」対応。
    // 矢印/線/円/テキストはsetAnnotMode()内で距離測定を強制OFFにしていたが、図形(機器)と入出力の
    // 2ボタンだけ対象外だったため、距離測定ONのままダイアログ/メニューが開いて競合していた。
    function _pmCancelDistIfOn() {
      if (typeof window._isDistModeOn === 'function' && window._isDistModeOn()
          && typeof window.setDistMode === 'function') {
        window.setDistMode(false);
        pmCv.style.cursor = 'default';
      }
    }
    pmRightPanel.querySelector('#pm-machinery-btn').onclick      = () => {
      _pmCancelDistIfOn();
      if (document.getElementById('pm-machinery-picker')) {
        closeMachineryPicker();
      } else {
        openMachineryPicker();
      }
    };
    pmRightPanel.querySelector('#pm-dist-btn').onclick      = () => {
      // v0.0409: 15) AreCal本体の距離測定機能をArecalayからも呼び出す
      cancelAnnotMode();
      closeMachineryPicker();
      if (typeof window.setDistMode === 'function') {
        const on = typeof window._isDistModeOn === 'function' ? window._isDistModeOn() : false;
        window.setDistMode(!on);
        if (on) _toast('↩ 距離計測をキャンセル', 800); // A109
        // v0.0413: 3) 距離測定ON時は即座に十字カーソルに、OFF時は通常カーソルに戻す
        pmCv.style.cursor = !on ? 'crosshair' : 'default';
      }
    };

    // v0.0412: 4) AreCal本体と同様、入出力メニューを開いている間は他の配置ツールを操作不可にする
    pmRightPanel.querySelector('#pm-io-btn').onclick = () => {
      _pmCancelDistIfOn(); // A031
      pmIoMenuOpen = !pmIoMenuOpen;
      pmRightPanel.querySelector('#pm-io-menu').style.display = pmIoMenuOpen ? 'block' : 'none';
      if (pmIoMenuOpen) {
        cancelAnnotMode();
        closeMachineryPicker();
        _lockPmToolButtons(true);
        // A032: AreCal本体と同様、上部コメントを表示し、コメント・入出力メニュー・タッチ用キャンセル
        // ボタン以外を暗転して操作不可を強調する
        _setStatus(_IS_TOUCH_DEVICE
          ? '📂 読込か書出を選択してください（「✕ キャンセル」ボタンで中止）'
          : '📂 読込か書出を選択してください（右クリックでキャンセル）');
        if (typeof window._ioDimShow === 'function') {
          window._ioDimShow([['#status-bar'], ['#pm-io-btn', '#pm-io-menu'], ['#touch-cancel-btn']],
            () => { closePmIoMenu(); _toast('↩ 入出力をキャンセル', 800); }); // A109: 暗転クリックでも
        }
      } else {
        closePmIoMenu();
        _toast('↩ 入出力をキャンセル', 800); // A109
      }
    };
    pmRightPanel.querySelector('#pm-io-read-btn').onclick = () => {
      closePmIoMenu();
      pmLoadJSON();
    };
    pmRightPanel.querySelector('#pm-io-write-btn').onclick = () => {
      pmIoWriteOpen = !pmIoWriteOpen;
      pmRightPanel.querySelector('#pm-io-write-sub').style.display = pmIoWriteOpen ? 'block' : 'none';
      pmRightPanel.querySelector('#pm-io-write-btn').classList.toggle('active', pmIoWriteOpen);
    };
    pmRightPanel.querySelector('#pm-pdf-btn').onclick       = () => {
      // PDF出力を押したら、進行中の他ツール(矢印/テキスト/オブジェクト配置)は全てキャンセルする
      cancelAnnotMode();
      closeMachineryPicker();
      doPdfExport();
      closePmIoMenu();
    };
    pmRightPanel.querySelector('#pm-save-btn').onclick      = () => {
      // v0.0409: 1) 保存形式をArelaに一本化。旧「オブジェクト(calay単体)」選択肢は廃止
      closePmIoMenu();
      if (typeof window.saveArela === 'function') {
        window.saveArela();
      } else {
        pmSaveJSON(); // 保険（AreCal本体側が読み込まれていない場合）
      }
    };
    pmRightPanel.querySelector('#pm-clear-btn').onclick     = pmClearAll;
    pmRightPanel.querySelector('#pm-copy-btn').onclick      = showCopyDialog;
    // A009: 更追6対応。AreCal本体側のfitScreen()をそのまま呼ぶ。
    const pmFitBtn = pmRightPanel.querySelector('#pm-fit-btn');
    if (pmFitBtn) pmFitBtn.onclick = () => { if (typeof fitScreen === 'function') fitScreen(); };

    // A009: 6番対応。AreCal本体側(op-guide-pc/op-guide-touch)と同じ考え方でタッチ環境を検出し、
    // 操作ガイドをタッチ向け文言に切り替える。
    if (('ontouchstart' in window) || navigator.maxTouchPoints > 0) {
      const infoPc    = pmRightPanel.querySelector('#pm-layout-info');
      const infoTouch = pmRightPanel.querySelector('#pm-layout-info-touch');
      if (infoPc)    infoPc.style.display = 'none';
      if (infoTouch) infoTouch.style.display = 'block';
    }

    pmRightPanel.querySelector('#pm-arrow-step-dn').onclick = () => {
      defArrowStep = Math.max(0,defArrowStep-1); // v0.0055: 呼称0を追加
      pmRightPanel.querySelector('#pm-arrow-step-lbl').textContent = defArrowStep;
    };
    pmRightPanel.querySelector('#pm-arrow-step-up').onclick = () => {
      defArrowStep = Math.min(5,defArrowStep+1);
      pmRightPanel.querySelector('#pm-arrow-step-lbl').textContent = defArrowStep;
    };
    pmRightPanel.querySelector('#pm-line-step-dn').onclick = () => {
      defLineStep = Math.max(0,defLineStep-1); // v0.0055: 呼称0を追加
      pmRightPanel.querySelector('#pm-line-step-lbl').textContent = defLineStep;
    };
    pmRightPanel.querySelector('#pm-line-step-up').onclick = () => {
      defLineStep = Math.min(7,defLineStep+1);
      pmRightPanel.querySelector('#pm-line-step-lbl').textContent = defLineStep;
    };
    pmRightPanel.querySelector('#pm-text-step-dn').onclick = () => {
      defTextStep = Math.max(0,defTextStep-1); // v0.0047: 呼称0を追加
      pmRightPanel.querySelector('#pm-text-step-lbl').textContent = defTextStep;
    };
    pmRightPanel.querySelector('#pm-text-step-up').onclick = () => {
      defTextStep = Math.min(5,defTextStep+1);
      pmRightPanel.querySelector('#pm-text-step-lbl').textContent = defTextStep;
    };

    const opSlider = pmRightPanel.querySelector('#pm-opacity-slider');
    if (opSlider) {
      opSlider.oninput = () => {
        const val = opSlider.value / 100;
        pmRightPanel.querySelector('#pm-opacity-val').textContent = opSlider.value + '%';
        const d = document.getElementById('draw-cv');
        if (d) d.style.opacity = val;
      };
    }
  }

  function buildLeftPanel() {
    const listArea = document.getElementById('list-area');
    if (!listArea) return;
    pmLeftPanel = document.createElement('div');
    pmLeftPanel.id = 'pm-left-panel';
    pmLeftPanel.style.cssText = 'display:none;flex-direction:column;flex:1;min-height:0;overflow:hidden;';
    pmLeftPanel.innerHTML = `
      <div id="pm-step-tabs" style="display:flex;gap:2px;padding:6px 6px 0;flex-shrink:0;">
        ${[1,2,3,4,5].map(n=>`
          <button data-step="${n-1}" style="flex:1;padding:4px 2px;font-size:.72em;
            border-radius:4px 4px 0 0;border:1px solid #333;border-bottom:none;
            background:rgba(255,255,255,.05);color:#CACACA;cursor:pointer;
            transition:background .15s;">
            S${n}<br><span class="pm-tab-cnt" data-step="${n-1}" style="font-size:.8em;color:#CACACA;">0</span>
          </button>`).join('')}
      </div>
      <div style="padding:4px 8px 5px;font-size:.68em;color:#888;text-align:center;border-bottom:1px solid #2a2a2a;
                  flex-shrink:0;">表示順序は上が前面です。<br><span class="hint-order-touch">表示順序の変更は、オブジェクトを選択し<br>「移動」ボタンを押した後、入れ替えたい<br>オブジェクト名を選択してください</span><span class="hint-order-mouse">表示順序の変更は、<br>一覧のオブジェクト名を<br>ドラッグ＆ドロップしてください</span></div>
      <!-- A014: 更追4対応。AreCal側のreorder-cancel-btnと同じ役割の、Arecalay専用の
           入れ替えキャンセルボタン。表示/非表示は_pmStartReorderPick/_pmEndReorderModeで制御。 -->
      <button id="pm-reorder-cancel-btn" style="display:none;width:calc(100% - 12px);margin:0 6px 4px;padding:6px;
        background:rgba(220,53,69,.92);color:#fff;border:none;border-radius:4px;
        font-size:.78em;font-weight:bold;flex-shrink:0;">✕ 入れ替えをキャンセル</button>
      <ul id="pm-placed-list" style="list-style:none;padding:6px;margin:0;
        flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:4px;font-size:.76em;"></ul>
      <div style="padding:6px 10px 5px;flex-shrink:0;border-top:1px solid #2a2a2a;">
        <button id="pm-vistype-btn" style="width:100%;padding:6px;font-size:.78em;border-radius:4px;
          background:rgba(255,255,255,.05);border:1px solid #444;color:#ccc;cursor:pointer;">🏷 種別表示</button>
      </div>
      <div style="padding:0 10px 5px;flex-shrink:0;">
        <button id="pm-gray-toggle" style="width:100%;padding:5px;font-size:.74em;border-radius:4px;
          background:rgba(150,150,150,.18);border:1px solid #888;color:#ccc;cursor:pointer;
          transition:background .2s;">🌫 PDFをグレースケール表示</button>
      </div>
      <div style="display:flex;gap:4px;padding:0 10px 8px;flex-shrink:0;">
        <button id="pm-undo-btn" class="hist-btn" disabled style="flex:1;padding:5px;font-size:.74em;border-radius:4px;
          background:rgba(255,180,0,.12);border-color:#c8960060;color:#c8a000;">↩ 元に戻す</button>
        <button id="pm-redo-btn" class="hist-btn" disabled style="flex:1;padding:5px;font-size:.74em;border-radius:4px;
          background:rgba(100,200,100,.1);border-color:#40804060;color:#70c070;">↪ やり直す</button>
      </div>
    `;
    listArea.parentElement.appendChild(pmLeftPanel);
    pmLeftPanel.querySelectorAll('#pm-step-tabs button').forEach(btn => {
      btn.onclick = () => switchStep(Number(btn.dataset.step));
    });
    pmLeftPanel.querySelector('#pm-undo-btn').onclick = pmUndo; // v0.0408: 右パネルから左パネル最下部へ移動
    pmLeftPanel.querySelector('#pm-redo-btn').onclick = pmRedo;
    // A014: 更追4対応。入れ替えモードのキャンセルボタン
    pmLeftPanel.querySelector('#pm-reorder-cancel-btn').onclick = () => { _pmEndReorderMode(); _toast('↩ 入れ替えをキャンセル', 800); }; // A109
    pmLeftPanel.querySelector('#pm-vistype-btn').onclick = openVisTypePanel; // v0.0409
    // v0.0457: AreCal本体の「PDFをグレースケール表示」トグル(#gray-toggle)と同じ pdfGrayscale
    // 変数・pdfCv要素を共有するボタンをArecalay側にも新設。どちらの画面でON/OFFしても
    // もう一方の見た目にも反映されるよう、クリック時に相互で見た目を同期する。
    const grayBtn = pmLeftPanel.querySelector('#pm-gray-toggle');
    _syncGrayBtn(grayBtn);
    grayBtn.onclick = () => {
      pdfGrayscale = !pdfGrayscale;
      const pdfCvEl = document.getElementById('pdf-cv');
      if (pdfCvEl) pdfCvEl.style.filter = pdfGrayscale ? 'grayscale(1)' : 'none';
      _syncGrayBtn(grayBtn);
      const arecalBtn = document.getElementById('gray-toggle');
      if (arecalBtn) arecalBtn.classList.toggle('on', pdfGrayscale);
    };
    updatePlacedList();
    updateTabUI();
  }

  // v0.0457: pm-gray-toggleの見た目(ON/OFF)を現在のpdfGrayscaleに合わせる
  function _syncGrayBtn(btn) {
    if (!btn) return;
    const on = !!pdfGrayscale;
    btn.classList.toggle('on', on);
    btn.style.background  = on ? 'rgba(76,175,80,.35)' : 'rgba(150,150,150,.18)';
    btn.style.borderColor = on ? '#4caf50' : '#888';
    btn.style.color       = on ? '#fff' : '#ccc';
  }

  function registerEvents() {
    // v0.0467: startPmLoopのアイドル検出用。ユーザー操作は必ずこのいずれかのイベントを伴う
    // という前提で、幅広く「活動があった」時刻だけを記録する(個別機能の洗い出しはしない)。
    ['pointerdown','pointermove','pointerup','wheel','keydown','click','input','change',
     'drop','dragover','dragstart','dragend'
    ].forEach(evt => document.addEventListener(evt, _pmMarkActive, {capture:true, passive:true}));
    window.addEventListener('resize', _pmMarkActive, {passive:true}); // resizeはdocumentにバブルしないためwindowに個別登録

    document.addEventListener('keydown', e => { if(e.code==='Space'||e.key===' ') spaceHeld=true;  }, {capture:true}); // A050: iOSのキーボード等でcodeが空になる場合に備えe.keyも判定
    document.addEventListener('keyup',   e => { if(e.code==='Space'||e.key===' ') spaceHeld=false; }, {capture:true});

    document.addEventListener('keydown', function(e) {
      if (!placementMode) return;
      if (e.key==='Delete'||e.key==='Backspace') {
        if (e.target && e.target.tagName === 'INPUT') return;
        e.stopPropagation();
        if (!annotMode && selectedUuids.size > 0) {
          pushPmUndo();
          steps[currentStep] = steps[currentStep].filter(a => !selectedUuids.has(a.uuid));
          selectedUuids.clear();
          updatePlacedList();
        }
        return;
      }
      // 選択中オブジェクトを矢印キーで微調整移動（Arecalay限定・Shiftで大きく移動）
      if (e.key==='ArrowUp'||e.key==='ArrowDown'||e.key==='ArrowLeft'||e.key==='ArrowRight') {
        if (e.target && (e.target.tagName==='INPUT' || e.target.tagName==='TEXTAREA' || e.target.isContentEditable)) return;
        if (!annotMode && selectedUuids.size > 0) {
          e.stopPropagation(); e.preventDefault();
          const { zoom: gz } = getState();
          const step = (e.shiftKey ? 10 : 1) / Math.max(gz, 0.01);
          let dx = 0, dy = 0;
          if (e.key==='ArrowUp')    dy = -step;
          if (e.key==='ArrowDown')  dy =  step;
          if (e.key==='ArrowLeft') dx = -step;
          if (e.key==='ArrowRight')dx =  step;
          pushPmUndo();
          steps[currentStep].forEach(a => {
            if (!selectedUuids.has(a.uuid)) return;
            if (a.type==='arrow' || a.type==='line') {
              a.x1 += dx; a.y1 += dy; a.x2 += dx; a.y2 += dy;
            } else if (a.type==='circle') {
              a.cx += dx; a.cy += dy;
            } else {
              a.lx += dx; a.ly += dy;
            }
          });
        }
        return;
      }
      if (e.ctrlKey && e.code==='KeyZ' && !e.shiftKey) { e.stopPropagation(); e.preventDefault(); pmUndo(); return; }
      if ((e.ctrlKey&&e.code==='KeyY')||(e.ctrlKey&&e.shiftKey&&e.code==='KeyZ')) {
        e.stopPropagation(); e.preventDefault(); pmRedo(); return;
      }
      if (e.key==='Escape') {
        // A092: 図形選択ダイアログ(pm-machinery-picker)が開いている間は、Escでそれを閉じる(背景の右クリック/クリックで閉じるのと同じ)。
        // モーダルなので他のEsc処理より先に判定する。
        if (document.getElementById('pm-machinery-picker')) {
          e.stopPropagation(); e.preventDefault();
          closeMachineryPicker();
          return;
        }
        // v0.0414: 2) 入出力メニュー展開中はまずそちらを閉じる(距離測定より優先。距離測定は
        // 入出力メニュー展開中は_lockPmToolButtonsでボタン自体が無効化されているため到達しない想定だが、念のため先に処理)
        if (pmIoMenuOpen) {
          e.stopPropagation();
          closePmIoMenu();
          _toast('↩ 入出力をキャンセル', 800);
          return;
        }
        // v0.0409: 15) 距離測定モード中はまずそちらをキャンセル(AreCal側の関数を呼ぶ)
        if (typeof window._isDistModeOn === 'function' && window._isDistModeOn()) {
          e.stopPropagation();
          window.setDistMode(false);
          _toast('↩ 距離計測をキャンセル', 800);
          return;
        }
        e.stopPropagation();
        document.getElementById('pm-text-float')?.remove();
        if (annotMode) _pmCancelAnnotWithToast(); // A109
        else { selectedUuids.clear(); updatePlacedList(); }
      }
    }, {capture:true});

    document.addEventListener('pointerdown', function(e) { // v0.0050: タブレット対応Step1でpointerdownに置換(中身は無変更)
      // A050: 「Space+ドラッグ=パン」はマウス操作専用。keyupを取りこぼしてspaceHeldが固着すると、
      // タッチ/ペンでも赤グリップ(オブジェクト移動)が全く効かなくなるため、指/ペンの接触時は必ず解除する。
      if (e.pointerType !== 'mouse') spaceHeld = false;
      if (!placementMode) return;
      const drawCv = document.getElementById('draw-cv');
      if (e.target !== drawCv && e.target !== pmCv) return;
      if (e.button===1) return;
      if (e.button===0 && spaceHeld) return;

      if (e.button===2) {
        // v0.0409: 15) 距離測定モード中は右クリック(1回戻る)をAreCal側に渡す
        if (typeof window._isDistModeOn === 'function' && window._isDistModeOn()) return;
        e.stopPropagation(); e.preventDefault();
        if (annotMode) { _pmCancelAnnotWithToast(); return; } // A109
        selectedUuids.clear(); updatePlacedList();
        return;
      }

      if (e.button===0) {
        if (annotMode) {
          e.stopPropagation();
          if (e.pointerType !== 'mouse') previewPos = null; // A046: タッチ/ペン操作ではプレビューを出さない
          handleCanvasClick(e);
        } else if (typeof window._isDistModeOn === 'function' && window._isDistModeOn()) {
          // v0.0413: 4) 距離測定モード中はArecalayのオブジェクト選択を完全に無効化し、
          // クリックをそのままAreCal本体の距離測定処理に渡す(選択が優先されて測定できないバグの修正)
          return;
        } else {
          const hit = hitTestCSS(e.clientX-pdfCvLeft, e.clientY-pdfCvTop);
          if (hit) e.stopPropagation();
          // v0.0051: 元は if(hit){...handleEditClick} で、何もない場所をクリックした時に
          // handleEditClick(e,null)が一切呼ばれず、内部の「!hit→selectedUuids.clear()」が
          // 常にデッドコードになっていた(選択解除する手段が無いバグ)。hit有無に関わらず必ず呼ぶよう修正。
          handleEditClick(e, hit);
        }
      }
    }, {capture:true});

    document.addEventListener('pointermove', function(e) { // v0.0050: タブレット対応Step1でpointermoveに置換(中身は無変更)
      if (!placementMode) return;
      _pmLastMouseCX = e.clientX; _pmLastMouseCY = e.clientY; // v0.0413: 3)
      if (dragState) {
        e.stopPropagation();
        handleDragMove(e);
        return;
      }
      // A104: 上部テキスト窓(#status-bar)の上では、下の図形のホバー(強調・グリップ説明・カーソル変化)をしない
      // A105: 入出力メニューの暗転中も、作業エリア全体でホバー処理をしない
      if ((typeof window._isIoDimActive === 'function' && window._isIoDimActive()) || (e.target && e.target.closest && e.target.closest('#status-bar'))) {
        hoverUuid = null; _hideGripTip();
        if (pmCv) pmCv.style.cursor = 'default';
        return;
      }
      // A046: タッチ/ペンはマウスと違い、指を離すと仮想線が止まって「確定したように」見えてしまう。
      // 点の登録は pointerdown 時点で完了しており、ドラッグでの確定はしない(タップ→タップのみ)ルールのため、
      // マウス以外ではプレビュー(仮想線・仮想重機)を出さない。
      const _nonMousePtr = (e.pointerType !== 'mouse');
      if (annotMode==='arrow' && arrowStart) {
        if (_nonMousePtr) { previewPos = null; return; }
        const _pos = getLogical(e);
        if (e.shiftKey && _pos) {
          const _dx = _pos.lx - arrowStart.lx, _dy = _pos.ly - arrowStart.ly;
          if (Math.abs(_dx) >= Math.abs(_dy)) _pos.ly = arrowStart.ly;
          else                              _pos.lx = arrowStart.lx;
        }
        previewPos = _pos;
        return;
      }
      if (annotMode==='line' && lineStart) {
        if (_nonMousePtr) { previewPos = null; return; }
        const _pos = getLogical(e);
        if (e.shiftKey && _pos) {
          const _dx = _pos.lx - lineStart.lx, _dy = _pos.ly - lineStart.ly;
          if (Math.abs(_dx) >= Math.abs(_dy)) _pos.ly = lineStart.ly;
          else                              _pos.lx = lineStart.lx;
        }
        previewPos = _pos;
        return;
      }
      if (annotMode==='machinery' && selectedAssetId) {
        previewPos = _nonMousePtr ? null : getLogical(e);
        return;
      }
      if (!annotMode) {
        // v0.0413: 3) 距離測定モード中はオブジェクトホバーによるカーソル変化(grab/pointer/move等)を
        // 一切行わず、常に十字カーソルを維持する
        if (typeof window._isDistModeOn === 'function' && window._isDistModeOn()) {
          pmCv.style.cursor = 'crosshair';
          _hideGripTip();
        } else {
          updateHoverCursor(e);
        }
      }
    }, {capture:true});

    // A105: 暗転を出す側(HTML)から呼ばれる。ホバー強調・グリップ説明を消す
    window._pmClearHover = function () { hoverUuid = null; _hideGripTip(); if (pmCv) pmCv.style.cursor = 'default'; };

    // A093: ツールチップ/ホバー状態の後始末(キャンバス離脱・ウィンドウのフォーカス喪失)
    if (pmCv) pmCv.addEventListener('mouseleave', () => { hoverUuid = null; _hideGripTip(); });
    window.addEventListener('blur', () => {
      spaceHeld = false;
      document.body.classList.remove('pm-dragging-cursor');
      _hideGripTip();
    });

    document.addEventListener('pointerup', function(e) { // v0.0050: タブレット対応Step1でpointerupに置換(中身は無変更)
      if (!placementMode || !dragState) return;
      e.stopPropagation();
      endDrag();
    }, {capture:true});

    document.addEventListener('contextmenu', function(e) {
      if (!placementMode) return;
      // A057: Androidはタッチの長押しでもcontextmenuが発火する(iOSは発火しない)。マウスの右クリックだけを
      // 「キャンセル」として扱い、タッチ/ペンの長押しは既定のメニューを抑止するだけにする。
      if (!document.body.classList.contains('ptr-mouse')) {
        if (e.target===pmCv || e.target===document.getElementById('draw-cv')) e.preventDefault();
        return;
      }
      // v0.0414: 2) 入出力メニュー展開中は右クリックでキャンセルできるようにする(キャンバス外でも可)
      if (pmIoMenuOpen) {
        e.preventDefault();
        closePmIoMenu();
        _toast('↩ 入出力をキャンセル', 800);
        return;
      }
      if (e.target===pmCv || e.target===document.getElementById('draw-cv')) {
        e.preventDefault();
      }
    }, {capture:true});
  }

  function togglePlacementMode(_afterDatWait) {
    // A086: 遅延読込モードで、まだdat(重機データ)が無い時は、読み終わるまで待ってから配置モードに入る
    // (HTML側の_datWaitThenが「読込中」の箱を出し、読めたら続きを呼び直す。失敗時は手動読込の案内になる)
    if (!placementMode && _afterDatWait !== true && window.ARECAL_DAT_LAZY
        && Object.keys(machineryData).length === 0 && typeof window._datWaitThen === 'function') {
      window._datWaitThen(() => togglePlacementMode(true));
      return;
    }
    if (!placementMode) {
      document.dispatchEvent(
        new KeyboardEvent('keydown', {key:'Escape',code:'Escape',bubbles:true,cancelable:true})
      );
      placementMode = true;
      enterPlacementMode();
    } else {
      placementMode = false;
      exitPlacementMode();
    }
  }

  function enterPlacementMode() {
    syncPmCv();
    pmCv.style.display = 'block';
    const _slider = document.getElementById('pm-opacity-slider');
    const _opVal = _slider ? _slider.value / 100 : 0.5;
    document.getElementById('draw-cv').style.opacity = _opVal;

    const sb = document.getElementById('sb');
    sb.querySelectorAll(':scope > *:not(#pm-right-panel):not(#mode-toggle-wrap)').forEach(el => {
      el.dataset.pmHidden='1'; el.style.display='none';
    });
    pmRightPanel.style.display = 'block';

    const listArea = document.getElementById('list-area');
    if (listArea) {
      // v0.0413: logo-areaも一緒に非表示にしてしまっていたのを修正(以前のセッションで混入したバグ)。
      // 元々はロゴが常時表示、その下にステップタブが並ぶ構成だったため、logo-areaは除外する
      listArea.parentElement.querySelectorAll(':scope > *:not(#pm-left-panel):not(#logo-area)').forEach(el => {
        el.dataset.pmHiddenLeft='1'; el.style.display='none';
      });
      if (pmLeftPanel) pmLeftPanel.style.display='flex';
    }
    updateTabUI();
    document.getElementById('cv-wrap').style.overflow = 'hidden';
    pmCv.style.pointerEvents = 'all';
    pmCv.style.cursor        = 'default';
    _toast('🏗 配置モード ON', 2000);

    applyTheme(true);
    _setStatus('');
    if (typeof window._onPmModeChange === 'function') window._onPmModeChange(true);
  }

  function exitPlacementMode() {
    pmCv.style.display = 'none';
    pmCv.style.pointerEvents = 'none';
    const d = document.getElementById('draw-cv');
    d.style.opacity='1'; d.style.cursor='';
    document.getElementById('cv-wrap').style.overflow = '';
    document.querySelectorAll('[data-pm-hidden]').forEach(el => { el.style.display=''; delete el.dataset.pmHidden; });
    pmRightPanel.style.display = 'none';

    const mb = document.getElementById('pm-machinery-btn');
    closeMachineryPicker();
    if (mb) mb.classList.remove('on');
    if (pmLeftPanel) pmLeftPanel.style.display='none';
    // 配置モード開始時に隠したArecal左UI(矩形リスト等)を元に戻す処理が
    // 抜けていた。これが原因でArecalay→Arecal復帰後、左UIの表示が更新されなくなっていた。
    document.querySelectorAll('[data-pm-hidden-left]').forEach(el => { el.style.display=''; delete el.dataset.pmHiddenLeft; });
    // A042: 上の復元はdisplay=''に戻すだけなので、起動時にJSで出し分けていた操作ガイド(PC用/タッチ用)が
    // 両方表示されてしまっていた。AreCal本体側の出し分けを再適用する。
    if (typeof window._applyOpGuide === 'function') window._applyOpGuide();
    cancelAnnotMode();
    closePmIoMenu(); // v0.0414: Arecalay→Arecal復帰後も入出力メニュー(ロック状態含む)が
                     // 残ってしまい、再度Arecalayに戻ると入出力ボタンが押しっぱなしになるバグの修正
    // v0.0413: Arecalay→AreCal復帰時、Arecalayで起動していたAreCal本体側の距離測定が
    // キャンセルされずに残ってしまうバグを修正。AreCal/Arecalayは排他使用の方針のため、
    // モード切替時は必ず全ての進行中操作をキャンセルする
    if (typeof window._isDistModeOn === 'function' && window._isDistModeOn()
        && typeof window.setDistMode === 'function') {
      window.setDistMode(false);
    }
    previewPos=null; selectedUuids.clear(); dragState=null; hoverUuid=null;
    document.body.classList.remove('pm-dragging-cursor'); // A093
    _hideGripTip();
    _toast('📐 面積モードに戻りました', 2000);

    applyTheme(false);
    _setStatus('');
    if (typeof window._onPmModeChange === 'function') window._onPmModeChange(false);
  }

  /* ツール排他制御 */
  function setAnnotMode(mode) {
    annotMode = (annotMode===mode) ? null : mode;
    if (annotMode !== 'machinery') selectedAssetId = null;
    arrowStart=null; lineStart=null; previewPos=null;

    // v0.0413: 2) 距離測定モード中に矢印/線/円/テキスト/図形ボタンを押すと両方同時に有効になり
    // クリックのたびに2つの機能が競合するバグを修正。別ツールへ切り替える際は距離測定を強制OFFにする
    if (annotMode && typeof window._isDistModeOn === 'function' && window._isDistModeOn()
        && typeof window.setDistMode === 'function') {
      window.setDistMode(false);
    }

    if (annotMode === 'arrow' || annotMode === 'text' || annotMode === 'line' || annotMode === 'circle') {
      closeMachineryPicker();
      const mb = document.getElementById('pm-machinery-btn');
      if (mb) mb.classList.remove('on');
    }

    syncToolBtns();
    const ac = document.getElementById('pm-arrow-default-ctrl');
    const lc = document.getElementById('pm-line-default-ctrl');
    const tc = document.getElementById('pm-text-default-ctrl');
    if (ac) ac.style.display = annotMode==='arrow'     ? 'block' : 'none';
    if (lc) lc.style.display = annotMode==='line'      ? 'block' : 'none';
    if (tc) tc.style.display = annotMode==='text'      ? 'block' : 'none';
    
    // A014: 更追2対応。矢印/線/円/テキスト/図形の開始時ヒントがPC文言(クリック/Shift/右クリック・ESC)
    // 固定でタッチ端末向けに出し分けられていなかった件を修正。
    _setStatus(annotMode ? (
      _IS_TOUCH_DEVICE ? (
        annotMode === 'arrow'  ? '↗ 矢印：始点をタップ  |  「✕ キャンセル」ボタンで終了' :
        annotMode === 'line'   ? '📏 線：始点をタップ  |  「✕ キャンセル」ボタンで終了' :
        annotMode === 'circle' ? '⭕ 円：中心をタップ  |  「✕ キャンセル」ボタンで終了' :
        annotMode === 'text'   ? '💬 テキスト：配置位置をタップ  |  「✕ キャンセル」ボタンで終了' :
        '🏗 タップで配置  |  「✕ キャンセル」ボタンで終了'
      ) : (
        annotMode === 'arrow'  ? '↗ 矢印：始点クリック  |  Shift:水平/垂直固定  |  右クリック/ESC：キャンセル' :
        annotMode === 'line'   ? '📏 線：始点クリック  |  Shift:水平/垂直固定  |  右クリック/ESC：キャンセル' :
        annotMode === 'circle' ? '⭕ 円：中心をクリック  |  右クリック/ESC：キャンセル' :
        annotMode === 'text'   ? '💬 テキスト：配置位置をクリック  |  右クリック/ESC：キャンセル' :
        '🏗 クリックで配置  |  右クリック/ESC：キャンセル'
      )
    ) : '');
    
    pmCv.style.cursor = annotMode ? 'crosshair' : 'default';
    const d = document.getElementById('draw-cv');
    if (d) d.style.cursor = '';
    if (annotMode && annotMode !== 'machinery') _pmLastTool = { mode: annotMode }; // A052: 直前ツールの記録(図形は選択時に記録)
  }

  function cancelAnnotMode() {
    document.getElementById('pm-text-float')?.remove();
    annotMode=null; arrowStart=null; lineStart=null; previewPos=null; selectedAssetId=null;
    syncToolBtns();
    const ac = document.getElementById('pm-arrow-default-ctrl');
    const lc = document.getElementById('pm-line-default-ctrl');
    const tc = document.getElementById('pm-text-default-ctrl');
    if (ac) ac.style.display='none';
    if (lc) lc.style.display='none';
    if (tc) tc.style.display='none';

    _setStatus(''); 
    pmCv.style.cursor = 'default';
    const d = document.getElementById('draw-cv');
    if (d) d.style.cursor = '';
  }
  // A109: ツールをキャンセルした時のトースト付き版(Esc/右クリック/タッチ✕/ボタン再押しで共用)。
  // 配置完了後の自動終了(_pmEndOneShot)はキャンセルではないので、こちらを使わない。
  const _PM_TOOL_LABEL = { arrow:'矢印', line:'線', circle:'円', text:'テキスト', machinery:'図形' };
  function _pmCancelAnnotWithToast() {
    const lb = _PM_TOOL_LABEL[annotMode];
    cancelAnnotMode();
    if (lb) _toast('↩ ' + lb + 'をキャンセル', 800);
  }
  function _pmToggleToolBtn(mode) {
    const was = (annotMode === mode);
    setAnnotMode(mode);
    if (was) _toast('↩ ' + _PM_TOOL_LABEL[mode] + 'をキャンセル', 800);
  }

  // A052: 1個配置するごとにツールを終了する(連続配置はしない)。再度配置するにはツールボタンを押す、
  // またはEnterキー(直前に使ったツールをリピート)。ボタンの色(on)もここで必ず戻る(syncToolBtns経由)。
  function _pmEndOneShot() {
    cancelAnnotMode();
    if (!_IS_TOUCH_DEVICE) _setStatus('✅ 配置しました — Enterキー：同じツールをもう一度');
  }
  function _pmRepeatLastTool() {
    const t = _pmLastTool; if (!t) return;
    if (t.mode === 'machinery') {
      const a = machineryData[t.assetId]; if (!a) return;
      setAnnotMode('machinery'); selectedAssetId = t.assetId;
      _toast(_IS_TOUCH_DEVICE ? `🏗 「${a.name}」→ タップで配置` : `🏗 「${a.name}」→ クリックで配置`, 2000);
      return;
    }
    const b = document.getElementById(`pm-${t.mode}-btn`);
    if (b) b.click();
  }
  // A052: Enterキー = 直前に使ったツールをもう一度(Arecalayモード中)。入力欄・ダイアログ・他の操作中は何もしない。
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.repeat || e.isComposing) return;
    if (!placementMode || !_pmLastTool) return;
    if (document.getElementById('pm-text-float')) return;
    if (typeof window._pmHasCancelable === 'function' && window._pmHasCancelable()) return; // 配置中/ダイアログ/入出力メニュー等
    if (typeof window._enterRepeatOk === 'function' && !window._enterRepeatOk(e)) return;
    e.preventDefault();
    _pmRepeatLastTool();
  });

  function syncToolBtns() {
    ['arrow','text','line','circle'].forEach(m => {
      const b = document.getElementById(`pm-${m}-btn`);
      if (b) b.classList.toggle('on', annotMode===m);
    });
    // A050: 「🏗 図形」ボタンも同期する。従来はここに含まれておらず、図形を選んで配置モードに入った後に
    // 「✕ キャンセル」を押しても、ボタンの色(on)だけが残っていた(機能は停止している)。
    // 配置モード中(annotMode==='machinery')か、図形選択ダイアログを開いている間だけONにする。
    const _mb = document.getElementById('pm-machinery-btn');
    if (_mb) _mb.classList.toggle('on', annotMode==='machinery' || !!document.getElementById('pm-machinery-picker'));
  }

  // テキストのみの一覧をやめ、サムネイル付きの選択モーダルに変更
  function openMachineryPicker() {
    if (annotMode === 'arrow' || annotMode === 'text') setAnnotMode(null);
    document.getElementById('pm-machinery-btn').classList.add('on');

    document.getElementById('pm-machinery-picker')?.remove();
    const dlg = document.createElement('div');
    dlg.id = 'pm-machinery-picker';
    dlg.style.cssText = `position:fixed;inset:0;z-index:99850;display:flex;
      align-items:center;justify-content:center;background:rgba(0,0,0,.6);`;
    dlg.innerHTML = `
      <div style="background:#182a1c;border:1px solid #4caf50;border-radius:10px;
        padding:20px 22px;width:560px;max-width:92vw;max-height:82vh;
        display:flex;flex-direction:column;box-shadow:0 4px 24px rgba(0,0,0,.7);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;gap:8px;">
          <div style="font-size:.95em;color:#81c784;font-weight:bold;white-space:nowrap;">🏗 図形を選択</div>
          <div id="pm-mp-size" style="display:flex;gap:3px;">
            <button class="pm-mp-size-btn" data-size="1"   style="padding:4px 8px;font-size:.7em;
              border-radius:4px;cursor:pointer;border:1px solid #3a4a3a;background:#1a1a1a;color:#CACACA;">1x</button>
            <button class="pm-mp-size-btn" data-size="1.5" style="padding:4px 8px;font-size:.7em;
              border-radius:4px;cursor:pointer;border:1px solid #3a4a3a;background:#1a1a1a;color:#CACACA;">1.5x</button>
            <button class="pm-mp-size-btn" data-size="2"   style="padding:4px 8px;font-size:.7em;
              border-radius:4px;cursor:pointer;border:1px solid #3a4a3a;background:#1a1a1a;color:#CACACA;">2x</button>
          </div>
          <button id="pm-mp-close" style="background:#333;border:1px solid #666;color:#CACACA;
            border-radius:6px;padding:4px 10px;cursor:pointer;font-size:.8em;">✕ 閉じる</button>
        </div>
        <div id="pm-mp-divfilter" style="display:none;gap:4px;margin-bottom:8px;">
          <button class="pm-mp-div-btn" data-div="all" style="flex:1;padding:5px 2px;font-size:.76em;
            border-radius:4px;cursor:pointer;border:1px solid #3a4a3a;background:#1a1a1a;color:#CACACA;">全て</button>
          <button class="pm-mp-div-btn" data-div="plan" style="flex:1;padding:5px 2px;font-size:.76em;
            border-radius:4px;cursor:pointer;border:1px solid #3a4a3a;background:#1a1a1a;color:#CACACA;">📐 平面</button>
          <button class="pm-mp-div-btn" data-div="elevation" style="flex:1;padding:5px 2px;font-size:.76em;
            border-radius:4px;cursor:pointer;border:1px solid #3a4a3a;background:#1a1a1a;color:#CACACA;">📏 立面</button>
        </div>
        <div id="pm-mp-catfilter" style="display:none;margin-bottom:10px;">
          <select id="pm-mp-cat" style="width:100%;padding:5px;font-size:.78em;
            background:#1a1a1a;color:#ccc;border:1px solid #333;border-radius:4px;">
            <option value="all">全カテゴリー</option>
            <option value="heavy_vehicle">🔵 重機・車両</option>
            <option value="temp_material">🟡 仮設・資材</option>
            <option value="scaffold">⚪️ 足場材</option>
            <option value="operation">🔴 作業</option>
            <option value="other">🟢 その他</option>
          </select>
        </div>
        <div id="pm-mp-body" style="flex:1;overflow-y:auto;min-height:120px;"></div>
      </div>`;
    document.body.appendChild(dlg);

    document.getElementById('pm-mp-close').onclick = () => closeMachineryPicker();
    dlg.addEventListener('pointerdown', e => { if (e.target === dlg) closeMachineryPicker(); }); // v0.0050: pointerdownに置換

    // 前回のカテゴリー/区分フィルターを復元
    const catSel = dlg.querySelector('#pm-mp-cat');
    catSel.value = _mpLastCat;
    catSel.onchange = () => {
      _mpLastCat = catSel.value;
      _renderMachineryGrid(dlg, _mpLastCat, _mpActiveDiv(dlg));
    };

    function _activateDivBtn(btn) {
      dlg.querySelectorAll('.pm-mp-div-btn').forEach(b => {
        b.classList.remove('active');
        b.style.background = '#1a1a1a'; b.style.borderColor = '#3a4a3a'; b.style.color = '#CACACA';
      });
      btn.classList.add('active');
      btn.style.background = '#1b5e20'; btn.style.borderColor = '#4caf50'; btn.style.color = '#fff';
    }
    dlg.querySelectorAll('.pm-mp-div-btn').forEach(btn => {
      if (btn.dataset.div === _mpLastDiv) _activateDivBtn(btn);
      btn.onclick = () => {
        _mpLastDiv = btn.dataset.div;
        _activateDivBtn(btn);
        _renderMachineryGrid(dlg, catSel.value, _mpLastDiv);
      };
    });

    // サムネイルサイズ切替(1x/1.5x/2x)、前回サイズを復元
    function _activateSizeBtn(btn) {
      dlg.querySelectorAll('.pm-mp-size-btn').forEach(b => {
        b.style.background = '#1a1a1a'; b.style.borderColor = '#3a4a3a'; b.style.color = '#CACACA';
      });
      btn.style.background = '#1b5e20'; btn.style.borderColor = '#4caf50'; btn.style.color = '#fff';
    }
    dlg.querySelectorAll('.pm-mp-size-btn').forEach(btn => {
      if (parseFloat(btn.dataset.size) === _mpThumbLevel) _activateSizeBtn(btn);
      btn.onclick = () => {
        _mpThumbLevel = parseFloat(btn.dataset.size);
        _activateSizeBtn(btn);
        _renderMachineryGrid(dlg, catSel.value, _mpActiveDiv(dlg));
      };
    });

    _renderMachineryGrid(dlg, _mpLastCat, _mpLastDiv);
  }

  // v0.0412: 4) 入出力メニューを開いている間にロックする対象ボタン(AreCal本体の_IO_LOCK_BTNS相当)
  const _PM_IO_LOCK_BTNS = ['pm-arrow-btn','pm-text-btn','pm-line-btn','pm-circle-btn',
    'pm-machinery-btn','pm-dist-btn','pm-undo-btn','pm-redo-btn','pm-vistype-btn',
    'pm-copy-btn','pm-clear-btn'];
  function _ensurePmLockStyle() {
    if (document.getElementById('pm-lock-style')) return;
    const s = document.createElement('style');
    s.id = 'pm-lock-style';
    // !important付与。他のインラインstyle/CSSに左右されず確実にグレーアウトさせるため
    s.innerHTML = `.pm-locked{opacity:.35 !important;filter:grayscale(60%) !important;
      pointer-events:none !important;cursor:not-allowed !important;}`;
    document.head.appendChild(s);
  }
  function _lockPmToolButtons(lock) {
    _ensurePmLockStyle();
    _PM_IO_LOCK_BTNS.forEach(id => {
      const el = (pmRightPanel && pmRightPanel.querySelector('#'+id)) || document.getElementById(id);
      if (!el) return;
      el.disabled = lock;
      el.classList.toggle('pm-locked', lock);
    });
  }
  function closePmIoMenu() { // v0.0408
    pmIoMenuOpen = false; pmIoWriteOpen = false;
    const menu     = pmRightPanel.querySelector('#pm-io-menu');
    const writeSub = pmRightPanel.querySelector('#pm-io-write-sub');
    const writeBtn = pmRightPanel.querySelector('#pm-io-write-btn');
    if (menu)     menu.style.display = 'none';
    if (writeSub) writeSub.style.display = 'none';
    if (writeBtn) writeBtn.classList.remove('active');
    _lockPmToolButtons(false); // v0.0412: 4) ロック解除
    // A032: 暗転解除。上部コメントは入出力メニュー用の文言が残っている場合のみ消す
    // (PDF出力の範囲指定など、直後に別のコメントが出た場合は消さない)
    if (typeof window._ioDimHide === 'function') window._ioDimHide();
    const _sb = document.getElementById('status-bar');
    if (_sb && _sb.textContent.indexOf('読込か書出を選択') >= 0) _setStatus('');
  }
  // v0.0409: 種別表示（B3） — カテゴリ／注釈タイプ単位で表示状態(ON/半透明/OFF)を一括変更
  const PM_VISTYPE_DEFS = [
    {key:'heavy_vehicle', label:'⚪️ 重機・車両', match: a => a.type==='machinery' && (machineryData[a.assetId]?.category)==='heavy_vehicle'},
    {key:'temp_material', label:'⚪️ 仮設・資材', match: a => a.type==='machinery' && (machineryData[a.assetId]?.category)==='temp_material'},
    {key:'scaffold',      label:'⚪️ 足場材',     match: a => a.type==='machinery' && (machineryData[a.assetId]?.category)==='scaffold'},
    {key:'operation',     label:'⚪️ 作業',       match: a => a.type==='machinery' && (machineryData[a.assetId]?.category)==='operation'},
    {key:'other',         label:'⚪️ その他',     match: a => a.type==='machinery' && (machineryData[a.assetId]?.category)==='other'},
    {key:'arrow',         label:'↗ 矢印',        match: a => a.type==='arrow'},
    {key:'text',          label:'💬 テキスト',    match: a => a.type==='text'},
    {key:'line',          label:'📏 線',         match: a => a.type==='line'},
    {key:'circle',        label:'⭕ 円',         match: a => a.type==='circle'},
  ];
  // 表示状態のUI上3段階(0=表示/1=半透明/2=非表示)を、タイプごとの実際のvisibility値へ変換
  function _visStateToValue(ann, state){
    if (ann.type === 'text') return state===0?'edge-primary':state===1?'edge-secondary':'hidden';
    return state===0?'visible':state===1?'translucent':'hidden';
  }
  function _visValueToState(ann){
    const v = ann.visibility || (ann.type==='text' ? 'edge-primary' : 'visible');
    if (v === 'hidden') return 2;
    if (v === 'translucent' || v === 'edge-secondary') return 1;
    return 0;
  }
  function applyVisTypeState(defKey, state){
    const def = PM_VISTYPE_DEFS.find(d => d.key === defKey);
    if (!def) return;
    const targets = steps[currentStep].filter(def.match);
    if (!targets.length) return;
    pushPmUndo();
    targets.forEach(a => { a.visibility = _visStateToValue(a, state); });
    updatePlacedList();
    if (placementMode) renderPmLayer();
  }
  function openVisTypePanel(){
    if (typeof window.customChoice !== 'function') return; // AreCal本体未準備時の保険
    let d = document.getElementById('_pmVisTypePanel');
    if (!d) {
      d = document.createElement('div');
      d.id = '_pmVisTypePanel';
      d.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:99000;display:flex;align-items:center;justify-content:center;';
      document.body.appendChild(d);
    }
    const rows = PM_VISTYPE_DEFS.map(def => {
      const cnt = steps[currentStep].filter(def.match).length;
      const curStates = steps[currentStep].filter(def.match).map(_visValueToState);
      const cur = curStates.length ? curStates[0] : -1; // 混在時は-1（どれもハイライトしない）
      const seg = (state, label) => `
        <button class="pm-vt-seg" data-key="${def.key}" data-state="${state}"
          style="flex:1;padding:5px 0;font-size:.72em;cursor:pointer;border:none;
            background:${cur===state?'rgba(76,175,80,.35)':'rgba(255,255,255,.06)'};
            color:${cur===state?'#a5d6a7':'#999'};">${label}</button>`;
      return `
        <div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid #333;">
          <span style="flex:1;font-size:.82em;color:${cnt?'#ddd':'#555'};">${def.label} <span style="color:#CACACA;font-size:.85em;">(${cnt})</span></span>
          <div style="display:flex;width:150px;border:1px solid #444;border-radius:4px;overflow:hidden;${cnt?'':'opacity:.35;pointer-events:none;'}">
            ${seg(0,'表示')}${seg(1,'半透明')}${seg(2,'非表示')}
          </div>
        </div>`;
    }).join('');
    d.innerHTML = `<div style="background:#1e1e2e;border:1px solid #4caf50;border-radius:10px;
        padding:20px 22px;min-width:340px;max-width:90vw;">
      <p style="color:#a5d6a7;font-size:1em;margin:0 0 10px;">🏷 種別表示（現在のStepのみ）</p>
      <div>${rows}</div>
      <button id="_pmVisTypeClose" style="width:100%;margin-top:14px;padding:8px;
        background:#333;border:1px solid #666;color:#ccc;border-radius:6px;cursor:pointer;">閉じる</button>
    </div>`;
    d.style.display = 'flex';
    d.querySelectorAll('.pm-vt-seg').forEach(btn => {
      btn.onclick = () => {
        applyVisTypeState(btn.dataset.key, Number(btn.dataset.state));
        openVisTypePanel(); // 状態を反映して再描画
      };
    });
    document.getElementById('_pmVisTypeClose').onclick = () => { d.style.display = 'none'; };
  }

  function closeMachineryPicker() {
    document.getElementById('pm-machinery-picker')?.remove();
    const mb = document.getElementById('pm-machinery-btn');
    if (mb && annotMode !== 'machinery') mb.classList.remove('on');
  }

  function _mpActiveDiv(dlg) {
    const a = dlg.querySelector('.pm-mp-div-btn.active');
    return a ? a.dataset.div : 'all';
  }

  function _renderMachineryGrid(dlg, cat, div) {
    const body      = dlg.querySelector('#pm-mp-body');
    const divFilter = dlg.querySelector('#pm-mp-divfilter');
    const catFilter = dlg.querySelector('#pm-mp-catfilter');
    const count     = Object.keys(machineryData).length;

    if (!count) {
      if (divFilter) divFilter.style.display = 'none';
      if (catFilter) catFilter.style.display = 'none';
      body.innerHTML = `
        <div style="text-align:center;color:#CACACA;padding:30px 10px;font-size:.82em;line-height:1.8;">
          図形データが未読込です<br>
          <span style="color:#CACACA;font-size:.9em;">CalayMachineryData.dat</span><br><br>
          <button id="pm-mp-load" style="padding:8px 20px;font-size:.82em;border-radius:5px;
            background:rgba(76,175,80,.2);border:1px solid #4caf50;color:#a5d6a7;cursor:pointer;">
            📂 CalayMachineryData.dat を読込</button>
        </div>`;
      body.querySelector('#pm-mp-load').onclick = () => loadMachineryFile(() => _renderMachineryGrid(dlg, 'all', 'all'));
      return;
    }

    if (divFilter) divFilter.style.display = 'flex';
    if (catFilter) catFilter.style.display = 'block';

    const entries = Object.entries(machineryData)
      .filter(([,a]) => (cat === 'all' || a.category === cat)
                     && (div === 'all' || a.division === div));

    if (!entries.length) {
      body.innerHTML = `<div style="text-align:center;color:#CACACA;padding:30px 10px;font-size:.82em;">該当する図形がありません</div>`;
      return;
    }

    // アセットビルダー(scripts_v2.js)側で付与された並び順を反映
    // 優先度: sort_no(ユーザ指定) > order_no(エクスポート時の確定連番) > id(五十音/辞書順)
    entries.sort(([idA,a],[idB,b]) => {
      const hasSortA = 'sort_no' in a && a.sort_no !== null && a.sort_no !== undefined;
      const hasSortB = 'sort_no' in b && b.sort_no !== null && b.sort_no !== undefined;
      if (hasSortA && hasSortB) return a.sort_no - b.sort_no;
      if (hasSortA) return -1;
      if (hasSortB) return 1;
      const hasOrderA = 'order_no' in a && a.order_no !== null && a.order_no !== undefined;
      const hasOrderB = 'order_no' in b && b.order_no !== null && b.order_no !== undefined;
      if (hasOrderA && hasOrderB) return a.order_no - b.order_no;
      if (hasOrderA) return -1;
      if (hasOrderB) return 1;
      return idA.localeCompare(idB);
    });

    // サムネイルサイズ倍率(1x/1.5x/2x)をグリッド・canvasに反映
    const tw = Math.round(80 * _mpThumbLevel);
    const th = Math.round(70 * _mpThumbLevel);
    body.innerHTML = `<div id="pm-mp-grid" style="display:grid;
      grid-template-columns:repeat(auto-fill, minmax(${tw + 16}px, 1fr));gap:8px;"></div>`;
    const grid = body.querySelector('#pm-mp-grid');

    entries.forEach(([id, a]) => {
      const card = document.createElement('div');
      card.style.cssText = `background:#1a1a1a;border:1px solid #2a2a2a;border-radius:6px;
        padding:6px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;`;
      card.innerHTML = `
        <canvas width="${tw}" height="${th}" style="background:#fff;border-radius:4px;max-width:100%;"></canvas>
        <span style="font-size:.68em;color:#ccc;text-align:center;overflow:hidden;
          text-overflow:ellipsis;white-space:nowrap;width:100%;">${_escHtml(a.name)}</span>
        <span style="font-size:.62em;color:#CACACA;">${_escHtml(_MCAT_LABEL[a.category] || a.category)}</span>`;
      grid.appendChild(card);
      _renderAssetThumb(a, card.querySelector('canvas'));

      card.onmouseover = () => card.style.borderColor = '#4caf50';
      card.onmouseout  = () => card.style.borderColor = '#2a2a2a';
      card.onclick = () => {
        if (annotMode !== 'machinery') setAnnotMode('machinery');
        selectedAssetId = id;
        _pmLastTool = { mode: 'machinery', assetId: id }; // A052: Enterでリピートできるよう記録
        closeMachineryPicker();
        _toast(_IS_TOUCH_DEVICE ? `🏗 「${a.name}」→ タップで配置` : `🏗 「${a.name}」→ クリックで配置`, 2000);
      };
    });
  }

  function _renderAssetThumb(asset, canvasEl) {
    const ctx = canvasEl.getContext('2d');
    ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
    const lower = asset.lower_svg || asset.svg || asset.left_svg || '';
    const color = asset.color_svg || '';
    const upper = asset.upper_svg || '';

    // 原点(赤グリップ)中心の固定スケール表示をやめ、当たり判定用に
    // 実装済みの_getAssetHitBoundsを流用して実形状のバウンディングボックスに
    // 合わせた中央寄せ＋フィット表示に変更（見切れ対策）
    const hb = _getAssetHitBounds(asset);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    [hb.base, hb.upper].forEach(b => {
      if (!b) return;
      if (b.minX < minX) minX = b.minX; if (b.maxX > maxX) maxX = b.maxX;
      if (b.minY < minY) minY = b.minY; if (b.maxY > maxY) maxY = b.maxY;
    });

    const cx = canvasEl.width / 2, cy = canvasEl.height / 2;
    let thumbScale, offX = 0, offY = 0;
    if (isFinite(minX)) {
      const bw = Math.max(maxX - minX, 0.05);
      const bh = Math.max(maxY - minY, 0.05);
      thumbScale = Math.min(canvasEl.width / bw, canvasEl.height / bh) * 0.86; // 0.86: 余白
      offX = -(minX + maxX) / 2;
      offY = -(minY + maxY) / 2;
    } else {
      // フォールバック: 形状データが無い場合は旧来の原点中心固定スケール
      thumbScale = Math.min(canvasEl.width, canvasEl.height) / ((asset.real_width_m || 4) * 2.2);
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(thumbScale, thumbScale);
    ctx.translate(offX, offY);
    _drawFills(ctx, lower, '#888888', thumbScale);
    _drawFills(ctx, color, '#e0e0e0', thumbScale);
    _drawFills(ctx, upper, '#e0e0e0', thumbScale);
    _drawStrokes(ctx, lower, thumbScale);
    _drawStrokes(ctx, color, thumbScale);
    _drawStrokes(ctx, upper, thumbScale);
    ctx.restore();
  }

  function handleCanvasClick(e) {
    const pos = getLogical(e);
    if (!pos) return;
    const {lx,ly} = pos;

    // A039: 新規配置(重機/矢印/線/円/テキスト)のクリック位置が作図エリア外なら置かせない。
    // 矢印・線の2点目は、Shiftで水平/垂直に揃えても始点と今回のクリックの座標しか使わないため、
    // この判定だけで両端とも内側に収まる。始点は保持したままなので、内側を押し直せばよい。
    if ((annotMode==='machinery' && selectedAssetId) ||
        annotMode==='arrow' || annotMode==='line' || annotMode==='circle' || annotMode==='text') {
      if (!_pmInWorkArea(lx, ly)) {
        _toast('作図エリア外にはオブジェクトを配置出来ません', 2500);
        return;
      }
    }

    if (annotMode==='machinery' && selectedAssetId) {
      const asset = machineryData[selectedAssetId];
      if (!asset) return;
      pushPmUndo();
      steps[currentStep].push({
        uuid: uid(), type: 'machinery',
        name: annName('machinery'),
        assetId: selectedAssetId,
        lx, ly,
        rotation: 0, upperRotation: 0,
        arrayN: 0, arrayNX: 0, arrayNY: 0,
        color: asset.hatch_color || '#CCFF99',
        sizeMultiplier: 1,
        flipped: asset.flip_x || false
      });
      updatePlacedList();
      _pmEndOneShot(); // A052: 1個配置したらツール終了
      return;
    }
    if (annotMode==='arrow') {
      if (!arrowStart) {
        arrowStart={lx,ly};
        if (e.pointerType !== 'mouse') _toast('↗ 始点を決めました。次に「終点」をタップしてください', 2200); // A046
        _setStatus(_IS_TOUCH_DEVICE
          ? '↗ 矢印：終点をタップ  |  「✕ キャンセル」ボタンで終了'
          : '↗ 矢印：終点クリック  |  Shift:水平/垂直固定  |  右クリック：キャンセル');
      } else {
        let endLx = lx, endLy = ly;
        if (e.shiftKey) {
          const dx = lx - arrowStart.lx, dy = ly - arrowStart.ly;
          if (Math.abs(dx) >= Math.abs(dy)) endLy = arrowStart.ly;
          else                              endLx = arrowStart.lx;
        }
        pushPmUndo();
        steps[currentStep].push({uuid:uid(),type:'arrow',name:annName('arrow'),
          x1:arrowStart.lx,y1:arrowStart.ly,x2:endLx,y2:endLy,
          color:COLORS[0],sizeStep:defArrowStep,arrowDir:'fwd'});
        arrowStart=null; previewPos=null;
        updatePlacedList();
        _pmEndOneShot(); // A052: 1本描いたらツール終了
        // 矢印を描くたびに毎回出すとウザいので、前回表示から5分以上経った時だけヒントを出す
        const _nowMs = Date.now();
        if (_nowMs - _lastArrowDirToastAt > ARROW_DIR_TOAST_COOLDOWN_MS) {
          _lastArrowDirToastAt = _nowMs;
          // A014: 更追2対応。タッチ端末では「ダブルクリック」ではなく実際の操作である「ダブルタップ」で案内
          _toast(_IS_TOUCH_DEVICE
            ? '矢印の向きを変えたい場合は、矢印をダブルタップしてください'
            : '矢印の向きを変えたい場合は、矢印をダブルクリックしてください', 3600);
        }
      }
      return;
    }
    if (annotMode==='line') {
      if (!lineStart) {
        lineStart={lx,ly};
        if (e.pointerType !== 'mouse') _toast('📏 始点を決めました。次に「終点」をタップしてください', 2200); // A046
        _setStatus(_IS_TOUCH_DEVICE
          ? '📏 線：終点をタップ  |  「✕ キャンセル」ボタンで終了'
          : '📏 線：終点クリック  |  Shift:水平/垂直固定  |  右クリック：キャンセル');
      } else {
        let endLx = lx, endLy = ly;
        if (e.shiftKey) {
          const dx = lx - lineStart.lx, dy = ly - lineStart.ly;
          if (Math.abs(dx) >= Math.abs(dy)) endLy = lineStart.ly;
          else                              endLx = lineStart.lx;
        }
        pushPmUndo();
        steps[currentStep].push({uuid:uid(),type:'line',name:annName('line'),
          x1:lineStart.lx,y1:lineStart.ly,x2:endLx,y2:endLy,
          color:COLORS[0],sizeStep:defLineStep}); // A048: 既定色=矢印と同じCOLORS[0](A042〜A047はDEF_RED)
        lineStart=null; previewPos=null;
        updatePlacedList();
        _pmEndOneShot(); // A052: 1本描いたらツール終了
        // 矢印と同様、線を描くたびに毎回出すとウザいので前回表示から5分以上経った時だけヒントを出す
        const _nowMsL = Date.now();
        if (_nowMsL - _lastLineStyleToastAt > ARROW_DIR_TOAST_COOLDOWN_MS) {
          _lastLineStyleToastAt = _nowMsL;
          // A014: 更追2対応。タッチ端末では「ダブルクリック」ではなく実際の操作である「ダブルタップ」で案内
          _toast(_IS_TOUCH_DEVICE
            ? '線種を変えるときは線をダブルタップしてください'
            : '線種を変えるときは線をダブルクリックしてください', 3600);
        }
      }
      return;
    }
    if (annotMode==='circle') { placeCircleDefault(lx, ly); return; }
    if (annotMode==='text') showTextInput(e.clientX, e.clientY, lx, ly);
  }

  // v0.0442: ③円ツール(B4) — 半径入力ダイアログを廃止。中心クリックと同時に、
  // 作図エリア(PDFページ寸法)の縦横長い方の10%を半径として即時作図する。
  // 半径の微調整はグリップ(円周上0°方向)をドラッグして行う(従来通り)。
  function placeCircleDefault(centerLx, centerLy) {
    const pdfEl = document.getElementById('pdf-cv');
    const longSide = (pdfEl && pdfEl.width) ? Math.max(pdfEl.width, pdfEl.height) : 1000;
    const r = longSide * 0.1;
    pushPmUndo();
    steps[currentStep].push({
      uuid: uid(), type:'circle', name: annName('circle'),
      cx: centerLx, cy: centerLy, r: r, radiusM: _pxToM(r),
      color: COLORS[0], sizeStep: defLineStep, lineStyle: 'solid' // A048: 既定色=矢印と同じCOLORS[0](A042〜A047はDEF_RED)
    });
    updatePlacedList();
    _pmEndOneShot(); // A052: 1個描いたらツール終了
  }

  function handleEditClick(e, hit) {
    const now = Date.now();
    const isDbl = hit && hit.uuid===lastClickUuid && now-lastClickMs < 400;
    lastClickMs   = now;
    lastClickUuid = hit ? hit.uuid : null;

    if (!hit) {
      selectedUuids.clear();
      updatePlacedList();
      return;
    }

    if (isDbl && hit.part==='body') {
      const ann = steps[currentStep].find(a=>a.uuid===hit.uuid);
      if (ann && ann.type==='text') {
        showTextInput(e.clientX, e.clientY, ann.lx, ann.ly, ann.uuid);
        return;
      }
      if (ann && ann.type==='arrow') {
        // 矢印の中央付近をダブルクリックする度に 順方向→逆方向→両方向 の順で切り替える
        pushPmUndo();
        const cycle = ['fwd','rev','both'];
        const cur   = ann.arrowDir || 'fwd';
        ann.arrowDir = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        updatePlacedList();
        return;
      }
      if (ann && ann.type==='line') {
        // 線をダブルクリックする度に 実線→点線A(狭)→点線B(広)→一点鎖線→実線 の順で切り替える
        pushPmUndo();
        const cycle = ['solid','dashA','dashB','dashC'];
        const cur   = ann.lineStyle || 'solid';
        ann.lineStyle = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        updatePlacedList();
        return;
      }
      if (ann && ann.type==='circle') {
        // v0.0409: 円も線と同じ線種サイクルで切替
        pushPmUndo();
        const cycle = ['solid','dashA','dashB','dashC'];
        const cur   = ann.lineStyle || 'solid';
        ann.lineStyle = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        updatePlacedList();
        return;
      }
    }

    if (e.shiftKey) {
      if (selectedUuids.has(hit.uuid)) { selectedUuids.delete(hit.uuid); }
      else { selectedUuids.add(hit.uuid); }
      updatePlacedList();
    } else {
      selectedUuids.clear(); selectedUuids.add(hit.uuid);
      updatePlacedList();
      startDrag(e, hit);
    }
  }

  function startDrag(e, hit) {
    const ann = steps[currentStep].find(a=>a.uuid===hit.uuid);
    if (!ann) return;
    if (ann.type === 'machinery' && hit.part === 'body') return;
    const {lx: startLx, ly: startLy} = getLogical(e);
    pushPmUndo();
    dragState = {
      uuid:    hit.uuid,
      part:    hit.part,
      startLx, startLy,
      origX1: ann.x1,  origY1: ann.y1,
      origX2: ann.x2,  origY2: ann.y2,
      origLx: ann.lx,  origLy: ann.ly,
      origRotation:      ann.rotation      || 0,
      origUpperRotation: ann.upperRotation || 0,
      origArrayN:  ann.arrayN  || 0,
      origArrayNX: ann.arrayNX || 0,
      origArrayNY: ann.arrayNY || 0,
      origFlipped: ann.flipped || false,
      origCx: ann.cx, origCy: ann.cy, origR: ann.r, // v0.0409: 円用
    };
    document.body.classList.add('pm-dragging-cursor'); // A093: ドラッグ中は全操作でグー
    _hideGripTip();
  }

  function handleDragMove(e) {
    if (!dragState) return;
    const ann = steps[currentStep].find(a=>a.uuid===dragState.uuid);
    if (!ann) { dragState=null; document.body.classList.remove('pm-dragging-cursor'); return; }

    const {lx: curLx, ly: curLy} = getLogical(e);
    const ddx = curLx - dragState.startLx;
    const ddy = curLy - dragState.startLy;

    if (ann.type==='arrow' || ann.type==='line') {
      if (dragState.part==='start') {
        let x1 = dragState.origX1 + ddx, y1 = dragState.origY1 + ddy;
        if (e.shiftKey) {
          const dx = x1 - dragState.origX2, dy = y1 - dragState.origY2;
          if (Math.abs(dx) >= Math.abs(dy)) y1 = dragState.origY2;
          else                              x1 = dragState.origX2;
        }
        ann.x1 = x1; ann.y1 = y1;
      } else if (dragState.part==='end') {
        let x2 = dragState.origX2 + ddx, y2 = dragState.origY2 + ddy;
        if (e.shiftKey) {
          const dx = x2 - dragState.origX1, dy = y2 - dragState.origY1;
          if (Math.abs(dx) >= Math.abs(dy)) y2 = dragState.origY1;
          else                              x2 = dragState.origX1;
        }
        ann.x2 = x2; ann.y2 = y2;
      } else {
        ann.x1 = dragState.origX1 + ddx; ann.y1 = dragState.origY1 + ddy;
        ann.x2 = dragState.origX2 + ddx; ann.y2 = dragState.origY2 + ddy;
      }
    } else if (ann.type==='machinery') {
      const asset = machineryData[ann.assetId];
      if (!asset) return;
      const S     = _getMachScale(asset, ann);
      const isElev = asset.division === 'elevation';

      if (dragState.part==='red' || dragState.part==='body') {
        ann.lx = dragState.origLx + ddx;
        ann.ly = dragState.origLy + ddy;
      } else if (dragState.part==='orange_plan') {
        let angle = Math.atan2(curLy - ann.ly, curLx - ann.lx);
        if (e.shiftKey) angle = Math.round(angle / (Math.PI / 8)) * (Math.PI / 8);
        ann.rotation = angle;
      } else if (dragState.part==='orange_elev') {
        ann.flipped = (curLx < ann.lx);
      } else if (dragState.part==='blue') {
        const behavior = asset.behavior;
        const rot  = ann.rotation || 0;
        const cosR = Math.cos(-rot), sinR = Math.sin(-rot);
        // 立面×反転(flip_x)時は、描画側と同じくマウスのX方向を鏡像にして扱う。
        // これをしないと、反転時に青グリップの位置・複写数がマウスと一致しなくなる。
        const flipXSign = (isElev && ann.flipped) ? -1 : 1;
        const dx   = flipXSign * (curLx - ann.lx), dy = curLy - ann.ly;
        const lxM = (dx * cosR - dy * sinR) / S;
        const lyM = -(dx * sinR + dy * cosR) / S;

        if (behavior === 'rotate') {
          // grip_blue_x/yが原点から見て斜めの位置にある場合、その初期角度
          // φ=atan2(gy,gx) を差し引かないと、マウス角度とグリップ表示位置がズレる
          // (反転の有無に関係なく発生するバグの根本原因だった)。
          const gx  = (asset.grip_blue_x != null) ? asset.grip_blue_x : (asset.real_width_m || 2) * 0.8;
          const gy  = asset.grip_blue_y || 0;
          const phi = Math.atan2(gy, gx);
          const thetaMouse = Math.atan2(curLy - ann.ly, curLx - ann.lx); // 生のマウス角度(非鏡像)
          let relAngle = (isElev && ann.flipped)
            ? (Math.PI - phi - thetaMouse)
            : (thetaMouse - rot - phi);
          if (e.shiftKey) relAngle = Math.round(relAngle / (Math.PI / 8)) * (Math.PI / 8);
          ann.upperRotation = relAngle;
        } else if (behavior === 'array') {
          const pitch = asset.array_pitch_m || asset.grip_blue_x || 2;
          ann.arrayN = Math.max(0, Math.round(lxM / pitch) - 1);
        } else if (behavior === 'array_y') {
          const pitch = asset.array_pitch_y_m || 2;
          ann.arrayN = Math.max(0, Math.round(lyM / pitch) - 1);
        } else if (behavior === 'array_xy') {
          ann.arrayNX = Math.max(0, Math.round(lxM / (asset.array_pitch_x_m || 2)) - 1);
          ann.arrayNY = Math.max(0, Math.round(lyM / (asset.array_pitch_y_m || 2)) - 1);
        }
      }
    } else if (ann.type==='circle') {
      if (dragState.part==='radius') {
        const newR = Math.hypot(curLx-ann.cx, curLy-ann.cy);
        ann.r = Math.max(2, newR);
        ann.radiusM = _pxToM(ann.r);
      } else {
        ann.cx = dragState.origCx + ddx;
        ann.cy = dragState.origCy + ddy;
      }
    } else if (ann.type==='text') {
      if (dragState.part==='rotate') {
        // v0.0026: 回転の基準を左端(ann.lx,ann.ly)ではなく見た目の中心に変更
        const halfW = (ann._twPx || 0) / 2;
        let _rot = Math.atan2(curLy - ann.ly, curLx - (ann.lx + halfW));
        if (e.shiftKey) _rot = Math.round(_rot / (Math.PI / 2)) * (Math.PI / 2);
        ann.rotation = _rot;
      } else {
        ann.lx = dragState.origLx + ddx;
        ann.ly = dragState.origLy + ddy;
      }
    }
  }

  // A038: 作図エリア(pm-cv=draw-cvの描画範囲。PDF領域+四方の余白pmCpad)の内側かどうか。
  // 重機等の基点(赤丸)がこの範囲の外へ出ると描画されず、選択・移動も出来なくなるため、ドロップ時の判定に使う。
  // 座標はgetLogical()と同じpdf-cv基準(原点=PDF左上)。pdfW/pdfHはAreCal本体の変数(未定義/0なら判定しない)。
  function _pmInWorkArea(lx, ly) {
    const w = (typeof pdfW === 'number' && pdfW > 0) ? pdfW : 0;
    const h = (typeof pdfH === 'number' && pdfH > 0) ? pdfH : 0;
    if (!w || !h) return true;
    const pad = pmCpad || 0;
    return lx >= -pad && lx <= w + pad && ly >= -pad && ly <= h + pad;
  }

  // A039: 作図エリア外へのドロップ拒否を、重機(赤丸)に加えて矢印・線・円・テキストの移動にも拡張。
  // 「移動前は全て内側にあったのに、ドロップ後に外へ出た」場合のみ元の位置へ戻す
  // (A038以前に既に外へ出てしまっている図形を、内側へ直そうとする操作まで拒否しないため)。
  // 円の半径ハンドル・テキストの回転ハンドル・重機の回転/配列グリップは位置を動かさないので対象外。
  function endDrag() {
    const ds = dragState;
    dragState = null;
    document.body.classList.remove('pm-dragging-cursor'); // A093
    if (!ds) return;
    const ann = steps[currentStep].find(a => a.uuid === ds.uuid);
    if (!ann) return;
    let moved = false, wasIn = false, nowIn = true, restore = null;
    if (ann.type === 'machinery') {
      if (ds.part !== 'red') return;
      moved = true;
      wasIn = _pmInWorkArea(ds.origLx, ds.origLy);
      nowIn = _pmInWorkArea(ann.lx, ann.ly);
      restore = () => { ann.lx = ds.origLx; ann.ly = ds.origLy; };
    } else if (ann.type === 'arrow' || ann.type === 'line') {
      if (ds.part !== 'start' && ds.part !== 'end' && ds.part !== 'body') return;
      moved = true;
      wasIn = _pmInWorkArea(ds.origX1, ds.origY1) && _pmInWorkArea(ds.origX2, ds.origY2);
      nowIn = _pmInWorkArea(ann.x1, ann.y1) && _pmInWorkArea(ann.x2, ann.y2);
      restore = () => { ann.x1 = ds.origX1; ann.y1 = ds.origY1; ann.x2 = ds.origX2; ann.y2 = ds.origY2; };
    } else if (ann.type === 'circle') {
      if (ds.part === 'radius') return;
      moved = true;
      wasIn = _pmInWorkArea(ds.origCx, ds.origCy);
      nowIn = _pmInWorkArea(ann.cx, ann.cy);
      restore = () => { ann.cx = ds.origCx; ann.cy = ds.origCy; };
    } else if (ann.type === 'text') {
      if (ds.part === 'rotate') return;
      moved = true;
      wasIn = _pmInWorkArea(ds.origLx, ds.origLy);
      nowIn = _pmInWorkArea(ann.lx, ann.ly);
      restore = () => { ann.lx = ds.origLx; ann.ly = ds.origLy; };
    }
    if (!moved || !wasIn || nowIn) return;
    restore();
    // startDragで積んだUndo(移動前の状態)は、結果的に何も変わらないため取り除く
    if (pmUndoStack.length) pmUndoStack.pop();
    syncUndoRedoBtns();
    _toast('作図エリア外にはオブジェクトを配置出来ません', 2500);
  }

  function hitTestCSS(cssx, cssy) {
    const {zoom,ox,oy} = getState();
    for (let i=steps[currentStep].length-1; i>=0; i--) {
      const ann = steps[currentStep][i];
      const _vis = ann.visibility || (ann.type==='text' ? 'edge-primary' : 'visible');
      if (_vis === 'hidden') continue;
      if (ann.type==='arrow' || ann.type==='line') {
        const pScale = getPaperScale();
        const lwArr = ann.type==='line' ? LINE_LW : ARROW_LW;
        const lw    = lwArr[ann.sizeStep??1] * pScale; // v0.0055: 呼称0対応でindex化方式変更(旧: sizeStep||1)-1)
        const lwSc  = lw * zoom;
        const grip  = Math.max(lwSc / 2 + 10, 14);
        const sx = ann.x1*zoom, sy = ann.y1*zoom;
        const tx = ann.x2*zoom, ty = ann.y2*zoom;
        if (Math.hypot(cssx-sx,cssy-sy) < grip) return {uuid:ann.uuid,part:'start'};
        if (Math.hypot(cssx-tx,cssy-ty) < grip) return {uuid:ann.uuid,part:'end'};
        if (distToSeg(cssx,cssy,sx,sy,tx,ty) < lwSc / 2 + 6)  return {uuid:ann.uuid,part:'body'};
      }
      if (ann.type==='circle') {
        const lw   = LINE_LW[ann.sizeStep??1] * getPaperScale(); // v0.0055: 呼称0対応でindex化方式変更
        const lwSc = lw * zoom;
        const grip = Math.max(lwSc / 2 + 10, 14);
        const cxs = ann.cx*zoom, cys = ann.cy*zoom, rS = (ann.r||0)*zoom;
        const gx = cxs + rS, gy = cys; // 半径グリップ：中心から右方向(0°)の円周上
        if (Math.hypot(cssx-gx, cssy-gy) < grip) return {uuid:ann.uuid, part:'radius'};
        const dist = Math.hypot(cssx-cxs, cssy-cys);
        if (Math.abs(dist - rS) < lwSc/2 + 6) return {uuid:ann.uuid, part:'body'};
      }
      if (ann.type==='machinery') {
        const asset = machineryData[ann.assetId];
        if (!asset) continue;
        const {zoom:z} = getState();
        const S      = _getMachScale(asset, ann);
        const isElev = asset.division === 'elevation';
        const GR     = 14;
        const rotation = isElev ? 0 : (ann.rotation || 0);
        const isSel = selectedUuids.has(ann.uuid); // A093: オレンジ/青グリップは選択中(画面に描画中)のみヒット対象。未選択の見えないグリップの誤爆防止
        const rx = ann.lx * z, ry = ann.ly * z;
        if (Math.hypot(cssx - rx, cssy - ry) < GR) return {uuid:ann.uuid, part:'red'};
        if (isSel) {
          if (isElev) {
            // 描画側(dir反転)と一致させる。反転時は逆側でヒットするように。
            const dir = ann.flipped ? -1 : 1;
            const fGx = (ann.lx + dir * (asset.real_width_m || 2) * S * 0.5) * z;
            if (Math.hypot(cssx - fGx, cssy - ry) < GR) return {uuid:ann.uuid, part:'orange_elev'};
          } else {
            const oD  = _getOrangeDist(asset) * S;
            const oGx = (ann.lx + oD * Math.cos(rotation)) * z;
            const oGy = (ann.ly + oD * Math.sin(rotation)) * z;
            if (Math.hypot(cssx - oGx, cssy - oGy) < GR) return {uuid:ann.uuid, part:'orange_plan'};
          }
          if (asset.behavior !== 'static') {
            const bPos = _getBlueGripPos(asset, ann, S);
            if (bPos && Math.hypot(cssx - bPos.x * z, cssy - bPos.y * z) < GR)
              return {uuid:ann.uuid, part:'blue'};
          }
        }
        // 本体判定は「赤グリップからの距離」ではなく実際の形状範囲で行う
        const localPt = _worldToAssetLocal(asset, ann, S, isElev, rotation, cssx/z, cssy/z);
        if (_hitAssetBody(asset, ann, localPt.x, localPt.y)) return {uuid:ann.uuid, part:'body'};
      }
      if (ann.type==='text') {
        const pScale   = getPaperScale();
        const fs       = TEXT_FS[ann.sizeStep ?? 1] * pScale; // v0.0047: 呼称0対応でindex化方式変更
        const rotation = ann.rotation || 0;
        const tw_css   = ann._twPx ? ann._twPx * zoom
                                   : ann.text.length * fs * zoom;
        const th_css   = ann._fsPx ? ann._fsPx * zoom * 0.7
                                   : fs * zoom * 0.65;
        // v0.0026: 回転の基準を左端ではなく中心に変更したため、当たり判定の原点も
        // tw_css/2だけ右へずらして中心基準に合わせる
        const tcx      = ann.lx*zoom + tw_css/2;
        const tcy      = ann.ly*zoom;
        const ddx = cssx-tcx, ddy = cssy-tcy;
        const cosR = Math.cos(-rotation), sinR = Math.sin(-rotation);
        const lx = ddx*cosR - ddy*sinR;
        const ly = ddx*sinR + ddy*cosR;
        const rotHit = Math.max(16, fs * zoom * 0.35);
        if (selectedUuids.has(ann.uuid) && Math.hypot(lx-(tw_css/2+18), ly) < rotHit) return {uuid:ann.uuid, part:'rotate'};
        if (lx >= -tw_css/2-6 && lx <= tw_css/2+6 && Math.abs(ly) <= th_css+6) return {uuid:ann.uuid, part:'body'};
      }
    }
    return null;
  }

  function distToSeg(px,py,ax,ay,bx,by) {
    const dx=bx-ax, dy=by-ay, len2=dx*dx+dy*dy;
    if (len2===0) return Math.hypot(px-ax,py-ay);
    const t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/len2));
    return Math.hypot(px-(ax+t*dx), py-(ay+t*dy));
  }

  // A093: グリップのホバー用ツールチップ(マウスのみ。タッチでは出さない)
  function _hideGripTip() {
    if (_pmGripTipEl) _pmGripTipEl.style.display = 'none';
  }
  function _showGripTip(text, clientX, clientY) {
    if (!text) { _hideGripTip(); return; }
    if (!_pmGripTipEl) {
      _pmGripTipEl = document.createElement('div');
      _pmGripTipEl.id = 'pm-grip-tip';
      document.body.appendChild(_pmGripTipEl);
    }
    _pmGripTipEl.textContent = text;
    _pmGripTipEl.style.display = 'block';
    const w = _pmGripTipEl.offsetWidth || 48, h = _pmGripTipEl.offsetHeight || 24;
    let lx = clientX + 14, ly = clientY - h - 10;
    if (lx + w > window.innerWidth - 6) lx = clientX - w - 12;
    if (ly < 6) ly = clientY + 18;
    _pmGripTipEl.style.left = Math.max(4, lx) + 'px';
    _pmGripTipEl.style.top  = Math.max(4, ly) + 'px';
  }
  function _getGripTipLabel(hit) {
    if (!hit) return '';
    const ann = steps[currentStep].find(a => a.uuid === hit.uuid);
    if (!ann) return '';
    if (ann.type === 'machinery') {
      const asset = machineryData[ann.assetId];
      if (hit.part === 'red') return '移動';
      if (hit.part === 'orange_plan') return '回転';
      if (hit.part === 'orange_elev') return '反転';
      if (hit.part === 'blue' && asset) {
        if (asset.behavior === 'rotate') return '旋回';
        if (asset.behavior === 'array' || asset.behavior === 'array_y' || asset.behavior === 'array_xy') return '複写';
      }
      return '';
    }
    if (ann.type === 'text' && hit.part === 'rotate') return '回転';
    return '';
  }

  function updateHoverCursor(e) {
    if (spaceHeld || document.body.classList.contains('pm-panning-cursor')) {
      _hideGripTip();
      return;
    }
    const hit = hitTestCSS(e.clientX-pdfCvLeft, e.clientY-pdfCvTop);
    hoverUuid = hit ? hit.uuid : null;
    if (!hit) { pmCv.style.cursor = 'default'; _hideGripTip(); return; }
    const ann = steps[currentStep].find(a => a.uuid === hit.uuid);
    // 図形(machinery)本体は赤グリップ以外で移動不可のため人差し指カーソルを廃止
    if (hit.part === 'body' && ann && ann.type === 'machinery') {
      pmCv.style.cursor = 'default';
      _hideGripTip();
      return;
    }
    // 掴んで操作可能なグリップおよび矢印/線/円/テキスト本体はホバー時grab(パー)に統一
    pmCv.style.cursor = 'grab';
    if (!e.pointerType || e.pointerType === 'mouse') {
      _showGripTip(_getGripTipLabel(hit), e.clientX, e.clientY);
    } else {
      _hideGripTip();
    }
  }

  function showTextInput(clientX, clientY, lx, ly, editUuid=null) {
    document.getElementById('pm-text-float')?.remove();
    const editAnn = editUuid ? steps[currentStep].find(a=>a.uuid===editUuid) : null;

    const isEdit = !!editUuid;
    // A080: iPad/Androidの対策。①入力欄のfont-sizeが16px未満だとiOSがフォーカス時にページを自動ズームし、ダイアログが
    //   画面外へ飛ぶ ②ダイアログがタップ位置(画面下部のことが多い)に出てスクリーンキーボードに隠れる ③ダイアログの外を
    //   触る(=画面をスクロールして探す操作)と「外側タップ=キャンセル」で入力が消える。タッチ端末では、入力欄16px・
    //   画面(visualViewport)の上部に固定・外側タップでキャンセルしない(代わりに✕ボタン)・タップ領域を大きく、にする。
    const touchUi = (typeof _isIOSDevice === 'function' && _isIOSDevice()) || (typeof _isAndroidDevice === 'function' && _isAndroidDevice());
    const vv = window.visualViewport;
    const borderColor = isEdit ? '#40c8ff' : '#4caf50';
    const titleLabel  = isEdit ? '✏️ テキスト編集' : '📝 テキスト入力';

    // 色・サイズの初期値は編集中ならその値、新規なら前回使用値(記憶済み)
    let curColor = editAnn ? (editAnn.color || defTextColor) : defTextColor;
    let curSize  = editAnn ? (editAnn.sizeStep ?? defTextStep) : defTextStep; // v0.0047: 0が偽値化けするバグ修正
    const TEXT_COLORS = COLORS; // ['#ff4081','#e8a020','#188C1C','#1B3EAB','#aaaaaa','#ff8c00','#111111']

    const wrap = document.createElement('div');
    wrap.id = 'pm-text-float';
    wrap.style.cssText = `
      position:fixed;z-index:99999;
      left:${clientX}px;top:${Math.max(10,clientY-52)}px;
      background:#1e1e2e;border:2px solid ${borderColor};border-radius:7px;
      padding:8px 10px;display:flex;flex-direction:column;gap:6px;
      box-shadow:0 4px 18px rgba(0,0,0,.65);`;
    wrap.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:2px;">
        <span style="font-size:.72em;color:${borderColor};">${titleLabel}</span>
        ${touchUi ? `<button id="pm-text-cancel" title="キャンセル" style="padding:4px 12px;background:#2a2a3a;border:1px solid #666;color:#ccc;border-radius:4px;cursor:pointer;font-size:.9em;">✕</button>` : ''}
      </div>
      <div style="display:flex;gap:6px;align-items:center;">
        <input id="pm-text-val" type="text" placeholder="テキストを入力..." autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"
          style="background:#2a2a3a;border:1px solid ${borderColor}55;color:#eee;border-radius:4px;
                 padding:5px 9px;font-size:${touchUi?'16px':'.84em'};width:${touchUi?'230px':'190px'};outline:none;box-sizing:border-box;">
        <button id="pm-text-stamp-tgl" title="定型文"
          style="padding:${touchUi?'9px 12px':'5px 8px'};background:#2a2a3a;border:1px solid ${borderColor};color:${borderColor};
                 border-radius:4px;cursor:pointer;font-size:.75em;">▼</button>
        <button id="pm-text-ok"
          style="padding:${touchUi?'9px 16px':'5px 12px'};background:${borderColor};border:none;color:#000;
                 border-radius:4px;cursor:pointer;font-weight:700;font-size:.82em;">✓</button>
      </div>
      <div id="pm-text-stamp-panel" style="display:none;overflow-y:auto;
        background:rgba(0,0,0,.25);border:1px solid #333;border-radius:5px;padding:6px 7px;"></div>
      <div style="display:flex;align-items:center;gap:8px;">
        <div id="pm-text-colors" style="display:flex;gap:4px;">
          ${TEXT_COLORS.map(c => `<button class="pm-text-color-btn" data-color="${c}"
            style="width:${touchUi?26:16}px;height:${touchUi?26:16}px;border-radius:50%;padding:0;cursor:pointer;
                   background:${c};border:2px solid ${c===curColor?'#fff':'rgba(255,255,255,.35)'};"></button>`).join('')}
        </div>
        <div style="flex:1;"></div>
        <div style="display:flex;align-items:center;gap:5px;">
          <span style="font-size:.68em;color:#CACACA;">サイズ</span>
          <button id="pm-text-size-dn" style="width:${touchUi?30:18}px;height:${touchUi?30:18}px;font-size:.75em;padding:0;
            display:inline-flex;align-items:center;justify-content:center;">◀</button>
          <span id="pm-text-size-lbl" style="font-size:.72em;color:${borderColor};width:12px;
            text-align:center;">${curSize}</span>
          <button id="pm-text-size-up" style="width:${touchUi?30:18}px;height:${touchUi?30:18}px;font-size:.75em;padding:0;
            display:inline-flex;align-items:center;justify-content:center;">▶</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    // A080: タッチ端末では、ダイアログを「いま見えている画面(visualViewport)」の上部中央に置く。
    //   position:fixedはレイアウトビューポート基準のため、iOSでキーボード表示・自動スクロール・ズームが起きると
    //   見えている範囲とずれる。visualViewportのoffset/sizeを基準に置き直し、resize/scrollのたびに追従させる。
    function placeTouch() {
      if (!touchUi || !wrap.isConnected) return;
      const vx = vv ? vv.offsetLeft : 0, vy = vv ? vv.offsetTop : 0, vw = vv ? vv.width : window.innerWidth;
      const r = wrap.getBoundingClientRect();
      const left = vx + Math.max(8, Math.min((vw - r.width) / 2, vw - r.width - 8));
      wrap.style.left = left + 'px';
      wrap.style.top  = (vy + 8) + 'px';
    }
    if (touchUi) {
      placeTouch();
      if (vv) { vv.addEventListener('resize', placeTouch); vv.addEventListener('scroll', placeTouch); }
    }

    // v0.0057: 定型文スタンプ機能。▼ボタンでテキスト候補を五十音行ごとに一覧表示し、クリックで入力欄に追記する
    // v0.0058: マスター指定の新リスト(ボタン変更.txt)に全面差し替え。旧リストとの主な変更点：
    // ・矢板をあ行→や行へ移動 / FL・感電注意を削除 / 既存構造物・既存利用→「既存」に統合
    // ・工事車両進入路→「工事車両」、コンクリート打設範囲→「打設範囲」(た行へ移動)、
    //   第三者立入禁止→「第三者」(立入禁止は既存のまま別枠で維持)、吊荷下立入禁止→「吊荷」に短縮
    // ・GLをか行→さ行へ移動
    const STAMP_GROUPS = [
      ['あ', ['アウトリガー張出','アスファルト','足場組立範囲','足元注意','安全設備','安全通路',
               'AS','AP','SMW','親綱']],
      ['か', ['開口部注意','概算数量','火気厳禁','火気使用','仮設トイレ','仮置き','仮囲い',
               '基礎','基層','基準点','既存','休憩所','切梁','躯体','掘削範囲','クレーン作業',
               'ゲート','現場事務所','工事車両','高所作業','Con','コンクリート']],
      ['さ', ['砕石','作業エリア','作業時間','作業半径','参考図','残工事','残土置場','資機材置場',
               '資材置場','車両ルート','GL','重機作業中','消火器','消火設備','捨てコン','頭上注意',
               '施工範囲','設置範囲','旋回範囲','先行工事','洗車場','測点']],
      ['た', ['待機場所','第三者','打設範囲','立入禁止','玉掛作業','断面図','丁張','墜落注意',
               '吊荷','TP','手摺','転落注意','床付け','土砂仮置場']],
      ['な', ['法肩','法面']],
      ['は', ['排水処理','搬出経路','搬入経路','BM','飛来落下注意','表層','分電盤','平面図',
               '別途','別途工事','保安設備','歩行者通路']],
      ['ま', ['埋設物','水替え','見積範囲','見積範囲外']],
      ['や', ['ヤード','矢板','山留','誘導員配置','要確認','要協議']],
      ['ら', ['立面図','レベルコン','路床','路盤']],
    ];
    const stampPanel = document.getElementById('pm-text-stamp-panel');
    const stampTgl    = document.getElementById('pm-text-stamp-tgl');
    let stampBuilt = false;
    function buildStampPanel() {
      if (stampBuilt) return;
      stampBuilt = true;
      stampPanel.innerHTML = STAMP_GROUPS.map(([label, words]) => `
        <div style="display:flex;align-items:flex-start;gap:5px;margin-bottom:4px;">
          <span style="flex-shrink:0;width:2.2em;padding-top:4px;font-size:.66em;color:#888;text-align:right;">${label}</span>
          <div style="display:flex;flex-wrap:wrap;gap:4px;">
            ${words.map(w => `<button class="pm-stamp-btn" data-w="${w}"
              style="padding:${touchUi?'8px 12px':'3px 8px'};background:#2a2a3a;border:1px solid #444;color:#cacaca;
                     border-radius:4px;font-size:${touchUi?'.9em':'.72em'};cursor:pointer;white-space:nowrap;">${w}</button>`).join('')}
          </div>
        </div>`).join('');
      stampPanel.querySelectorAll('.pm-stamp-btn').forEach(btn => {
        btn.onclick = (ev) => {
          ev.stopPropagation();
          const w = btn.dataset.w;
          inp.value = inp.value ? (inp.value + ' ' + w) : w;
          // v0.0057: 1個選んだら自動的にパネルを閉じる(▲→▼)
          stampPanel.style.display = 'none';
          stampTgl.textContent = '▼';
          inp.focus();
        };
      });
    }
    stampTgl.onclick = (ev) => {
      ev.stopPropagation();
      buildStampPanel();
      const show = stampPanel.style.display === 'none';
      if (show) {
        // v0.0057: 開いた時だけ画面内に収まる範囲で横幅を広げる(ページ全体はスクロールさせない)。
        // 縦方向は残りの表示可能高さに収め、それでも入りきらない場合だけパネル内部をoverflow-y:autoでスクロール
        const margin = 10;
        const wr = wrap.getBoundingClientRect();
        // A080: タッチ端末はキーボードで見える範囲が縮むので、visualViewport基準で広さ・高さを決める(下のスクロールは不要に)
        const availW = (touchUi && vv ? vv.width : window.innerWidth) - margin*2;
        const availH = touchUi
          ? (vv ? vv.height : window.innerHeight) - (wr.top - (vv ? vv.offsetTop : 0)) - margin - 70
          : window.innerHeight - wr.top - margin;
        stampPanel.style.width    = Math.min(640, availW) + 'px';
        stampPanel.style.maxWidth = availW + 'px';
        stampPanel.style.maxHeight= Math.max(80, availH) + 'px';
        stampPanel.style.display  = 'block';
      } else {
        stampPanel.style.display  = 'none';
      }
      stampTgl.textContent = show ? '▲' : '▼';
      if (show && touchUi) {
        requestAnimationFrame(placeTouch); // A080: タッチ端末は上部中央に置き直す
      } else if (show) {
        // v0.0056: 開いた後、ダイアログ全体が画面外にはみ出さないよう位置を補正(スクロール発生防止)
        requestAnimationFrame(() => {
          const r = wrap.getBoundingClientRect();
          const margin = 8;
          let dx = 0, dy = 0;
          if (r.right  > window.innerWidth  - margin) dx = (window.innerWidth  - margin) - r.right;
          if (r.bottom > window.innerHeight - margin) dy = (window.innerHeight - margin) - r.bottom;
          if (r.left + dx < margin) dx = margin - r.left;
          if (r.top  + dy < margin) dy = margin - r.top;
          if (dx || dy) {
            wrap.style.left = (parseFloat(wrap.style.left) + dx) + 'px';
            wrap.style.top  = (parseFloat(wrap.style.top)  + dy) + 'px';
          }
        });
      }
      inp.focus();
    };

    const inp = document.getElementById('pm-text-val');
    if (editAnn) inp.value = editAnn.text;
    setTimeout(() => { inp.focus(); inp.select(); }, 30);

    wrap.querySelectorAll('.pm-text-color-btn').forEach(btn => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        curColor = btn.dataset.color;
        wrap.querySelectorAll('.pm-text-color-btn').forEach(b => { b.style.borderColor = 'rgba(255,255,255,.35)'; });
        btn.style.borderColor = '#fff';
        inp.focus();
      };
    });
    document.getElementById('pm-text-size-dn').onclick = (ev) => {
      ev.stopPropagation();
      curSize = Math.max(0, curSize - 1); // v0.0047: 呼称0を追加
      document.getElementById('pm-text-size-lbl').textContent = curSize;
      inp.focus();
    };
    document.getElementById('pm-text-size-up').onclick = (ev) => {
      ev.stopPropagation();
      curSize = Math.min(5, curSize + 1);
      document.getElementById('pm-text-size-lbl').textContent = curSize;
      inp.focus();
    };

    function outside(ev) {
      if (!wrap.contains(ev.target)) { cleanup(); }
    }
    function cleanup() {
      wrap.remove();
      document.removeEventListener('pointerdown', outside);
      if (vv) { vv.removeEventListener('resize', placeTouch); vv.removeEventListener('scroll', placeTouch); }
    }
    function confirm() {
      const txt=inp.value.trim(); cleanup();
      if (!txt) return;
      pushPmUndo();
      if (editAnn) {
        editAnn.text = txt;
        editAnn.color = curColor;
        editAnn.sizeStep = curSize;
      } else {
        steps[currentStep].push({uuid:uid(),type:'text',name:annName('text'),lx,ly,text:txt,
          color:curColor,sizeStep:curSize});
      }
      // 次回のデフォルトとして記憶（右パネルの表示もあれば同期）
      defTextColor = curColor;
      defTextStep  = curSize;
      const lbl = pmRightPanel && pmRightPanel.querySelector('#pm-text-step-lbl');
      if (lbl) lbl.textContent = defTextStep;
      updatePlacedList();
      if (!editAnn && annotMode === 'text') _pmEndOneShot(); // A052: 新規テキストを1個置いたらツール終了(編集では終了しない)
    }
    document.getElementById('pm-text-ok').onclick     = confirm;
    inp.addEventListener('keydown', ev => {
      if (ev.key==='Enter')  { ev.stopPropagation(); confirm(); }
      if (ev.key==='Escape') { ev.stopPropagation(); cleanup(); _toast('↩ テキスト入力をキャンセル', 800); } // A109
    }, {capture:true});
    // A080: タッチ端末は「外側タップでキャンセル」にしない(画面をスクロールして探す操作で入力が消えるため)。✕ボタンで取り消す
    const cancelBtn = document.getElementById('pm-text-cancel');
    if (cancelBtn) cancelBtn.onclick = (ev) => { ev.stopPropagation(); cleanup(); _toast('↩ テキスト入力をキャンセル', 800); }; // A109
    setTimeout(() => {
      if (!touchUi) document.addEventListener('pointerdown', outside);
    }, 150);
  }

  function getState() {
    const base = window._pmState || {
      zoom:       typeof zoom       !== 'undefined' ? zoom       : 1,
      ox:         typeof ox         !== 'undefined' ? ox         : 0,
      oy:         typeof oy         !== 'undefined' ? oy         : 0,
      scaleDenom: typeof scaleDenom !== 'undefined' ? scaleDenom : 100
    };
    const actualZoom = (pixelScale > 0 && pixelScale < 1000)
      ? (1 / pixelScale)
      : base.zoom;
    return { ...base, zoom: actualZoom };
  }

  function l2c(lx,ly) {
    return { cx: lx, cy: ly };
  }

  function getLogical(e) {
    if (typeof getLogi === 'function') {
      const r = getLogi(e);
      if (r && typeof r.x  === 'number') return { lx: r.x, ly: r.y };
      if (r && typeof r.lx === 'number') return r;
    }
    const {zoom,ox,oy}=getState();
    const cvw = document.getElementById('cv-wrap');
    const rc  = cvw ? cvw.getBoundingClientRect() : {left:0,top:0};
    return { lx:(e.clientX-rc.left-ox)/zoom, ly:(e.clientY-rc.top-oy)/zoom };
  }

  function renderPmLayer() {
    if (!pmCtx||!pmCv.width) return;
    pmCtx.clearRect(0,0,pmCv.width,pmCv.height);
    pmCtx.save();
    pmCtx.translate(pmCpad,pmCpad); // v0.0411: 17) draw-cv座標系に合わせるオフセット(AreCal本体のdrawCtx.translate(_CPAD,_CPAD)と同じ考え方)

    steps[currentStep].forEach(ann => {
      const sel = selectedUuids.has(ann.uuid);
      const isHov = (hoverUuid === ann.uuid);
      if      (ann.type === 'machinery') drawMachinery(ann, sel, isHov);
      else if (ann.type === 'arrow')     drawArrow(ann, sel, isHov);
      else if (ann.type === 'line')      drawLine(ann, sel, isHov);
      else if (ann.type === 'circle')    drawCircle(ann, sel, isHov);
      else if (ann.type === 'text')      drawText(ann, sel, isHov);
    });

    if (!annotMode && !_pmExporting) {
      if (selectedUuids.size===1) {
        const selAnn = steps[currentStep].find(a=>a.uuid===[...selectedUuids][0]);
        if (selAnn && (selAnn.type==='arrow' || selAnn.type==='line')) {
          const s=l2c(selAnn.x1,selAnn.y1), t=l2c(selAnn.x2,selAnn.y2);
          const {zoom:gz}=getState();
          const r = 6 / Math.max(gz, 0.005);
          [s,t].forEach(pt => {
            pmCtx.beginPath(); pmCtx.arc(pt.cx,pt.cy,r,0,Math.PI*2);
            pmCtx.fillStyle='#fff'; pmCtx.fill();
            pmCtx.strokeStyle=selAnn.color||'#ff4081';
            pmCtx.lineWidth=2 / Math.max(gz, 0.005); pmCtx.stroke();
          });
        }
        if (selAnn && selAnn.type==='circle') {
          // v0.0410: 円選択時、半径グリップと現在の半径(m)を表示
          const c = l2c(selAnn.cx, selAnn.cy);
          const {zoom:gz}=getState();
          const gr = 6 / Math.max(gz, 0.005);
          const gx = c.cx + (selAnn.r||0), gy = c.cy;
          pmCtx.beginPath(); pmCtx.arc(gx,gy,gr,0,Math.PI*2);
          pmCtx.fillStyle='#fff'; pmCtx.fill();
          pmCtx.strokeStyle=selAnn.color||'#111111';
          pmCtx.lineWidth=2 / Math.max(gz, 0.005); pmCtx.stroke();
          const curM = (typeof _pxToM === 'function') ? _pxToM(selAnn.r||0) : (selAnn.radiusM||0);
          const label = `r=${curM.toFixed(2)}m`;
          const fs = 13 / Math.max(gz, 0.005) * (window._supportTextScale||1);
          pmCtx.save();
          pmCtx.font = `bold ${fs}px "Segoe UI","Yu Gothic",sans-serif`;
          pmCtx.textAlign = 'left'; pmCtx.textBaseline = 'middle';
          const lw2 = 3 / Math.max(gz, 0.005);
          pmCtx.lineWidth = lw2; pmCtx.strokeStyle = 'rgba(0,0,0,.8)';
          pmCtx.strokeText(label, gx + gr + 4/Math.max(gz,0.005), gy);
          pmCtx.fillStyle = '#fff';
          pmCtx.fillText(label, gx + gr + 4/Math.max(gz,0.005), gy);
          pmCtx.restore();
        }
      }
      if (hoverUuid && !selectedUuids.has(hoverUuid)) {
        const hovAnn = steps[currentStep].find(a=>a.uuid===hoverUuid);
        if (hovAnn && (hovAnn.type==='arrow' || hovAnn.type==='line')) {
          const s=l2c(hovAnn.x1,hovAnn.y1), t=l2c(hovAnn.x2,hovAnn.y2);
          const {zoom:gz}=getState();
          const r = 6 / Math.max(gz, 0.005);
          pmCtx.save();
          pmCtx.globalAlpha = 0.6;
          [s,t].forEach(pt => {
            pmCtx.beginPath(); pmCtx.arc(pt.cx,pt.cy,r,0,Math.PI*2);
            pmCtx.fillStyle='#fff'; pmCtx.fill();
            pmCtx.strokeStyle=hovAnn.color||'#ff4081';
            pmCtx.lineWidth=2 / Math.max(gz, 0.005); pmCtx.stroke();
          });
          pmCtx.restore();
        }
        if (hovAnn && hovAnn.type==='circle') {
          const c = l2c(hovAnn.cx, hovAnn.cy);
          const {zoom:gz}=getState();
          const gr = 6 / Math.max(gz, 0.005);
          const gx = c.cx + (hovAnn.r||0), gy = c.cy;
          pmCtx.save();
          pmCtx.globalAlpha = 0.6;
          pmCtx.beginPath(); pmCtx.arc(gx,gy,gr,0,Math.PI*2);
          pmCtx.fillStyle='#fff'; pmCtx.fill();
          pmCtx.strokeStyle=hovAnn.color||'#111111';
          pmCtx.lineWidth=2 / Math.max(gz, 0.005); pmCtx.stroke();
          pmCtx.restore();
        }
      }
    }

    if (annotMode==='arrow'&&arrowStart&&previewPos) {
      const s=l2c(arrowStart.lx,arrowStart.ly), t=l2c(previewPos.lx,previewPos.ly);
      // v0.0442: ②defArrowStepはv0.0055でsizeStepと同じ直接index方式に統一済みなのに、
      // ここだけ旧来の-1(1始まり)換算＋太さ0.7倍のままだったため、実際の矢印より細く見えていた不具合を修正
      const lw = ARROW_LW[defArrowStep] * getPaperScale();
      drawArrowRaw(s.cx,s.cy,t.cx,t.cy,'rgba(255,64,129,.5)',lw,true,lw);
    }
    if (annotMode==='arrow'&&arrowStart) {
      const {cx,cy}=l2c(arrowStart.lx,arrowStart.ly);
      const {zoom:pz}=getState();
      pmCtx.beginPath(); pmCtx.arc(cx,cy,5/Math.max(pz,0.005),0,Math.PI*2);
      pmCtx.fillStyle='#ff4081'; pmCtx.fill();
    }

    if (annotMode==='line'&&lineStart&&previewPos) {
      const s=l2c(lineStart.lx,lineStart.ly), t=l2c(previewPos.lx,previewPos.ly);
      // v0.0442: ②同上(defLineStep版)。実際の線の太さに合わせる
      const lw = LINE_LW[defLineStep] * getPaperScale();
      pmCtx.save();
      pmCtx.strokeStyle='rgba(255,64,129,.6)'; pmCtx.lineWidth=lw; pmCtx.lineCap='round'; // A048: 既定色(COLORS[0]=#ff4081)に合わせる
      pmCtx.setLineDash([6,4]);
      pmCtx.beginPath(); pmCtx.moveTo(s.cx,s.cy); pmCtx.lineTo(t.cx,t.cy); pmCtx.stroke();
      pmCtx.setLineDash([]);
      pmCtx.restore();
    }
    if (annotMode==='line'&&lineStart) {
      const {cx,cy}=l2c(lineStart.lx,lineStart.ly);
      const {zoom:pz}=getState();
      pmCtx.beginPath(); pmCtx.arc(cx,cy,5/Math.max(pz,0.005),0,Math.PI*2);
      pmCtx.fillStyle=COLORS[0]; pmCtx.fill(); // A048: 始点ドットも既定色(COLORS[0])
    }

    if (annotMode==='machinery' && selectedAssetId && previewPos) {
      const asset = machineryData[selectedAssetId];
      if (asset) {
        const previewAnn = {
          assetId: selectedAssetId,
          lx: previewPos.lx, ly: previewPos.ly,
          rotation: 0, upperRotation: 0,
          arrayN: 0, arrayNX: 0, arrayNY: 0,
          color: asset.hatch_color || '#CCFF99',
          sizeMultiplier: 1, flipped: asset.flip_x || false
        };
        pmCtx.save();
        pmCtx.globalAlpha = 0.5;
        drawMachinery(previewAnn, false, false);
        pmCtx.restore();
      }
    }
    // v0.0413: 3) 距離測定の仮想線(ゴムライン)・累積軌跡をpmCv側にも描画して最前面化する。
    // pmCv(z-index:11)はdraw-cv(z-index:10、AreCal本体の距離測定はここに描画される)より手前なので、
    // ここで描き直すことでArecalayの図形と重なっても距離測定線が常に見えるようにする
    if (typeof window._isDistModeOn === 'function' && window._isDistModeOn()
        && typeof window._getDistPoints === 'function') {
      const {pts: dPts, history: dHist, cursor: dCursor} = window._getDistPoints() || {};
      if ((dHist && dHist.length) || (dPts && dPts.length)) {
        const {zoom: dz} = getState();
        pmCtx.save();
        if (dHist && dHist.length >= 2) {
          pmCtx.beginPath();
          pmCtx.moveTo(dHist[0].x, dHist[0].y);
          for (let i = 1; i < dHist.length; i++) pmCtx.lineTo(dHist[i].x, dHist[i].y);
          pmCtx.strokeStyle = '#ff6600'; pmCtx.lineWidth = 3.5 / Math.max(dz, 0.005);
          pmCtx.setLineDash([]); pmCtx.stroke();
        }
        (dHist || []).forEach(pt => {
          pmCtx.beginPath(); pmCtx.arc(pt.x, pt.y, 5 / Math.max(dz, 0.005), 0, Math.PI*2);
          pmCtx.fillStyle = '#ff6600'; pmCtx.fill();
          pmCtx.strokeStyle = '#fff'; pmCtx.lineWidth = 1.5 / Math.max(dz, 0.005); pmCtx.stroke();
        });
        const lastPt = (dHist && dHist.length) ? dHist[dHist.length-1]
                     : (dPts && dPts.length ? dPts[dPts.length-1] : null);
        if (lastPt && dCursor) {
          // v0.0413: 3) スナップ点が有効な間は必ずその座標を終点にする(AreCal本体側と完全に一致させ、
          // 「スナップ点への線」と「マウスカーソルへの線」の2本が見えてしまう問題を解消)
          pmCtx.beginPath();
          pmCtx.moveTo(lastPt.x, lastPt.y);
          pmCtx.lineTo(dCursor.x, dCursor.y);
          pmCtx.strokeStyle = '#ff6600'; pmCtx.lineWidth = 3.5 / Math.max(dz, 0.005);
          pmCtx.setLineDash([8/Math.max(dz,0.005), 5/Math.max(dz,0.005)]);
          pmCtx.stroke(); pmCtx.setLineDash([]);
        }
        pmCtx.restore();
      }
    }
    pmCtx.restore(); // v0.0411: 17) 冒頭のsave()+translate(pmCpad,pmCpad)と対応
  }

  // A019(AreCal_Touch連携整理): _drawFills/_drawStrokesで一字一句同一だった
  // 「SVG文字列からpolygonタグを正規表現で拾い、points属性を座標配列にパースする」処理を
  // 共通関数化(挙動変更無し)。各呼び出し元はctx.save〜pathの構築後、塗り/線それぞれの
  // スタイル適用だけをコールバックで行う
  function _forEachSvgPolygon(ctx, svgStr, cb) {
    const polyRe = /<polygon\s+([^>]+)\/?>/g;
    let m;
    while ((m = polyRe.exec(svgStr)) !== null) {
      const attrs = m[1];
      const ptsMatch = attrs.match(/points=['"]([^'"]+)['"]/);
      if (!ptsMatch) continue;
      const pts = ptsMatch[1].trim().split(/\s+/).filter(Boolean).map(p => {
        const xy = p.split(',');
        return { x: parseFloat(xy[0]), y: parseFloat(xy[1]) };
      }).filter(pt => !isNaN(pt.x) && !isNaN(pt.y));
      if (!pts.length) continue;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      cb(attrs, pts);
      ctx.restore();
    }
  }

  // AIS仕様のTwo-Passレンダリング用に、塗り(Fill)と輪郭線(Stroke)を分離
  function _drawFills(ctx, svgStr, defaultFill, scale) {
    if (!svgStr) return;
    _forEachSvgPolygon(ctx, svgStr, (attrs) => {
      let currentFill = defaultFill;
      if (!currentFill) {
        const fillMatch = attrs.match(/fill=['"]([^'"]+)['"]/);
        currentFill = fillMatch ? fillMatch[1] : '#cccccc';
      }
      ctx.fillStyle = currentFill;
      ctx.fill();
    });
  }

  function _drawStrokes(ctx, svgStr, scale) {
    if (!svgStr) return;
    // 画面編集中は従来通りの太さ(=レベル3相当)のまま変更せず、
    // PDF出力中(_pmExporting)のみ線の太さ設定(pmLineWeightLevel)を反映する
    const lwRatio = _pmExporting ? (PM_LINE_WEIGHT_RATIO[pmLineWeightLevel] || 1) : 1;
    const _halo = _pmHaloPass; // A090: 選択ハロー描画中は、強調色の太線で輪郭だけを描く
    _forEachSvgPolygon(ctx, svgStr, () => {
      if (_halo) { ctx.strokeStyle = PM_SELECT_HALO_COLOR; ctx.lineWidth = PM_SELECT_HALO_PX / scale; ctx.lineJoin = 'round'; }
      else { ctx.strokeStyle = '#333333'; ctx.lineWidth = (0.5 / scale) * lwRatio; }
      ctx.stroke();
    });
    ctx.save();
    if (_halo) { ctx.strokeStyle = PM_SELECT_HALO_COLOR; ctx.lineWidth = PM_SELECT_HALO_PX / scale; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
    else { ctx.strokeStyle = '#111111'; ctx.lineWidth = (0.8 / scale) * lwRatio; }
    const lineRe = /<line\s+[^>]*?x1=['"]([^'"]+)['"]\s+y1=['"]([^'"]+)['"]\s+x2=['"]([^'"]+)['"]\s+y2=['"]([^'"]+)['"][^>]*?\/?>/g;
    let m; // A019: polygon解析部分を_forEachSvgPolygonへ抽出したため、line/circle用にここで再宣言
    ctx.beginPath();
    while ((m = lineRe.exec(svgStr)) !== null) {
      ctx.moveTo(parseFloat(m[1]), parseFloat(m[2]));
      ctx.lineTo(parseFloat(m[3]), parseFloat(m[4]));
    }
    ctx.stroke();
    const circRe = /<circle\s+[^>]*?cx=['"]([^'"]+)['"]\s+cy=['"]([^'"]+)['"]\s+r=['"]([^'"]+)['"][^>]*?\/?>/g;
    while ((m = circRe.exec(svgStr)) !== null) {
      ctx.beginPath();
      ctx.arc(parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* scaleDenomから論理px係数を算出 */
  function _getMachScale(asset, ann) {
    const sDenom = typeof scaleDenom !== 'undefined' ? scaleDenom : 100;
    // A080: 以前は RS=4 固定前提の定数11340を使っていたため、iOSのcanvas上限対策でレンダリング解像度が
    // 縮小された(_curRS < RS)時に、図面に対して重機等が(RS/_curRS)倍大きく描かれていた(Windowsとサイズが違う)。
    // 面積モード(mpp=(25.4/72)*scaleDenom/1000/_curRS)と同じ基準で、現在の_curRSから1mあたりのpxを算出する。
    // ・RS=4のときは 4*72000/25.4=11338.6 で、旧定数11340との差は0.013%(実質同一)。
    const curRS = typeof _curRS !== 'undefined' ? _curRS : (typeof RS !== 'undefined' ? RS : 4);
    const baseScale = (curRS * 72000) / 25.4;
    return (baseScale / sDenom) * (ann.sizeMultiplier || 1);
  }

  // A017: デッドコード整理。未使用だった_mToPx(呼び出し元無し。逆変換の_pxToMは現役のため維持)を削除
  function _pxToM(px) {
    const sDenom = typeof scaleDenom !== 'undefined' ? scaleDenom : 100;
    // A080: RS(名目値)ではなく実際の描画解像度(_curRS)を参照(円の半径mの表示がiPadでずれていた)
    const rs     = typeof _curRS !== 'undefined' ? _curRS : (typeof RS !== 'undefined' ? RS : 4);
    return px * (25.4/72) * sDenom / 1000 / rs;
  }

  // 「本体クリック判定」を赤グリップからの距離(円)ではなく、
  // 実際に描画されるSVG形状の範囲(矩形)で行うためのヘルパー
  function _svgPointBounds(svgStrs) {
    let minX=Infinity, minY=Infinity, maxX=-Infinity, maxY=-Infinity;
    const consider = (x,y) => {
      if (isNaN(x) || isNaN(y)) return;
      if (x<minX) minX=x; if (x>maxX) maxX=x;
      if (y<minY) minY=y; if (y>maxY) maxY=y;
    };
    svgStrs.forEach(svgStr => {
      if (!svgStr) return;
      const polyRe = /<polygon\s+[^>]*?points=['"]([^'"]+)['"][^>]*?\/?>/g;
      let m;
      while ((m = polyRe.exec(svgStr)) !== null) {
        m[1].trim().split(/\s+/).forEach(p => {
          const xy = p.split(',');
          consider(parseFloat(xy[0]), parseFloat(xy[1]));
        });
      }
      const lineRe = /<line\s+[^>]*?x1=['"]([^'"]+)['"]\s+y1=['"]([^'"]+)['"]\s+x2=['"]([^'"]+)['"]\s+y2=['"]([^'"]+)['"][^>]*?\/?>/g;
      while ((m = lineRe.exec(svgStr)) !== null) {
        consider(parseFloat(m[1]), parseFloat(m[2]));
        consider(parseFloat(m[3]), parseFloat(m[4]));
      }
      const circRe = /<circle\s+[^>]*?cx=['"]([^'"]+)['"]\s+cy=['"]([^'"]+)['"]\s+r=['"]([^'"]+)['"][^>]*?\/?>/g;
      while ((m = circRe.exec(svgStr)) !== null) {
        const cx=parseFloat(m[1]), cy=parseFloat(m[2]), r=parseFloat(m[3]);
        consider(cx-r, cy-r); consider(cx+r, cy+r);
      }
    });
    return isFinite(minX) ? {minX,minY,maxX,maxY} : null;
  }

  function _getAssetHitBounds(asset) {
    if (asset._hitBoundsCache) return asset._hitBoundsCache;
    const lower = asset.lower_svg || asset.svg || asset.left_svg || '';
    const color = asset.color_svg || '';
    const upper = asset.upper_svg || '';
    let base = _svgPointBounds([lower, color]);
    const up  = _svgPointBounds([upper]);
    if (!base && !up) {
      const hw = (asset.real_width_m||2)/2, hl = (asset.real_length_m||2)/2;
      base = {minX:-hw, minY:-hl, maxX:hw, maxY:hl};
    } else if (!base) {
      base = up;
    }
    asset._hitBoundsCache = { base, upper: up };
    return asset._hitBoundsCache;
  }

  function _ptInBox(x, y, box, pad) {
    if (!box) return false;
    pad = pad || 0;
    return x >= box.minX-pad && x <= box.maxX+pad && y >= box.minY-pad && y <= box.maxY+pad;
  }

  // マウスのワールド座標(cssx/z, cssy/z)をアセットのローカル座標系(m単位)に変換
  function _worldToAssetLocal(asset, ann, S, isElev, rotation, wx, wy) {
    let ox = wx - ann.lx, oy = wy - ann.ly;
    if (isElev && ann.flipped) ox = -ox;
    const cosR = Math.cos(-rotation), sinR = Math.sin(-rotation);
    return { x: (ox*cosR - oy*sinR) / S, y: (ox*sinR + oy*cosR) / S };
  }

  // アセットの本体(土台+可動部+複写分)にローカル座標(lx,ly)がヒットするか判定
  function _hitAssetBody(asset, ann, lx, ly) {
    const bounds = _getAssetHitBounds(asset);
    const pad = 0.15;
    if (_ptInBox(lx, ly, bounds.base, pad)) return true;
    if (!bounds.upper) return false;
    const behavior = asset.behavior;
    if (behavior === 'rotate') {
      const ur = ann.upperRotation || 0;
      const ux = lx*Math.cos(-ur) - ly*Math.sin(-ur);
      const uy = lx*Math.sin(-ur) + ly*Math.cos(-ur);
      return _ptInBox(ux, uy, bounds.upper, pad);
    }
    if (behavior === 'array') {
      const pitch = asset.array_pitch_m || asset.grip_blue_x || 2;
      const total = (ann.arrayN||0)+1;
      const ext = {minX:bounds.upper.minX, maxX:bounds.upper.maxX+(total-1)*pitch,
                   minY:bounds.upper.minY, maxY:bounds.upper.maxY};
      return _ptInBox(lx, ly, ext, pad);
    }
    if (behavior === 'array_y') {
      const pitch = asset.array_pitch_y_m || 2;
      const total = (ann.arrayN||0)+1;
      const ext = {minX:bounds.upper.minX, maxX:bounds.upper.maxX,
                   minY:bounds.upper.minY-(total-1)*pitch, maxY:bounds.upper.maxY};
      return _ptInBox(lx, ly, ext, pad);
    }
    if (behavior === 'array_xy') {
      const pX=asset.array_pitch_x_m||2, pY=asset.array_pitch_y_m||2;
      const tX=(ann.arrayNX||0)+1, tY=(ann.arrayNY||0)+1;
      const ext = {minX:bounds.upper.minX, maxX:bounds.upper.maxX+(tX-1)*pX,
                   minY:bounds.upper.minY-(tY-1)*pY, maxY:bounds.upper.maxY};
      return _ptInBox(lx, ly, ext, pad);
    }
    return _ptInBox(lx, ly, bounds.upper, pad);
  }

  function _getOrangeDist(asset) {
    const d = Math.hypot(asset.grip_yellow_x || 0, asset.grip_yellow_y || 0);
    return d > 0 ? d : Math.max(asset.real_width_m || 2, asset.real_length_m || 2) * 0.5;
  }

  function _getBlueGripPos(asset, ann, S) {
    const behavior = asset.behavior;
    let bx = 0, by = 0;
    if (behavior === 'rotate') {
      const gx = (asset.grip_blue_x != null) ? asset.grip_blue_x : (asset.real_width_m || 2) * 0.8;
      const gy = asset.grip_blue_y || 0;
      const ur = ann.upperRotation || 0;
      bx = gx * Math.cos(ur) - gy * Math.sin(ur);
      by = gx * Math.sin(ur) + gy * Math.cos(ur);
    } else if (behavior === 'array') {
      const pitch = asset.array_pitch_m || asset.grip_blue_x || 2;
      bx = ((ann.arrayN || 0) + 1) * pitch; by = 0;
    } else if (behavior === 'array_y') {
      const pitch = asset.array_pitch_y_m || 2;
      bx = 0; by = -((ann.arrayN || 0) + 1) * pitch; 
    } else if (behavior === 'array_xy') {
      bx =  ((ann.arrayNX || 0) + 1) * (asset.array_pitch_x_m || 2);
      by = -((ann.arrayNY || 0) + 1) * (asset.array_pitch_y_m || 2); 
    } else { return null; }
    // 立面×反転(flip_x)時は、描画側と同じくX成分を反転させて整合を取る
    if (asset.division === 'elevation' && ann.flipped) bx = -bx;
    const rot  = ann.rotation || 0;
    const cosR = Math.cos(rot), sinR = Math.sin(rot);
    const bxPx = bx * S, byPx = by * S; 
    return {
      x: ann.lx + bxPx * cosR - byPx * sinR,
      y: ann.ly + bxPx * sinR + byPx * cosR
    };
  }

  function drawMachinery(ann, selected, isHover) {
    const asset = machineryData[ann.assetId];
    const vis   = ann.visibility || 'visible';
    const {zoom:z} = getState();
    if (!asset) {
      const R = 20 / Math.max(z, 0.005);
      pmCtx.save();
      pmCtx.strokeStyle = '#666'; pmCtx.lineWidth = 2 / Math.max(z, 0.005);
      pmCtx.setLineDash([4/Math.max(z,.005), 4/Math.max(z,.005)]);
      pmCtx.strokeRect(ann.lx - R, ann.ly - R, R*2, R*2);
      pmCtx.setLineDash([]);
      pmCtx.beginPath();
      pmCtx.moveTo(ann.lx - R*.6, ann.ly - R*.6); pmCtx.lineTo(ann.lx + R*.6, ann.ly + R*.6);
      pmCtx.moveTo(ann.lx + R*.6, ann.ly - R*.6); pmCtx.lineTo(ann.lx - R*.6, ann.ly + R*.6);
      pmCtx.stroke();
      if (selected) {
        const GR = 7 / Math.max(z, 0.005);
        pmCtx.beginPath(); pmCtx.arc(ann.lx, ann.ly, GR, 0, Math.PI*2);
        pmCtx.fillStyle = '#ff4040'; pmCtx.fill();
      }
      pmCtx.restore();
      return;
    }
    if (vis === 'hidden') return;
    const S          = _getMachScale(asset, ann);
    if (vis === 'translucent') pmCtx.save(), pmCtx.globalAlpha = 0.4;
    
    const strokeS    = S * Math.max(z, 0.05);
    const isElev     = asset.division === 'elevation';
    const behavior   = asset.behavior || 'static';
    const fillColor  = ann.color || '#CCFF99';
    const lowerSvg   = asset.lower_svg || asset.svg || asset.left_svg || '';
    const colorSvg   = asset.color_svg || '';
    const upperSvg   = asset.upper_svg || '';
    const cx = ann.lx, cy = ann.ly;
    const rotation   = isElev ? 0 : (ann.rotation || 0);
    const DASH = val => [val, val];

    pmCtx.save();
    pmCtx.translate(cx, cy);
    if (isElev && ann.flipped) pmCtx.scale(-1, 1);
    pmCtx.rotate(rotation);
    pmCtx.scale(S, S);

    // AIS仕様のTwo-Passレンダリングへ全面刷新
    // lower_svg=土台(常にグレー固定) / color_svg=土台と同期・ハッチング色 / upper_svg=可動部・複写部・ハッチング色
    const renderStatic = (isFill) => {
      if (isFill) {
        _drawFills(pmCtx, lowerSvg, '#888888', strokeS);
        _drawFills(pmCtx, colorSvg, fillColor, strokeS);
      } else {
        _drawStrokes(pmCtx, lowerSvg, strokeS);
        _drawStrokes(pmCtx, colorSvg, strokeS);
      }
    };

    const renderRotate = (isFill) => {
      if (isFill) {
        _drawFills(pmCtx, lowerSvg, '#888888', strokeS);
        _drawFills(pmCtx, colorSvg, fillColor, strokeS);
      } else {
        _drawStrokes(pmCtx, lowerSvg, strokeS);
        _drawStrokes(pmCtx, colorSvg, strokeS);
      }
      pmCtx.save();
      // 反転時の位置整合は_getBlueGripPos側(グリップのX反転)で取るように変更。
      // ここは常にupperRotationそのままでOK（描画全体が同じミラーを通るので絵柄も一緒に反転する）。
      pmCtx.rotate(ann.upperRotation || 0);
      if (isFill) _drawFills(pmCtx, upperSvg, fillColor, strokeS);
      else        _drawStrokes(pmCtx, upperSvg, strokeS);
      pmCtx.restore();
    };

    const renderArray = (isFill) => {
      const pitch = asset.array_pitch_m || asset.grip_blue_x || 2;
      const total = (ann.arrayN || 0) + 1;
      if (isFill) {
        _drawFills(pmCtx, lowerSvg, '#888888', strokeS);
        _drawFills(pmCtx, colorSvg, fillColor, strokeS);
      } else {
        _drawStrokes(pmCtx, lowerSvg, strokeS);
        _drawStrokes(pmCtx, colorSvg, strokeS);
      }
      for (let i = 0; i < total; i++) {
        pmCtx.save(); pmCtx.translate(i * pitch, 0);
        if (isFill) _drawFills(pmCtx, upperSvg, fillColor, strokeS);
        else        _drawStrokes(pmCtx, upperSvg, strokeS);
        pmCtx.restore();
      }
      if (!isFill && !_pmExporting && !_pmHaloPass) {
        for (let i = 0; i < ann.arrayN; i++) {
          pmCtx.save();
          pmCtx.strokeStyle = '#ffcc00'; pmCtx.lineWidth = 0.3 / strokeS;
          pmCtx.setLineDash(DASH(0.3 / strokeS));
          pmCtx.beginPath();
          pmCtx.moveTo(i * pitch, 0); pmCtx.lineTo((i + 1) * pitch, 0);
          pmCtx.stroke(); pmCtx.setLineDash([]); pmCtx.restore();
        }
      }
    };

    const renderArrayY = (isFill) => {
      const pitch = asset.array_pitch_y_m || 2;
      const total = (ann.arrayN || 0) + 1;
      if (isFill) {
        _drawFills(pmCtx, lowerSvg, '#888888', strokeS);
        _drawFills(pmCtx, colorSvg, fillColor, strokeS);
      } else {
        _drawStrokes(pmCtx, lowerSvg, strokeS);
        _drawStrokes(pmCtx, colorSvg, strokeS);
      }
      for (let i = 0; i < total; i++) {
        pmCtx.save(); pmCtx.translate(0, -i * pitch);
        if (isFill) _drawFills(pmCtx, upperSvg, fillColor, strokeS);
        else        _drawStrokes(pmCtx, upperSvg, strokeS);
        pmCtx.restore();
      }
      // 参照実装(AIS)に合わせ、array_yには連結バーを描画しない
    };

    const renderArrayXY = (isFill) => {
      const pX = asset.array_pitch_x_m || 2, pY = asset.array_pitch_y_m || 2;
      const tX = (ann.arrayNX || 0) + 1, tY = (ann.arrayNY || 0) + 1;

      if (isElev) {
        // [立面] lower/colorはX方向にのみ複写、upperはその各X位置からY方向へ積み上げ複写
        for (let i = 0; i < tX; i++) {
          pmCtx.save(); pmCtx.translate(i * pX, 0);
          if (isFill) {
            _drawFills(pmCtx, lowerSvg, '#888888', strokeS);
            _drawFills(pmCtx, colorSvg, fillColor, strokeS);
          } else {
            _drawStrokes(pmCtx, lowerSvg, strokeS);
            _drawStrokes(pmCtx, colorSvg, strokeS);
          }
          for (let j = 0; j < tY; j++) {
            pmCtx.save(); pmCtx.translate(0, -j * pY);
            if (isFill) _drawFills(pmCtx, upperSvg, fillColor, strokeS);
            else        _drawStrokes(pmCtx, upperSvg, strokeS);
            pmCtx.restore();
          }
          pmCtx.restore();
        }
        if (!isFill && !_pmExporting && !_pmHaloPass) {
          for (let i = 0; i < ann.arrayNX; i++) {
            pmCtx.save(); pmCtx.strokeStyle='#ffcc00'; pmCtx.lineWidth=0.3/strokeS;
            pmCtx.setLineDash(DASH(0.3/strokeS));
            pmCtx.beginPath(); pmCtx.moveTo(i*pX,0); pmCtx.lineTo((i+1)*pX,0);
            pmCtx.stroke(); pmCtx.setLineDash([]); pmCtx.restore();
          }
          for (let i = 0; i < tX; i++) {
            for (let j = 0; j < ann.arrayNY; j++) {
              pmCtx.save(); pmCtx.strokeStyle='#ffcc00'; pmCtx.lineWidth=0.3/strokeS;
              pmCtx.setLineDash(DASH(0.3/strokeS));
              pmCtx.beginPath(); pmCtx.moveTo(i*pX,-j*pY); pmCtx.lineTo(i*pX,-(j+1)*pY);
              pmCtx.stroke(); pmCtx.setLineDash([]); pmCtx.restore();
            }
          }
        }
      } else {
        // [平面] lower/color/upperすべてを格子状の各マスに複写
        for (let j = 0; j < tY; j++) {
          for (let i = 0; i < tX; i++) {
            pmCtx.save(); pmCtx.translate(i * pX, -j * pY);
            if (isFill) {
              _drawFills(pmCtx, lowerSvg, '#888888', strokeS);
              _drawFills(pmCtx, colorSvg, fillColor, strokeS);
              _drawFills(pmCtx, upperSvg, fillColor, strokeS);
            } else {
              _drawStrokes(pmCtx, lowerSvg, strokeS);
              _drawStrokes(pmCtx, colorSvg, strokeS);
              _drawStrokes(pmCtx, upperSvg, strokeS);
            }
            pmCtx.restore();
          }
        }
        if (!isFill && !_pmExporting && !_pmHaloPass) {
          for (let j = 0; j < tY; j++) {
            for (let i = 0; i < ann.arrayNX; i++) {
              pmCtx.save(); pmCtx.strokeStyle='#ffcc00'; pmCtx.lineWidth=0.3/strokeS;
              pmCtx.setLineDash(DASH(0.3/strokeS));
              pmCtx.beginPath(); pmCtx.moveTo(i*pX,-j*pY); pmCtx.lineTo((i+1)*pX,-j*pY);
              pmCtx.stroke(); pmCtx.setLineDash([]); pmCtx.restore();
            }
          }
          for (let i = 0; i < tX; i++) {
            for (let j = 0; j < ann.arrayNY; j++) {
              pmCtx.save(); pmCtx.strokeStyle='#ffcc00'; pmCtx.lineWidth=0.3/strokeS;
              pmCtx.setLineDash(DASH(0.3/strokeS));
              pmCtx.beginPath(); pmCtx.moveTo(i*pX,-j*pY); pmCtx.lineTo(i*pX,-(j+1)*pY);
              pmCtx.stroke(); pmCtx.setLineDash([]); pmCtx.restore();
            }
          }
        }
      }
    };

    // Pass 1: Fills（塗りつぶしを全レイヤ・全複写分先にまとめて描画）
    // A090: 選択中は、輪郭線を太い強調色で先に描く(ハロー)。本体の不透明度(半透明など)は変えない
    if (selected && !_pmExporting) {
      pmCtx.save(); pmCtx.globalAlpha = 1; _pmHaloPass = true;
      try {
        if      (behavior === 'rotate')   renderRotate(false);
        else if (behavior === 'array')    renderArray(false);
        else if (behavior === 'array_y')  renderArrayY(false);
        else if (behavior === 'array_xy') renderArrayXY(false);
        else                               renderStatic(false);
      } finally { _pmHaloPass = false; pmCtx.restore(); }
    }
    if      (behavior === 'rotate')   renderRotate(true);
    else if (behavior === 'array')    renderArray(true);
    else if (behavior === 'array_y')  renderArrayY(true);
    else if (behavior === 'array_xy') renderArrayXY(true);
    else                               renderStatic(true);

    // Pass 2: Strokes（輪郭線を後から描画。塗りが輪郭に被らないようにする）
    if      (behavior === 'rotate')   renderRotate(false);
    else if (behavior === 'array')    renderArray(false);
    else if (behavior === 'array_y')  renderArrayY(false);
    else if (behavior === 'array_xy') renderArrayXY(false);
    else                               renderStatic(false);

    pmCtx.restore(); 
    if (vis === 'translucent') pmCtx.restore(); 

    if (!selected && !isHover) return;
    
    const GR = 7 / Math.max(z, 0.005); 
    const LW = 1.5 / Math.max(z, 0.005);
    const DW = 1   / Math.max(z, 0.005);

    function _grip(gx, gy, color, alpha = 1.0) {
      pmCtx.save();
      pmCtx.globalAlpha = alpha;
      pmCtx.beginPath(); pmCtx.arc(gx, gy, GR, 0, Math.PI * 2);
      pmCtx.fillStyle = color; pmCtx.fill();
      pmCtx.strokeStyle = '#fff'; pmCtx.lineWidth = LW; pmCtx.stroke();
      pmCtx.restore();
    }
    function _guideLine(x1, y1, x2, y2, color) {
      pmCtx.save(); pmCtx.setLineDash([4/Math.max(z,.005), 4/Math.max(z,.005)]);
      pmCtx.strokeStyle = color; pmCtx.lineWidth = DW;
      pmCtx.beginPath(); pmCtx.moveTo(x1,y1); pmCtx.lineTo(x2,y2); pmCtx.stroke();
      pmCtx.setLineDash([]); pmCtx.restore();
    }

    if (!_pmExporting) {
      const redAlpha = selected ? 1.0 : 0.6;
      _grip(cx, cy, '#ff4040', redAlpha);
    }

    if (!selected) return;

    if (isElev) {
      // 反転(flip_x)時はオレンジグリップも鏡像反転させる
      const dir = ann.flipped ? -1 : 1;
      const fGx = cx + dir * (asset.real_width_m || 2) * S * 0.5;
      _guideLine(cx, cy, fGx, cy, 'rgba(232,160,32,.5)');
      _grip(fGx, cy, '#e8a020');
    } else {
      const oDist = _getOrangeDist(asset) * S;
      const oGx = cx + oDist * Math.cos(rotation);
      const oGy = cy + oDist * Math.sin(rotation);
      _guideLine(cx, cy, oGx, oGy, 'rgba(232,160,32,.5)');
      _grip(oGx, oGy, '#e8a020');
    }

    if (behavior !== 'static') {
      const bPos = _getBlueGripPos(asset, ann, S);
      if (bPos) {
        _guideLine(cx, cy, bPos.x, bPos.y, 'rgba(33,150,243,.5)');
        _grip(bPos.x, bPos.y, '#2196f3');
      }
    }
  }

  function drawArrow(ann, selected, isHover) {
    const vis = ann.visibility || 'visible';
    if (vis === 'hidden') return;
    const s=l2c(ann.x1,ann.y1), t=l2c(ann.x2,ann.y2);
    const lw    = ARROW_LW[ann.sizeStep??1] * getPaperScale(); // v0.0055: 呼称0対応でindex化方式変更
    const color = ann.color||'#ff4081';
    const dir   = ann.arrowDir || 'fwd'; // fwd=終点のみ矢じり(既定) / rev=始点のみ / both=両端
    pmCtx.save();
    if (vis === 'translucent') pmCtx.globalAlpha = 0.4;
    if (selected && !_pmExporting) _haloArrow(s, t, lw, dir); // A090: 点滅→ハロー(本体の不透明度はそのまま)
    if (dir === 'rev') {
      drawArrowRaw(t.cx,t.cy,s.cx,s.cy,color,lw,false,lw);
    } else if (dir === 'both') {
      drawArrowRaw(s.cx,s.cy,t.cx,t.cy,color,lw,false,lw,true);       // 軸(両端切り詰め)＋t側の矢じり
      drawArrowRaw(t.cx,t.cy,s.cx,s.cy,color,lw,false,lw,true,true);  // s側の矢じりのみ(軸は描かない)
    } else {
      drawArrowRaw(s.cx,s.cy,t.cx,t.cy,color,lw,false,lw);
    }
    pmCtx.restore();
  }

  function drawLine(ann, selected, isHover) {
    const vis = ann.visibility || 'visible';
    if (vis === 'hidden') return;
    const s=l2c(ann.x1,ann.y1), t=l2c(ann.x2,ann.y2);
    const lw    = LINE_LW[ann.sizeStep??1] * getPaperScale(); // v0.0055: 呼称0対応でindex化方式変更
    const color = ann.color||'#111111';
    // v0.0025: 点線種はダブルクリックで切替(solid/dashA/dashB/dashC=一点鎖線)。
    // 左UIの表示ボタンは他タイプと共通のvisible/translucent/hiddenに戻した
    const lineStyle = ann.lineStyle || 'solid';
    pmCtx.save();
    if (vis === 'translucent') pmCtx.globalAlpha = 0.4;
    if (selected && !_pmExporting) { // A090: 点滅→ハロー(実線で太く。本体の不透明度はそのまま)
      pmCtx.save();
      pmCtx.globalAlpha = 1; pmCtx.setLineDash([]);
      pmCtx.strokeStyle = PM_SELECT_HALO_COLOR; pmCtx.lineWidth = lw + _haloExtra(); pmCtx.lineCap = 'round';
      pmCtx.beginPath(); pmCtx.moveTo(s.cx, s.cy); pmCtx.lineTo(t.cx, t.cy); pmCtx.stroke();
      pmCtx.restore();
    }
    pmCtx.strokeStyle = color;
    pmCtx.lineWidth = lw;
    // 実線以外の時だけエッジを直角(butt)にする（実線は丸のまま）
    pmCtx.lineCap = (lineStyle === 'solid') ? 'round' : 'butt';
    if      (lineStyle === 'dashA') pmCtx.setLineDash([lw*3.5, lw*2]);            // 点線(狭ピッチ)
    else if (lineStyle === 'dashB') pmCtx.setLineDash([lw*7, lw*2]);              // 点線(広ピッチ)
    else if (lineStyle === 'dashC') pmCtx.setLineDash([lw*8, lw*1.5, lw*1.5, lw*1.5]); // 一点鎖線
    pmCtx.beginPath();
    pmCtx.moveTo(s.cx, s.cy);
    pmCtx.lineTo(t.cx, t.cy);
    pmCtx.stroke();
    pmCtx.setLineDash([]);
    pmCtx.restore();
  }

  function drawCircle(ann, selected, isHover) {
    // v0.0409: 円ツール(B4)。線と同じ線種(実線/点線A/点線B/一点鎖線)・色、内部は常に透明
    const vis = ann.visibility || 'visible';
    if (vis === 'hidden') return;
    const c  = l2c(ann.cx, ann.cy);
    const lw = LINE_LW[ann.sizeStep??1] * getPaperScale(); // v0.0055: 呼称0対応でindex化方式変更
    const color = ann.color || '#111111';
    const lineStyle = ann.lineStyle || 'solid';
    pmCtx.save();
    if (vis === 'translucent') pmCtx.globalAlpha = 0.4;
    if (selected && !_pmExporting) { // A090: 点滅→ハロー(実線で太く。本体の不透明度はそのまま)
      pmCtx.save();
      pmCtx.globalAlpha = 1; pmCtx.setLineDash([]);
      pmCtx.strokeStyle = PM_SELECT_HALO_COLOR; pmCtx.lineWidth = lw + _haloExtra();
      pmCtx.beginPath(); pmCtx.arc(c.cx, c.cy, Math.max(0,ann.r||0), 0, Math.PI*2); pmCtx.stroke();
      pmCtx.restore();
    }
    pmCtx.strokeStyle = color;
    pmCtx.lineWidth = lw;
    if      (lineStyle === 'dashA') pmCtx.setLineDash([lw*3.5, lw*2]);
    else if (lineStyle === 'dashB') pmCtx.setLineDash([lw*7, lw*2]);
    else if (lineStyle === 'dashC') pmCtx.setLineDash([lw*8, lw*1.5, lw*1.5, lw*1.5]);
    pmCtx.beginPath();
    pmCtx.arc(c.cx, c.cy, Math.max(0,ann.r||0), 0, Math.PI*2);
    pmCtx.stroke();
    pmCtx.setLineDash([]);
    pmCtx.restore();
  }


  function drawArrowRaw(x1,y1,x2,y2,color,lw,dashed,hwLw,trimStart,skipShaft) {
    const angle  = Math.atan2(y2-y1,x2-x1);
    const hw     = Math.max(21, hwLw*3.3); // 矢じりだけ1.5倍(旧: max(14, hwLw*2.2))
    const hwA    = 0.52;
    const stopX  = x2 - hw * Math.cos(angle);
    const stopY  = y2 - hw * Math.sin(angle);
    // 両端矢印(both)の時は始点側も矢じり分だけ軸を切り詰める。切り詰めないと、
    // 反対側から描く軸が始点の矢じりの下から突き出して見えてしまう
    const startX = trimStart ? (x1 + hw * Math.cos(angle)) : x1;
    const startY = trimStart ? (y1 + hw * Math.sin(angle)) : y1;
    pmCtx.save();
    pmCtx.strokeStyle=color; pmCtx.fillStyle=color;
    pmCtx.lineWidth=lw; pmCtx.lineCap='square'; pmCtx.lineJoin='miter';
    // v0.0026: 両端矢印は軸(シャフト)が両呼び出しで完全に同じ区間と重なっていたため、
    // 半透明時に2回分アルファ合成されて軸だけ色が濃く見えるバグがあった。
    // skipShaft=trueの時は矢じりだけ描き、軸は片方の呼び出しでしか描かないようにする
    if (!skipShaft) {
      if (dashed) pmCtx.setLineDash([6, 4]);
      pmCtx.beginPath(); pmCtx.moveTo(startX,startY); pmCtx.lineTo(stopX,stopY); pmCtx.stroke();
      pmCtx.setLineDash([]);
    }
    pmCtx.beginPath();
    pmCtx.moveTo(x2,y2);
    pmCtx.lineTo(x2-hw*Math.cos(angle-hwA), y2-hw*Math.sin(angle-hwA));
    pmCtx.lineTo(x2-hw*Math.cos(angle+hwA), y2-hw*Math.sin(angle+hwA));
    pmCtx.closePath(); pmCtx.fill();
    pmCtx.restore();
  }

  function drawText(ann, selected, isHover) {
    const vis = ann.visibility || 'edge-primary';
    const pScale = getPaperScale();
    const fs = TEXT_FS[ann.sizeStep ?? 1] * pScale; // v0.0047: 呼称0対応でindex化方式変更
    pmCtx.font = `bold ${fs}px "Segoe UI","Yu Gothic",sans-serif`;
    const tw = pmCtx.measureText(ann.text||'').width;
    ann._twPx = tw;
    ann._fsPx = fs;
    if (vis === 'hidden') return;

    // v0.0026: 回転の基準を左端(lx,ly)ではなく見た目の中心に変更。
    // lx,ly自体は互換のため従来通り左端アンカーとして保持し、描画の原点(cx,cy)だけを
    // tw/2右へずらす。rotation=0の時は従来と完全に同じ位置に描かれる
    const {cx, cy} = l2c(ann.lx + tw/2, ann.ly);
    const rotation  = ann.rotation || 0;
    const {zoom:tz} = getState();
    const textColor = ann.color || '#ffffff';
    const isBlack = (textColor === '#111111' || textColor === '#000000');
    const mojiWaku = ann.mojiWaku || 0; // v0.0047: 0=通常 1=エッジ非表示 2=エッジ色反転
    let outlineColor;
    if (vis === 'edge-secondary') {
      outlineColor = 'rgba(128,128,128,.9)'; 
    } else if (mojiWaku === 2) {
      // 通常とは白黒を入れ替える
      outlineColor = isBlack ? 'rgba(0,0,0,.9)' : 'rgba(255,255,255,.9)';
    } else { 
      outlineColor = isBlack ? 'rgba(255,255,255,.9)' : 'rgba(0,0,0,.9)';
    }

    pmCtx.save();
    if (vis === 'edge-secondary') pmCtx.globalAlpha = 0.5; 

    pmCtx.save();
    pmCtx.translate(cx, cy);
    pmCtx.rotate(rotation);

    if (selected && !_pmExporting) { // A090: 点滅→ハロー(文字の輪郭を太い強調色で先に描く。本体の不透明度はそのまま)
      pmCtx.save();
      pmCtx.globalAlpha = 1;
      pmCtx.font = `bold ${fs}px "Segoe UI","Yu Gothic",sans-serif`;
      pmCtx.textBaseline = 'middle'; pmCtx.textAlign = 'left';
      pmCtx.lineJoin = 'round';
      pmCtx.strokeStyle = PM_SELECT_HALO_COLOR;
      pmCtx.lineWidth = fs * 0.08 + PM_SELECT_HALO_PX / Math.max(tz, 0.005);
      pmCtx.strokeText(ann.text, -tw/2, 0);
      pmCtx.restore();
    }

    pmCtx.font          = `bold ${fs}px "Segoe UI","Yu Gothic",sans-serif`;
    pmCtx.textBaseline  = 'middle';
    pmCtx.textAlign     = 'left';
    pmCtx.fillStyle     = textColor;
    if (mojiWaku !== 1) { // v0.0047: 1のときエッジライン(縁取り)を描かない
      pmCtx.lineWidth   = fs * 0.08;
      pmCtx.strokeStyle = outlineColor;
      pmCtx.strokeText(ann.text, -tw/2, 0);
    }
    pmCtx.fillText(ann.text, -tw/2, 0);

    if (selected || isHover) {
      pmCtx.save();
      pmCtx.globalAlpha = selected ? 1.0 : 0.6; 
      pmCtx.beginPath();
      pmCtx.arc(0, 0, 5/Math.max(tz,0.005), 0, Math.PI*2);
      pmCtx.fillStyle   = 'rgba(255,255,255,.9)';
      pmCtx.fill();
      pmCtx.strokeStyle = textColor;
      pmCtx.lineWidth   = 2/Math.max(tz,0.005);
      pmCtx.stroke();
      pmCtx.restore();
    }

    if (selected) {
      pmCtx.globalAlpha = 1;
      const rg = tw/2 + 18/Math.max(tz,0.005); 
      pmCtx.setLineDash([3/Math.max(tz,0.005), 3/Math.max(tz,0.005)]);
      pmCtx.beginPath();
      pmCtx.moveTo(tw/2, 0); pmCtx.lineTo(rg - 6/Math.max(tz,0.005), 0);
      pmCtx.strokeStyle = 'rgba(232,160,32,.6)';
      pmCtx.lineWidth   = 1.5/Math.max(tz,0.005);
      pmCtx.stroke();
      pmCtx.setLineDash([]);
      pmCtx.beginPath();
      pmCtx.arc(rg, 0, 6/Math.max(tz,0.005), 0, Math.PI*2);
      pmCtx.fillStyle   = 'rgba(232,160,32,.9)';
      pmCtx.fill();
      pmCtx.strokeStyle = '#fff';
      pmCtx.lineWidth   = 1.5/Math.max(tz,0.005);
      pmCtx.stroke();
    }
    pmCtx.restore(); 
    pmCtx.restore(); 
  }

  // Arecal側 customConfirm と同じ意匠（形状・文字サイズ）で、
  // Arecalayの基本色である緑を基調にした確認ダイアログ
  function _pmConfirm(msg, onYes, onNo) {
    let d = document.getElementById('_pmConfirm');
    if (!d) {
      d = document.createElement('div');
      d.id = '_pmConfirm';
      d.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:99900;display:flex;align-items:center;justify-content:center;';
      document.body.appendChild(d);
    }
    d.innerHTML = `<div style="background:#182a1c;border:1px solid #4caf50;border-radius:10px;padding:28px 32px;min-width:320px;text-align:center;">`
      + `<p style="color:#d8ecd8;font-size:.97em;white-space:pre-wrap;margin:0 0 20px">${msg}</p>`
      + `<div style="display:flex;gap:12px;justify-content:center;">`
      + `<button id="_pc_no" style="padding:8px 28px;background:#333;border:1px solid #666;color:#CACACA;border-radius:6px;cursor:pointer">キャンセル</button>`
      + `<button id="_pc_yes" style="padding:8px 28px;background:#1b5e20;border:1px solid #4caf50;color:#fff;border-radius:6px;cursor:pointer">OK</button>`
      + `</div></div>`;
    d.style.display = 'flex';
    document.getElementById('_pc_yes').onclick = () => { d.style.display = 'none'; if (onYes) onYes(); };
    document.getElementById('_pc_no').onclick  = () => { d.style.display = 'none'; if (onNo) onNo(); };
  }

  function doPdfExport(_noticed) {
    if (!window.jspdf) { _toast('⚠ jsPDFが読み込まれていません'); return; }
    // A076: 制限付きPDF(パスワード保護)の場合は、出力前に専用の注意表示(Arecal本体と同じ文面)
    if (_noticed !== true && typeof window._arecalPdfRestricted === 'function' && window._arecalPdfRestricted() && window._RS_MSG) {
      _pmConfirm(window._RS_MSG.pdf, () => doPdfExport(true), null);
      return;
    }
    document.getElementById('pm-pdf-dialog')?.remove();

    const dlg = document.createElement('div');
    dlg.id = 'pm-pdf-dialog';
    dlg.style.cssText = `
      position:fixed;inset:0;z-index:99900;display:flex;align-items:center;justify-content:center;
      background:rgba(0,0,0,.6);`;

    const stepRows = [0,1,2,3,4].map(s => {
      const cnt = steps[s].length;
      const col = cnt > 0 ? '#81c784' : '#555';
      return `<label style="display:flex;align-items:center;gap:8px;padding:5px 4px;
        cursor:${cnt>0?'pointer':'default'};border-radius:4px;text-align:left;">
        <input type="checkbox" data-step="${s}" ${cnt>0?'checked':''} ${cnt===0?'disabled':''}
          style="width:15px;height:15px;accent-color:#4caf50;">
        <span style="color:${col};font-size:.82em;">STEP ${s+1}
          <span style="color:#555;font-size:.85em;">(${cnt}件)</span></span>
      </label>`;
    }).join('');

    dlg.innerHTML = `
      <div style="background:#182a1c;border:1px solid #4caf50;border-radius:10px;
        padding:28px 32px;min-width:320px;box-shadow:0 4px 24px rgba(0,0,0,.7);text-align:center;">
        <div style="font-size:.88em;color:#81c784;font-weight:bold;margin-bottom:12px;">
          🖨️ 何ページを印刷しますか？</div>
        <div style="font-size:.72em;color:#CACACA;margin-bottom:8px;">※ 面積ページは含みません</div>
        <div style="display:flex;flex-direction:column;gap:2px;margin-bottom:20px;">${stepRows}</div>
        <div style="display:flex;gap:12px;justify-content:center;">
          <button id="pm-pdf-cancel" style="padding:8px 28px;font-size:.85em;border-radius:6px;
            background:#333;border:1px solid #666;color:#CACACA;cursor:pointer;">キャンセル</button>
          <button id="pm-pdf-ok" style="padding:8px 28px;font-size:.85em;border-radius:6px;
            background:#1b5e20;border:1px solid #4caf50;
            color:#fff;cursor:pointer;font-weight:bold;">📐 印刷範囲を選択</button>
        </div>
      </div>`;
    document.body.appendChild(dlg);

    document.getElementById('pm-pdf-cancel').onclick = () => dlg.remove();
    document.getElementById('pm-pdf-ok').onclick = () => {
      const selected = [...dlg.querySelectorAll('input[type=checkbox]:checked')]
        .map(cb => Number(cb.dataset.step));
      dlg.remove();
      if (selected.length === 0) { _toast('⚠ STEPが選択されていません'); return; }
      pmStartRangeSelect(selected);
    };
  }

  function pmStartRangeSelect(selectedSteps) {
    // A009: 10番対応。「Arecalで行われている全画面表示が行われない」件。AreCal本体側の
    // startPdfRangeSelect()はfitScreen(true)を呼んでから範囲選択を開始しているが、Arecalay側の
    // 本関数には対応する呼び出しが無かったため、同じ挙動に統一する。
    if (typeof fitScreen === 'function') fitScreen(true);
    const ov = document.createElement('div');
    ov.id = 'pm-range-ov';
    ov.style.cssText = `position:fixed;inset:0;z-index:9992;cursor:crosshair;
      background:rgba(0,0,0,.38);pointer-events:auto;`;
    document.body.appendChild(ov);

    // Arecal本体のPDF範囲選択と挙動・文言を統一
    _toast('🖨 出力範囲を指定してください\n（右クリック/Escでキャンセル）', 4000);

    const pdfCvEl = document.getElementById('pdf-cv');
    const defW = (typeof _origPdfW !== 'undefined' && _origPdfW) || pdfCvEl.width;
    const defH = (typeof _origPdfH !== 'undefined' && _origPdfH) || pdfCvEl.height;
    const cpad = typeof _CPAD !== 'undefined' ? _CPAD : 1200;
    const dv   = document.getElementById('draw-cv');
    const cvWrapEl = document.getElementById('cv-wrap');
    let rangeMag = 1;
    let refPoint = 'bl'; // tl/tr/center/bl/br ※建築現場慣習で左下基準をデフォルトに
    let orient = (defW>defH) ? 'landscape' : 'portrait'; // 印刷方向（元PDFの向きを初期値に）

    const rb = document.createElement('div');
    rb.style.cssText = `position:fixed;border:2px solid #4caf50;
      pointer-events:none;display:none;background:rgba(76,175,80,.08);z-index:9993;`;
    document.body.appendChild(rb);

    // 出力倍率パネル（画面左側／Arecalayは緑基調）。倍率はスライダー化し数値は表示しない。
    // 基準点・印刷方向（クリック位置が枠のどこになるか）も同パネル内に配置。
    const magPanel = document.createElement('div');
    magPanel.id = 'pm-range-mag-panel';
    magPanel.style.cssText = `position:fixed;left:16px;top:50%;transform:translateY(-50%);
      z-index:9994;background:rgba(20,32,22,.92);border:1px solid #4caf50;border-radius:8px;
      padding:12px 10px;display:flex;flex-direction:column;gap:12px;width:118px;
      box-shadow:0 2px 12px rgba(0,0,0,.5);`;
    magPanel.innerHTML = `
      <div>
        <div style="color:#d8ecd8;font-size:.68em;text-align:center;margin-bottom:6px;white-space:nowrap;">出力倍率</div>
        <input type="range" id="pm-mag-slider" min="1" max="5" step="1" value="1" style="width:100%;accent-color:#4caf50;cursor:pointer;">
        <div style="display:flex;justify-content:space-between;font-size:.6em;color:#9c9;margin-top:3px;">
          <span>標準</span><span>MAX</span>
        </div>
      </div>
      <div style="border-top:1px solid #2a3a2a;padding-top:10px;">
        <div style="color:#d8ecd8;font-size:.68em;text-align:center;margin-bottom:6px;line-height:1.4;">
          図形の<br>線の太さ: <span id="pm-lw-lbl">中間</span>
        </div>
        <input type="range" id="pm-lw-slider" min="1" max="3" step="1" value="${pmLineWeightLevel}" style="width:100%;accent-color:#4caf50;cursor:pointer;">
        <div style="display:flex;justify-content:space-between;font-size:.6em;color:#9c9;margin-top:3px;">
          <span>細い</span><span>太い</span>
        </div>
      </div>
      <div style="border-top:1px solid #2a3a2a;padding-top:10px;">
        <div style="color:#d8ecd8;font-size:.68em;text-align:center;margin-bottom:6px;white-space:nowrap;">印刷方向</div>
        <div style="display:flex;gap:4px;">
          <button class="pm-orient-btn" data-orient="portrait"  style="flex:1;padding:5px 2px;font-size:.72em;">📄 縦</button>
          <button class="pm-orient-btn" data-orient="landscape" style="flex:1;padding:5px 2px;font-size:.72em;">📄 横</button>
        </div>
      </div>
      <div style="border-top:1px solid #2a3a2a;padding-top:10px;">
        <div style="color:#d8ecd8;font-size:.68em;text-align:center;margin-bottom:6px;white-space:nowrap;">基準点</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,24px);gap:3px;box-sizing:border-box;">
          <button class="pm-ref-btn" data-ref="tl"     style="grid-column:1;grid-row:1;box-sizing:border-box;">↖</button>
          <button class="pm-ref-btn" data-ref="tr"     style="grid-column:3;grid-row:1;box-sizing:border-box;">↗</button>
          <button class="pm-ref-btn" data-ref="center" style="grid-column:2;grid-row:2;box-sizing:border-box;">◆</button>
          <button class="pm-ref-btn" data-ref="bl"     style="grid-column:1;grid-row:3;box-sizing:border-box;">↙</button>
          <button class="pm-ref-btn" data-ref="br"     style="grid-column:3;grid-row:3;box-sizing:border-box;">↘</button>
        </div>
      </div>`;
    function _paintOrientBtns() {
      magPanel.querySelectorAll('.pm-orient-btn').forEach(b=>{
        const active = b.dataset.orient===orient;
        b.style.cssText += `border-radius:5px;cursor:pointer;box-sizing:border-box;
          background:${active?'#1b5e20':'#22301f'};border:1px solid ${active?'#4caf50':'#3a4a3a'};
          color:${active?'#fff':'#aaa'};`;
      });
    }
    _paintOrientBtns();
    magPanel.querySelectorAll('.pm-orient-btn').forEach(b=>{
      b.onclick = () => { orient = b.dataset.orient; _paintOrientBtns(); redrawFromLastMouse(); };
    });
    magPanel.querySelectorAll('.pm-ref-btn').forEach(b=>{
      b.style.cssText += `box-sizing:border-box;width:100%;height:100%;margin:0;padding:0;
        font-size:.8em;line-height:1;border-radius:4px;cursor:pointer;
        display:flex;align-items:center;justify-content:center;
        background:${b.dataset.ref==='bl'?'#1b5e20':'#22301f'};
        border:1px solid ${b.dataset.ref==='bl'?'#4caf50':'#3a4a3a'};
        color:${b.dataset.ref==='bl'?'#fff':'#aaa'};`;
    });
    document.body.appendChild(magPanel);

    let lastMouseCX = null, lastMouseCY = null;

    function cvToScreen(lx, ly) {
      const { zoom } = getState();
      const r = pdfCvEl.getBoundingClientRect();
      return { sx: r.left + lx * zoom, sy: r.top + ly * zoom };
    }
    // v0.0064: AreCal本体(Arecal_v0_0457.html)と同じ四隅+中心スナップをArecalayの範囲選択にも追加。
    // 座標算出自体はwindow._pdfCornerSnapPoints(AreCal本体側で定義・共通の座標系)をそのまま使う。
    const _snapMarkerEls = [];
    let _snapActiveIdx = -1;
    // v0.0065: 実機NG対応。①目印の色がAreCal本体側(#00e5ff)とArecalay側(#4caf50)で
    // 別々に指定されており見た目が食い違っていたため、AreCal本体側と全く同じ色指定に統一。
    // ②以前は「マッチしたスナップ点オブジェクト」をそのまま_snapActivePtに保持し、
    // renderSnapMarkers側で再度window._pdfCornerSnapPoints()を呼んで===比較していたが、
    // この関数は呼ぶたびに新しいオブジェクトをmapで生成するため参照が絶対に一致せず、
    // 強調表示(拡大+濃色)が常にOFFのままだった。オブジェクト参照ではなく配列インデックスで
    // 判定するよう修正(AreCal本体側と同じ対応)。
    function renderSnapMarkers() {
      if (typeof window._pdfCornerSnapPoints !== 'function') return;
      const pts = window._pdfCornerSnapPoints();
      pts.forEach((p, i) => {
        let m = _snapMarkerEls[i];
        if (!m) {
          m = document.createElement('div');
          m.style.cssText = 'position:fixed;width:14px;height:14px;margin-left:-7px;margin-top:-7px;'
            + 'border-radius:50%;border:2px solid #00e5ff;background:rgba(0,229,255,.15);'
            + 'pointer-events:none;z-index:9995;transition:background .1s,transform .1s;';
          ov.appendChild(m);
          _snapMarkerEls[i] = m;
        }
        const s = cvToScreen(p.x, p.y);
        m.style.left = s.sx + 'px'; m.style.top = s.sy + 'px';
        const active = (i === _snapActiveIdx);
        m.style.background = active ? 'rgba(0,229,255,.75)' : 'rgba(0,229,255,.15)';
        m.style.transform = active ? 'scale(1.5)' : 'scale(1)';
      });
    }
    function applySnap(lx, ly) {
      if (typeof window._pdfCornerSnapPoints !== 'function') return { x:lx, y:ly };
      const { zoom } = getState();
      const SNAP_PX = 14;
      const pts = window._pdfCornerSnapPoints();
      const thresh = SNAP_PX / zoom;
      let best = null, bestIdx = -1, bestD = thresh;
      pts.forEach((p, i) => {
        const d = Math.hypot(lx - p.x, ly - p.y);
        if (d < bestD) { bestD = d; best = p; bestIdx = i; }
      });
      _snapActiveIdx = bestIdx;
      renderSnapMarkers();
      return best ? { x: best.x, y: best.y } : { x: lx, y: ly };
    }
    function drawRangeBox(x1, y1, x2, y2) {
      const s1 = cvToScreen(x1, y1), s2 = cvToScreen(x2, y2);
      rb.style.left   = Math.min(s1.sx, s2.sx) + 'px';
      rb.style.top    = Math.min(s1.sy, s2.sy) + 'px';
      rb.style.width  = Math.abs(s2.sx - s1.sx) + 'px';
      rb.style.height = Math.abs(s2.sy - s1.sy) + 'px';
      rb.style.display = 'block';
    }
    // 基準点に応じて、マウス位置(lx,ly)が枠のどこに来るかを算出
    function computeRect(lx, ly, ew, eh) {
      switch (refPoint) {
        case 'tr':     return { x1:lx-ew, y1:ly,    x2:lx,    y2:ly+eh };
        case 'bl':     return { x1:lx,    y1:ly-eh, x2:lx+ew, y2:ly };
        case 'br':     return { x1:lx-ew, y1:ly-eh, x2:lx,    y2:ly };
        case 'center': return { x1:lx-ew/2,y1:ly-eh/2,x2:lx+ew/2,y2:ly+eh/2 };
        default:       return { x1:lx,    y1:ly,    x2:lx+ew, y2:ly+eh }; // tl
      }
    }
    function currentEwEh() {
      const k = 1/Math.sqrt(rangeMag);
      let ew = defW*k, eh = defH*k;
      // 印刷方向指定に合わせてew/ehを入れ替える
      const wantLandscape = orient === 'landscape';
      const isLandscapeNow = ew > eh;
      if (wantLandscape !== isLandscapeNow) { const t = ew; ew = eh; eh = t; }
      return { ew, eh };
    }
    function redrawFromLastMouse() {
      if (lastMouseCX == null) return;
      let { lx, ly } = getLogical({ clientX:lastMouseCX, clientY:lastMouseCY });
      ({ x:lx, y:ly } = applySnap(lx, ly)); // v0.0064: 四隅+中心スナップ
      const { ew, eh } = currentEwEh();
      const rect = computeRect(lx, ly, ew, eh);
      if (rangeStart) rangeRect = rect;
      drawRangeBox(rect.x1, rect.y1, rect.x2, rect.y2);
    }
    // 図面ビュー（cv-wrap）内かどうかを判定。図面ビュー外のクリックは無視する
    function inCanvasView(e) {
      if (!cvWrapEl) return true;
      const r = cvWrapEl.getBoundingClientRect();
      return e.clientX>=r.left && e.clientX<=r.right && e.clientY>=r.top && e.clientY<=r.bottom;
    }

    // 倍率スライダー（数値は画面に出さない）
    const magSlider = magPanel.querySelector('#pm-mag-slider');
    magSlider.oninput = () => {
      rangeMag = Number(magSlider.value);
      redrawFromLastMouse();
    };
    // 線の太さスライダー（PDF出力時のみ反映。1=細い/2=中間(デフォルト)/3=太い）
    const PM_LW_LABELS = {1:'細い', 2:'中間', 3:'太い'};
    const lwSlider = magPanel.querySelector('#pm-lw-slider');
    const lwLbl    = magPanel.querySelector('#pm-lw-lbl');
    lwLbl.textContent = PM_LW_LABELS[pmLineWeightLevel] || '中間';
    lwSlider.oninput = () => {
      pmLineWeightLevel = Number(lwSlider.value);
      lwLbl.textContent = PM_LW_LABELS[pmLineWeightLevel] || '中間';
    };
    // 基準点ボタン
    magPanel.querySelectorAll('.pm-ref-btn').forEach(btn=>{
      btn.onclick = () => {
        refPoint = btn.dataset.ref;
        magPanel.querySelectorAll('.pm-ref-btn').forEach(b=>{
          const active = b===btn;
          b.style.background   = active?'#1b5e20':'#22301f';
          b.style.borderColor   = active?'#4caf50':'#3a4a3a';
          b.style.color         = active?'#fff':'#aaa';
        });
        redrawFromLastMouse();
      };
    });

    // overlayを実際にブロックしつつ、ホイールズームだけcv-wrapへ転送
    function onWheel(e) {
      e.preventDefault();
      if (cvWrapEl) {
        const evt = new WheelEvent('wheel', {
          deltaX:e.deltaX, deltaY:e.deltaY, deltaZ:e.deltaZ,
          clientX:e.clientX, clientY:e.clientY, bubbles:true, cancelable:true
        });
        cvWrapEl.dispatchEvent(evt);
      }
      redrawFromLastMouse();
    }
    ov.addEventListener('wheel', onWheel, { passive:false });

    let rangeStart = null, rangeRect = null, dragging = false;

    function cleanup() {
      ov.remove(); rb.remove(); magPanel.remove();
      if (!spaceHeld) document.body.classList.remove('pm-panning-cursor'); // A093
      ov.removeEventListener('wheel', onWheel);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('keydown', onKey, true);
    }
    function onKey(e) {
      if (e.key === 'Escape') { cleanup(); _toast('キャンセルしました'); }
    }
    document.addEventListener('keydown', onKey, true);
    ov.oncontextmenu = e => { e.preventDefault(); if (!document.body.classList.contains('ptr-mouse')) return; /* A057: タッチの長押しはキャンセルにしない */ cleanup(); _toast('キャンセルしました'); };

    function onDown(e) {
      if (magPanel.contains(e.target)) return; // 倍率パネル操作は範囲選択に影響させない
      // v0.0064: AreCal本体(v0.0456③)と同じ、ホイール押し(中クリック)+ドラッグでのパン操作を追加。
      // メインキャンバスのパン実装(panning/psx/psy/ox/oy/applyTrans)をAreCal本体側と共有して再利用する。
      if (e.button === 1) {
        e.preventDefault();
        panning = true;
        const r = cvWrapEl.getBoundingClientRect();
        psx = (e.clientX - r.left) - ox; psy = (e.clientY - r.top) - oy;
        cvWrapEl.style.cursor = 'grabbing';
        document.body.classList.add('pm-panning-cursor'); // A093
        return;
      }
      if (e.button === 2) { cleanup(); _toast('キャンセルしました'); return; }
      if (e.button !== 0) return;
      if (!inCanvasView(e)) return; // 図面ビュー外のクリックは無視（左右UIでの誤爆防止）
      lastMouseCX = e.clientX; lastMouseCY = e.clientY;
      let { lx, ly } = getLogical(e);
      ({ x:lx, y:ly } = applySnap(lx, ly)); // v0.0064: 四隅+中心スナップ
      const { ew, eh } = currentEwEh();
      rangeStart = { x: lx, y: ly };
      rangeRect  = computeRect(lx, ly, ew, eh);
      dragging = true;
    }
    function onMove(e) {
      if (magPanel.contains(e.target)) return;
      if (panning) { // v0.0064: パン中はox/oyを更新して枠の追従に反映
        const r = cvWrapEl.getBoundingClientRect();
        ox = (e.clientX - r.left) - psx; oy = (e.clientY - r.top) - psy;
        applyTrans();
      }
      if (!inCanvasView(e)) return; // 図面ビュー外では枠を更新しない
      lastMouseCX = e.clientX; lastMouseCY = e.clientY;
      let { lx, ly } = getLogical(e);
      ({ x:lx, y:ly } = applySnap(lx, ly)); // v0.0064: 四隅+中心スナップ
      const { ew, eh } = currentEwEh();
      const rect = computeRect(lx, ly, ew, eh);
      if (rangeStart) rangeRect = rect;
      drawRangeBox(rect.x1, rect.y1, rect.x2, rect.y2);
    }
    function onUp(e) {
      if (magPanel.contains(e.target)) return; // 倍率パネル上のクリックでは確定しない
      if (e.button === 1) { // v0.0064: ホイール押しパン終了
        panning = false; cvWrapEl.style.cursor = '';
        if (!spaceHeld) document.body.classList.remove('pm-panning-cursor'); // A093
        return;
      }
      if (e.button !== 0 || !dragging) return;
      if (!inCanvasView(e)) return; // 図面ビュー外では確定しない
      dragging = false;
      if (!rangeRect) {
        let { lx, ly } = getLogical(e);
        ({ x:lx, y:ly } = applySnap(lx, ly)); // v0.0064: 四隅+中心スナップ
        const { ew, eh } = currentEwEh();
        rangeRect = computeRect(lx, ly, ew, eh);
      }
      const rc = rangeRect;
      cleanup();
      _pmConfirm('この範囲でPDFを出力しますか？', () => {
        const mnX = Math.max(0,        Math.round(Math.min(rc.x1, rc.x2) + cpad));
        const mnY = Math.max(0,        Math.round(Math.min(rc.y1, rc.y2) + cpad));
        const mxX = Math.min(dv.width, Math.round(Math.max(rc.x1, rc.x2) + cpad));
        const mxY = Math.min(dv.height,Math.round(Math.max(rc.y1, rc.y2) + cpad));
        pmDoExportPDF(selectedSteps, mnX, mnY, mxX, mxY);
      }, null);
    }
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
  }

  // A076: キャンバスの指定範囲に、描画済みの画素(alpha>0)が1つでもあるか(行を分割して走査し、見つかり次第終了)
  function _pmRegionHasInk(cv, x, y, w, h) {
    const ctx = cv.getContext('2d');
    const sx = Math.max(0, x), sy = Math.max(0, y), ex = Math.min(cv.width, x + w), ey = Math.min(cv.height, y + h);
    if (ex <= sx || ey <= sy) return false;
    const STRIP = 128;
    for (let yy = sy; yy < ey; yy += STRIP) {
      const d = ctx.getImageData(sx, yy, ex - sx, Math.min(STRIP, ey - yy)).data;
      for (let i = 3; i < d.length; i += 4) { if (d[i] > 0) return true; }
    }
    return false;
  }

  async function pmDoExportPDF(selectedSteps, mnX, mnY, mxX, mxY) {
    _toast('🖨 PDF生成中...', 4000);
    const {jsPDF} = window.jspdf;
    const cpad   = typeof _CPAD !== 'undefined' ? _CPAD : 1200;
    const cW = mxX - mnX, cH = mxY - mnY;
    if (cW <= 0 || cH <= 0) { _toast('⚠ 印刷範囲が無効です'); return; }

    const pdfCvEl  = document.getElementById('pdf-cv');
    const drawCvEl = document.getElementById('draw-cv');

    const isLand = cW > cH;
    const doc = new jsPDF({orientation:isLand?'landscape':'portrait', unit:'mm', format:'a3', compress:true});
    const mg=5, mmW=isLand?420:297, mmH=isLand?297:420;
    const usW=mmW-mg*2, usH=mmH-mg*2;
    const asp=cW/cH, pgA=usW/usH;
    let iW=usW, iH=usH;
    if (asp>pgA){iH=usW/asp;}else{iW=usH*asp;}
    const imgX=mg+(usW-iW)/2, imgY=mg+(usH-iH)/2;

    const savedStep  = currentStep;
    const savedUuids = new Set(selectedUuids);
    _pmExporting = true;

    try {
      // A076: 制限付きPDF(パスワード保護)は、出力範囲に面積図形・測点・配置オブジェクトが1つも無い場合(=元PDFの切り抜きコピー)は出力を中止する
      if (typeof window._arecalPdfRestricted === 'function' && window._arecalPdfRestricted()) {
        let has = !!(typeof window._rsHasShapesInRange === 'function' && window._rsHasShapesInRange(mnX, mnY, mxX, mxY));
        for (let i = 0; i < selectedSteps.length && !has; i++) {
          currentStep = selectedSteps[i];
          selectedUuids.clear();
          syncPmCv();
          renderPmLayer();
          has = _pmRegionHasInk(pmCv, mnX, mnY, cW, cH);
        }
        if (!has) { _toast((window._RS_MSG && window._RS_MSG.empty) || '⚠ 出力範囲内にオブジェクトがありません', 4500); return; }
      }
      for (let i=0; i<selectedSteps.length; i++) {
        if (i>0) doc.addPage('a3', isLand?'landscape':'portrait');
        const stepIdx = selectedSteps[i];

        currentStep = stepIdx;
        selectedUuids.clear();
        syncPmCv();
        renderPmLayer();

        const comp   = document.createElement('canvas');
        comp.width   = cW; comp.height = cH;
        const cctx   = comp.getContext('2d');
        cctx.fillStyle = '#ffffff';
        cctx.fillRect(0, 0, cW, cH);
        if (pdfCvEl && pdfCvEl.width>0) {
          // v0.0064: AreCal本体の「PDFをグレースケール表示」トグルと同じpdfGrayscale変数を
          // Arecalay側のPDF出力にも反映(表示側は既にpm-gray-toggleでpdfCvに直接filterを
          // 当てているが、出力用の合成canvasはpdfCvElを直接drawImageするため、ここでも
          // 別途フィルタをかける必要がある。AreCal本体の_doExportPDFと同じ処理)。
          cctx.filter = (typeof pdfGrayscale !== 'undefined' && pdfGrayscale) ? 'grayscale(1)' : 'none';
          cctx.drawImage(pdfCvEl,  mnX-cpad, mnY-cpad, cW, cH, 0, 0, cW, cH);
          cctx.filter = 'none';
        }
        cctx.drawImage(drawCvEl, mnX,      mnY,      cW, cH, 0, 0, cW, cH);
        // v0.0411: 17) pmCvはdraw-cvと同じ座標系(cpad込み)になったため、drawCvElと同じmnX,mnYでサンプリング
        cctx.drawImage(pmCv,     mnX,      mnY,      cW, cH, 0, 0, cW, cH);

        // A077: PDFに実テキスト(テキストレイヤー)を残さないため、STEP見出しもjsPDFのdoc.text()ではなくcanvasに描いて画像化する
        //       (Arecal本体の「Non Scale」表記と同じ方式。見出しは画像の左上に入る)
        cctx.font = 'bold 22px sans-serif'; cctx.textAlign = 'left'; cctx.textBaseline = 'alphabetic';
        const _stepHdr = `STEP ${stepIdx+1}  (${steps[stepIdx].length} annotations)`;
        cctx.lineJoin = 'round'; cctx.strokeStyle = '#ffffff'; cctx.lineWidth = 4;
        cctx.strokeText(_stepHdr, 14, 32);
        cctx.fillStyle = '#e8a020'; cctx.fillText(_stepHdr, 14, 32);

        const imgData = comp.toDataURL('image/jpeg', 0.92);
        doc.addImage(imgData, 'JPEG', imgX, imgY, iW, iH);
      }

      const ts = typeof getTs==='function' ? getTs() : new Date().toISOString().slice(0,16).replace('T','_');
      doc.save(`Arecal_${ts.replace(/[: ]/g,'')}.pdf`); // v0.0442: ④ファイル名プレフィックスをplacement_→Arecal_に変更
      _toast(`✅ PDF出力完了（${selectedSteps.length}ページ）`);

    } catch(err) {
      console.error('pmDoExportPDF error:', err);
      _toast('⚠ PDF生成中にエラーが発生しました');
    } finally {
      _pmExporting = false;
      currentStep = savedStep;
      selectedUuids.clear();
      savedUuids.forEach(u => selectedUuids.add(u));
      renderPmLayer();
      document.getElementById('draw-cv').style.opacity = '0.5';
    }
  }

  /* ══ 配置済みリスト ══════════════════════════ */
  const MACH_COLORS = ['#FFFFFF','#E6E6E6','#FFA6A6','#FFA6FF','#A6BFFF',
                       '#A6FFFF','#4DFF80','#CCFF99','#FFFF99','#FFE6A6'];
  const MACH_SIZES  = [1, 2, 3, 5, 10];

  // A014: 更追4対応。AreCal側のswapShapeAt()と同じ考え方で、2オブジェクトの位置(z順)を
  // そのまま入れ替える。selectedUuidsはuuidベースの選択なので、配列の要素を入れ替えるだけで
  // 選択状態の付け替え(remap)は不要。
  function pmSwapAnnAt(uuidA, uuidB) {
    if (uuidA === uuidB) return;
    const arr = steps[currentStep];
    const ia = arr.findIndex(a => a.uuid === uuidA);
    const ib = arr.findIndex(a => a.uuid === uuidB);
    if (ia < 0 || ib < 0) return;
    pushPmUndo();
    [arr[ia], arr[ib]] = [arr[ib], arr[ia]];
    updatePlacedList();
  }
  function _pmStartReorderPick(uuid) {
    _pmReorderPickUuid = uuid;
    _pmReorderActive = true;
    const ov = document.getElementById('reorder-dim-overlay');
    if (ov) ov.style.display = 'block';
    const cb = document.getElementById('pm-reorder-cancel-btn');
    if (cb) cb.style.display = 'block';
    _toast('⇅ 入れ替え先のオブジェクトを一覧からタップしてください', 3000);
    updatePlacedList();
  }
  function _pmEndReorderMode() {
    _pmReorderPickUuid = null;
    _pmReorderActive = false;
    const ov = document.getElementById('reorder-dim-overlay');
    if (ov) ov.style.display = 'none';
    const cb = document.getElementById('pm-reorder-cancel-btn');
    if (cb) cb.style.display = 'none';
    updatePlacedList();
  }

  function updatePlacedList() {
    const list=document.getElementById('pm-placed-list');
    if (!list) return;
    // A014: 更追4対応。入れ替えモード中は他ボタンを無効化するクラスを付与
    list.classList.toggle('pm-reorder-mode', _pmReorderActive);
    // v0.0453: ③簡易FLIPアニメーション用に、再構築前の各liの位置をuuidで記録
    const _pmOldListRects = new Map();
    list.querySelectorAll('li[data-uuid]').forEach(li => {
      _pmOldListRects.set(li.dataset.uuid, li.getBoundingClientRect());
    });
    const copyArea = document.getElementById('pm-copy-area');
    const selCnt   = document.getElementById('pm-sel-count');
    if (copyArea) copyArea.style.display = selectedUuids.size > 0 ? 'block' : 'none';
    if (selCnt)   selCnt.textContent = selectedUuids.size;
    updateTabUI();
    if (steps[currentStep].length===0) {
      list.innerHTML=`<li style="color:#CACACA;text-align:center;padding:10px 0;">配置なし</li>`; return;
    }
    // リスト表示を反転し、「上＝前面」に統一
    // （steps配列自体は従来通り末尾＝前面のまま。描画ループ側は変更不要）
    list.innerHTML = [...steps[currentStep]].reverse().map(ann => {
      const isSel = selectedUuids.has(ann.uuid);
      const liStyle = `
        display:flex;align-items:center;gap:4px;padding:4px 5px;
        border-radius:3px;overflow:hidden;cursor:pointer;
        background:${isSel?'rgba(76,175,80,.2)':'rgba(255,255,255,.04)'};
        border:1px solid ${isSel?'rgba(76,175,80,.8)':'transparent'};
        box-shadow:${isSel?'0 0 6px rgba(76,175,80,.4)':'none'};
        transition:background .15s;`;

      if (ann.type === 'machinery') {
        const col     = ann.color || '#CCFF99';
        const curSz   = ann.sizeMultiplier || 1;
        const szLabel = curSz === 1 ? '×1' : `×${curSz}`;
        const vis     = ann.visibility || 'visible';
        const [visIcon, visCol] = vis==='hidden'?['✕','#f55']:vis==='translucent'?['◑','#e8a020']:['●','#4c4'];
        // v0.0412: 3) 色変更可否の判定を修正。color_svgが無くても、rotate/array系のupper_svgは
        // renderRotate/renderArray等で常にfillColor(ann.color)が適用される(下記drawMachinery参照)ため、
        // upper_svgがあれば色変更可能。static系はupper_svgを持たないためcolor_svgの有無だけで判定される。
        const asset    = machineryData[ann.assetId];
        const hasHatch = !!(asset && (
          (asset.color_svg && asset.color_svg.trim()) ||
          (asset.upper_svg && asset.upper_svg.trim())
        ));
        const colorCell = hasHatch
          ? `<span class="pm-color-dot" data-uuid="${ann.uuid}"
              style="width:11px;height:11px;border-radius:50%;flex-shrink:0;cursor:pointer;
                     background:${col};border:1px solid rgba(255,255,255,.3);
                     opacity:${vis==='hidden'?'0.3':'1'}"></span>`
          : `<span class="pm-color-none" data-uuid="${ann.uuid}"
              title="この図形はハッチングが無いため色を変更できません"
              style="width:11px;height:11px;border-radius:50%;flex-shrink:0;
                     display:flex;align-items:center;justify-content:center;
                     background:#2a2a2a;border:1px solid #555;color:#CACACA;
                     font-size:.65em;line-height:1;cursor:default;
                     opacity:${vis==='hidden'?'0.3':'1'}">×</span>`;
        return `
          <li data-uuid="${ann.uuid}" style="${liStyle}">
            <button class="pm-vis-btn" data-uuid="${ann.uuid}"
              style="flex-shrink:0;background:none;border:none;cursor:pointer;
                     font-size:.8em;padding:0 2px;color:${visCol};"
              title="表示 → 半透明 → 非表示">${visIcon}</button>
            ${colorCell}
            <span class="pm-ann-label" data-uuid="${ann.uuid}"
              style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
                     color:${vis==='hidden'?'#444':'#bbb'};font-size:.82em;"
              title="${ann.name}">${ann.name}</span>
            <span class="pm-mach-sz" data-uuid="${ann.uuid}"
              style="font-size:.68em;color:#4caf50;cursor:pointer;flex-shrink:0;
                     padding:1px 4px;border:1px solid #444;border-radius:3px;"
              title="サイズ変更">${szLabel}</span>
            ${(!_pmReorderActive && selectedUuids.size===1 && isSel) ? `
            <button class="pm-move-btn" data-uuid="${ann.uuid}"
              style="padding:2px 6px;font-size:.7em;border-radius:3px;flex-shrink:0;"
              title="この図形の位置を別の図形と入れ替える">⇅ 移動</button>` : ''}
            <button class="pm-del-btn" data-uuid="${ann.uuid}"
              style="background:rgba(200,80,80,.15);border:1px solid #c04040;border-radius:3px;
                     color:#f88;cursor:pointer;padding:1px 5px;font-size:.72em;flex-shrink:0;">✕</button>
          </li>`;
      }
      const vis   = ann.visibility || (ann.type==='text' ? 'edge-primary' : 'visible');
      const col   = ann.color||(ann.type==='text'?'#ffffff':'#ff4081');
      const step  = ann.sizeStep ?? 1; // v0.0047: 0が偽値化けするバグ修正
      let visIcon, visCol;
      if (ann.type === 'text') {
        visIcon = vis==='hidden' ? '✕' : vis==='edge-secondary' ? 'A̲' : 'A';
        visCol  = vis==='hidden' ? '#f55' : vis==='edge-secondary' ? '#e8a020' : '#4c4';
      } else {
        visIcon = vis==='hidden' ? '✕' : vis==='translucent' ? '◑' : '●';
        visCol  = vis==='hidden' ? '#f55' : vis==='translucent' ? '#e8a020' : '#4c4';
      }
      return `
        <li data-uuid="${ann.uuid}" style="${liStyle}">
          <button class="pm-vis-btn" data-uuid="${ann.uuid}"
            style="flex-shrink:0;background:none;border:none;cursor:pointer;
                   font-size:.8em;padding:0 2px;color:${visCol};"
            title="${ann.type==='text'?'エッジ切替 → 非表示':'表示 → 半透明 → 非表示'}">${visIcon}</button>
          <span class="pm-color-dot" data-uuid="${ann.uuid}"
            style="width:11px;height:11px;border-radius:50%;flex-shrink:0;cursor:pointer;
                   background:${col};border:1px solid rgba(255,255,255,.3);
                   opacity:${vis==='hidden'?'0.3':'1'}"></span>
          <span class="pm-ann-label" data-uuid="${ann.uuid}"
            style="flex:1;overflow:hidden;text-overflow:ellipsis;
                   white-space:nowrap;color:${vis==='hidden'?'#444':'#bbb'};
                   font-size:.82em;">${_escHtml(ann.name||ann.text||'?')}</span>
          <span style="display:flex;align-items:center;gap:2px;flex-shrink:0;">
            <button class="pm-step-dn" data-uuid="${ann.uuid}"
              style="width:16px;height:16px;font-size:.65em;padding:0;border-radius:2px;
                background:rgba(255,255,255,.06);border:1px solid #444;color:#CACACA;cursor:pointer;">◀</button>
            <span class="pm-step-val"
              style="width:12px;text-align:center;font-size:.7em;color:#4caf50;">${step}</span>
            <button class="pm-step-up" data-uuid="${ann.uuid}"
              style="width:16px;height:16px;font-size:.65em;padding:0;border-radius:2px;
                background:rgba(255,255,255,.06);border:1px solid #444;color:#CACACA;cursor:pointer;">▶</button>
          </span>${ann.type==='text' ? (() => {
            // v0.0047: MojiWaku(文字枠) 0=通常 1=エッジ非表示 2=エッジ色反転 の3状態を循環
            // v0.0445: ①マスターより再訂正。「枠」という文字への言い換えではなく、ボタン自体の見た目
            // (背景色/文字色)で状態を示してほしいとのこと。「縁」＝白地に黒文字ボタン、
            // 「無」＝現状のまま、「逆」＝ラベルは同じ「縁」だが黒地に白文字ボタン(色が反転している
            // ことで「逆」だとひと目で分かる)。キャンバス上のテキスト描画方式(縁取りストローク)自体は
            // 引き続き変更していない。
            const mw = ann.mojiWaku || 0;
            const mwIcon  = mw===1 ? '無' : '縁'; // 0と2は同じラベル「縁」、色の反転だけで区別
            // v0.0446: ①マスターの好みで白黒を入れ替え。縁=黒地白文字／逆=白地黒文字
            const mwBg    = mw===0 ? '#000' : mw===1 ? 'rgba(255,255,255,.06)' : '#fff';
            const mwCol   = mw===0 ? '#fff' : mw===1 ? '#888' : '#000';
            const mwBorder= mw===1 ? '#444' : '#888';
            const mwTitle = mw===0 ? '文字枠：通常（次で非表示）'
                           : mw===1 ? '文字枠：非表示（次で色反転）'
                           : '文字枠：色反転（次で通常）';
            return `<button class="pm-mojiwaku-btn" data-uuid="${ann.uuid}"
              style="width:16px;height:16px;font-size:.62em;padding:0;border-radius:2px;flex-shrink:0;
                background:${mwBg};border:1px solid ${mwBorder};color:${mwCol};cursor:pointer;"
              title="${mwTitle}">${mwIcon}</button>`;
          })() : ''}
          ${(!_pmReorderActive && selectedUuids.size===1 && isSel) ? `
          <button class="pm-move-btn" data-uuid="${ann.uuid}"
            style="padding:2px 6px;font-size:.7em;border-radius:3px;flex-shrink:0;"
            title="この図形の位置を別の図形と入れ替える">⇅ 移動</button>` : ''}
          <button class="pm-del-btn" data-uuid="${ann.uuid}"
            style="background:rgba(200,80,80,.15);border:1px solid #c04040;border-radius:3px;
                   color:#f88;cursor:pointer;padding:1px 5px;font-size:.72em;flex-shrink:0;">✕</button>
        </li>`;
    }).join('');

    let _dragSrcDisplayIdx = null;
    // v0.0453: ③以前は「ドラッグ中のli全体を緑枠で囲む」だけで、上に入るか下に入るか
    // 分かりにくかったため、カーソル位置(上半分/下半分)に応じて挿入線(上端/下端)を
    // 表示する方式に変更。あわせて簡易FLIPアニメーションで並び替え後の移動を分かりやすくする。
    list.querySelectorAll('li[data-uuid]').forEach((li, displayIdx) => {
      li.draggable = true;
      li.addEventListener('dragstart', e => {
        _dragSrcDisplayIdx = displayIdx;
        e.dataTransfer.effectAllowed = 'move';
        requestAnimationFrame(() => { li.style.opacity = '0.35'; });
      });
      li.addEventListener('dragend', () => {
        li.style.opacity = '';
        list.querySelectorAll('li[data-uuid]').forEach(x => { x.style.boxShadow = ''; });
      });
      li.addEventListener('dragover', e => {
        e.preventDefault();
        if (_dragSrcDisplayIdx === null || _dragSrcDisplayIdx === displayIdx) return;
        const rect = li.getBoundingClientRect();
        const isTop = (e.clientY - rect.top) < rect.height / 2;
        li.style.boxShadow = isTop
          ? 'inset 0 3px 0 0 #4caf50'
          : 'inset 0 -3px 0 0 #4caf50';
      });
      li.addEventListener('dragleave', () => { li.style.boxShadow = ''; });
      li.addEventListener('drop', e => {
        e.preventDefault();
        const rect = li.getBoundingClientRect();
        const isTop = (e.clientY - rect.top) < rect.height / 2;
        li.style.boxShadow = '';
        if (_dragSrcDisplayIdx === null || _dragSrcDisplayIdx === displayIdx) return;
        pushPmUndo();
        const arr = steps[currentStep];
        const total = arr.length;
        // 表示は反転しているため、実配列インデックスに変換して並べ替える
        const srcIdx = total - 1 - _dragSrcDisplayIdx;
        let dstDisplayIdx = isTop ? displayIdx : displayIdx + 1;
        if (_dragSrcDisplayIdx < dstDisplayIdx) dstDisplayIdx--; // 取り除いた分の詰めを補正
        const dstIdx = total - 1 - dstDisplayIdx;
        _dragSrcDisplayIdx = null;
        if (srcIdx === dstIdx) return;
        const [item] = arr.splice(srcIdx, 1);
        arr.splice(dstIdx, 0, item);
        updatePlacedList();
      });
    });
    // v0.0453: 簡易FLIPアニメーション(外部ライブラリなし)。旧位置からの移動量をtransformで
    // 巻き戻し、次フレームで0に戻すことで滑らかな移動に見せる
    list.querySelectorAll('li[data-uuid]').forEach(li => {
      const uuid = li.dataset.uuid;
      const old = _pmOldListRects.get(uuid);
      if (!old) return;
      const now = li.getBoundingClientRect();
      const dy = old.top - now.top;
      if (Math.abs(dy) < 1) return;
      li.style.transition = 'none';
      li.style.transform = `translateY(${dy}px)`;
      requestAnimationFrame(() => {
        li.style.transition = 'transform .18s ease';
        li.style.transform = '';
      });
    });

    list.querySelectorAll('li[data-uuid]').forEach(li => {
      li.addEventListener('click', ev => {
        if (['pm-del-btn','pm-color-dot','pm-color-none','pm-step-dn','pm-step-up','pm-mach-sz','pm-mojiwaku-btn','pm-move-btn']
            .some(c=>ev.target.classList.contains(c))) return;
        const uuid = li.dataset.uuid;
        // A014: 更追4対応。入れ替えモード中は、他の全ての選択ロジックより先に
        // 「Bを選んで入れ替える」処理を行う。同じ項目(A自身)をタップした場合は何もせず終了。
        if (_pmReorderActive) {
          if (uuid !== _pmReorderPickUuid) pmSwapAnnAt(_pmReorderPickUuid, uuid);
          _pmEndReorderMode();
          return;
        }
        if (ev.shiftKey) {
          selectedUuids.has(uuid) ? selectedUuids.delete(uuid) : selectedUuids.add(uuid);
        } else {
          if (selectedUuids.has(uuid) && selectedUuids.size===1) selectedUuids.clear();
          else { selectedUuids.clear(); selectedUuids.add(uuid); }
        }
        updatePlacedList();
      });
    });
    list.querySelectorAll('.pm-move-btn').forEach(btn => {
      btn.onclick = ev => {
        ev.stopPropagation();
        _pmStartReorderPick(btn.dataset.uuid);
      };
    });
    list.querySelectorAll('.pm-vis-btn').forEach(btn => {
      btn.onclick = ev => {
        ev.stopPropagation();
        const a = steps[currentStep].find(x => x.uuid === btn.dataset.uuid);
        if (!a) return;
        pushPmUndo();
        if (a.type === 'text') {
          const cycle = ['edge-primary','edge-secondary','hidden'];
          const cur   = a.visibility || 'edge-primary';
          a.visibility = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        } else {
          // v0.0025: lineもtranslucentを含む共通サイクルに統一（点線種はダブルクリックへ移動）
          const cycle = ['visible','translucent','hidden'];
          const cur   = a.visibility || 'visible';
          a.visibility = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        }
        updatePlacedList();
      };
    });
    list.querySelectorAll('.pm-color-dot').forEach(dot => {
      dot.onclick = ev => {
        ev.stopPropagation();
        const a = steps[currentStep].find(x=>x.uuid===dot.dataset.uuid);
        if (!a) return;
        pushPmUndo();
        if (a.type === 'machinery') {
          const idx = MACH_COLORS.indexOf(a.color);
          a.color = MACH_COLORS[(idx + 1) % MACH_COLORS.length];
        } else {
          a.color = COLORS[(COLORS.indexOf(a.color)+1) % COLORS.length];
        }
        updatePlacedList();
      };
    });
    list.querySelectorAll('.pm-mach-sz').forEach(btn => {
      btn.onclick = ev => {
        ev.stopPropagation();
        const a = steps[currentStep].find(x=>x.uuid===btn.dataset.uuid);
        if (!a) return;
        pushPmUndo();
        const idx = MACH_SIZES.indexOf(a.sizeMultiplier || 1);
        a.sizeMultiplier = MACH_SIZES[(idx + 1) % MACH_SIZES.length];
        updatePlacedList();
      };
    });
    list.querySelectorAll('.pm-step-dn').forEach(btn => {
      btn.onclick=ev=>{ev.stopPropagation();
        const a=steps[currentStep].find(x=>x.uuid===btn.dataset.uuid);
        if(a){
          // v0.0055: 線・矢印・円もテキストと同様に呼称0まで下げられるように統一。||1由来の0化けバグも??1へ修正
          const min=0;
          a.sizeStep=Math.max(min,(a.sizeStep??1)-1);updatePlacedList();
        }
      };
    });
    list.querySelectorAll('.pm-step-up').forEach(btn => {
      btn.onclick=ev=>{ev.stopPropagation();
        const a=steps[currentStep].find(x=>x.uuid===btn.dataset.uuid);
        if(a){const max=(a.type==='line'||a.type==='circle')?7:5; a.sizeStep=Math.min(max,(a.sizeStep??1)+1);updatePlacedList();}
      };
    });
    list.querySelectorAll('.pm-mojiwaku-btn').forEach(btn => {
      btn.onclick=ev=>{ev.stopPropagation();
        const a=steps[currentStep].find(x=>x.uuid===btn.dataset.uuid);
        if(a){pushPmUndo();a.mojiWaku=((a.mojiWaku||0)+1)%3;updatePlacedList();}
      };
    });
    list.querySelectorAll('.pm-del-btn').forEach(btn => {
      btn.onclick=ev=>{ev.stopPropagation();
        pushPmUndo();
        selectedUuids.delete(btn.dataset.uuid);
        steps[currentStep]=steps[currentStep].filter(x=>x.uuid!==btn.dataset.uuid);
        updatePlacedList();
      };
    });
  }

  function switchStep(n) {
    if (n === currentStep) return;
    cancelAnnotMode(); 
    currentStep = n;
    selectedUuids.clear();
    if (_pmReorderActive) _pmEndReorderMode();
    updatePlacedList();
    updateTabUI();
    _toast(`STEP ${n+1} に切り替えました`, 1500);
  }

  function updateTabUI() {
    if (!pmLeftPanel) return;
    pmLeftPanel.querySelectorAll('#pm-step-tabs button').forEach(btn => {
      const s = Number(btn.dataset.step);
      const active = s === currentStep;
      btn.style.background = active ? 'rgba(76,175,80,.25)' : 'rgba(255,255,255,.05)';
      btn.style.color       = active ? '#4caf50' : '#666';
      btn.style.borderColor = active ? '#4caf50' : '#333';
      btn.style.fontWeight  = active ? 'bold' : 'normal';
    });
    pmLeftPanel.querySelectorAll('.pm-tab-cnt').forEach(sp => {
      const s = Number(sp.dataset.step);
      sp.textContent = steps[s].length;
      sp.style.color = steps[s].length > 0 ? '#4caf50' : '#444';
    });
  }

  function showCopyDialog() {
    if (selectedUuids.size === 0) return;
    document.getElementById('pm-copy-dialog')?.remove();
    const dlg = document.createElement('div');
    dlg.id = 'pm-copy-dialog';
    dlg.style.cssText = `
      position:fixed;inset:0;z-index:99900;display:flex;align-items:center;justify-content:center;
      background:rgba(0,0,0,.6);`;
    const otherSteps = [0,1,2,3,4].filter(s => s !== currentStep);
    dlg.innerHTML = `
      <div style="background:#182a1c;border:1px solid #4caf50;border-radius:10px;
        padding:28px 32px;min-width:280px;box-shadow:0 4px 24px rgba(0,0,0,.7);text-align:center;">
        <div style="font-size:.88em;color:#81c784;margin-bottom:16px;font-weight:bold;">
          📋 コピー先を選択（${selectedUuids.size}件）
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;text-align:left;">
          ${otherSteps.map(s=>`
            <button data-target="${s}" style="padding:8px;font-size:.8em;border-radius:5px;
              background:rgba(255,255,255,.07);border:1px solid #333;color:#ccc;cursor:pointer;
              text-align:left;">
              STEP ${s+1}
              <span style="font-size:.8em;color:#CACACA;">(現在 ${steps[s].length}件)</span>
            </button>`).join('')}
        </div>
        <button id="pm-copy-cancel" style="width:100%;margin-top:16px;padding:8px;font-size:.85em;
          background:#333;border:1px solid #666;color:#CACACA;border-radius:6px;cursor:pointer;">
          キャンセル</button>
      </div>
    `;
    document.body.appendChild(dlg);
    dlg.querySelectorAll('button[data-target]').forEach(btn => {
      btn.onclick = () => { doCopyToStep(Number(btn.dataset.target)); dlg.remove(); };
      btn.onmouseenter = () => { btn.style.background='rgba(76,175,80,.2)'; btn.style.borderColor='#4caf50'; btn.style.color='#a5d6a7'; };
      btn.onmouseleave = () => { btn.style.background='rgba(255,255,255,.07)'; btn.style.borderColor='#333'; btn.style.color='#ccc'; };
    });
    document.getElementById('pm-copy-cancel').onclick = () => dlg.remove();
  }

  function doCopyToStep(targetStep) {
    if (targetStep === currentStep) return;
    pushPmUndo();
    const copied = steps[currentStep]
      .filter(a => selectedUuids.has(a.uuid))
      .map(a => ({ ...a, uuid: uid(), name: annName(a.type) }));
    steps[targetStep].push(...copied);
    updateTabUI();
    _toast(`STEP ${targetStep+1} に ${copied.length}件コピーしました`, 2200);
  }

  function pushPmUndo() {
    pmUndoStack.push(JSON.stringify(steps));
    if (pmUndoStack.length>PM_UNDO_MAX) pmUndoStack.shift();
    pmRedoStack.length=0; syncUndoRedoBtns();
  }
  function pmUndo() {
    if (!pmUndoStack.length) return;
    pmRedoStack.push(JSON.stringify(steps));
    steps=JSON.parse(pmUndoStack.pop());
    selectedUuids.clear(); updatePlacedList(); syncUndoRedoBtns();
  }
  function pmRedo() {
    if (!pmRedoStack.length) return;
    pmUndoStack.push(JSON.stringify(steps));
    steps=JSON.parse(pmRedoStack.pop());
    selectedUuids.clear(); updatePlacedList(); syncUndoRedoBtns();
  }
  function syncUndoRedoBtns() {
    const u=document.getElementById('pm-undo-btn');
    const r=document.getElementById('pm-redo-btn');
    if(u) u.disabled=pmUndoStack.length===0;
    if(r) r.disabled=pmRedoStack.length===0;
  }
  // A037: 新しいPDFで作図を始める際の全消去(AreCal本体の_resetForNewPdfから呼ばれる)。
  // 確認ダイアログはAreCal側で出し済みのため、ここでは確認なしで配置データ・Undo履歴を全て初期化する。
  // Arecalayモード表示中なら面積計算(AreCal)モードへ戻す(新PDF読込後の縮尺・角度ダイアログ操作のため)。
  function pmResetAllForNewPdf() {
    try { _pmEndReorderMode(); } catch(e) {}
    cancelAnnotMode();
    steps = [[],[],[],[],[]];
    currentStep = 0;
    annCounter = 0;
    pmUndoStack = []; pmRedoStack = [];
    selectedUuids.clear();
    updatePlacedList(); updateTabUI(); syncUndoRedoBtns();
    if (placementMode && typeof window._pmToggle === 'function') window._pmToggle();
  }
  function pmClearAll() {
    if(!steps[currentStep].length){_toast('配置データがありません');return;}
    const doClear=()=>{pushPmUndo();steps[currentStep]=[];selectedUuids.clear();updatePlacedList();};
    _pmConfirm('配置を全て消去しますか？', doClear, null);
  }

  // 旧カテゴリー体系（heavy/equipment/temporary/material/operation/scaffold）から
  // 新5区分（heavy_vehicle/temp_material/scaffold/operation/other）へ移行
  const _CATEGORY_MIGRATION_MAP = {
    heavy: 'heavy_vehicle',
    equipment: 'heavy_vehicle',
    temporary: 'temp_material',
    material: 'temp_material',
    scaffold: 'scaffold',
    operation: 'operation'
  };
  function _migrateMachineryCategories(dataObj) {
    Object.keys(dataObj).forEach(key => {
      const cat = dataObj[key].category;
      if (_CATEGORY_MIGRATION_MAP[cat]) {
        dataObj[key].category = _CATEGORY_MIGRATION_MAP[cat];
      } else if (!['heavy_vehicle','temp_material','scaffold','operation','other'].includes(cat)) {
        dataObj[key].category = 'other';
      }
    });
    return dataObj;
  }

  function loadMachineryFile(onDone) {
    const inp  = document.createElement('input');
    inp.type   = 'file';
    inp.accept = '.dat,.js';
    inp.onchange = () => {
      const file = inp.files[0];
      if (!file) return;
      (async () => {
        try {
          const buf  = await file.arrayBuffer();
          const text = await _decodeMachineryBytes(buf); // v0.0053: GZIP圧縮版にも対応
          const objText = _extractMachineryObjectText(text); // v0.0054: 正規表現からindexOf方式に変更
          if (!objText) { _toast('⚠ MACHINERY_DATA が見つかりません'); return; }
          machineryData = _migrateMachineryCategories(JSON.parse(objText));
          const count = _pmAnnounceMachineryStatus();
          _toast(`📦 読込完了（${count}件）`, 2500);
          if (placementMode) renderPmLayer(); // 保険的対応：既に☒表示のオブジェクトがあればその場で復帰
          if (typeof onDone === 'function') onDone();
        } catch(err) {
          _toast('⚠ 読込エラー（形式確認してください）');
          console.error('[Arecalay] loadMachineryFile:', err);
        }
      })();
    };
    inp.click();
  }

  // A008: マスター実機報告「足場材の色ドット(⚪)がオブジェクト名の横だけ黒っぽく見える。
  // ドロップダウンでは正しい色」に対応。⚪(U+26AA WHITE CIRCLE)は🔴🔵🟡🟢等と違い、Unicode上
  // 「絵文字既定ではなくテキスト既定」の古い記号のため、フォント・プラットフォームによっては
  // カラー絵文字ではなく現在のテキスト色(黒に近いグレー)で描画されることがある。native要素
  // (<option>)では正しく出ていたのに、独自にCSS color指定した<span>側だけ黒っぽく見えていたのは
  // これが原因と判断。VS16(U+FE0F、絵文字提示を強制するセレクタ)を付与して確実にカラー表示にする。
  const _MCAT_LABEL = {
    heavy_vehicle:'🔵重機・車両', temp_material:'🟡仮設・資材',
    scaffold:'⚪️足場材', operation:'🔴作業', other:'🟢その他'
  };

  function buildPmSaveData() {
    // v0.0405: Arela(全体保存)からも呼べるよう、データ組み立て部分を分離
    const machineryMeta = {};
    steps.flat().filter(a => a.type === 'machinery').forEach(a => {
      if (!machineryMeta[a.assetId]) {
        const asset = machineryData[a.assetId];
        machineryMeta[a.assetId] = asset
          ? { name: asset.name, category: asset.category, division: asset.division }
          : { name: a.name, category: '?', division: '?' };
      }
    });
    return {
      version:      '1.2', // v0.0058: scaleDenom記録に伴いバージョン更新
      appId:        'arecalay-placement',
      annCounter,
      steps,
      machineryMeta,
      // v0.0058: 保存時点のAreCal本体スケール(scaleDenom)を記録。読込時に現在のAreCal本体スケールと
      // 比較し、不一致(=配置座標がずれる可能性がある組み合わせ)であればユーザーに警告する用途。
      scaleDenom:   (typeof scaleDenom !== 'undefined' && scaleDenom > 0) ? scaleDenom : null
    };
  }
  function pmSaveJSON() {
    const data = buildPmSaveData();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], {type: 'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    const ts = typeof getTs === 'function'
      ? getTs()
      : new Date().toISOString().slice(0,16).replace('T','_');
    a.download = `arecalay_${ts.replace(/[: ]/g,'')}.calay`;
    a.click();
    URL.revokeObjectURL(a.href);
    const total   = steps.reduce((s,arr) => s + arr.length, 0);
    const machCnt = steps.flat().filter(a => a.type === 'machinery').length;
    _toast(`💾 保存しました（計${total}件 / 図形${machCnt}件）`, 2500);
  }

  function applyPmData(data) {
    // v0.0407: Arelaからも呼べるよう、ファイル読込後の適用処理を分離
    if (!data.steps || !Array.isArray(data.steps) || data.steps.length !== 5) {
      _toast('⚠ 無効なファイル形式です（steps[5] が見つかりません）'); return false;
    }
    if (data.appId && data.appId !== 'arecalay-placement') {
      _toast('⚠ このファイルは配置モード用ではありません'); return false;
    }
    // v0.0058: 保存時のAreCal本体スケール(data.scaleDenom)と、現在アクティブなAreCal本体スケール
    // (scaleDenom、AreCal側のapplyArecDataがこの直前に実行され復元済みの値)を比較。
    // 配置座標そのものは自動補正せず(座標系の解釈を誤って別の不整合を生むリスクを避けるため)、
    // 不一致の場合はユーザーに警告するに留める。
    if (typeof data.scaleDenom === 'number' && data.scaleDenom > 0 &&
        typeof scaleDenom !== 'undefined' && scaleDenom > 0) {
      const ratio = data.scaleDenom / scaleDenom;
      if (Math.abs(ratio - 1) > 0.001) {
        _toast(`⚠ 配置データの保存時スケール(1/${Math.round(data.scaleDenom)})が現在の面積モードのスケール` +
               `(1/${Math.round(scaleDenom)})と一致していません。配置位置がずれている可能性があります`, 6000);
      }
    }
    pushPmUndo();
    if (!placementMode && typeof window._pmToggle === 'function') {
      window._pmToggle();
    }
    steps      = data.steps;
    annCounter = typeof data.annCounter === 'number' ? data.annCounter : annCounter;
    selectedUuids.clear();
    cancelAnnotMode();
    updatePlacedList();
    updateTabUI();

    const machAnns    = steps.flat().filter(a => a.type === 'machinery');
    const missingIds  = [...new Set(
      machAnns.map(a => a.assetId).filter(id => !machineryData[id])
    )];
    if (missingIds.length) {
      const names = missingIds.map(id => {
        const meta = data.machineryMeta?.[id];
        return meta ? meta.name : id;
      }).join('、');
      tryAutoLoadMachinery().then(() => {
        const stillMissing = missingIds.filter(id => !machineryData[id]);
        if (stillMissing.length) {
          _toast(`⚠ 図形データ未読込: ${names} — CalayMachineryData.dat を確認してください`, 5000);
        }
      });
    }

    const total    = steps.reduce((s,arr) => s + arr.length, 0);
    const machCnt  = machAnns.length;
    const suffix   = machCnt ? `（図形${machCnt}件含む）` : '';
    _toast(`📂 読み込みました（計${total}件${suffix}）`, 2500);
    return true;
  }

  function pmLoadJSON() {
    const inp = document.createElement('input');
    inp.type   = 'file';
    inp.accept = '.arela';
    inp.onchange = () => {
      const file = inp.files[0];
      if (!file) return;
      // v0.0409: 1) 保存形式をArelaに一本化。表向きはArela以外読み込めない扱いとする
      if (!/\.arela$/i.test(file.name)) {
        _toast('⚠ .arela形式のファイルのみ読み込めます');
        return;
      }
      // v0.0408: Arelaファイルは AreCal・Arecalay 両方のデータを丸ごと置き換えるため、専用の警告を出す
      if (/\.arela$/i.test(file.name)) {
        if (typeof window.customConfirm === 'function' && typeof window.loadArela === 'function') {
          window.customConfirm(
            'Arelaファイルを読み込むと、現在作図中の内容(面積モード・配置モード 両方)は\n破棄され、読み込んだ内容に置き換わります。よろしいですか？',
            () => window.loadArela(file), null
          );
        } else {
          _toast('⚠ Arelaの読込はArecal本体の準備ができてから行ってください');
        }
        return;
      }
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          applyPmData(data);
        } catch(err) {
          _toast('⚠ ファイルの読込に失敗しました');
          console.error('[Arecalay] pmLoadJSON error:', err);
        }
      };
      reader.readAsText(file);
    };
    inp.click();
  }

  function _toast(msg,dur) { if(typeof toast==='function') toast(msg,dur||2200); }
  function _setStatus(msg) { if(typeof setStatus==='function') setStatus(msg); }
  function annName(type) {
    const suffix = (annCounter++).toString(16).toUpperCase().padStart(2,'0');
    if (type === 'text')     return `テキスト_${suffix}`;
    if (type === 'line')     return `線_${suffix}`;
    if (type === 'circle')   return `円_${suffix}`;
    if (type === 'machinery') {
      const a = selectedAssetId && machineryData[selectedAssetId];
      return `${a ? a.name : '図形'}_${suffix}`;
    }
    return `矢印_${suffix}`;
  }

  function uid() {
    return crypto.randomUUID?crypto.randomUUID()
      :Math.random().toString(36).slice(2)+Date.now().toString(36);
  }

  // v0.0414: セキュリティ監査で発見 — ユーザーが入力した文字列(テキスト注釈の内容等)を
  // innerHTMLへそのまま差し込むとHTMLタグとして解釈されてしまう(自己XSS/共有.arelaファイル経由の
  // XSSリスク)。表示前に必ずこの関数でエスケープする。
  function _escHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[c]));
  }

  if (document.readyState==='loading') {
    document.addEventListener('DOMContentLoaded',init);
  } else { setTimeout(init,80); }

})();