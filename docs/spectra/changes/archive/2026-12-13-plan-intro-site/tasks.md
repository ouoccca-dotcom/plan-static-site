## 1. 準備可執行的測試並記錄預期失敗

- [x] 1.1 建立「瀏覽器測試與先失敗再通過」所需的最小靜態骨架與開發設定，使 npm test 可啟動 Playwright 並由 Python 靜態伺服器讀取 deploy；定位檔案為 package.json、package-lock.json、playwright.config.js、deploy/index.html。驗證：先確認使用者終端可用的 Node.js、npm、Python，再確認本機首頁可回應；此時只放空白頁骨架，不提前實作兩種互動，環境錯誤需如實記錄。
- [x] 1.2 [after: 1.1] 依「驗收矩陣」建立 tests/intro.spec.js 的內容、初始資料、各狀態篩選、恢復全部、FAQ、鍵盤與響應式行為測試；驗證：執行 npm test，確認至少待製作篩選、製作中篩選及恢復全部三個互動情境因尚缺功能而失敗，並在 verification.md 記錄測試名稱與實際失敗原因，不能以環境失敗替代。


## 2. 實作單頁內容與兩種互動

- [x] 2.1 [after: 1.2] 依「單頁內容與頁內導覽」完成 Public brand and product introduction 與 Fictional demonstration orders，讓訪客讀到完整品牌內容、四張固定示範卡片及可前往 #order-demo 的連結；定位檔案為 deploy/index.html。驗證：代理逐項審閱固定文案與設計資料表相符、主標完全一致、所有客戶與建立者均為虛構，並執行 intro-content-and-anchor 與 orders-initial-and-reload；使用者畫面驗收另列 3.3。
- [x] 2.2 [after: 2.1] 依「固定虛構資料與無持久化篩選」完成 Filter orders by production status，讓五個篩選按鈕切換 hidden 與 aria-pressed、各狀態只顯示對應卡片且全部可還原；定位檔案為 deploy/script.js 與 deploy/index.html。驗證：orders-filter-each-status、orders-restore-all、orders-initial-and-reload 通過；審閱「行為與介面」中的合法值與不合法值處理，不儲存或傳送資料。
- [x] 2.3 [after: 2.2] 依「原生 FAQ 與鍵盤操作」完成 Expand and collapse FAQs 與 Keyboard operation，讓 FAQ 預設收合、可各自開關及多題同時展開，並讓導覽、篩選與 FAQ 可用 Tab、Enter、Space 操作；定位檔案為 deploy/index.html 及必要樣式。驗證：代理審閱原生元素與焦點樣式，faq-pointer-and-independent、keyboard-filter-and-faq 通過；使用者實際焦點觀察另列 3.3。
- [x] 2.4 [after: 2.3] 完成 Responsive reading and warm brown visual identity，套用設計色票、可換行控制項與減少動態效果偏好，讓手機及桌面可完整閱讀和操作；定位檔案為 deploy/styles.css 與必要 HTML。驗證：代理內容審閱色票與布局、responsive-content-and-controls 通過；使用者於 375px、1280px 的文字裁切與外觀驗收另列 3.3。

## 3. 整體測試與使用者驗收

- [x] 3.1 [after: 2.4] 將已失敗的同一組測試跑到全數通過並完成必要整理，保留可重現的失敗及成功證據；驗證：npm test 通過，verification.md 逐項對應規格情境與測試或人工項目，檢查瀏覽器主控台與資產請求無未處理錯誤及 404，遵守「範圍邊界與失敗處理」。
- [x] 3.2 [after: 3.1] 依「公開資產目錄與發布」完成 Standalone public static assets 的本機檢查，使 deploy 僅含三個允許的公開檔案且不連線至外部 API；驗證：列出 deploy 內容、審閱相對資產連結與無秘密或真實資料，並在 README.md 說明預覽、測試、上傳範圍與無 JavaScript 的退化行為。
- [x] 3.3 [after: 3.2] 由使用者在瀏覽器完成本機畫面與操作驗收；驗證：於 375px、1280px 寬度檢查標題、卡片與控制項無裁切重疊或水平溢出，觀察焦點並用鍵盤操作，確認暖棕外觀、減少動態效果偏好與停用 JavaScript 時全部卡片及 FAQ 仍可使用，將結果與截圖記入 verification.md；未由使用者觀察的項目維持未執行。

## 4. 品質檢查與課堂發布紀錄

- [x] 4.1 [after: 3.3] 依「發布前查核與最終驗收分開」完成已實作功能的發布前規格、程式品質與安全檢查；驗證：以使用者同意建立的空白 Git 起始版本作初版比較基準，執行 spectra-review、spectra-audit 並核對規格與現有測試，程式層 Critical 為零，將範圍限制、未執行公開測試及其餘待辦如實記入 verification.md。正式全案 spectra-verify 於 4.2、4.3、4.4 全部完成後、archive 之前執行，不作為本任務的前置完成條件。
- [x] 4.2 [after: 4.1] 由使用者確認 Cloudflare 目標並依講義將 deploy 上傳至新的 Pages Direct Upload 專案；驗證：在 verification.md 記錄真實公開網址，使用無痕視窗及手機確認首頁、CSS、JavaScript、篩選與 FAQ 均正常且沒有 404；尚未發布前不填造網址或標記完成。
- [x] 4.3 [after: 4.2] 由使用者依實際過程完成老師要求的 200 字反思，說明如何從模糊需求形成規格與驗收；驗證：反思記錄於 README.md 的繳交內容區，文字能對應實際規格、測試及人工觀察，不聲稱未做的工作。
- [x] 4.4 [after: 4.3] 建立可追蹤的課堂繳交版本，僅提交此變更相關網站、測試、規格與驗收紀錄；驗證：審閱暫存差異不含秘密、套件安裝目錄或測試暫存，記錄最終 Git commit 與遠端 repository 網址，確認推送結果後再進行後續封存流程。


## 測試範圍與待使用者完成的項目

- spectra-exclude: static-product-intro / Read the introduction | 品牌、主標、固定區塊文案是此頁直接撰寫且不經分支選擇的固定內容，依 TDD test-scope 由內容審閱與 3.3 使用者畫面驗收確認，不以自動斷言鎖住文案。
- 任務 4.2 已完成：已依講義發布至 https://danran-plan-site.pages.dev/，公開自動測試 1 項通過；使用者明確回覆「無痕和手機都正常」，證據見 verification.md。
- 任務 4.3 已完成：使用者回覆「反思 OK」，README.md 已記錄確認採用的反思定稿。
- 任務 4.4 已完成：51 個已確認檔案已建立提交 af1eb0e 並由使用者成功推送至 https://github.com/ouoccca-dotcom/plan-static-site；代理已核對遠端 main 與本機完整提交識別相同。最後的完成紀錄文件更新另依確認流程同步，不影響已發布網站內容。

