/* ═══ 技能圖錄 — 案例層：每個編號一則自製案例（請求→產出）＋家族展示櫃＋案例圖錄 ═══ */
window.CASES = {};
const C = (id,a,g)=>{ window.CASES[id]={a,g}; };
/* IMG */
C('IMG-01','提示：夜間博物館展廳，單件青瓷置玻璃櫃，上方窄角暖光，青金石藍牆，淺景深，3:2。','1536×1024 PNG，可直接當簡報封面底圖。');
C('IMG-02','把「高級感」改寫成：85mm 鏡頭、單一柔光箱左上方、表面微反射、背景深藍漸層。','可重複使用的提示模板，系列圖色調不再漂移。');
C('IMG-03','query="celadon crackle glaze macro"，count=5。','5 筆含 imageUrl／尺寸／來源的中繼資料，選定後自行 curl 下載。');
C('IMG-04','品牌「窯語」，博物館教育；方向：青瓷開片＋印章負形；產 4 版組合標誌。','4 張概念圖（見案例圖錄 logo），定稿另交向量重繪。');
C('IMG-05','角色：青瓷杯精靈，圓眼、金箔館員證、性格溫和好奇；正臉全身。','IP 概念圖（見案例圖錄 mascot），可延伸貼圖與 3D 重建。');
C('IMG-06','禮盒：深青金石藍硬盒＋開片紋帶＋金箔燙 ridge；含內襯與封套。','包裝效果圖（見案例圖錄 packaging），非刀模工程檔。');
C('IMG-07','活動「博物館之夜」，文案已定稿；參考圖決定主體左、文案右；3:4。','主視覺海報，文字由模型直出而非後製疊字。');
C('IMG-08','筆記「3 分鐘看懂開片」，標題字級要在縮圖仍可讀；3:4。','小紅書封面，對齊該賽道當下視覺習慣。');
C('IMG-09','公眾號長文配 4 圖：展廳／器物／修復／課堂，统一青金石色調。','4 張同色調配圖，逐頁確認後產出。');
C('IMG-10','原圖：展廳照片；目標：水彩暈染，濕邊＋顏料沉澱，留白紙底。','風格化圖；構圖保留、細節由模型重繪。');
C('IMG-11','參考爆款主圖：主體置中、上文下價；換成自己的青瓷杯與文案。','新構圖圖：借資訊層級，不借像素。');
C('IMG-12','器物：雙耳瓶；材質探索：青瓷／朱砂漆／金箔三版；開放外觀。','3 張產品概念圖，非 CAD 或工程規格。');
C('IMG-13','輸入：鉛筆線稿雙耳瓶；保留透視與比例，上青瓷釉與柔光。','草圖效果圖，結構不被改寫。');
C('IMG-14','商品：青瓷杯；環境：木茶席、側窗光、杯口熱氣；使用關係明確。','情境商品圖，比例與透視合理。');
C('IMG-15','原圖背景雜亂；換成深藍漸層、補左側柔光、不改杯身。','編修圖；非像素級精確遮罩。');
C('IMG-16','照片：館員半身照；產職業頭像，頭肩構圖、純色底。','頭像；3D 卡通版見案例圖錄 avatar。');
C('IMG-17','輸入：1930 年代刮痕褪色照；修復破損並標註推測。','修復前後對照見案例圖錄 old-before／old-after；展示需標「修復推測」。');
C('IMG-18','移除展櫃反光中的路人倒影與出口指示牌，補全背景。','移除後圖；需檢查背景補丁紋理。');
C('IMG-19','商品：青瓷杯；賣點：開片釉、手工拉坯；保留清單：釉色／耳形／圈足。','電商主圖，文字層級分明。');
C('IMG-20','分圖清單：主圖／白底／情境／細節／尺寸／包裝／使用，共 7 張。','一組 listing 套圖，逐張確認避免同質。');
C('IMG-21','同款三色：青瓷／月白／朱砂；光源與角度固定，只換釉色。','3 張 SKU 變體圖，彼此光學一致。');
C('IMG-22','原圖灰底；產真 255 白底，接觸陰影可選保留。','白底主圖；matte 展示櫃可即时驗證閾值。');
C('IMG-23','服裝：苧麻襯衫；模特參考：站姿正面；產上身示意。','上身圖；尺碼與垂墜非真實測量。');
C('IMG-24','網站 hero 21:9；主體左 2/3、右留文案區；底部金線。','橫幅圖（見案例圖錄 banner），固定比例非響應式碼。');
C('IMG-25','價格由我方提供：原價 380／特價 268／券 30；三層字級。','促銷海報，數字不編造。');
C('IMG-26','角色：青瓷杯精靈；短句：「收到」「讚」「疑問」「晚安」四款。','4 張靜態貼圖，逐項確認。');
C('IMG-27','標題「博物館之夜」；材質：金箔；比例 16:9；錯字自動重試。','材質字海報；posterType 展示櫃可切換八種材質。');
C('IMG-28','预设 3d-cartoon、half-body、gradient 底；4 張一致僅細節變。','4 張正臉直視鏡頭頭像。');
C('IMG-29','POST /v1/images {model:"agnes-image-2.5-flash", prompt:"…", n:4}。','4 張圖 URL，可寫進批量腳本。');
C('IMG-30','中文長提示：「雨後展廳，地面倒影，青瓷與金箔對比…」。','圖片；中文語意貼近本地文案。');
C('IMG-31','畫面含正確中文「窯語」二字，文字內容独立成段加引號。','文字渲染較穩的圖片。');
C('IMG-32','把混寫提示重排為：主體／場景／風格／文字內容四區。','結構化提示，Qwen 出圖穩定度提升。');
C('IMG-33','同一提示送 MiniMax 與 ImageGen 對照。','兩版圖，作為模型选型依據。');
C('IMG-34','參考圖 1 的杯＋參考圖 2 的展廳：「把第一張物件放進第二張場景」。','合成圖；保留清單外的元素不變。');
C('IMG-35','複雜版面要求：左圖右文、三欄規格表、透明背景 PNG。','指令遵循度高的定稿圖。');
C('IMG-36','中文提示：「國潮重彩，矿物顏料厚塗，金箔勾邊」。','本地審美風格圖。');
C('IMG-37','先文生圖出首幀，再同帳號文生视频 5 秒緩推。','圖＋動態版本，視覺一致。');
C('IMG-38','企業阿里云憑證；批量 200 張商品圖腳本。','200 個圖 URL。');
C('IMG-39','搜「青瓷 紋理 免版稅」，確認商用授權後下載。','素材檔＋授權狀態記錄。');
C('IMG-40','輸入商品圖；輸出透明 PNG；深淺兩底各檢查一次。','透明 PNG；matte 展示櫃為其原理示範。');
C('IMG-41','批量：長邊 1400、WebP q72、透明檔保留 PNG。','體積約 −78% 的上架圖組。');
C('IMG-42','掃描說明牌照片；語言包 zh_tra；輸出文字。','可編輯文字；傾斜需先校正。');
C('IMG-43','舊縮圖 400px 放大到 2400px 供印刷。','增強圖；放大細節屬推測需標註。');
C('IMG-44','輸入喜歡的參考圖；反推主體／風格／光線／鏡頭。','可複用提示模板。');
C('IMG-45','只換杯耳形状為環耳，其餘保留；分兩次小改。','局部編修圖，比一次大改穩定。');
C('IMG-46','不指定模型：「展廳夜間，單件青瓷，暖光」。','預設路徑圖片。');
C('IMG-47','活動主視覺走 3D 卡通：柔和次表面散射＋塑膠高光。','3D 動漫風海報。');
C('IMG-48','聯名飲品活動；塗鴉線條不規則、色塊鮮明、元素集中邊角。','年輕調性海報。');
C('IMG-49','1280×720；主體佔 45%、表情驚訝、文字 3 字後疊。','縮圖构图底圖。');
C('IMG-50','先抓同賽道爆款封面元素，归纳高转化規律再產方案。','封面方案＋圖。');
C('IMG-51','查 10w+ 同賽道封面規律；產公眾號頭圖方案。','頭圖方案＋圖。');
C('IMG-52','產 15 風格 SVG 圖標組＋55 風格 Logo 探索＋CIP 樣機。','SVG 圖標可直接嵌網頁。');
C('IMG-53','同一主視覺出 FB／IG／聯播網三比例，重新構圖非裁切。','多尺寸廣告素材。');
/* VID */
C('VID-01','mode=first_frame_to_video，首幀＝修復後照片；提示：緩推 dolly-in，5s，1080P。','5 秒 MP4，提交後不可取消。');
C('VID-02','把分鏡表轉成 HTML 時間軸 composition，5 幕 17.4s。','可版本控管的合成專案；storyboard 展示櫃即其結構。');
C('VID-03','job scaffold → check → render --cloud 1080p。','MP4＋專案 JSON，可從失敗恢復。');
C('VID-04','add crt-scanlines、film-grain、bar-chart-race 三個區塊。','可編輯源碼元件，直接改參數。');
C('VID-05','npx create-video；Composition id=Race，inputProps=館藏數據。','React 影片專案；chartRace 展示櫃即同型。');
C('VID-06','把動畫從 CSS transition 改 interpolate＋spring；資料與畫面分離。','不卡頓、可批量換資料的結構。');
C('VID-07','render --codec=h264 --crf=18 --concurrency=4。','交付 MP4。');
C('VID-08','npm run dev；scrub 時間軸調 inputProps。','即时預覽，不用每次重渲染。');
C('VID-09','字級時間戳→逐字高亮；字幕避開下方 15% 安全區。','卡拉 OK 字幕；captions 展示櫃可切換三種風格。');
C('VID-10','npx remotion elements use <title-pack-url>。','標題／圖表／字幕元件庫。');
C('VID-11','用 Sequence 編排入場、Series 串接五幕。','複雜動畫序列。');
C('VID-12','解析實拍 MP4 元資料後排入時間軸；音訊以幀對齊。','素材整合合成。');
C('VID-13','標記三個分支點；播放器讀取後觸發跳段。','互動影片。');
C('VID-14','相機沿澳門半島路線移動，縮放與旋轉同步插值。','地圖敘事動畫。');
C('VID-15','查 v4 render API 與 v3 差異。','正確 API 用法，避免過時寫法。');
C('VID-16','前端收 JSON→後端渲染佇列→回傳影片 URL。','自助產片服務。');
C('VID-17','讀 migration guide 升級；逐幀比對輸出差異。','團隊間版本一致的專案。');
C('VID-18','查企業方案席位；開結帳、邀成員。','合規授權設定。');
C('VID-19','輸入 repo URL；端到端產 9:16 剪紙 reel。','30 秒 MP4；papercut 展示櫃即其景深結構。');
C('VID-20','平行建 5 幕→合成→渲染→回收元件。','MP4＋可複用元件庫。');
C('VID-21','75–95 字、10 拍 spine、横額事實軌＋來源。','腳本＋事實表＋staging 表。');
C('VID-22','每個重音字標幀級事件；含 SFX 與 proof beat。','Camera／Cut 分鏡表。');
C('VID-23','產 5 個前三秒變體並評分；選四軌最全者。','鉤子方案＋frame-0 封面標題。');
C('VID-24','本地 Qwen3-TTS；產 voice.json＋句級時間。','旁白＋時間檔，畫面跟著調。');
C('VID-25','抽 6 個時間點 contact sheet；跑完整 checklist。','QA 報告＋交付摘要。');
C('VID-26','doctor→install.sh --standard→修相依錯誤。','可用工具鏈。');
C('VID-27','定題目／格式／受眾／留言關鍵字漏斗；發布後复盘。','策略 brief。');
C('VID-28','從零走腳本→素材→編排→留存→配音→發布。','流程引導＋成片。');
C('VID-29','60 秒 how-it-works；旁白與字幕同步。','解說 MP4。');
C('VID-30','统一向量圖示組＋3 個場景元件。','風格一致的影片素材。');
C('VID-31','每 2–3 秒加視覺變化；修開場與中段低谷。','完播率修改清單。');
C('VID-32','缺 BGM／音效／旁白／逐字稿一次补齐。','媒體素材包。');
C('VID-33','POST /v1/videos {model:"agnes-video-2.5", first_frame:…}。','MP4 URL。');
C('VID-34','提示：器物旋轉 360°，鏡頭環繞，光線由左掃右。','動作連貫 MP4。');
C('VID-35','查鏡頭運動詞彙表與種子參數影響。','提示規範，省額度。');
C('VID-36','把敘事拆單鏡頭＋自動補負面提示。','可送生成請求。');
C('VID-37','逐鏡頭提示共享角色與場景描述；首尾幀銜接。','連貫分鏡清单。');
C('VID-38','中文提示：「館員緩步走過展櫃，側跟鏡頭」。','人物動作穩定 MP4。');
C('VID-39','同 IMG-37 首幀轉 5 秒動態。','圖影一致 MP4。');
C('VID-40','雲端憑證＋批量生成請求。','MP4 URL 組。');
C('VID-41','頭像＋語音＋口型對齊；30 秒講解。','數字人 MP4。');
C('VID-42','長劇本拆 24 鏡頭結構化清单。','可批量生成的分鏡清单。');
C('VID-43','時間軸模型描述 12 個剪接點→雲端組裝。','成片。');
C('VID-44','建專案→續作→修改→交付廣告片。','媒體成品。');
C('VID-45','batch tasks：20 張商品圖美圖風格。','批量圖／片。');
C('VID-46','brief→分鏡→ComfyUI 生成→Remotion 合成→QA。','可重現產線＋成片。');
C('VID-47','API 格式還原成 workflow＋自動布局；往返一致性自檢。','可拖入 ComfyUI 顯示節點圖的 JSON。');
C('VID-48','自然語言→節點圖；對照已安裝模型與節點驗證。','可執行工作流。');
C('VID-49','權重 (celadon glaze:1.3)；負面針對灰霧與塑膠感。','穩定提示。');
C('VID-50','紅字節點→分辨模型缺失 vs 參數錯誤；VRAM 不足降解析度分批。','修復方案。');
C('VID-51','主題「開片釉是什麼」→stock＋VO＋字幕＋BGM。','可發布資訊短片。');
C('VID-52','上傳 24 張活動照；描述：溫暖回顾、每張 1.2s。','1080p MP4，30–60 秒回傳。');
C('VID-53','勘察真實操作路徑；四種幕＋narration.md＋時長預算。','分幕文稿，可直接交製作。');
C('VID-54','Playwright 錄操作幕＋asciinema 終端＋edge-tts＋ffmpeg 合成。','帶旁白與句級字幕的演示 MP4。');
C('VID-55','為杯蓋落桌、紙頁翻動同步擬音；鋪展廳環境聲。','成片＋可編輯聲音時間線。');
C('VID-56','重點句 ducking −6dB；動作詞對齊短音效；調尾奏。','混音成片。');
C('VID-57','開播 20:00；用 6 張實物圖做直式预告。','预告 MP4＋用材記錄。');
C('VID-58','從 90 分鐘回放切 3 個問答片段；依可核實原話標時間碼。','精華短片。');
C('VID-59','試音 90 秒樣片；帶時碼字幕→Audacity 標籤。','樣片＋標籤。');
C('VID-60','按台詞配環境聲與動作音效；只返修第 3 句。','混音章節。');
C('VID-61','按書序排序、測時長與取樣率、章間銜接檢查。','交付包＋章節質檢表。');
C('VID-62','骨架 [Intro][Verse][Chorus]；血肉：溫暖鋼琴＋弦樂、90 BPM。','原創 BGM。');
C('VID-63','指定音色＋語速 4.2 字/秒；批量 30 段旁白。','語音檔組。');
C('VID-64','TTS 旁白＋字級時間戳。','語音＋對齊檔。');
C('VID-65','旁白＋雕版紙地圖＋飛行相機＋半調剪影＋黃顏料＋馬克筆墨跡。','1080p 地圖故事 MP4，全程式繪製。');
C('VID-66','火柴人演示「登錄→校驗→輸出」流程。','極簡解說動畫。');
C('VID-67','定敘事弧→選鏡頭語言→切點服務情緒。','導演方案。');
C('VID-68','先定風格 bible 再批量生成；跨段角色與色調一致。','統籌方案。');
C('VID-69','鏡頭表：景別／運動／時長／銜接；運動動機來自敘事。','可直接轉提示的鏡頭表。');
C('VID-70','口播 120 字≈30 秒；每句對應一个畫面動作。','腳本＋時間預算。');
C('VID-71','產 3 個方向並列含各自取捨。','Brief 選項。');
C('VID-72','故事→手繪線條＋逐幀抖動。','手繪 MP4。');
C('VID-73','筆跡路徑動畫＋旁白同步；元素依講解順序出現。','白板 MP4。');
C('VID-74','Scene：開片紋理生成的幾何變換＋LaTeX 公式逐步展示。','數學動畫 MP4。');
C('VID-75','Mobject 生命週期與 updater 正確写法；CE 與原版 API 不混用。','不踩坑的 CE 程式。');
C('VID-76','OpenGL 即時互動預覽調參。','快速迭代動畫。');
C('VID-77','架構節點依敘事順序出現；當前高亮其餘降階。','圖解 MP4。');
C('VID-78','可調參數觀察釉料流動的因果關係。','原理動畫。');
C('VID-79','30° 等距產線：掃描→修復→壓縮→上架；圖層順序管遮擋。','等距 MP4。');
C('VID-80','表格逐列推進＋旁白節奏；排名交換平滑插值。','資料 MP4。');
C('VID-81','逐字元打字＋語法高亮＋游標＋執行結果插入。','教學 MP4。');
C('VID-82','年度數據卡：每卡一个數字、停留 1.8s、強節奏轉場、配色分章。','Wrapped 風回顧 MP4。');
C('VID-83','API 驅動生成請求。','MP4。');
C('VID-84','圖生视频接 IMG 類首幀。','MP4。');
C('VID-85','不指定模型：「展廳緩推 5 秒」。','預設 MP4。');
C('VID-86','風格詞：2D 停格紙藝；角色固定參考圖。','動畫 MP4。');
C('VID-87','關鍵幀＋緩動＋時間軸三基础，路由到 Remotion／Manim／GSAP。','動畫。');
C('VID-88','入場 240ms／強調 160ms／退場 200ms 三檔固定。','動效規範。');
C('VID-89','依語音停顿找切點；自動精華版仍人工核對。','剪輯成片。');
C('VID-90','精确到幀裁切＋變速；音訊音高 separately 處理。','剪輯 MP4。');
C('VID-91','腳本驅動剪映草稿：字幕＋貼紙＋轉場程式化加入。','草稿／成片。');
C('VID-92','區域修補＋逐幀追蹤動態標記；僅限有權處理素材。','處理後 MP4。');
C('VID-93','ffprobe 讀串流資訊；抽幀檢查音畫同步時間戳。','規格報告。');
C('VID-94','12fps、480px、調色板 256、循環 0。','輕量 GIF。');
C('VID-95','9:16／1:1／4:5／16:9 各重新確認主體位置与安全區。','多平台素材。');
C('VID-96','漫畫分格＋鏡頭運動；角色固定立繪維持一致。','漫劇 MP4。');
C('VID-97','每集一个鉤子與反轉；角色 bible 跨集一致。','短劇企劃。');
C('VID-98','小說→六階段→角色立繪＋場景＋道具＋分鏡圖片＋影片＋音訊提示詞。','可直接送 API 的 JSON 提示詞包。');
C('VID-99','統籌多支影片生成與後製。','成片組。');
C('VID-100','塗鴉線條抖動＋不規則填充短動畫。','塗鴉動畫。');
/* PPT */
C('PPT-01','建 12 頁學術 deck：封面／論點／數據／流程／結論。','.pptx；slides 展示櫃含五種真实版面。');
C('PPT-02','讀既有 deck 版面→替换第 4 頁圖表→擷取文字做分析。','修改後 .pptx。');
C('PPT-03','母片統一標題字級與色帶。','全局一致 deck。');
C('PPT-04','先定大綱再逐頁生成 20 頁長 deck。','結構完整、版面讲究的 deck。');
C('PPT-05','大綱 8 點→自動配圖→人工調版面與授權核對。','快速 deck。');
C('PPT-06','工具化批量替换 30 頁的數據標籤。','批量更新 deck。');
C('PPT-07','一句主題→內容＋版面同時生成→雙重核對與補來源。','可用 deck 初稿。');
C('PPT-08','結論先行＋數據頁圖表化＋建議三條。','報告 deck。');
C('PPT-09','專案進度匯報直接從工作區內容產出。','匯報 deck。');
C('PPT-10','先定留白與字級規範再建頁。','設計導向 deck。');
C('PPT-11','另一模板風格對照选型。','deck 變體。');
C('PPT-12','Mac WPS 開啟檢查字體替換與行距位移。','實機確認記錄。');
C('PPT-13','腳本批量更新 12 份 deck 的季度數字。','12 份更新 deck。');
C('PPT-14','比較意圖→選橫條；token 映射＋色盲校驗＋Mobile 降級方案。','圖表設計規格文件。');
C('PPT-15','deck 轉 HTML 加滾動動效嵌網站。','線上簡報。');
C('PPT-16','Latin=Arial；East Asian 不設定；每次插頁後重新清理。','Mac／Windows 都不掉字的 deck；fontCheck 展示櫃可即时判定。');
C('PPT-17','設計稿截圖→重建文字框與形狀→逐項核對字級位置。','可編輯投影片。');
C('PPT-18','Markdown 寫 talk＋Vue 互動元件＋程式碼逐步顯示。','HTML 簡報，可匯出 PDF／SPA。');
C('PPT-19','渲染已寫內容＋講者備註＋逐步顯示。','簡報輸出。');
C('PPT-20','Chart.js 互動圖表＋設計代幣讓整份色彩一致。','HTML 簡報。');
C('PPT-21','先取品牌規範建母片；Logo 安全區與最小尺寸遵守。','品牌 deck。');
C('PPT-22','時間緊先產可討論版本→字體與跨平台檢查。','快速 deck。');
C('PPT-23','講者備註＋提詞＋節奏標記。','講者包。');
C('PPT-24','40 分鐘內容刪到 15 分鐘：保留論證、刪例子。','時間適配 deck。');
C('PPT-25','按頁在愛給找圖→確認所選版本→嵌入可編輯 deck。','配圖 deck＋用材記錄。');
C('PPT-26','中文匯報：標點／行距／字級慣例＋正式風格。','中文 deck。');
C('PPT-27','團隊協作編輯→匯出 PPTX 檢查字體與版面位移。','雲端簡報。');
C('PPT-28','六段式：The Bet／Why Now／User+JTBD／Direction／Decisions／Asks。','決策者可拍板的提案。');
/* WEB */
C('WEB-01','定 4–6 個具名 hex＋字體配對＋一个 signature 元素；避開三種 AI 默认长相。','非模板化設計方向。');
C('WEB-02','單檔 HTML 手冊頁，無建置依賴。','可直接開啟的頁面。');
C('WEB-03','微互動＋陰影層級＋間距節奏一輪打磨。','高質感頁面。');
C('WEB-04','在既有 React 專案加元件＋bundle 與渲染優化。','框架元件。');
C('WEB-05','結構／樣式／行為三層實作→交付前設計 QA。','網頁。');
C('WEB-06','查「博物館教育網站」適用風格、色盤與字體配對。','設計決策依據。');
C('WEB-07','shadcn 元件＋Tailwind 代幣集中 config＋無障礙狀態。','元件庫。');
C('WEB-08','需求→設計系統→可執行 MVP 原型。','可跑原型。');
C('WEB-09','對已能跑頁面做批評→打磨一輪。','改善後介面。');
C('WEB-10','對照層級／對比／間距／狀態完整性清單審查。','審查清單。');
C('WEB-11','先流程與 IA 再視覺；穷举空／載入／錯誤／權限狀態。','UX 方案。');
C('WEB-12','container query＋clamp() 流體字＋mobile-first 斷點。','元件級響應式版面。');
C('WEB-13','ScrollTrigger 釘選標題＋交錯入場＋視差圖層＋進度條。','滾動動效；scrollStage 展示櫃可動手滾。');
C('WEB-14','Personality=Premium；簽名緩動＋quick/standard/slow 三檔。','可被工程消費的動效規範。');
C('WEB-15','React 嗅探裝 React Bits；按 Personality＋scene 調 props。','實作動效，不裸用預設。');
C('WEB-16','入場有先後；尊重 prefers-reduced-motion。','動畫設計。');
C('WEB-17','R3F 載入 GLB＋drag orbit＋wheel zoom；像素比上限 2。','3D 網頁；orbit3d 展示櫃為同型軟體渲染。');
C('WEB-18','BufferGeometry 頂點操作＋instancing 降 draw call。','幾何體。');
C('WEB-19','即時參數面板驅動場景。','可調 3D 展示。');
C('WEB-20','像素圖关闭抗鋸齒＋shader 或 canvas 特效。','像素動效。');
C('WEB-21','stroke-dasharray／dashoffset 路徑動畫＋trace-to-svg 轉向量。','可動畫 SVG。');
C('WEB-22','自然語言→單檔 HTML 3D 塔防原型＋參考圖角色。','可玩遊戲。');
C('WEB-23','節點樹＋GDScript＋shader＋Web 匯出嵌網頁。','Godot 專案。');
C('WEB-24','四視圖→visual hull 切片帶→檢查→crisp turntable。','可旋轉像素資產，供 Canvas／引擎。');
C('WEB-25','線稿→contour-to-mesh→multiview-fit-loop 達標→closed-surface UV→GLB。','1:1 來源鎖定重建資產。');
C('WEB-26','先 inspect 場景再 bpy；operator 前設模式與選取；bmesh 改完 flush。','精確場景修改。');
C('WEB-27','參數化 canonical program＋guarded transaction＋sidecar＋驗證。','可重現 GLB。');
C('WEB-28','文字→3D；拓撲需重拓才供動畫。','快速模型。');
C('WEB-29','App Router＋Server Components＋PPR／use cache 快取模型。','Next 應用。');
C('WEB-30','CLI 加元件＋自訂 registry＋CSS 變數主題。','元件庫。');
C('WEB-31','primitive→semantic→component 三層代幣＋元件規格。','改一處影響全局的設計系統。');
C('WEB-32','從 DOM computed styles／Figma Variables 擷取代幣→DESIGN.md。','設計系統契約。');
C('WEB-33','截圖比對＋閾值調整＋像素級證據解讀。','Design QA 報告。');
C('WEB-34','axe＋Playwright 自動化＋人工 heuristic；對比與 focus 必查。','a11y 報告。');
C('WEB-35','找出绕过元件庫的裸 HTML、一次性元件與任意 Tailwind 變體。','一致性報告。');
C('WEB-36','硬編碼色／px 魔術數字／非代幣陰影／重複模式收斂。','設計債清單。');
C('WEB-37','lint frontmatter＋section 完整性＋Do/Don’t＋代幣匯出就绪度。','機器可讀設計契約。');
C('WEB-38','立體書紙藝：卡紙厚度＋切邊白線＋鉸鏈摺起；任何主題。','紙藝網頁／影片。');
C('WEB-39','inline 互動解釋機制；standalone artifact 做可編輯交付。','Canvas 視覺。');
C('WEB-40','教學主題→可操作參數直接對應概念變量。','互動教學網頁。');
C('WEB-41','teachable figures＋架構心智圖說明系統。','圖解。');
C('WEB-42','依資料類型與比較意圖選圖＋色盲安全配色。','圖表。');
C('WEB-43','投影與座標系統確認＋圖資授權。','地圖網頁。');
C('WEB-44','先選圖類型（泳道／爆炸軸測／雷達／循環）再品牌化。','專業圖解。');
C('WEB-45','先量測 LCP／CLS／INP 再優化圖片、字體、JS。','效能改善。');
C('WEB-46','DevTools 量測主內容出現時間→定位瓶頸→驗證改善。','LCP 診斷報告。');
C('WEB-47','preview→promote→rollback＋CI workflow 設定。','上線網址。');
C('WEB-48','netlify.toml build/publish＋Deploy Preview＋branch deploy。','上線網址。');
C('WEB-49','Workers 邊緣執行＋Durable Objects 有狀態協調。','邊緣部署。');
C('WEB-50','.qoder.site descriptor＋後端能力＋Storage＋Secret＋Function。','託管網站。');
C('WEB-51','參考圖→本批多版可選介面方案；保留指定欄位與互動。','介面方案。');
C('WEB-52','截圖→可點擊互動 demo＋採用風格＋預覽連結。','互動原型。');
C('WEB-53','自然語言建看板→發布公網→下載源碼。','應用＋源碼。');
C('WEB-54','streaming chat＋tool calling＋結構化輸出＋MCP 整合。','AI 功能。');
C('WEB-55','scaffold durable agent＋multi-agent＋scheduled agent。','Agent 應用。');
C('WEB-56','step-based 執行＋pause/resume 人工審核＋crash-safe。','可恢復長流程。');
C('WEB-57','自訓 LoRA→Gradio demo→ZeroGPU 設定→發布 Space。','HF Space playground。');
C('WEB-58','Docker SDK＋模型載入＋buckets＋除錯。','托管 AI demo。');
C('WEB-59','Figma 本地同步→精确設計上下文＋既有專案→自動匯出資產。','1:1 實作碼。');
C('WEB-60','瀏覽器端 NLP／CV／音訊推論，不上傳資料。','客戶端 ML。');
/* DOC */
C('DOC-01','建合約 docx＋表格＋圖片＋追蹤修訂＋註解。','.docx。');
C('DOC-02','中文報告：首行縮排／標點／行距慣例。','中文 .docx。');
C('DOC-03','讀附件→清理→join→摘要→從模板建工作簿。','.xlsx；sheet 展示櫃可即时改儲存格看公式。');
C('DOC-04','公式與格式分別處理；大量資料先清理再分析。','.xlsx。');
C('DOC-05','HTML/CSS 起草→live 預覽→加註解／浮水印／書籤／表單。','.pdf；pdfPage 展示櫃可切換四種疊層。');
C('DOC-06','掃描件批量 OCR＋版面還原＋表格結構核對。','可編輯文件。');
C('DOC-07','pdf→word 編輯／→html 預覽／→圖片／→翻譯核對專名。','轉換檔。');
C('DOC-08','get_excel_range 讀 OneDrive 表→sort_excel_range。','雲端表格操作。');
C('DOC-09','協作表＋公式語法與 Excel 差異確認。','雲端表格。');
C('DOC-10','只擷取 xlsx 第 3 工作表成新檔；來源永不修改。','新檔案。');
C('DOC-11','一次 pass：讀 guide＋填 design＋markdown 標記→create→show_mindmap。','.xmind；mindmap 展示櫃為同型結構。');
C('DOC-12','架構證據模型→衍生 .drawio 可編輯交付。','.drawio。');
C('DOC-13','C4 四層＋Graphviz 依賴圖＋architecture-health 偵測過期 artifact。','架構模型＋報告。');
C('DOC-14','源碼／schema→互動圖解→HTML／graph JSON／SVG 三交付。','可稽核圖解。');
C('DOC-15','create-page 依頁面類型結構化＋database row 程式化寫入。','Notion 頁面／wiki。');
C('DOC-16','協作文件＋匯出格式位移確認。','雲端文件。');
C('DOC-17','kdocs 連結→讀取→寫週報→分享；接龍轉表格。','雲端文档。');
C('DOC-18','Team→Space→Entry 樹；修改前讀現況、最小範圍修改。','知識庫條目。');
C('DOC-19','add_source→get_source→retrieve 語意檢索。','檢索結果。');
C('DOC-20','wiki_plan.yaml 定大綱／模板／canonical facts→knowledge-edit。','Repo Wiki 與知識卡。');
C('DOC-21','adoc 塊讀寫＋評論＋附件＋權限＋Markdown 匯出。','釘釘文档。');
C('DOC-22','建表＋SQL SELECT/JOIN＋批量匯入 CSV＋儀表板＋同步狀態查詢。','多維表。');
C('DOC-23','發帖＋定時回答＋AI 聲明標註＋置頂精華＋標籤。','星球內容。');
C('DOC-24','qoder://reference 解析→Projects／Issues／Discussions 操作。','協作操作。');
C('DOC-25','reschedule-tasks 改期與時長；评论 notifyUsers 指定通知。','任務。');
C('DOC-26','Block Kit 結構化卡片＋thread 語意＋create/test slack app。','Slack 訊息／App。');
C('DOC-27','列資料夾→讀 Office 檔；刪除不可逆需確認。','雲端檔案。');
C('DOC-28','read 逐字稿＋AI 摘要→digest 週報→export Notion／Slack。','會議產出。');
C('DOC-29','錄製搜尋→播放地址→紀要／待辦／轉寫讀取＋權限申請。','紀要。');
C('DOC-30','本機 PDF／DOCX／XLSX／HTML→乾淨 markdown 存檔。','Markdown。');
C('DOC-31','init 六階段 34 檔→write→continuity 更新時間線與伏筆→review。','小說專案。');
C('DOC-32','通用故事撰寫＋固定文風樣本。','小說文字。');
/* SUP */
C('SUP-01','search「展廳 環境音」→detail 看規格報價→明確要求後 audio-download。','素材檔＋額度消耗記錄；連結限時有效。');
C('SUP-02','「給我三段雨聲」→候選比較→「按第 2 首再找幾首」。','素材候選＋相似結果。');
C('SUP-03','整理检索词→生成官方檢索頁→任務管理在右側內建瀏覽器開啟。','檢索頁，不出現在對話連結。');
C('SUP-04','map 看站点結構→crawl /docs→agent 抽 pricing 結構化 JSON。','Markdown／JSON。');
C('SUP-05','查詢＋回覆附 Sources；WebFetch 對需登入私有 URL 會失敗。','搜尋結果。');
C('SUP-06','fetch 多 URL 並行＋web-automation 填表與登入 session。','擷取內容／任務結果。');
C('SUP-07','中文查詢提交→輪詢等待結果。','AI 聯網搜尋答案。');
C('SUP-08','resolve-library-id→query-docs，再寫任何使用該 library 的碼。','当前官方文件與範例。');
C('SUP-09','arXiv ID→markdown 全文＋papers API 結構化 metadata。','論文摘要＋連結模型／Space。');
C('SUP-10','多來源交叉驗證＋證據等級＋查不到標待核实。','研究報告／市場分析。');
C('SUP-11','已登入 Chrome→語意 accessibility＋Playwright locator→截圖確認。','瀏覽器操作。');
C('SUP-12','Node REPL 明確選 Worker／Controller→右側預覽與操作。','預覽。');
C('SUP-13','錄屏＋網路攔截＋session 管理＋多瀏覽器。','自動化／截圖／視頻。');
C('SUP-14','無 connector／API／CLI 時操作 Mac app UI＋截圖確認。','桌面操作。');
C('SUP-15','event_stream_start 捕捉示範→stop→從事件流生成 Skill。','可複用 Skill。');
C('SUP-16','brainstorming 先於創造；systematic-debugging 先於修 bug；verification 先於宣稱完成。','流程與計畫。');
C('SUP-17','description 寫明触发與排除場景→benchmark→tuning 觸發率。','Skill。');
C('SUP-18','打包 Skills＋commands＋agents＋hooks＋MCP servers＋互動 App view。','Plugin。');
C('SUP-19','搜官方與市場＋本機 .zip／.skill 路由到安裝器。','安裝／推薦。');
C('SUP-20','先判 Managed／Forward→Agent／Session／Outcome 或 Template／Schedule。','雲端執行結果。');
C('SUP-21','建 Waker 與 Waker 團隊，human–AI teamwork 分組協作。','數位員工。');
C('SUP-22','爆款雷達检索→寫完整文章→違禁詞掃描→帳號四維診斷。','文章／診斷。');
C('SUP-23','dailytop 看起量方向＋lowtop 找低粉可複製樣本＋similar-account 對標。','爆款資料。');
C('SUP-24','复盘爆款結構／開頭／干货密度→寫可發布筆記＋六維標題評分。','筆記文案。');
C('SUP-25','日榜／七日飆升榜＋multi-copywrite-alchemy 蒸餾作者文風。','榜單／文案。');
C('SUP-26','關鍵词先命中題材詞庫才發請求；無數據先告知等待確認。','HTML 日報。');
C('SUP-27','五要素诊断缺哪環→選結構骨架→小紅書與抖音分別寫兩版。','重組後文案。');
C('SUP-28','只改命中模板腔的句子；事實／數字／引語不變；腳本改寫前後自檢。','去 AI 味稿件。');
C('SUP-29','一稿適配八平台字數／標題／語氣／排版／SEO＋各規格封面。','多平台稿件。');
C('SUP-30','youtube-digest 取逐字稿（中文軌優先）＋跨平台 Top N 趨勢。','逐字稿／趨勢。');
C('SUP-31','brief 錨點→board 產 design-tokens→flow→check／qa／test→retro 闭环。','設計交付鏈。');
C('SUP-32','角色／任務／約束／輸出格式分區＋few-shot 範例。','提示詞。');
C('SUP-33','user／feedback／project／reference 分類儲存；引用前驗證現況。','記憶條目。');
C('SUP-34','完整讀完再行動；先找替代路徑與 add-connector 再放棄。','解阻方案。');
C('SUP-35','清晰單產品用對應子 skill；模糊找人走 aisearch、手機號反查走 contact。','協作操作。');
C('SUP-36','確認收件人與內容後以使用者身份代發。','已發送訊息。');
C('SUP-37','cron 表達式＋時區＋失敗重試與通知一併設計。','排程任務。');
C('SUP-38','外部平台 API＋對應金鑰＋先查文件確認能力範圍。','服務產出。');

