# 3D 足太陽膀胱經互動圖譜 — 多代理協作契約 (AGENTS.md)

底座：[`aicuc/acupoint`](https://github.com/aicuc/acupoint)（MIT）；人體模型：MakeHuman hm08（CC0）。

## 1. 技術棧紅線
- Vanilla ES Modules + Three.js r170（`src/vendor/three.module.js`），零 runtime 依賴、無打包步驟。
- 不引入 React / R3F / Vite / TypeScript 建置鏈；不直接修改 `src/vendor/`。
- Node.js >= 20，僅用於開發伺服器、資料建置與測試。

## 2. 座標系
- 模型空間單位（非毫米），右手座標系：正面 `+Z`、背面 `-Z`、向上 `+Y`；人體高度約 `y = 0.2`–`8`。
- 雙側穴位只登錄 `+X` 側座標，另一側由執行期以 `x * -1` 鏡像；正中線穴位 `x = 0`。
- `points.js` 的座標是投影起點：載入時沿 Z（部分側面穴沿 X、足底沿 Y）投射到皮膚表面，再外移 `0.011`。
- 預設主相機為 `back`（由 `-Z` 望向人體背面）。

## 3. 資料源
| 路徑 | 內容 |
|---|---|
| `src/data/points.js` | 163 穴 3D 座標與部位說明 |
| `src/data/locating.js` | 取穴法（每個 3D 穴位必須有對應條目） |
| `src/scene/effects.js` | `regions`（目標區域）與 `regionalAssociations`（主治流光弧線） |
| `src/scene/flow-curve.js` | 流光弧線避讓人體的曲線計算 |
| `src/data/catalog.js` | 十四經 361 穴目錄 |
| `src/data/safety.js` | 詳情面板的醒目安全警示 |
| `src/i18n/zh-hant.js` | 顯示層繁體中文（台灣）轉換 |
| `data/acupoint-atlas.json` | **產出檔**，由 `npm run build:data` 產生，不可手改 |

- 內部鍵值維持簡體（例如 `meridian === '足太阳膀胱经'`、`region === '头颈'`），測試、JSON 與 SDK 都依賴它；繁體只在顯示層轉換。程式不可拿畫面文字當鍵值，請用 `data-*` 屬性。
- 篩選膀胱經用 `channel === 'BL'` 或上述完整簡體經名。
- 新增穴位時，同步更新 `points.js`、`locating.js`、（可選）`effects.js`，並調整 `tests/atlas.test.mjs` 的數量斷言。
- `regionalAssociations` 的 `regions` 只能使用 `regions` 內已存在的 key。
- 非《人紀》原文的取穴說明必須註明，不可冒充引文。

## 4. 安全與授權
- `BL1`、`BL40`、`BL60`、`BL67` 的安全警示不可移除或弱化。
- 頁尾必須保留科普免責聲明，以及 `aicuc/acupoint`（MIT）與 MakeHuman（CC0）署名；保留 `LICENSE` 與 `licenses/`。

## 5. 常用指令
```bash
npm start            # http://127.0.0.1:4173/
npm run build:data   # 重建 data/acupoint-atlas.json
npm run check        # 引用與語法檢查
npm test             # 資料與模組測試
```
提交前依序執行 `build:data` → `check` → `test`，並在瀏覽器確認 Console 無錯誤。

## 6. 工具寫入邊界
- Antigravity (`agy`)：`src/styles/`、`index.html` 與專案基礎設定檔。
- Claude Code：`src/scene/`、GLSL Shader、相機運鏡與 MCP 即時除錯。
- `src/data/`、`src/i18n/`、`src/main.js`：依當次任務指派，同一時間只由一方修改。
