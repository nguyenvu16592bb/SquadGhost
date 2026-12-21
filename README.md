# SQUAD GHOST

Game **thủ thành 3D** chạy bằng **Galacean Engine**, một codebase dùng chung cho
Web/PWA, Android/iOS (Capacitor) và Windows/macOS/Linux (Tauri 2). Chơi đơn
offline được ngay; online nhiều người qua WebSocket tự làm (xem mục Online).

## Giới thiệu game

Theo ảnh banner mẫu: **lính chibi giáp đen, mũ gắn đèn cyan** đứng gác trước
thị trấn, đối đầu **quái đầu to cười toe toét** kéo tới phá thành. Người chơi
điều khiển lính chạy quanh thị trấn, bắn hạ từng đợt quái, nhặt đồ rơi trên
map, trang bị súng/giáp mạnh dần và giữ thành qua **108 area** (khu vực) ngày
càng khó. Phong cách hình ảnh: chibi low-poly, màu sáng, nền trời xanh dương
kiểu banner — nhân vật/quái dựng bằng khối 3D đơn giản (PrimitiveMesh) nên nhẹ,
chạy được trên điện thoại yếu.

## Cấu trúc Galacean đã học từ repo local

Engine nạp từ `vendor/galacean-engine.js` (bản đóng gói sẵn trong thư mục này,
không cần mạng/CDN khi chơi). Các khái niệm Galacean dùng trong game:

- **`WebGLEngine.create({ canvas })`** — khởi tạo engine gắn vào `<canvas>`;
  engine tự chạy vòng lặp render.
- **`Scene`** — một cảnh 3D. Game có **MenuScene** (Home/Agents/Weapons/Gear/
  Clan... agent đứng giữa căn cứ 3D), **GameScene** (trận đấu) chuyển bằng
  `engine.sceneManager.activeScene`, và scene riêng cho preview trang bị.
- **`Entity`** — nút trong scene graph; mọi thứ nhìn thấy được (lính, quái,
  đạn/tia bắn, đồ nhặt, nhà cửa) đều là Entity có vị trí/xoay/tỉ lệ qua
  `entity.transform`.
- **`Component` / `Script`** — gắn hành vi vào Entity. Lớp kế thừa `Script`
  nhận `onUpdate(deltaTime)` mỗi frame để di chuyển, ngắm bắn, kiểm tra va
  chạm… (Galacean không có sẵn hệ thống gameplay — logic tự viết trong Script).
- **`Camera`** — component camera (thường gắn vào Entity riêng, nhìn chéo
  xuống thị trấn); đổi góc/zoom bằng cách dời Entity chứa camera.
- **`MeshRenderer` + `PrimitiveMesh`** — vẽ hình: `PrimitiveMesh.createCuboid /
  createSphere / createCylinder…` tạo khối hộp/cầu/trụ cho thân lính, đầu quái,
  súng, nhà; gán vào `MeshRenderer.mesh`.
- **Material** — màu/độ bóng của khối (vd `BlinnPhongMaterial`/`PBRMaterial`):
  giáp đen, đèn cyan phát sáng, da quái tím… đổi material là đổi màu trang bị.
- **Light** — `DirectLight` (nắng) + `AmbientLight` (sáng nền) gắn vào Entity
  trong scene; thiếu light thì khối 3D đen thui.

### Scene graph của game

```
Root
├─ World              (mặt đất, nhà, tường thành, cây, vật trang trí của area)
├─ Players            (Entity lính của người chơi + người chơi online khác)
├─ Enemies            (Entity quái đang sống trong đợt tấn công)
├─ Projectiles        (đạn vật lý bay, vệt chém, hiệu ứng trúng đích)
├─ Pickups            (đồ rơi trên map chờ nhặt: súng, giáp, hồi máu, tiền…)
└─ InventoryPreview   (scene riêng: nhân vật mẫu xoay để xem trang bị 3D)
```

Chia nhánh như vậy để dễ dọn theo đợt (xóa sạch `Enemies`/`Projectiles` khi qua
area), dễ ẩn/hiện preview mà không đụng trận đấu, và online chỉ cần đồng bộ
các Entity trong `Players`/`Enemies`/`Pickups`.

