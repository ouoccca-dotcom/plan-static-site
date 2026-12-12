# plan-intro-site 驗證紀錄

## 實作環境

- Node.js：v24.22.3（此執行環境提供的 Node）。
- npm：12.2.3；從官方 registry 下載至被忽略的 .tools/npm，已比對 SHA-512 integrity。
- Playwright：1.66.0，僅為開發依賴，package-lock.json 鎖定版本。
- Python：3.14.7；此執行環境的 python 捷徑無法啟動，測試時以 PYTHON_EXECUTABLE 指向已存在的 Python 安裝。
- Chromium Headless Shell：160.0.8195.19（Playwright v1259），已安裝至被忽略的 .tools/browsers。
- Spectra preflight：clean。初期 Git 歷史檢查為 unknown；發布前已建立此靜態專案獨立的 Git repository，詳見 4.1，未改動原 Django repository。

## 1.1 測試骨架

- 已建立 package.json、package-lock.json、playwright.config.js 與空白 deploy/index.html。
- 測試設定可載入；實際啟動 Python 靜態伺服器，首頁回應 HTTP 200，檢查後停止該次伺服器。
- 已透過本機 npm 執行 npm test -- --list，Playwright 正常啟動並回報目前尚無測試檔案；這是測試建立前的狀態，不是行為失敗證據。
- 公開頁面尚無互動實作。

## TDD 紀錄

### 預期失敗（實作前）

- 完整的 16 個測試已在空白骨架觀察到缺少連結、卡片、按鈕、FAQ 與公開資產等預期失敗。首次自動 webServer 清理未正常退出，不能將那次程序視為已完整結束。
- 修正測試伺服器清理後，正式執行 npm test -- --grep 'orders-filter-each-status.*(pending|making)|orders-restore-all' --reporter=line --trace=off，程序正常結束，exit code 1，結果為 3 failed。
- orders-filter-each-status [pending]：找不到待製作按鈕。
- orders-filter-each-status [making]：找不到製作中按鈕。
- orders-restore-all：找不到待製作按鈕，尚不能開始切換與恢復。
- 三個情境均成功載入 HTTP 200 的空白頁；不是缺套件、語法錯誤或伺服器無法連線。原始輸出保留於本機 .tools/evidence/red.txt。
- 初始資料、頁內導覽、FAQ、鍵盤、響應式、無 JavaScript 退化及上傳目錄的測試均在功能實作前已建立。

### 測試伺服器清理問題

- 已檢視 Playwright 1.66 的 Windows 清理實作：taskkill /pid <pid> /T /F；在此隔離環境對自己建立的 Python 子程序實測，taskkill 回傳 status 1（權限／登入資訊錯誤）。Node 直接 child.kill() 成功終止同一個自有子程序。
- 原因是測試整合選用的程序樹清理方式不適用此環境。改以官方 globalSetup 介面在 tests/setup-server.js 直接擁有 Python 子程序，啟動前拒絕已占用的連接埠，驗證回應確為 deploy/index.html，結束時只停止自己的程序。
- 不修改 node_modules，不停用測試、不放寬斷言，也不重用不明伺服器。修正後的上述三個預期失敗測試正常退出，證實清理問題已排除。
- 固定文案與單一表面視覺值採內容審閱；Read the introduction 的測試排除理由記錄於 tasks.md。公開網址驗收仍保留給使用者，尚未執行。

### 實作後通過

- 正式執行 npm test（本環境透過 .tools/npm/package/bin/npm-cli.js 呼叫），結果 16 passed、exit code 0，測試及自有伺服器均正常結束。最新完整輸出在 .tools/evidence/green.txt，HTML 報告在 playwright-report/index.html。
- 375px、1280px 寬度的篩選、FAQ 及全頁水平溢出檢查通過；無 JavaScript 模式仍可閱讀全部卡片並操作原生 FAQ。
- 頁面資產與互動的本機檢查沒有 404、未處理 JavaScript 錯誤或外部請求。
- 測試覆蓋包含全部五個篩選結果、恢復全部、重新載入重設、無效狀態不改變現有結果、多題 FAQ、Enter／Space、Tab 到達，以及公開目錄檔案白名單。
- 實作內容審閱確認品牌、主標、功能、使用步驟與虛構資料符合規格。代理另查看桌面及手機截圖，發現並修正手機裝飾標籤遮住紙卡註記的問題；修正後重跑完整 16 個測試仍全部通過。截圖是代理審閱，不代替使用者任務 3.3。