/* ── 家族展示櫃：沒有自带 demo 的編號，继承同家族的可操作示範 ── */
window.DEMO_FAMILY = {};
const F = (demo, ids)=>ids.forEach(i=>{ window.DEMO_FAMILY[i]=demo; });
F('restyle',['IMG-02','IMG-10','IMG-16','IMG-17','IMG-28','IMG-29','IMG-30','IMG-31','IMG-32','IMG-33','IMG-34','IMG-35','IMG-36','IMG-37','IMG-38','IMG-43','IMG-44','IMG-46']);
F('matte',['IMG-06','IMG-12','IMG-13','IMG-14','IMG-15','IMG-18','IMG-19','IMG-20','IMG-21','IMG-22','IMG-23','IMG-40','IMG-41','IMG-45']);
F('posterType',['IMG-09','IMG-04','IMG-05','IMG-07','IMG-08','IMG-11','IMG-24','IMG-25','IMG-26','IMG-47','IMG-48','IMG-49','IMG-50','IMG-51','IMG-52','IMG-53']);
F('assetSearch',['IMG-03','IMG-39']);
F('pdfPage',['IMG-42']);
F('storyboard',['VID-02','VID-03','VID-08','VID-13','VID-14','VID-22','VID-25','VID-28','VID-29','VID-30','VID-31','VID-33','VID-34','VID-35','VID-36','VID-37','VID-38','VID-39','VID-40','VID-42','VID-43','VID-44','VID-45','VID-51','VID-52','VID-54','VID-57','VID-58','VID-65','VID-66','VID-67','VID-68','VID-69','VID-70','VID-71','VID-73','VID-83','VID-84','VID-85','VID-86','VID-89','VID-90','VID-91','VID-92','VID-95','VID-96','VID-97','VID-99']);
F('transitions',['VID-04','VID-87','VID-88','VID-94']);
F('chartRace',['VID-15','VID-05','VID-06','VID-07','VID-10','VID-11','VID-12','VID-16','VID-17','VID-74','VID-75','VID-76','VID-78','VID-80','VID-81','VID-82']);
F('captions',['VID-09','VID-21','VID-23','VID-24','VID-41','VID-55','VID-56','VID-59','VID-60','VID-61','VID-62','VID-63','VID-64']);
F('papercut',['VID-27','VID-19','VID-20','VID-72','VID-79','VID-100']);
F('pipeline',['VID-18','VID-26','VID-46','VID-47','VID-48','VID-49','VID-50','VID-77','VID-93','VID-98']);
F('slides',['PPT-01','PPT-02','PPT-03','PPT-04','PPT-05','PPT-06','PPT-07','PPT-08','PPT-09','PPT-10','PPT-11','PPT-13','PPT-15','PPT-17','PPT-18','PPT-19','PPT-21','PPT-22','PPT-23','PPT-24','PPT-25','PPT-26','PPT-27','PPT-28']);
F('fontCheck',['PPT-12','PPT-16']);
F('chartRace',['PPT-14','PPT-20']);
F('scrollStage',['WEB-11','WEB-29','WEB-59','WEB-01','WEB-02','WEB-03','WEB-04','WEB-05','WEB-07','WEB-08','WEB-09','WEB-10','WEB-12','WEB-13','WEB-16','WEB-30','WEB-33','WEB-34','WEB-35','WEB-36','WEB-37','WEB-45','WEB-46','WEB-51','WEB-52']);
F('posterType',['WEB-06','WEB-31','WEB-32']);
F('transitions',['WEB-14','WEB-15','WEB-20']);
F('orbit3d',['WEB-17','WEB-18','WEB-19','WEB-22','WEB-23','WEB-24','WEB-25','WEB-26','WEB-27','WEB-28']);
F('mindmap',['WEB-21','WEB-41','WEB-44']);
F('chartRace',['WEB-42']);
F('papercut',['WEB-38']);
F('lab',['WEB-39','WEB-40']);
F('storyboard',['WEB-43']);
F('pipeline',['WEB-47','WEB-48','WEB-49','WEB-50','WEB-53','WEB-54','WEB-55','WEB-56','WEB-57','WEB-58','WEB-60']);
F('pdfPage',['DOC-01','DOC-02','DOC-05','DOC-06','DOC-07','DOC-10','DOC-16','DOC-17','DOC-21','DOC-30','DOC-31','DOC-32']);
F('sheet',['DOC-03','DOC-04','DOC-08','DOC-09','DOC-22','DOC-25']);
F('mindmap',['DOC-11','DOC-12','DOC-13','DOC-14','DOC-15','DOC-18','DOC-19','DOC-20']);
F('captions',['DOC-28','DOC-29']);
F('pipeline',['DOC-23','DOC-24','DOC-26','DOC-27']);
F('assetSearch',['SUP-01','SUP-02','SUP-03','SUP-04','SUP-05','SUP-06','SUP-07','SUP-09','SUP-10','SUP-22','SUP-23','SUP-24','SUP-25','SUP-26','SUP-29','SUP-30']);
F('pipeline',['SUP-08','SUP-11','SUP-12','SUP-13','SUP-14','SUP-15','SUP-16','SUP-17','SUP-18','SUP-19','SUP-20','SUP-21','SUP-32','SUP-33','SUP-34','SUP-35','SUP-36','SUP-37','SUP-38']);
F('captions',['SUP-27','SUP-28']);
F('mindmap',['SUP-31']);