### Online: Galacean không có netcode sẵn

Galacean là engine render/scene, **không có sẵn multiplayer/netcode**. Phần
online của game là **WebSocket tự làm**: client `js/game.js` kết nối tới
`server/server.js` (Node, cổng 8787), gửi vị trí/hành động của mình và nhận
trạng thái người chơi khác/quái từ server để cập nhật Entity tương ứng.
Không có server thì game vẫn chơi đơn offline bình thường.

## Cách chơi

- **Home scene:** agent đang chọn đứng giữa căn cứ 3D (kéo để xoay), CP/level/
  XP + tiền xanh/ngọc đỏ/scrap trên cùng, thẻ Episode + 5 nút mode bên phải,
  nút **PLAY** lớn, thanh điều hướng dưới **Agents / Weapons / Home / Gear /
  Clan**, icon Shop/Nhiệm vụ/Vòng quay góc trên.
- **Scene đầy đủ:** Loading, Home, Episode (12 màn + 3 độ khó Thường/Khó/Bậc
  thầy), Modes, Agents (6 agent × 4 skin, chỉ số riêng), Weapons (36 loại),
  Gear/Túi đồ, Workshop (nâng vũ khí/giáp bằng tiền + scrap), Shop/Rương
  (tỉ lệ ghi rõ, chỉ tiền trong game), Clan/Phòng online (danh sách phòng thật
  từ server `/__rooms`), Nhiệm vụ, Vòng quay thưởng, Hồ sơ/Cài đặt, màn
  Victory/Defeat/Reward (sao/XP/thưởng, Chơi lại/Màn tiếp/Home, hồi sinh
  bằng ngọc khi thua offline). Bố cục học kiểu squad-shooter mobile nhưng tên
  game/agent/model/icon tự tạo, không sao chép asset của game nào.
- **5 mode chơi thật:** Campaign (12 Episode, 5 wave + Boss), Hunt (3 đợt
  elite + Boss, thưởng cao), Skirmish (wave vô tận tính điểm), Expedition
  (chuỗi 3 Episode nối tiếp, thưởng cuối chuỗi), Operations (phá 3 tháp pháo
  + giữ thành). Online phòng tách theo Episode + Mode + Độ khó.
- **Di chuyển:** joystick ảo / WASD. **Đánh/bắn:** tự ngắm mục tiêu gần nhất
  trong tầm vũ khí. **36 vũ khí** (6 nhóm × 6): cận chiến (dao găm, kiếm ngắn,
  katana, rìu, búa tạ, giáo), súng ngắn (ổ quay, bán tự động, liên thanh,
  giảm thanh, lục đôi, pháo tay), xả liên tục (tiểu liên, trường tự động,
  máy nhẹ, minigun quay nòng, trường xung, máy hạng nặng), shotgun (bơm, tự
  động, đôi nòng, trống, cắt ngắn, phun chùm), xa/chính xác (bán tự động,
  bắn tỉa, chống vật chất, cung, nỏ, nạp đạn), nặng/đặc biệt (phóng lựu,
  rocket, pháo cầm tay, súng lửa, súng băng, sóng xung kích). **Không có tia
  nối súng-quái:** đạn là viên vật lý bay thật + vỏ đạn + chớp lửa đầu nòng,
  tên lửa/lựu đạn vòng cung nổ diện rộng, mũi tên, vệt chém cận chiến,
  phun lửa/băng/sóng xung kích.
- **HUD bottom nhỏ:** thanh vũ khí cao ~60px dọc / ~56px ngang (bản cũ 90/78px):
  ô vũ khí đang cầm + 3 ô nhanh + ô "36 loại" + cooldown. **Chạm ô vũ khí
  đang cầm hoặc ô 36 loại** mở bảng chọn 36 vũ khí theo nhóm; chạm một vũ khí
  là cầm ngay + gán vào ô nhanh đã chọn, model trên tay đổi thật. Phím PC:
  1/2/3 ô nhanh, Q/E đổi vũ khí, Tab mở bảng.
