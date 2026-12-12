## Why

手作賣家需要快速理解「單然有 Plan」如何集中整理客製需求、數量、交期與製作狀態。本變更建立獨立的公開介紹頁，透過虛構訂單示範工具價值，並完成第八週的規格、互動測試與靜態發布練習。

## What Changes

- 建立繁體中文單頁介紹，包含品牌主視覺、希望解決的問題、主要功能、訂單示範、使用步驟與常見問題。
- 保留品牌「單然有 Plan」、主標「手作訂單，輕鬆管理」與奶茶暖棕配色。
- 提供全部、待製作、製作中、已完成、已交付篩選；使用四筆虛構訂單，每個狀態各一筆，此數量為本次示範的固定驗收要求。
- 提供可用鍵盤操作、允許多題同時展開的常見問題，以及前往訂單示範的頁內連結。
- 規劃先失敗、再通過的瀏覽器測試，並驗收桌面與手機畫面。
- 將公開資產集中在 deploy/，供後續 Cloudflare Pages Direct Upload 使用；本次只建立提案文件，發布與網頁實作列為後續任務。

## Capabilities

### New Capabilities

- `static-product-intro`: 靜態品牌介紹、虛構訂單狀態篩選、常見問題展開、鍵盤操作、響應式版面與公開資產範圍。

### Modified Capabilities

無。專案尚無既有功能規格。

## Impact

- 預計新增公開檔案：deploy/index.html、deploy/styles.css、deploy/script.js。
- 預計新增測試與開發設定：tests/intro.spec.js、playwright.config.js、package.json、package-lock.json；測試工具只在開發環境使用。
- 預計新增驗收及繳交說明：README.md、docs/spectra/changes/plan-intro-site/verification.md。
- 網頁執行只使用原生 HTML、CSS、JavaScript，不需要瀏覽器端框架、第三方 API 或後端。
- 不修改 C:/Users/千/Documents/handmade-orders，不讀取真實訂單，不建立帳號、資料庫或金流。