## 規格情境與證據

| 規格情境 | 測試或審閱證據 | 執行狀態 |
| --- | --- | --- |
| Read the introduction | 固定內容採代理內容審閱；使用者已回覆可繼續，排除理由見 tasks.md | 內容已審閱；使用者確認本機頁面可繼續，未另提供驗收截圖 |
| Navigate to the order demonstration | intro-content-and-anchor | 通過 |
| Inspect the initial sample data | orders-initial-and-reload、no-javascript-keeps-content-and-native-faq | 通過 |
| Switch between status filters / Fixed filtering outcomes | orders-filter-each-status 的四種狀態，以及 orders-restore-all 的全部結果 | 通過，使用規格中的 DEMO-001 至 DEMO-004 對應值 |
| Restore all orders after filtering | orders-restore-all | 通過，亦確認原始內容與順序不變 |
| Toggle an answer with a pointer | faq-pointer-and-independent、無 JavaScript 模式 | 通過 |
| Keep multiple answers expanded | faq-pointer-and-independent | 通過 |
| Filter using the keyboard | keyboard-filter-and-faq 的 Enter 與 Space 情境 | 通過 |
| Toggle a FAQ using the keyboard | keyboard-filter-and-faq 的 Enter 與 Space 情境 | 通過 |
| Use the complete page on mobile and desktop | responsive-content-and-controls 的 375px 與 1280px；代理畫面檢視與使用者本機驗收回覆 | 自動檢查通過；使用者確認可繼續，未另提供驗收截圖 |
| Open the public deployment | tests/public.spec.js；使用獨立公開測試設定，不啟動本機伺服器；使用者回覆「無痕和手機都正常」 | 指定的 Pages 網址測試 1 項通過；使用者自己的無痕視窗／真實手機驗收已確認，見 4.2 |
| Inspect the upload directory | upload-directory-contains-only-public-assets 及公開資產內容審閱 | 自動檢查通過；內容審閱見 3.2 |

## 待發布後才執行的測試

tests/public.spec.js 對應公開網址情境，使用 npm run test:public 與 PUBLIC_SITE_URL 執行。未提供網址會明確回報設定錯誤，不跳過測試、不偽造公開通過結果。它不列入本機 npm test 的 16 個案例。Workers 與指定 Pages 網址各已執行 1 項通過，結果見 4.2；使用者亦已回覆自己的無痕視窗／真實手機操作正常。

## 3.2 公開資產與操作說明審閱

- deploy/ 檔案清單：index.html、styles.css、script.js，無子目錄；白名單測試已通過。
- 已審閱完整公開內容，只有虛構資料；沒有環境檔、帳密、真實客戶、Python、資料庫、Git 或代理工具檔案。
- 資產採 ./styles.css、./script.js 相對路徑；頁內導覽皆為錨點，沒有 localhost 產品連結、外部 API、遠端字體或 CDN。
- script.js 僅操作 DOM 的 hidden、aria-pressed 與結果筆數，沒有網路請求、cookie 或儲存空間使用。
- README.md 已說明預覽、一般測試、本次環境、無 JavaScript 行為、上傳範圍，以及待使用者驗收與發布的步驟。
- 已對 deploy/script.js、測試伺服器、公開測試與公開設定執行 node --check，皆通過。
- Spectra coverage：12 個情境／範例有測試標記，1 個固定內容情境有排除理由，missing 0。逐一審閱標記與 THEN 斷言，篩選範例含全部及四個狀態。公開情境只有測試原始碼覆蓋，仍未執行。
- 此階段的內容審閱另於 4.1 接續程式品質與安全查核；正式全案 verify 留到發布、反思與最終版本記錄完成後。

## 3.3 使用者本機驗收回覆

- 使用者在本機驗收說明後回覆「可以了，繼續」，現有任務 3.3 已勾選；此處補齊先前未同步的紀錄。
- 這是使用者確認可繼續的對話證據，未另提供逐項操作紀錄或新的驗收截圖。代理不補造使用者截圖，也不把本機回覆當成公開網址或真實手機驗收。
- 代理的桌面、手機截圖與本機自動測試另列於前述實作證據。

## 4.1 發布前規格、程式品質與安全查核

### 流程與比較範圍