- **CP** tính từ agent + sát thương vũ khí + cấp vũ khí/giáp + level; XP/level,
  scrap, vé quay, tiến độ Episode/nhiệm vụ dùng chung một save + đồng bộ server.
- **Giữ thành / nhặt đồ:** quái phá thành là thua; đồ rơi là Entity Pickup trên
  map, chạm là nhặt vào túi, thả/nhặt đồng bộ online.

### Inventory nối thẳng vào scene

- Túi đồ liệt kê đủ **36 vũ khí** + giáp/bình máu/lõi/ngọc; trang bị đổi
  Entity vũ khí/giáp trên agent thật trong GameScene và MenuScene.
- Preview 3D bằng Galacean scene riêng, xoay được, đổi theo vũ khí chọn.

## 12 Episode

1-1 Thị trấn đổ nát · 2-4 Sân thượng thành phố · 3-2 Rừng xanh · 4-1 Ga tàu ·
5-3 Sa mạc cổ thành · 5-2 Phố cổ · 7-1 Nhà máy container · 8-4 Tuyết trắng ·
9-3 Lâu đài pháo · 10-1 Đấu trường cầu đen · 11-2 Thành phố cháy ·
12-3 Đấu trường BOSS. Mở khóa dần, sao theo máu thành còn lại.

## Chơi offline 1 người

Không cần server, không cần mạng sau lần tải đầu:

- Mở `index.html` qua một static server bất kỳ (vd chạy `npm start` rồi mở
  `http://localhost:8787`, hoặc đẩy lên GitHub Pages), chọn chơi đơn.
- Bản Web là **PWA**: `manifest.webmanifest` + `sw.js` cache app shell
  (`index.html`, `js/game.js`, `vendor/galacean-engine.js`, icons) nên cài
  được lên màn hình chính điện thoại và mở offline. Service worker **không**
  cache WebSocket/API — online luôn đi qua mạng thật.

## Online nhiều người

### Cùng Wi-Fi (LAN) — cách đang dùng được

Server online là `server/server.js` (Node). Cách chạy:

1. Trên **máy tính** cùng mạng Wi-Fi với điện thoại, vào thư mục game và chạy:
   ```bash
   npm start
   # tương đương: node server/server.js
   ```
2. Xem địa chỉ IP LAN của máy tính (vd `192.168.1.10`).
3. Trên điện thoại mở trình duyệt vào:
   ```
   http://<IP-LAN>:8787
   ```
   vd `http://192.168.1.10:8787`. Nhiều điện thoại/máy cùng Wi-Fi mở cùng địa
   chỉ là vào chung phòng online.

### Nói thẳng về online từ xa

Người chơi hiện **chỉ dùng điện thoại, không có máy tính** để chạy server —
nên cách LAN ở trên chỉ dùng khi có máy tính chạy `node server/server.js`
cùng Wi-Fi. Muốn **online từ xa chỉ bằng điện thoại** thì cần triển khai thật:
đẩy client lên **GitHub Pages** + chạy server trên **Railway** (như các game
trước), và việc đó **chỉ làm sau khi được duyệt — hiện tại chưa đẩy GitHub,
chưa có bản online từ xa**. Trong lúc chờ, chơi đơn offline vẫn đầy đủ.

## Đóng gói đa nền tảng

Một codebase web duy nhất; `npm run build:web` gom bản tĩnh vào `www/`
(`index.html`, `js/`, `vendor/`, `icons/`, `manifest.webmanifest`, `sw.js`)
để Capacitor/Tauri bọc thành app native. **Dependency đóng gói chưa được cài
và chưa build APK/IPA/exe thật trong môi trường này** — các bước dưới là quy
trình chuẩn để chạy trên máy có đủ công cụ.

### Web / PWA

```bash
npm start            # node server/server.js — phục vụ game + online LAN, cổng 8787
```
Hoặc host thư mục này bằng static host bất kỳ (GitHub Pages…) cho bản offline;
online cần thêm server Node chạy riêng.