/* ── 案例圖錄：帶生成圖或即時展示櫃的完整案例 ── */
window.GALLERY = [
{id:'G-01',d:'IMG',t:'品牌標誌四版發散',img:'assets/img/logo.jpg',ids:['IMG-04','IMG-52'],
 brief:'博物館教育品牌「窯語」：青瓷開片、印章負形、金箔屋脊、洋紅筆觸四個方向並列，供決策者選方向而非選像素。',
 note:'概念圖交付；定稿向量與商標註冊性另案處理。'},
{id:'G-02',d:'IMG',t:'IP 吉祥物與貼圖延伸',img:'assets/img/mascot.jpg',ids:['IMG-05','IMG-26'],
 brief:'青瓷杯精靈：圓眼、金箔館員證、正臉全身。同一參考圖延伸「收到／讚／疑問／晚安」四款貼圖，角色不漂移。',
 note:'固定參考圖是跨張一致性的唯一可靠手段。'},
{id:'G-03',d:'IMG',t:'文創禮盒包裝效果圖',img:'assets/img/packaging.jpg',ids:['IMG-06','IMG-19'],
 brief:'深青金石藍硬盒＋開片紋帶＋金箔燙 ridge；開蓋露出內襯與器物，旁置封套與圓封條。',
 note:'效果圖非刀模檔；結構尺寸需核對真實商品。'},
{id:'G-04',d:'IMG',t:'老照片修復前後對照',pair:['assets/img/old-before.jpg','assets/img/old-after.jpg'],ids:['IMG-17','IMG-43'],
 brief:'1930 年代刮痕、折痕、缺角、銀鏡化邊緣的 sepia 照片，修復後補全缺角、恢復釉面與木紋細節。',
 note:'補全細節屬推測；公開展示必須標註「修復推測」。'},
{id:'G-05',d:'IMG',t:'商品去背・白底・背景替換',demo:'matte',ids:['IMG-40','IMG-22','IMG-19'],
 brief:'同一張青瓷杯照片，跑真實边缘 flood-fill：容差 28 保留釉面高光與接觸陰影；拉高容差可觀察高光被誤刪。',
 note:'可匯出目前合成結果 PNG；五種背景即时切換。'},
{id:'G-06',d:'IMG',t:'材質字海報八種',demo:'posterType',ids:['IMG-27','IMG-07','IMG-24'],
 brief:'標題「博物館之夜」直出霓虹／冰雕／木刻／水墨／玻璃／花卉／金箔／毛筆金八種材質，四種比例可換。',
 note:'文字融入材質而非後製疊字；可匯出 SVG。'},
{id:'G-07',d:'IMG',t:'風格轉換與提示反推',demo:'restyle',ids:['IMG-10','IMG-44','IMG-02'],
 brief:'同一張展廳照片對照七種色調方向；拖曳中缝比較，右側同步給出可複製的反推提示詞。',
 note:'CSS 濾鏡為方向示意；實際轉換由模型整圖重繪。'},
{id:'G-08',d:'IMG',t:'21:9 網站橫幅與文案安全區',img:'assets/img/banner.jpg',ids:['IMG-24','IMG-53'],
 brief:'主體佔左 2/3、右 1/3 留給標題文案；底部金線收邊。同一主視覺另出社群比例時重新構圖而非裁切。',
 note:'固定比例生成；響應式實作另接 WEB 類。'},
{id:'G-09',d:'IMG',t:'講者頭像（3D 卡通）',img:'assets/img/avatar.jpg',ids:['IMG-16','IMG-28'],
 brief:'博物館教育者半身頭像：正臉、頭不歪、直視鏡頭；gradient 底、lapel 青瓷徽章維持品牌識別。',
 note:'四張一致僅細節變；不作證件照用途。'},
{id:'G-10',d:'VID',t:'系統演示片：五幕時間軸',demo:'storyboard',ids:['VID-53','VID-54','VID-22'],
 brief:'片頭展場→真實操作→修復對照→終端回放→片尾識別；每幕標景別與鏡頭運動，旁白與時間碼同步。',
 note:'播放頭可拖曳；真實操作幕以 Playwright 錄屏而非 AI 生成。'},
{id:'G-11',d:'VID',t:'剪紙 reel 的多層景深',demo:'papercut',ids:['VID-19','VID-20','WEB-38'],
 brief:'六層卡紙剪影＋切邊白線＋向下投影；游標移動產生視差。同一場景描述可渲染 MP4 或留在網頁。',
 note:'層數／視差／光源可調；紙的兩個關鍵線索是切邊與投影。'},
{id:'G-12',d:'VID',t:'字幕節奏與安全區',demo:'captions',ids:['VID-09','VID-24','VID-63'],
 brief:'逐字高亮／彈跳入場／打字機三種風格；語速可調，下方 15% 平台 UI 安全區以虛線標示。',
 note:'字級時間戳決定對齊；字幕放進安全區等於沒放。'},
{id:'G-13',d:'VID',t:'館藏數據排名動畫',demo:'chartRace',ids:['VID-80','VID-82','PPT-14'],
 brief:'八類藏品六年數位化進度 bar chart race；八色相＋四種图案＋直接標籤，灰階仍可辨識。',
 note:'排序交換以緩動插值；可播放／重播／調速／scrub。'},
{id:'G-14',d:'VID',t:'六種轉場的敘事語意',demo:'transitions',ids:['VID-04','VID-88','VID-11'],
 brief:'溶解＝時間流逝、推移＝空間移動、擦除＝對照、故障＝中斷；時長 200–2400ms 可調感受節奏。',
 note:'轉場選錯會誤導敘事，不是裝飾問題。'},
{id:'G-15',d:'PPT',t:'學術簡報五種版面',demo:'slides',ids:['PPT-01','PPT-08','PPT-24'],
 brief:'封面／論點並列／數據對照／流程時間線／結論行動，依 960×540 座標渲染再縮放，任何尺寸不跑版。',
 note:'可全螢幕、換三種主題、鍵盤左右翻頁。'},
{id:'G-16',d:'PPT',t:'跨平台字體安全判定',demo:'fontCheck',ids:['PPT-16','PPT-12'],
 brief:'輸入 Microsoft JhengHei 判「禁止指定」、Arial 判「跨平台安全」；給出四環境可用性與建議設定。',
 note:'Latin=Arial、East Asian 不設定；每次插頁後重清理。'},
{id:'G-17',d:'WEB',t:'3D 藏品：拖曳旋轉・滾輪縮放',demo:'orbit3d',ids:['WEB-17','WEB-25','WEB-27'],
 brief:'旋轉成形青瓷器：1012 面、畫家演算法、法線漫反射＋邊緣光；五種材質與線框模式、光源角度可調。',
 note:'拖曳期間不降解析度；像素比上限 2，單一 rAF 迴圈阻尼驅動。'},
{id:'G-18',d:'WEB',t:'滾動編排：釘選・交錯・視差',demo:'scrollStage',ids:['WEB-13','WEB-16','WEB-01'],
 brief:'框內滾動：釘選標題、五張卡片交錯入場、背景 0.3× 視差、頂部進度條。',
 note:'尊重 prefers-reduced-motion；可重播入場。'},
{id:'G-19',d:'WEB',t:'生成式光柵：可 steering 的場景',demo:'lab',ids:['WEB-40','VID-02','VID-05'],
 brief:'1500 粒子渦流場；12 組控制項即時生效，六組顏料盤，匯出目前狀態 SVG／2× PNG。',
 note:'同一參數交 HyperFrames／Remotion 可渲染 MP4——差别只在輸出端。'},
{id:'G-20',d:'DOC',t:'心智圖：展開・收合・三布局',demo:'mindmap',ids:['DOC-11','WEB-44'],
 brief:'以本手冊六領域為資料：右向樹／雙向樹／徑向切換，點節點或 ± 圓點展開收合。',
 note:'徑向適合六分支以內；超過改雙向樹避免標籤重疊。'},
{id:'G-21',d:'DOC',t:'表格公式與即時圖表',demo:'sheet',ids:['DOC-03','DOC-08','PPT-14'],
 brief:'改任一儲存格，合計／SUM／AVERAGE／MAX 與長條圖同步重算；可新增列與隨機數據。',
 note:'資料層做一次，圖表層與簡報層各取所需。'},
{id:'G-22',d:'DOC',t:'PDF 版面・註解・浮水印・書籤',demo:'pdfPage',ids:['DOC-05','DOC-07','DOC-10'],
 brief:'三頁 A4 規範文件；註解錨點、斜向浮水印、書籤面板、表格擷取標記四種疊層可切換。',
 note:'翻頁後註解仍對得到原座標。'},
{id:'G-23',d:'SUP',t:'素材檢索與額度流程（示意）',demo:'assetSearch',ids:['SUP-01','SUP-02','SUP-03'],
 brief:'搜尋→比較候選→看規格與授權→明確要求才取連結；額度消耗與剩餘分开顯示。',
 note:'示意資料非真實 API 回傳；真實計費以 SUP-01 回傳為準。'},
{id:'G-24',d:'SUP',t:'產線流程與執行順序',demo:'pipeline',ids:['SUP-15','VID-47','DOC-13'],
 brief:'六段產線：需求→清理→生成→合成→品管→交付；當前節點高亮、連線行進光點、完成狀態標記。',
 note:'順序 carrying 資訊：哪個必须先完成、哪個可平行。'}
];