- 使用者同意將「發布前查核」與「全案最後驗收」分開，避免尚未發布的任務反過來阻擋發布。已更新 design.md 與未完成的 4.1 描述，保留已完成任務的描述與依賴。
- 使用者同意建立空白 Git 起始版本 c0c29d6abfe6bc41f155664f60e1cb0172231f44（Initialize static-site repository）。它是在實作後建立的初版比較基準，不是實作前已存在的歷史證據；未提交任何網站檔案，最終繳交版本仍待 4.4。
- spectra scope 使用上述明確 base，結果為 resolved、scope_source=approximated_base，快照 9e9348c7e9d8ed335697b004f5dd5f07d00b58e0。完成審閱後、寫入本紀錄前以 --check-snapshot 確認 status=current。
- 保留 CLI 的 approximated_attribution 限制：此比較不能證明每個差異的歷史作者歸屬。
- 程式品質與安全查核限定於 12 個已擷取差異的實作檔案：.gitignore、README.md、deploy/index.html、deploy/styles.css、deploy/script.js、package.json、package-lock.json、playwright.config.js、playwright.public.config.js、tests/intro.spec.js、tests/public.spec.js、tests/setup-server.js。Spectra 產生的工具範本未作為網站執行碼審查，不宣稱已審閱整個歷史 repository。

### 規格與品質結論

- 七項新增 Requirement 均有實作對應：品牌與示範資料在 deploy/index.html；篩選在 deploy/script.js；FAQ 與鍵盤採原生連結、button、details/summary；響應式、焦點及減少動態效果在 deploy/styles.css；公開資產邊界由三檔白名單與測試確認。
- spectra-review 的正確性、效率、重用與簡化、專案慣例四個面向，於上述實作範圍未發現可重現且需要修正的程式缺陷；程式層 Critical 為 0。
- 已逐一檢視測試標記的 THEN 斷言。十二個情境／範例由測試覆蓋，包含篩選資料表的全部五列；一個固定內容情境採有理由的測試排除。公開網址情境僅有測試原始碼覆蓋，尚未取得通過結果。
- spectra-audit 依 deliberate-misuse、safe-defaults、configuration-misuse 三個面向分別查核後，由主執行緒核對：上述範圍未發現具體可利用的安全缺陷；程式層 Critical 為 0。
- 審查過的候選限制：PUBLIC_SITE_URL 的 HTTPS 檢查不能證明網址可從網際網路連入；因此公開自動測試不替代任務 4.2 的使用者無痕視窗及真實手機驗收。此限制已保留，未將其誤記為外部可及性已通過。
- 本次是程式內容與設定查核；未執行套件弱點資料庫掃描，亦不宣稱沒有所有可能的安全問題。

### 最新執行證據

- 於 2026-12-13 再次執行完整本機測試，結果 16 passed（11.9s），exit code 0；指令為設定 PLAYWRIGHT_BROWSERS_PATH 與 PYTHON_EXECUTABLE 後執行 node .tools/npm/package/bin/npm-cli.js test。
- 原始輸出：.tools/evidence/prepublish-tests.txt；對 deploy 三檔、兩個測試檔、伺服器設定、兩個 Playwright 設定與套件設定保留 SHA-256 於 .tools/evidence/prepublish-sha256.txt。這些證據為本機忽略檔，不放入公開資產。
- 上述快照檢查與測試後，僅補齊流程與驗收文件，未修改網站、測試或套件設定；不需要因純紀錄更新重跑同一組測試。
- spectra analyze 與 validate 已檢查流程調整：無 Critical 或 Warning；九項非阻擋的範例細化建議保留，現有可觀察情境與唯一篩選資料表均已有驗收依據。
- 正式 spectra-verify 於 4.2、4.3、4.4 全部完成後、archive 前執行。目前尚未執行，不將待辦誤標成已驗收。

## 使用者保留的驗收

- 任務 3.3：使用者回覆可繼續，已勾選；未另提供逐項操作紀錄或新的驗收截圖，證據限制見上節。
- 任務 4.2：使用者已依講義發布 Pages，並提供 https://danran-plan-site.pages.dev/；代理公開自動測試 1 項通過，使用者回覆「無痕和手機都正常」，發布及人工驗收已完成。
- 任務 4.3：README.md 的約 200 字反思已由使用者回覆「反思 OK」確認採用，已完成。
- 任務 4.4：51 個已確認檔案已建立提交 af1eb0e，使用者於自己的 PowerShell 成功推送，代理已核對遠端 main 相同；提交與推送已完成。

## 4.2 第一階段紀錄：Workers 部署與測試