### Android (Capacitor)

Cần: Node.js, Android Studio + Android SDK.

```bash
npm install                 # cài @capacitor/cli ^7 (devDependency)
npm run build:web           # sinh www/
npx cap add android         # tạo project android/ (lần đầu)
npm run cap:sync            # build:web + đồng bộ www/ vào project native
npx cap open android        # mở Android Studio để chạy/build APK-AAB
```

### iOS (Capacitor)

Cần: **macOS** + Xcode (không build iOS trên Windows/Linux được).

```bash
npm install
npm run build:web
npx cap add ios             # tạo project ios/ (lần đầu)
npm run cap:sync
npx cap open ios            # mở Xcode để chạy/build IPA
```

### Windows / macOS / Linux (Tauri 2)

Cần: Node.js, Rust (rustup) và thư viện hệ thống của Tauri 2 theo từng hệ
(Windows: WebView2 + MSVC; macOS: Xcode Command Line Tools; Linux:
webkit2gtk-4.1 + libayatana-appindicator…). Cấu hình ở `src-tauri/`
(`tauri.conf.json` trỏ `frontendDist: ../www`, tự chạy `npm run build:web`
trước khi dev/build).

```bash
npm install                 # cài @tauri-apps/cli ^2 (devDependency)
npm run tauri:dev           # chạy app desktop để thử
npm run tauri:build         # đóng gói installer/exe cho hệ đang chạy
```

> App đóng gói (Capacitor/Tauri) chạy từ file local nên không tự có server
> online: chơi đơn offline thì đủ; muốn online trong app phải trỏ client tới
> server LAN cùng Wi-Fi hoặc server từ xa (Pages + Railway) sau khi triển khai.

## Cấu trúc thư mục

```
galacean-town-defense-online/  # thư mục dự án giữ nguyên tên cũ, game tên SQUAD GHOST
├─ index.html               # trang game (canvas + HUD + joystick)
├─ js/game.js               # logic game Galacean + client WebSocket
├─ vendor/galacean-engine.js# Galacean Engine đóng gói sẵn
├─ server/server.js         # server online Node (cổng 8787) + phục vụ file tĩnh
├─ manifest.webmanifest     # PWA: Squad Ghost, standalone
├─ sw.js                    # service worker cache app shell (không cache WS/API)
├─ icons/                   # icon-192.png, icon-512.png (vẽ bằng Python PIL)
├─ capacitor.config.ts      # appId vn.galacean.towndefense, webDir www
├─ scripts/build-web.mjs    # gom bản web tĩnh vào www/
├─ package.json             # start / build:web / cap:sync / tauri:dev / tauri:build
└─ src-tauri/               # Tauri 2: tauri.conf.json, Cargo.toml, src/main.rs…
```

## Giới hạn — chưa kiểm chứng thật

- **Chưa build thật** APK (Android), IPA (iOS), exe/installer
  (Windows/macOS/Linux): mới có cấu hình Capacitor/Tauri + script `build:web`;
  dependency đóng gói (`@capacitor/cli`, `@tauri-apps/cli`) chưa cài.
- **Chưa kiểm trên điện thoại thật**: PWA cài/mở offline, joystick chạm đa
  điểm, FPS trên máy yếu và online LAN từ điện thoại đều cần thử thật.
- **Chưa đẩy GitHub / chưa có online từ xa** (Pages + Railway) — chờ duyệt.
- Icon vẽ vector đơn giản bằng PIL (lính giáp đen đèn cyan + quái đầu to),
  không phải ảnh banner gốc.

## Mở rộng tối đa (popup/combo + scene mới + nâng cấp)

