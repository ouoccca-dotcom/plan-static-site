# 單然有 Plan｜第八週靜態網站

給手作賣家看的單頁介紹，主標為「手作訂單，輕鬆管理」。使用奶茶暖棕配色、四筆虛構訂單與兩種互動：製作狀態篩選、常見問題展開與收合。

此專案獨立於 handmade-orders。示範沒有登入、資料庫、真實訂單新增或資料儲存；重新整理會恢復顯示全部卡片。

## 檔案用途

| 路徑 | 用途 | 是否上傳 Pages |
| --- | --- | --- |
| deploy/index.html | 內容、示範卡片與原生 FAQ | 是 |
| deploy/styles.css | 配色、排版、手機版與焦點樣式 | 是 |
| deploy/script.js | 狀態篩選、選取狀態與筆數提示 | 是 |
| tests/intro.spec.js | 本機互動及公開目錄測試 | 否 |
| tests/setup-server.js | 啟停測試專用 Python 靜態伺服器 | 否 |
| tests/public.spec.js | 發布後才執行的公開網址測試 | 否 |
| playwright.config.js | 本機測試設定 | 否 |
| playwright.public.config.js | 公開網址測試設定，不啟動本機伺服器 | 否 |
| docs/spectra/changes/archive/2026-12-13-plan-intro-site/ | 已封存的提案、設計、任務、英文規格與驗證紀錄 | 否 |
| docs/spectra/specs/static-product-intro/spec.md | 封存後套用的正式規格 | 否 |
| docs/evidence/ | 既有測試結果截圖與原始輸出，供課堂繳交檢查 | 否 |

## 先看網站

