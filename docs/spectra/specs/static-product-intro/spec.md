# static-product-intro Specification

## Purpose

This capability introduces a public, Traditional Chinese single-page introduction to 單然有 Plan for handmade sellers. Fictional order filtering and expandable FAQs explain the product without connecting to the Django application or storing visitor data.

## Requirements

### Requirement: Public brand and product introduction

The page SHALL display the brand 單然有 Plan and the exact main heading 手作訂單，輕鬆管理. It SHALL include sections explaining fragmented custom requests, quantities, delivery dates and production progress; the corresponding product benefits; an order demonstration; the three usage steps of recording orders, updating progress and confirming delivery; and frequently asked questions. The page SHALL provide a 查看操作示範 link targeting the order demonstration on the same page.

#### Scenario: Read the introduction

- **WHEN** a visitor opens the public home page
- **THEN** the brand, exact main heading, problem statement, benefits, demonstration, usage steps and FAQ section SHALL be visible or reachable by scrolling

#### Scenario: Navigate to the order demonstration

- **WHEN** a visitor activates 查看操作示範
- **THEN** the browser SHALL navigate to the demonstration section without requiring login or leaving the page


<!-- @trace
source: plan-intro-site
updated: 2026-12-13
code:
  - README.md
-->

---
### Requirement: Fictional demonstration orders

The demonstration SHALL identify its contents as 示範資料 and contain exactly four fixed fictional order cards, with one card in each of pending, making, completed and delivered. Each card SHALL expose an order code, title, fictional customer label, positive integer quantity, delivery date, production status and fictional creator label. Status labels SHALL be 待製作, 製作中, 已完成 and 已交付 respectively.

#### Scenario: Inspect the initial sample data

- **WHEN** a visitor first loads or reloads the page
- **THEN** all four fictional order cards SHALL be displayed and 全部 SHALL be the selected filter
- **AND** the section SHALL identify the data as fictional demonstration content


<!-- @trace
source: plan-intro-site
updated: 2026-12-13
code:
  - README.md
-->

---
### Requirement: Filter orders by production status

The demonstration SHALL provide 全部, 待製作, 製作中, 已完成 and 已交付 filter buttons. Selecting a status SHALL display only matching cards; selecting 全部 SHALL restore every card. The selected button SHALL be visually identifiable and expose aria-pressed=true, while the other filter buttons expose aria-pressed=false. Filtering SHALL NOT modify order data, navigate away, send a request or persist across reloads.

#### Scenario: Switch between status filters

- **WHEN** a visitor selects any production status filter
- **THEN** exactly the card matching that status SHALL be displayed
- **AND** every nonmatching card SHALL be hidden
- **AND** only the selected button SHALL expose aria-pressed=true

##### Example: Fixed filtering outcomes

| Selected filter | Visible order codes | Hidden order codes |
| --- | --- | --- |
| 全部 | DEMO-001, DEMO-002, DEMO-003, DEMO-004 | None |
| 待製作 | DEMO-001 | DEMO-002, DEMO-003, DEMO-004 |
| 製作中 | DEMO-002 | DEMO-001, DEMO-003, DEMO-004 |
| 已完成 | DEMO-003 | DEMO-001, DEMO-002, DEMO-004 |
| 已交付 | DEMO-004 | DEMO-001, DEMO-002, DEMO-003 |

#### Scenario: Restore all orders after filtering

- **WHEN** a visitor selects 待製作, then 製作中, then 全部
- **THEN** the visible cards SHALL change from DEMO-001 to DEMO-002 and finally all four cards
- **AND** the cards SHALL retain their original content and order


<!-- @trace
source: plan-intro-site
updated: 2026-12-13
code:
  - README.md
-->

---
### Requirement: Expand and collapse FAQs

The FAQ section SHALL explain the intended users, the information the product records and the static demonstration boundary. Each answer SHALL initially be collapsed. Each question SHALL independently expand or collapse its answer, allowing multiple answers to remain expanded simultaneously. The static demonstration boundary answer SHALL state that this page does not save orders or provide an actual login.

#### Scenario: Toggle an answer with a pointer

- **WHEN** a visitor activates a collapsed FAQ question and then activates it again
- **THEN** its answer SHALL first become visible and then become collapsed

#### Scenario: Keep multiple answers expanded

- **WHEN** a visitor opens one answer and then opens a different answer
- **THEN** both answers SHALL remain expanded


<!-- @trace
source: plan-intro-site
updated: 2026-12-13
code:
  - README.md
-->

---
### Requirement: Keyboard operation

Navigation links, filter buttons and FAQ questions SHALL be reachable with Tab and display a visible focus indicator. A focused filter button SHALL respond to Enter and Space. A focused FAQ question SHALL respond to Enter and Space to toggle its answer.

#### Scenario: Filter using the keyboard

- **WHEN** a visitor reaches a status filter using Tab and activates it with Enter or Space
- **THEN** the matching order card SHALL be displayed and the selected state SHALL update

#### Scenario: Toggle a FAQ using the keyboard

- **WHEN** a visitor reaches a FAQ question using Tab and activates it with Enter or Space
- **THEN** its answer SHALL toggle between expanded and collapsed


<!-- @trace
source: plan-intro-site
updated: 2026-12-13
code:
  - README.md
-->

---
### Requirement: Responsive reading and warm brown visual identity

The page SHALL preserve the agreed milk-tea and warm-brown visual identity. At the acceptance viewport widths of 375 CSS pixels and 1280 CSS pixels, the main heading, navigation, filter buttons, order fields and FAQ answers SHALL remain readable without clipping, overlap or horizontal page overflow. Filter controls SHALL wrap when necessary.

#### Scenario: Use the complete page on mobile and desktop

- **WHEN** a visitor reads and operates the page at a viewport width of 375 CSS pixels or 1280 CSS pixels
- **THEN** the main content and controls SHALL remain accessible without horizontal page scrolling or clipped text
- **AND** filtering and FAQ toggling SHALL remain operable


<!-- @trace
source: plan-intro-site
updated: 2026-12-13
code:
  - README.md
-->

---
### Requirement: Standalone public static assets

The runtime SHALL use only native HTML, CSS and JavaScript. The deploy directory SHALL contain only intended public assets, with relative references that function on a Cloudflare Pages Direct Upload URL. It SHALL NOT contain credentials, environment files, Git metadata, agent configuration, specifications, tests, Python files or databases. The page SHALL NOT connect to the Django application, backend APIs or third-party APIs, and SHALL NOT implement login, payments, real order creation or visitor-data storage.

#### Scenario: Open the public deployment

- **WHEN** a visitor opens the published Cloudflare Pages home page in a private browser window
- **THEN** the page and its CSS and JavaScript SHALL load without authentication or missing-asset errors
- **AND** the filter and FAQ interactions SHALL operate using only the fictional content

#### Scenario: Inspect the upload directory

- **WHEN** the operator reviews deploy before upload
- **THEN** it SHALL contain only the public index.html, styles.css and script.js assets for this change
- **AND** it SHALL contain no secrets, real customer data, project tooling or application-server files

<!-- @trace
source: plan-intro-site
updated: 2026-12-13
code:
  - README.md
-->