- **Popup damage/combo TRÊN ĐẦU QUÁI (một chỗ duy nhất):** số sát thương neo
  theo đầu quái đang bị đánh và đi theo quái (thường/crit/headshot/lửa/băng/
  nổ/cận chiến/hồi máu/bị đánh/loot/khiên), pool tối đa 40 popup tái dùng,
  bật/tắt + cỡ popup trong Hồ sơ (bản sửa này bật lại một lần cho save cũ,
  cỡ mặc định 115%). Pill COMBO xN nhỏ + tier + thanh thời gian neo sát ngay
  trên đầu quái (đáy pill cách điểm đầu quái ~30px), hàng trên số damage to rõ;
  quái sát đỉnh màn hình thì chữ lật xuống dưới đầu quái, không đè HUD trên.
  Mốc x5/x10/x25/x50/x100/x200/x300 + First Blood/
  Double/Triple/Quadra/Multi Kill/Kill Streak/Boss Slayer/phá giáp Boss hiện
  chữ to hàng trên nữa, cũng trên đầu quái — KHÔNG cột toast Combo bên trái,
  KHÔNG hộp Mốc combo ở dưới, KHÔNG banner combo giữa màn hình (thưởng mốc
  vẫn cộng tiền, hiện +tiền trên đầu quái). Combo giữ 4,5s, bị đánh chỉ giảm
  15% (không đứt ngay), shotgun/lục đôi mỗi viên trúng tính 1 combo cả online.
  Victory hiện combo tối đa/crit/tổng sát thương.
- **20 scene mới** (nút ⋯ ở Home mở lưới Tất cả tính năng): Kỹ năng Agent,
  Talent Tree (5 nhánh), Weapon Mods (6 khe × 4 bậc + đạn đặc biệt + sao tiến
  hóa vũ khí), Gear Set (4 bộ × 6 món, bonus set, rèn/tẩy dòng), Căn cứ 3D
  (5 nhà nâng cấp, nhà lớn theo cấp ở Home), Phòng tập đo DPS, Clan Hall
  (tạo/gia nhập/đóng góp/chat clan thật trên server), Xếp hạng, Bạn bè (mã
  TD-XXXXXX, mời vào phòng), Battle Pass mùa (30 cấp, cao cấp bằng ngọc trong
  game), Điểm danh/lịch sự kiện, Thành tựu, Hộp thư, Triệu hồi (tỉ lệ + pity
  30), Loadout 3 bộ, PvP Arena online người thật, Raid Boss, Tháp vô tận,
  Chợ đen xoay theo ngày, Thống kê/danh hiệu/nâng cấp Agent.
- **Kỹ năng kích hoạt từng agent** (nút ⚡ trong trận/phím F): khiên, lướt,
  hồi máu đồng đội, quá tải, nổ băng, bom khói — cooldown, nâng cấp, online
  đồng đội thấy hiệu ứng, server kiểm cooldown/hiệu quả.
- **Nâng cấp xuyên hệ:** mọi nâng cấp tăng CP thật, áp vào trận (sát thương/
  crit/tốc bắn/máu/tốc chạy/thưởng), server chặn trần powerMul/crit/level,
  save cũ tự migrate sang `save.v2` không mất tiền/tiến độ.
- **Mode mới:** Training (bia đo DPS), PvP (10 điểm thắng), Raid (Boss khổng
  lồ, thưởng theo đóng góp), Tower (tầng tăng dần, Boss mỗi 5 tầng) — cùng
  Campaign/Hunt/Skirmish/Expedition/Operations cũ, phòng online tách theo
  Episode + Mode + độ khó.

## Cấu trúc thư mục: dữ liệu tách khỏi model, TẤT CẢ model chia riêng theo loại

Dữ liệu (chỉ số) và model (dựng hình) tách nhau; `js/game.js` chỉ còn core
dùng chung (engine/scene/player/popup-combo/inventory/online), không còn hàm
dựng model dồn trong monolith. Registry `index.js` từng cây chỉ import/đăng
ký, không chứa code dựng model. Helper primitive/material dùng chung ở
`js/models/_shared/`.