只看頁面不需要安裝 Node 或 npm。可以直接用瀏覽器開啟 deploy/index.html，也可以在此專案根目錄執行：

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory deploy
```

然後開啟 [本機預覽](http://127.0.0.1:4173/)。結束時在該終端機按 Ctrl + C。

如果這台 Windows 的 python 捷徑無法啟動，已驗證存在的 Python 安裝可這樣使用：

```powershell
& "$env:LOCALAPPDATA\Python\pythoncore-3.14-64\python.exe" -m http.server 4173 --bind 127.0.0.1 --directory deploy
```

其他電腦請換成該電腦實際的 Python 執行檔，不要照抄不存在的路徑。預覽只綁定本機，不代表公開部署。

## 自動測試

先確認 Node.js、npm 與 Python 可用。若一般終端機沒有 Node/npm，安裝 [Node.js 官方 LTS](https://nodejs.org/en/download) 後重新開啟終端機；不能將 Codex 內建 Node 可用，直接當成 VS Code 終端機已安裝 npm。

```powershell
node --version
npm --version
python --version
npm ci --ignore-scripts
$env:PLAYWRIGHT_BROWSERS_PATH = "$PWD\.tools\browsers"
npx playwright install chromium --only-shell
npm test
```

若 Python 捷徑無法使用，在 npm test 前設定實際執行檔：

```powershell
$env:PYTHON_EXECUTABLE = "$env:LOCALAPPDATA\Python\pythoncore-3.14-64\python.exe"
```

先停止使用 4173 連接埠的預覽，再跑測試。測試會建立自己的 Python 伺服器並在結束後停止，不重用其他服務。

本機 npm test 有 16 個案例，涵蓋頁內導覽、初始資料與重新載入、四種狀態、恢復全部、FAQ、多題展開、Tab／Enter／Space、375px／1280px 操作及水平溢出、無效狀態、停用 JavaScript、資產載入和上傳檔案白名單。

本次實際驗證環境使用 Node 24.22.3、Python 3.14.7、Playwright 1.66.0；因該執行環境沒有 npm 命令，使用已比對官方 integrity 的本機 npm 12.2.3（.tools/npm/package/bin/npm-cli.js）。這些本機工具與輸出均未放入 deploy/。

結果與先失敗再通過的證據摘要：[驗證紀錄](docs/spectra/changes/archive/2026-12-13-plan-intro-site/verification.md)。HTML 測試報告在 playwright-report/index.html，可用 npm run test:report 開啟。原始測試暫存不納入公開目錄或 Git 提交。

固定文案、色票、間距、圓角與焦點外觀採內容審閱及人工驗收，不用只鎖住文字或 CSS 的測試代替觀察。Pages 公開測試已另行執行並通過 1 項；本機結果與公開結果分別記錄。

## 自己驗收一次（Spectra 任務 3.3）

1. 在桌面與 375px、1280px 寬度閱讀整頁，檢查標題、卡片與按鈕沒有裁切、重疊或橫向溢出。
2. 點「查看操作示範」；依序選「待製作」「製作中」「全部」，應顯示 DEMO-001、DEMO-002、最後全部四筆。
3. 展開及收合 FAQ，再開兩題，確認可以同時保留展開。
4. 用 Tab 移動，確認焦點可辨識；用 Enter、Space 操作篩選與 FAQ。
5. 在瀏覽器停用 JavaScript，重新整理，確認四筆卡片仍可讀、FAQ 仍可操作；篩選按鈕會停用並顯示說明。
6. 開啟系統或瀏覽器的「減少動態效果」偏好，確認頁內跳轉不使用平滑捲動。

你已回覆「可以了，繼續」，本機驗收確認已記入 verification.md；尚未另提供逐項操作紀錄或新的驗收截圖。代理產生的畫面截圖另列為參考。

## 發布到 Cloudflare Pages（後續任務 4.2）

已依老師講義完成 Pages Direct Upload，公開網址為 [單然有 Plan](https://danran-plan-site.pages.dev/)，該網址的公開自動測試 1 項通過。使用者已回覆「無痕和手機都正常」，任務 4.2 的發布與人工驗收均已完成。以下保留 Pages 的操作方式供之後更新參考：

1. 檢查 deploy/ 只有 index.html、styles.css、script.js。
2. 在 Cloudflare 的 Workers & Pages 建立 Direct Upload 專案，上傳 deploy/ 的公開檔案。
3. 確認上傳入口有 index.html，發布後記錄實際網址。
4. 用無痕視窗與真實手機開啟，確認 CSS、JavaScript、篩選與 FAQ 正常且沒有 404。

只上傳 deploy/。不要上傳整個專案、.git、.agents、.github、.spectra.yaml、docs、node_modules、.tools、測試報告、.env、Python 或資料庫檔案。

發布後如需執行已準備好的自動驗證，在 PowerShell 將 PUBLIC_SITE_URL 設為你真正取得的 HTTPS 網址，再執行 npm run test:public。未設定網址會明確報錯，不會略過測試或宣稱成功。此測試使用全新的瀏覽器 context，不沿用個人登入狀態；真實手機與自己的無痕視窗仍需親自驗收。

## 繳交紀錄

- 規格與任務：13／13 已完成，詳見[已封存任務](docs/spectra/changes/archive/2026-12-13-plan-intro-site/tasks.md)、[驗收證據](docs/spectra/changes/archive/2026-12-13-plan-intro-site/verification.md)與[正式規格](docs/spectra/specs/static-product-intro/spec.md)。
- 本機測試：16 個通過；詳細命令、環境與結果來源見 verification.md。
- 測試截圖：[本機 16 項通過報告](docs/evidence/local-tests.png)；由既有 Playwright HTML 報告實際擷取，未重製終端機畫面。
- 原始測試輸出：[先失敗的 3 個互動案例](docs/evidence/red-tests.txt)、[本機 16 項通過](docs/evidence/local-tests.txt)、[Pages 公開測試通過](docs/evidence/pages-public-tests.txt)。
- 使用者本機驗收：已回覆可繼續；未另提供逐項操作紀錄或新的驗收截圖，詳見 verification.md。
- 發布前查核：已完成規格對照、程式品質與安全內容查核；全案最後核對的範圍及證據見[已封存驗證紀錄](docs/spectra/changes/archive/2026-12-13-plan-intro-site/verification.md)。
- 課堂 Pages 公開網址：[單然有 Plan](https://danran-plan-site.pages.dev/)；公開自動測試 1 項通過，使用者已確認自己的無痕視窗及真實手機操作正常。
- 先前的 Workers 網址：[初次 Workers 部署](https://danran-plan-site.ouo-ccc-a.workers.dev/)；保留部署過程紀錄，課堂繳交使用上方 Pages 網址。
- 200 字反思：使用者已回覆「反思 OK」，採用下方內容作為定稿，任務 4.3 已完成。
- Spectra 封存：已完成，新增 7 項正式需求，沒有清理警告；[封存文件](docs/spectra/changes/archive/2026-12-13-plan-intro-site/)。
- GitHub 儲存庫：[ouoccca-dotcom/plan-static-site](https://github.com/ouoccca-dotcom/plan-static-site)。
- 已推送的網站實作版本：[af1eb0e](https://github.com/ouoccca-dotcom/plan-static-site/commit/af1eb0e8cc45c2165488379648c2bc71546bac4e)；已核對遠端 main 與本機的完整提交識別相同。

## 200 字反思

以下內容依本次實際過程整理，已由使用者閱讀並回覆「反思 OK」確認採用。

這次我為手作賣家製作「單然有 Plan」介紹頁，希望讓訂單需求、數量與交期更容易理解。開始前先整理內容、互動和限制，再把需求寫成規格與驗收條件。實作時先確認測試失敗，再完成狀態篩選與常見問題功能，最後檢查電腦和手機畫面。發布時一開始建立成 Workers，後來改用講義指定的 Pages，並以無痕視窗與手機確認操作正常。這個過程讓我理解，使用 AI 協助開發仍需要自己決定需求、閱讀規格及驗收結果，不能只看畫面是否完成。

## 參考文件

- [老師的第八週講義](https://hackmd.io/@nok20eD2Qvi1Q70gb_nK6A/rJjSLh0pMg)
- [Playwright 測試設定](https://playwright.dev/docs/test-configuration)
- [Playwright globalSetup 與清理流程](https://playwright.dev/docs/test-global-setup-teardown)
- [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