- 日期：2026-12-13。使用者提供 Cloudflare「Worker URL」與部署總覽截圖，網址為 https://danran-plan-site.ouo-ccc-a.workers.dev/ 。此畫面確認的是 Workers 靜態資產專案，不是任務指定的 Pages Direct Upload。
- 網頁讀取工具無法取得該網址，改用本專案既有的 Playwright 公開測試直接檢查，未修改測試、未沿用個人登入狀態。
- 實際命令：設定 PLAYWRIGHT_BROWSERS_PATH=.tools/browsers、PUBLIC_SITE_URL=https://danran-plan-site.ouo-ccc-a.workers.dev/ 後，執行 node .tools/npm/package/bin/npm-cli.js run test:public -- --reporter=line --trace=off。
- 結果：1 passed（6.3s），exit code 0。首頁、styles.css、script.js 正常載入；四筆虛構訂單可讀，製作中篩選與 FAQ 展開成功，未觀察到 HTTP 錯誤或未處理的 JavaScript 錯誤。輸出保留於 .tools/evidence/workers-public-tests.txt。
- 此結果只證明上述 Workers 網址及已執行情境；不代表已取得 Pages 網址，也不代替使用者自己的無痕視窗或真實手機觀察。任務 4.2 保持未完成，接續引導使用者依講義建立 Pages 專案。

## 4.2 第二階段紀錄：Pages 已發布並通過公開自動測試

- 使用者透過 Pages 獨立入口進入直接上傳頁面；截圖顯示專案名稱將用於 pages.dev，隨後提供真實公開網址 https://danran-plan-site.pages.dev/ 。已完成本任務要求的 Pages 發布部分。
- 網頁讀取工具無法取得該網址，改以既有 Playwright 公開測試檢查，未修改測試或放寬斷言。
- 實際命令：設定 PLAYWRIGHT_BROWSERS_PATH=.tools/browsers、PUBLIC_SITE_URL=https://danran-plan-site.pages.dev/ 後，執行 node .tools/npm/package/bin/npm-cli.js run test:public -- --reporter=line --trace=off。
- 結果：1 passed（2.0s），exit code 0。首頁回應成功、四筆示範訂單可讀、styles.css 與 script.js 正常載入、製作中篩選與第一題 FAQ 展開成功；此測試未觀察到 HTTP 錯誤或未處理的 JavaScript 錯誤。
- 結果來源為該次命令輸出，保留於 .tools/evidence/pages-public-tests.txt。測試使用全新的瀏覽器 context，不沿用個人登入狀態，亦不啟動本機伺服器。
- 尚未收到使用者自己的無痕視窗及真實手機操作結果，不將代理瀏覽器測試寫成使用者已驗收。任務 4.2 仍待這兩項確認，4.3 反思與 4.4 最終版本記錄尚未開始。

## 4.2 第三階段紀錄：使用者公開驗收完成

- 使用者依前一則列出的無痕視窗及手機檢查步驟，明確回覆「無痕和手機都正常」。此次回覆確認公開網站的文字、卡片、按鈕、狀態篩選、恢復全部及 FAQ 操作結果。
- 使用者提供的是文字確認，未另附這次操作的畫面截圖；不補造截圖或將代理測試寫成使用者操作。HTTP 與資產錯誤檢查的實際證據仍為先前的公開自動測試。
- Pages 公開網址及代理自動測試、使用者人工確認三項均已具備，任務 4.2 可標記完成。網站、測試及套件設定未修改，沿用既有本機 16 項及 Pages 公開 1 項通過證據，無需因文件更新重跑。

## 4.3 反思草稿與 4.4 版本記錄準備

- README.md 已依本次可確認過程準備反思草稿，明確標示待本人確認；尚未聲稱使用者已採用，也未完成任務 4.3。
- 唯讀檢查顯示本靜態網站 repository 尚無 Git 遠端，只有空白起始版本 c0c29d6；工作檔案尚未提交。沒有將原 Django repository 用作此靜態網站的遠端。
- 當前環境沒有 gh 命令，亦未找到可管理 GitHub repository 的連線工具。任務 4.4 的最終提交、GitHub 目標及推送結果仍待後續確認與處理，不記錄不存在的遠端網址或最終提交。

## 4.3 使用者確認反思定稿

- 使用者閱讀完整反思草稿後回覆「反思 OK」，已在 README.md 移除草稿標籤並記錄採用確認。內容對應可確認的需求整理、規格、先失敗再通過測試、Workers／Pages 發布過程與人工驗收。
- 網站、測試與套件設定未修改，沿用既有測試證據；本項為文件定稿，不新增重複自動測試。
- 任務 4.3 可標記完成；接續 4.4 提交準備。依 spectra-commit 先提供完整候選檔案內容及提交訊息供使用者確認，GitHub 遠端尚未設定，不聲稱已提交或推送。