```
js/
  game.js                  core dùng chung, gọi registry model
  data/                    DỮ LIỆU chỉ số, tách khỏi model
    weapons.js             36 vũ khí (nhóm/chỉ số)
    agents.js              6 agent + skin
    gear.js                bộ trang bị + khe
    base.js                nhà căn cứ
  maps/                    MAP từng area (theme/props/spawn/Town HP/wave layout)
    index.js               registry: chỉ import/gộp, không chứa dữ liệu map
    area-01/map.js ... đủ 108 thư mục area-01..108/map.js
  monsters/                QUÁI từng area (danh sách/boss/chỉ số/wave), KHÔNG cùng thư mục map
    index.js               registry: chỉ import/gộp
    area-01/monsters.js ... đủ 108 thư mục area-01..108/monsters.js
  models/                  TẤT CẢ model dựng code, mỗi loại/món một thư mục riêng
    index.js               registry tổng: chỉ re-export các cây con
    _shared/               helper primitive + sao cấp/phụ kiện mod dùng chung
    agents/<agent>/        6 agent (rex/nova/tank/volt/frost/blaze), skin/phụ kiện riêng
    weapons/<nhóm>/<vũ khí>/  36 vũ khí: melee/pistol/auto/shotgun/long/heavy × 6,
                           model + phụ kiện mod của vũ khí đó
    monsters/area-01..108/ 108 map, model quái/boss MỚI riêng theo theme map (không model cũ)
    gear/<bộ>-<món>/      24 món (4 bộ × 6 khe), gắn lên agent khi trang bị
    base/<nhà>/            5 nhà căn cứ (xưởng/kho/tháp canh/huấn luyện/y tế)
    pickups/<loại>/        6 loại (potion/armor/weapon-up/gem/coin/chest)
    props/<loại>/          65 loại đạo cụ (nhà/tường thành/cây/thùng/rào/pháo/container/
                           mặt đất/đường/cầu đen/lửa/đèn/đá... mỗi loại một thư mục)
    effects/<loại>/        16 loại hiệu ứng (đạn/mũi tên/rocket/nổ/lửa/băng/sóng/
                           chớp lửa/vỏ đạn/vệt chém/vòng xung/khiên/hồi máu/kỹ năng...)
    scenes/<scene>/        5 scene 3D (home/base/training/shop/clan-hall)
    teammates/<người>/     5 đồng đội (bao/lien/tam/kiem/yuki) model riêng từng người
```

Tổng 276 thư mục model. Mỗi area có biến thể model quái riêng theo theme
(mũ sắt thị trấn, kính sân thượng, vòng lá rừng, mũ ga tàu, khăn sa mạc, đèn
lồng phố cổ, giáp container, sừng băng, vương miện pháo đài, cầu đen đấu
trường, lửa cháy, sừng Boss đỏ). Server online đọc cùng
`js/maps/area-<x>/map.js` + `js/monsters/area-<x>/monsters.js` nên
quái/wave/spawn online khớp client.


## Danh sách 108 Area (96 ô từ ảnh mẫu + 12 area mới cùng phong cách, 9 chương × 12)

Mỗi area theme/quái/boss/model mới riêng, mở khóa nối tiếp, Episode lọc theo
chương + ô tìm kiếm cuộn danh sách, online phòng theo từng area, server spawn
đúng quái/boss. Save cũ 12 area tự migrate tiến độ sang 12 area đầu. Quái
khổng lồ mặc khố/giáp/quần da thú, tên/thiết kế tự tạo.

1. Area 1-1 — 🧅 Phố neon hành tây
2. Area 2-2 — 🗿 Sân thượng tượng nhiều tay
3. Area 3-3 — 🚆 Ga tàu zombie
4. Area 4-2 — 🌸 Chùa hoa anh đào
5. Area 5-3 — 🤖 Nhà máy robot
6. Area 6-3 — 🏜️ Sa mạc golem đá
7. Area 7-2 — 👽 Lab alien
8. Area 8-1 — 🦣 Tuyết yeti
9. Area 9-2 — 🦑 Cảng quái biển
10. Area 10-3 — ⚫ Đấu trường cầu đen
11. Area 11-2 — 🔥 Thành cháy titan
12. Area 12-4 — 👹 Đấu trường Boss tím
13. Area 13-1 — 👁️ Mái nhà quái mắt
14. Area 14-2 — 🐙 Dưới nước bạch tuộc
15. Area 15-3 — 🦀 Tàu biển cua khổng lồ
16. Area 16-1 — 🛸 Trạm vũ trụ robot
17. Area 17-2 — 🐍 Đền rừng rắn thần
18. Area 18-4 — 🏬 Mall mech
19. Area 19-1 — 🪱 Sa mạc sâu cát
20. Area 20-3 — 💎 Hang pha lê golem
21. Area 21-2 — 🕷️ Ga tàu nhện
22. Area 22-1 — 👻 Nhà ma hồn ma
23. Area 23-3 — ☣️ Nhà máy độc
24. Area 24-4 — 🌋 Dung nham golem lửa
25. Area 25-1 — 🌺 Vườn hoa quái
26. Area 26-2 — 🏰 Lâu đài khổng lồ
27. Area 27-3 — 🛣️ Cao tốc quái
28. Area 28-4 — 🐀 Cống xanh
29. Area 29-1 — ✈️ Sân bay quái thú
30. Area 30-2 — 🏗️ Công trường robot
31. Area 31-3 — 🏛️ Bảo tàng tượng sống
32. Area 32-4 — 🛍️ Mall thang cuốn
33. Area 33-1 — 🤡 Hội chợ hề
34. Area 34-2 — 🌉 Cầu quái biển
35. Area 35-3 — 🕸️ Nữ hoàng nhện tím
36. Area 36-4 — 🪖 Căn cứ quân sự
37. Area 37-1 — 🐺 Phố cũ chó mắt đỏ
38. Area 38-2 — 🌲 Rừng xanh quái
39. Area 39-3 — 🏮 Phố cổ đèn lồng
40. Area 40-4 — 🐙 Sân thượng bạch tuộc
41. Area 41-1 — ⛩️ Chùa sư tử đá
42. Area 42-2 — 📦 Kho container robot
43. Area 43-3 — 🏺 Sa mạc cổ thành xác ướp
44. Area 44-4 — 🛸 Lab alien chúa
45. Area 45-1 — 🧊 Tuyết băng golem
46. Area 46-2 — 🦀 Cảng cua biển
47. Area 47-3 — 🌑 Đấu trường cầu đen chúa
48. Area 48-4 — 👹 Thành cháy titan đỏ
49. Area 49-1 — 🏥 Bệnh viện bỏ hoang
50. Area 50-2 — 🚇 Hầm metro
51. Area 51-3 — ⚡ Nhà máy điện
52. Area 52-4 — 🌊 Đập nước quái
53. Area 53-1 — 🛢️ Giàn khoan dầu
54. Area 54-2 — 🌕 Căn cứ mặt trăng
55. Area 55-3 — 🔴 Thuộc địa sao Hỏa
56. Area 56-4 — 🐸 Đầm lầy quái
57. Area 57-1 — ⚰️ Nghĩa trang ma
58. Area 58-2 — 🍄 Rừng nấm độc
59. Area 59-3 — 🌋 Đảo núi lửa
60. Area 60-4 — 🏴‍☠️ Cảng cướp biển
61. Area 61-1 — 🌿 Nhà kính cây ăn thịt
62. Area 62-2 — 🐝 Hangar ong khổng lồ
63. Area 63-3 — 🦖 Ga metro khủng long
64. Area 64-4 — 🐉 Giàn khoan quái biển dài
65. Area 65-1 — 🛕 Đền cổ golem đá
66. Area 66-2 — 🤖 Cầu neon robot bay
67. Area 67-3 — 🟢 Cống độc blob
68. Area 68-4 — 📡 Trạm radar yeti sừng
69. Area 69-1 — 🦀 Tàu hàng cua khổng lồ
70. Area 70-2 — 🦕 Bảo tàng khủng long sống
71. Area 71-3 — 🦾 Kho hàng mech giáp
72. Area 72-4 — 🥚 Tổ alien nhện trứng
73. Area 73-1 — 🧱 Tường thành khổng lồ cười
74. Area 74-2 — 🏘️ Phố cổ khổng lồ bò
75. Area 75-3 — 🌳 Rừng khổng lồ tóc vàng
76. Area 76-4 — 🏰 Lâu đài đêm khổng lồ
77. Area 77-1 — 🛡️ Tường thành khổng lồ giáp cơ
78. Area 78-2 — ⛲ Quảng trường ogre béo
79. Area 79-3 — 🔥 Làng cháy khổng lồ đỏ
80. Area 80-4 — 🦴 Hang pha lê thú xương
81. Area 81-1 — 🦍 Nông trại gorilla cầm đá
82. Area 82-2 — 🏯 Cổng thành khổng lồ
83. Area 83-3 — 💨 Thành cháy khổng lồ hơi nước
84. Area 84-4 — 🌾 Đồng cỏ Boss khổng lồ
85. Area 85-1 — 🎡 Hội chợ đêm hề nhện
86. Area 86-2 — 🦂 Nhà máy dầu sa mạc bọ cạp
87. Area 87-3 — 🐂 Hang băng minotaur
88. Area 88-4 — 🦟 Sân bay muỗi khổng lồ
89. Area 89-1 — 🪴 Nhà kính cây ăn thịt tím
90. Area 90-2 — 😈 Thành núi lửa quỷ lửa
91. Area 91-3 — 🦈 Cảng tàu cá mập
92. Area 92-4 — 🕷️ Metro nhện nâu
93. Area 93-1 — 👁️ Sân thượng neon robot nhện mắt
94. Area 94-2 — 🪱 Phố đổ nát sâu khổng lồ
95. Area 95-3 — 🗿 Đền rừng tượng thần
96. Area 96-4 — 🥚 Tổ alien nhện trứng đỏ
97. Area 97-1 — 🐙 Chợ đêm bạch tuộc
98. Area 98-2 — 🐲 Sàn cảng trên mây rồng cơ khí
99. Area 99-3 — 🐉 Đấu trường La Mã hydra
100. Area 100-4 — 🦗 Công trường cảng bọ ngựa
101. Area 101-1 — 🧠 Lab não bạch tuộc
102. Area 102-2 — ⛏️ Mỏ dung nham quỷ
103. Area 103-3 — 🚡 Núi tuyết cáp treo yeti
104. Area 104-4 — 🐛 Metro rết khổng lồ
105. Area 105-1 — 🔺 Kim tự tháp nhân sư
106. Area 106-2 — 🪼 Mái nhà bão robot sứa
107. Area 107-3 — 🪸 Đường hầm dưới nước bạch tuộc san hô
108. Area 108-4 — 🟣 Tổ alien tím nhện trứng