## 4.4 課堂繳交版本準備（尚未提交）

- 已將先前真實執行的預期失敗、本機通過與 Pages 公開通過原始輸出複製到 docs/evidence/，與 verification.md 的命令、時長及結果對應；未重跑或虛構測試結果。
- docs/evidence/local-tests.png 由既有 playwright-report/index.html 透過瀏覽器實際擷取，並檢視確認 All 16、Passed 16、Failed 0、Flaky 0、Skipped 0、11.9s，與 prepublish-tests.txt 對應。這是自動測試報告截圖，不是使用者無痕或真實手機操作的截圖。
- 此次初版候選範圍包含網站、測試設定、規格、驗收紀錄、上述繳交證據，以及本獨立專案產生的 Spectra 設定與工具說明。過往任務的 source tracking 目前僅記錄 README.md；其他初版檔案需在完整提交方案中明列，經使用者同意後才納入，不能假稱已有任務來源追蹤。
- Git index 為空，只有起始空白提交；尚未暫存、建立網站提交或推送。提交方案另置於本機審閱檔，不納入網站公開資產。任務 4.4 保持未完成，等待提交方案確認與新的 GitHub 遠端資訊。

## 4.4 提交及推送完成

- 使用者閱讀包含 51 個檔案完整內容、來源追蹤限制及提交訊息的方案後，明確回覆「提交 OK」。依核准方案建立提交 af1eb0e8cc45c2165488379648c2bc71546bac4e，父版本為 c0c29d6abfe6bc41f155664f60e1cb0172231f44。
- 提交後已逐檔核對 51 個 Git blob、模式、完整訊息、父版本、差異路徑及 index，均與核准內容相同；工作目錄乾淨，暫存檔清理無錯誤。
- 使用者指定遠端 https://github.com/ouoccca-dotcom/plan-static-site.git 。代理環境的 credential helper 無法完成驗證，未宣稱該次推送成功，也未修改網站或全域登入設定。
- 使用者依指引於自己的 PowerShell 執行 git push -u origin main，截圖顯示 main -> main，並成功設定 origin/main 追蹤；GitHub 畫面顯示實際提交 af1eb0e 與專案檔案。
- 代理再以停用 credential helper 的公開唯讀 git ls-remote 核對 refs/heads/main，取得 af1eb0e8cc45c2165488379648c2bc71546bac4e，與本機 HEAD 相同。任務 4.4 的提交、遠端網址及推送證據均已具備。
- README.md 已補上儲存庫及實作版本連結，修正網址被後接中文標點誤納入連結的格式，並移除已過期的「公開測試尚未執行」文字。此次僅更新三份完成紀錄，不修改網站、測試或套件設定；文件更新的後續提交將另按確認流程處理。

## 全案 spectra-verify 核對結果

結論：13／13 任務已有實際完成證據；七項新增 Requirement 均有對應實作。在下述已檢視證據範圍內，未發現尚待修正的 Critical 或規格偏離。網站內容、測試、設定與既有通過紀錄的指紋相符；本次只有 README.md、tasks.md、verification.md 三份文件更新。

### 範圍與證據強度

- 本次 CLI 範圍快照 fc67845743a4b6e6f84b9e40bbf1ea9914d39e66，base=c0c29d6、HEAD=af1eb0e，status=resolved；產生報告前以相同 change/base 執行 --check-snapshot 確認 current。
- 當前 touched tracking 只包含 README.md，不能把此 CLI 快照當成完整實作來源紀錄。實作核對另沿用先前使用者明確核准的完整初版快照 09e79a29303d967b8a8d474e399cf6b733aee01f：51 個已提交 Git blob 全部與該方案相符；除上述三份文件外的 48 個目前檔案 SHA-256 亦相符，並已檢視本次規格、相關原始碼與測試斷言。
- 保留原有限制：空白比較版本在實作後才建立，缺少早期逐任務來源追蹤，不能補造當時的提交或作者歸屬。已核准初版完整內容及目前提交的可追蹤性不受影響；後續封存應保留本限制與實作版本連結。

### Requirement 與實作、情境、執行結果