## Đồng đội (5 người mới)

- Mở khóa ở Home (nút **👥 Đồng đội**): BẢO đỡ đòn, LIÊN xả đạn, TÂM bắn tỉa, KIẾM cận chiến, YUKI hỗ trợ/hồi máu.
  Khóa hiện silhouette + giá tiền/ngọc + Area yêu cầu; mở rồi lưu save.
- Dùng chung inventory/tiền/ngọc/XP với nhân vật chính; mỗi người cấp/sao/CP riêng, trang bị 1 trong 36 vũ khí
  + gear từ túi chung (không trùng món đang đeo của nhân vật chính/đồng đội khác), đổi skin, nâng cấp/tăng sao.
- Đội hình tối đa 5, xem trước 3D cả đội ở Home, bật/tắt mang vào trận.
- Vào map area đồng đội tự chiến đấu: bám đội hình, tự chọn mục tiêu, giữ tầm theo vũ khí, đạn vật lý/chém thật,
  popup damage/combo trên đầu quái, kỹ năng riêng cooldown 12s (hồi máu/khiên/bão đạn/xuyên giáp/chém xoáy),
  thanh máu trên đầu, gục hồi sinh sau 6s, nhặt loot chung túi.
- Online: đồng đội hiện cho người khác thấy, server tính damage đồng đội (chặn trần sức mạnh),
  không tính là người chơi trong danh sách online/chat.
- Model riêng: `js/models/teammates/<từng người>/model.js`, dữ liệu `js/data/teammates.js`.