| Requirement | 實作位置 | 測試情境與範例 | 執行結果 |
| --- | --- | --- | --- |
| Public brand and product introduction | deploy/index.html:17、34、60、67、118、127 | Navigate to the order demonstration 由 intro-content-and-anchor 斷言頁內定位；Read the introduction 固定文案依 test-scope 排除自動文字斷言，採內容審閱及使用者確認 | passed-prior：本機測試與人工確認；固定文案排除理由見 tasks.md |
| Fictional demonstration orders | deploy/index.html:93 四張固定卡片，欄位與 design 資料表相符 | Inspect the initial sample data 由 orders-initial-and-reload 與 no-javascript-keeps-content-and-native-faq 檢查 | passed-prior：本機測試；固定欄位另經內容審閱 |
| Filter orders by production status | deploy/script.js:9、deploy/index.html:83 | Switch between status filters、Restore all orders after filtering；Fixed filtering outcomes 的全部五列均以指定 DEMO 代碼斷言，含隱藏與選取狀態及恢復順序 | passed-prior：本機四種狀態、恢復全部、重載與無效值情境 |
| Expand and collapse FAQs | deploy/index.html:131 原生 details/summary，初始無 open | Toggle an answer with a pointer、Keep multiple answers expanded；faq-pointer-and-independent 斷言答案可見性與多題獨立開關 | passed-prior：本機測試與使用者公開驗收 |
| Keyboard operation | deploy/index.html:23、83、132 原生可聚焦控制項；deploy/styles.css:21 焦點樣式 | Filter using the keyboard、Toggle a FAQ using the keyboard；keyboard-filter-and-faq 分別以 Tab、Enter、Space 觀察狀態改變 | passed-prior：本機鍵盤測試；焦點外觀依既有人工確認 |
| Responsive reading and warm brown visual identity | deploy/styles.css:1 色票、154 手機排列、200 減少動態效果 | Use the complete page on mobile and desktop；375px、1280px 檢查溢出並操作篩選與 FAQ；完整外觀另採畫面檢視及使用者確認 | passed-prior：本機兩種寬度及既有畫面證據；使用者確認真實手機正常 |
| Standalone public static assets | deploy/index.html:9 相對資產；deploy 三檔及無網路／儲存操作的 script.js | Inspect the upload directory、Open the public deployment；前者檢查公開三檔白名單，後者實際讀取 Pages 的資產並操作篩選與 FAQ | passed-prior：本機白名單與 Pages 公開測試；使用者確認自己的無痕視窗及真實手機正常 |

### 執行狀態與限制

- passed-prior（本機）：設定 PLAYWRIGHT_BROWSERS_PATH、PYTHON_EXECUTABLE 後執行 node .tools/npm/package/bin/npm-cli.js test，16 passed、11.9s；來源為 docs/evidence/local-tests.txt 與實際報告截圖。測試相關十個原始碼／設定檔 SHA-256 均與 prepublish-sha256.txt 相符，目前 Node v24.22.3、Playwright 1.66.0 與紀錄一致。
- passed-prior（公開）：PUBLIC_SITE_URL=https://danran-plan-site.pages.dev/，執行 node .tools/npm/package/bin/npm-cli.js run test:public -- --reporter=line --trace=off，1 passed、2.0s；來源為 docs/evidence/pages-public-tests.txt。未修改公開頁、測試或設定，保留它為先前通過的結果，不改稱本次重新執行。
- passed-current（版本）：本次公開唯讀 git ls-remote 確認 origin/main=af1eb0e8cc45c2165488379648c2bc71546bac4e；使用者的 PowerShell 成功推送截圖及 GitHub 畫面提供交叉證據。
- 人工確認：使用者先回覆本機「可以了，繼續」，後明確回覆「無痕和手機都正常」及「反思 OK」；未提供逐項本機操作或公開手機畫面截圖的限制維持記載，不補造證據。
- 覆蓋分類：12 個情境／範例已檢視測試 THEN 斷言；1 個固定內容情境有 test-scope 排除理由；未覆蓋缺口為 0。測試覆蓋與實際執行結果分別記錄，不以標記代替通過結果。
- not-run：本次未重跑相同的本機與公開瀏覽器測試，因僅文件更新且相關身分一致；未執行套件弱點資料庫掃描，不宣稱全面安全保證。
- 設計核對：保留原生 HTML／CSS／JavaScript、固定四筆資料、不保存篩選、原生 FAQ、公開三檔與獨立於 Django 的界線；未觀察到設計偏離。先前程式品質與安全查核沿用同一實作身分的紀錄。
- 全案已具備供封存審閱的證據。尚未執行 archive；封存需另依完整預覽與確認流程進行，不以此文件作為已封存的標記。
