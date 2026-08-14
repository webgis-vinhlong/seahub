const VERSION = "1.0.0-demo";
const nf = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
const now = new Date("2026-08-14T09:30:00+07:00");

const sensorDefs = [
  { key: "temperature", short: "TEMP", label: "Nhiệt độ", unit: "°C", value: 29.4, min: 24, max: 32, color: "#f3ad55" },
  { key: "salinity", short: "SAL", label: "Độ mặn", unit: "‰", value: 24.8, min: 15, max: 30, color: "#3f83b9" },
  { key: "ph", short: "pH", label: "Độ pH", unit: "pH", value: 7.84, min: 7.5, max: 8.5, color: "#8d6ec8" },
  { key: "do", short: "DO", label: "Oxy hòa tan", unit: "mg/L", value: 5.7, min: 4, max: 9, color: "#0d806f" },
  { key: "turbidity", short: "NTU", label: "Độ đục", unit: "NTU", value: 18.6, min: 0, max: 25, color: "#d75f52" }
];

const stations = [
  { id:"ST-01", name:"Trạm Cửa sông", module:"M-01 · M-02", battery:86, signal:-67, last:"32 giây trước", status:"online" },
  { id:"ST-02", name:"Trạm Giữa bè", module:"M-03 · M-04", battery:73, signal:-72, last:"48 giây trước", status:"online" },
  { id:"ST-03", name:"Trạm Ven bờ", module:"M-05 · M-06", battery:91, signal:-64, last:"1 phút trước", status:"online" },
  { id:"ST-04", name:"Trạm Đối chứng", module:"M-07", battery:42, signal:-88, last:"8 phút trước", status:"warning" }
];

const lots = [
  { id:"H26-01", name:"Lô hàu giống A", treatment:"NT-A · Dây treo", module:"M-01, M-02", substrate:"GT-V01–V24", seed:"Trại giống Cần Giờ", start:"12/03/2026", harvest:"28/09/2026", days:155, progress:67, survival:91.8, status:"Đang nuôi", statusClass:"ok", rfid:"E280-11A0-00C1", coord:"10.0534, 106.7221" },
  { id:"H26-02", name:"Lô hàu giống B", treatment:"NT-B · Khay HDPE", module:"M-03, M-04", substrate:"GT-H01–H20", seed:"HTX Thạnh Phước", start:"18/03/2026", harvest:"05/10/2026", days:149, progress:64, survival:88.4, status:"Theo dõi", statusClass:"warn", rfid:"E280-11A0-00C2", coord:"10.0528, 106.7230" },
  { id:"H26-03", name:"Lô đối chứng", treatment:"ĐC · Vỏ hàu", module:"M-05", substrate:"GT-O01–O16", seed:"Trại giống Cần Giờ", start:"25/03/2026", harvest:"12/10/2026", days:142, progress:61, survival:93.1, status:"Ổn định", statusClass:"ok", rfid:"E280-11A0-00C3", coord:"10.0522, 106.7242" },
  { id:"H25-04", name:"Lô thương phẩm D", treatment:"NT-A · Dây treo", module:"M-06, M-07", substrate:"GT-V25–V48", seed:"HTX Thạnh Phước", start:"08/11/2025", harvest:"30/06/2026", days:234, progress:100, survival:86.9, status:"Đã thu hoạch", statusClass:"neutral", rfid:"E280-11A0-00B9", coord:"10.0517, 106.7251" }
];

const seedLogs = [
  { id:7, date:"14/08/2026", time:"08:20", type:"Đo đối chứng", icon:"↔", lot:"H26-02", module:"M-04", author:"Trần Minh Khoa", note:"Đo tay tại độ sâu 0,5 m: nhiệt độ 29,6 °C; pH 7,81; DO 5,5 mg/L. Sai số so với trạm ST-02 nằm trong giới hạn chấp nhận.", tags:["QC", "Đo tay"] },
  { id:6, date:"14/08/2026", time:"06:45", type:"Kiểm tra giá thể", icon:"◇", lot:"H26-01", module:"M-01", author:"Nguyễn Thị Lan", note:"Vệ sinh bám bẩn nhẹ trên 6 dây treo. Không phát hiện hàu chết bất thường; bổ sung ảnh kiểm chứng tại hiện trường.", tags:["Thao tác", "Hình ảnh"] },
  { id:5, date:"13/08/2026", time:"16:10", type:"Hiệu chuẩn cảm biến", icon:"◎", lot:"H26-03", module:"ST-03", author:"Lê Quốc An", note:"Hiệu chuẩn pH 2 điểm bằng dung dịch chuẩn 7,00 và 10,01. Độ lệch trước hiệu chuẩn +0,08; sau hiệu chuẩn +0,01.", tags:["Cảm biến", "Hiệu chuẩn"] },
  { id:4, date:"13/08/2026", time:"09:35", type:"Lấy mẫu vi sinh", icon:"✦", lot:"H26-02", module:"M-03", author:"Phạm Hồng Vân", note:"Lấy 3 mẫu nước và 3 mẫu mô, mã niêm phong VS-260813-01 đến 06; bảo quản lạnh 4 °C và chuyển phòng thí nghiệm lúc 11:00.", tags:["Vi sinh", "Mẫu lạnh"] },
  { id:3, date:"12/08/2026", time:"15:00", type:"Sinh trắc định kỳ", icon:"⌁", lot:"H26-01", module:"M-02", author:"Trần Minh Khoa", note:"Đo 30 cá thể: chiều dài trung bình 63,4 mm; khối lượng trung bình 42,8 g; tỷ lệ sống ước tính 91,8%.", tags:["Sinh học", "30 cá thể"] }
];

const traceEvents = {
  "H26-01": [
    ["Khởi tạo lô & tiếp nhận giống", "12/03/2026 · 07:30", "240.000 con giống; kiểm tra cảm quan đạt yêu cầu."],
    ["Gắn giá thể và thả nuôi", "13/03/2026 · 06:15", "24 dây treo, module M-01 và M-02; tọa độ đã xác thực."],
    ["Sinh trắc lần 3", "12/08/2026 · 15:00", "Chiều dài TB 63,4 mm; khối lượng TB 42,8 g."],
    ["Đánh giá gần nhất", "14/08/2026 · 08:20", "Môi trường ổn định; tỷ lệ sống 91,8%; không có cảnh báo nghiêm trọng."]
  ],
  "H26-02": [
    ["Khởi tạo lô & tiếp nhận giống", "18/03/2026 · 08:10", "200.000 con giống từ HTX Thạnh Phước."],
    ["Bố trí nghiệm thức", "19/03/2026 · 06:40", "20 khay HDPE, module M-03 và M-04."],
    ["Lấy mẫu vi sinh", "13/08/2026 · 09:35", "6 mẫu đã niêm phong và chuyển phòng thí nghiệm."],
    ["Cảnh báo độ đục", "14/08/2026 · 08:05", "Độ đục đạt 28,4 NTU trong 22 phút; đã tăng tần suất theo dõi."]
  ],
  "H26-03": [
    ["Khởi tạo lô đối chứng", "25/03/2026 · 07:50", "160.000 con giống; giá thể vỏ hàu tái sử dụng."],
    ["Gắn mã RFID", "25/03/2026 · 09:20", "Định danh E280-11A0-00C3; kiểm tra đọc ở khoảng cách 2,5 m."],
    ["Hiệu chuẩn trạm ST-03", "13/08/2026 · 16:10", "Cảm biến pH sau chuẩn sai lệch +0,01."],
    ["Đánh giá gần nhất", "14/08/2026 · 08:20", "Tỷ lệ sống 93,1%; trạng thái ổn định."]
  ]
};

const state = {
  page: location.hash.replace("#", "") || "overview",
  live: true,
  sensorValues: Object.fromEntries(sensorDefs.map(s => [s.key, s.value])),
  selectedTrace: new URLSearchParams(location.search).get("lot") || "H26-01",
  logs: load("seahub-logs", seedLogs),
  theme: localStorage.getItem("seahub-theme") || "light"
};

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
}
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function esc(value) { return String(value ?? "").replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c])); }
function statusFor(sensor, value) {
  const margin = (sensor.max - sensor.min) * .08;
  if (value < sensor.min || value > sensor.max) return ["Vượt ngưỡng", "bad"];
  if (value < sensor.min + margin || value > sensor.max - margin) return ["Cận ngưỡng", "warn"];
  return ["Tối ưu", "ok"];
}
function seedSeries(base, length=24, amplitude=.7, phase=0) {
  return Array.from({length}, (_,i) => +(base + Math.sin((i+phase)/3)*amplitude + Math.sin((i+phase)*1.7)*amplitude*.22).toFixed(2));
}
function sparkline(values, color) {
  const min=Math.min(...values), max=Math.max(...values), span=max-min || 1;
  const pts=values.map((v,i)=>`${(i/(values.length-1)*100).toFixed(1)},${(30-(v-min)/span*25).toFixed(1)}`).join(" ");
  return `<svg class="spark" viewBox="0 0 100 32" preserveAspectRatio="none" style="--accent:${color}"><polyline points="${pts}"/></svg>`;
}
function lineChart(series) {
  const all=series.flatMap(s=>s.values), min=Math.min(...all), max=Math.max(...all), span=max-min || 1;
  const mapPts=values=>values.map((v,i)=>`${36+i*(452/(values.length-1))},${190-(v-min)/span*145}`).join(" ");
  return `<svg class="chart-svg" viewBox="0 0 520 220" role="img" aria-label="Biểu đồ xu thế cảm biến">
    ${[45,81,117,153,189].map(y=>`<line class="gridline" x1="36" y1="${y}" x2="488" y2="${y}"/>`).join("")}
    ${[0,6,12,18,23].map((v,i)=>`<text x="${36+i*113}" y="210">${String(v).padStart(2,"0")}:00</text>`).join("")}
    ${series.map(s=>`<polyline points="${mapPts(s.values)}" fill="none" stroke="${s.color}" stroke-width="2.2" vector-effect="non-scaling-stroke"/>`).join("")}
  </svg>`;
}
function kpi(label,value,foot,code,color="#0d806f",soft="#dff7ef") {
  return `<article class="card kpi" style="--accent:${color};--accent-soft:${soft}"><div class="kpi-label"><span>${label}</span><i class="kpi-icon">${code}</i></div><div class="kpi-value">${value}</div><div class="kpi-foot">${foot}</div></article>`;
}
function sectionHead(title,desc,actions="") {
  return `<div class="section-head"><div><h2>${title}</h2>${desc?`<p>${desc}</p>`:""}</div>${actions?`<div class="section-head-actions">${actions}</div>`:""}</div>`;
}
function sensorCards() {
  return sensorDefs.map((s,i)=>{
    const v=state.sensorValues[s.key], status=statusFor(s,v), values=seedSeries(v,18,(s.max-s.min)*.04,i);
    return `<article class="card metric" data-sensor="${s.key}" style="--accent:${s.color}"><div class="metric-head"><span class="metric-name">${s.label}</span><span class="status-badge ${status[1]}">${status[0]}</span></div><div class="metric-value"><b>${nf.format(v)}</b><span>${s.unit}</span></div>${sparkline(values,s.color)}<small>Ngưỡng ${s.min}–${s.max} ${s.unit}</small></article>`;
  }).join("");
}

function renderOverview() {
  const temp=seedSeries(state.sensorValues.temperature,24,.65), sal=seedSeries(state.sensorValues.salinity,24,1.1,4), oxygen=seedSeries(state.sensorValues.do,24,.32,2);
  return `<div class="hero-strip"><div class="hero-copy"><span class="kicker">VÙNG NUÔI THẠNH PHƯỚC · BẾN TRE</span><h2>Mỗi con hàu có một hành trình dữ liệu đáng tin cậy.</h2><p>Hợp nhất quan trắc môi trường, thao tác kỹ thuật và hồ sơ lô nuôi trên một mặt phẳng vận hành — từ giá thể đến ngày thu hoạch.</p></div><div class="hero-meta"><div class="hero-stat"><small>Lô đang theo dõi</small><b>03</b></div><div class="hero-stat"><small>Thiết bị trực tuyến</small><b>19/20</b></div><div class="hero-stat"><small>Dữ liệu hợp lệ</small><b>97,6%</b></div><div class="hero-stat"><small>Chu kỳ ghi</small><b>05 phút</b></div></div></div>
  ${sectionHead("Ảnh chụp vận hành","Cập nhật tự động từ bốn trạm quan trắc")}
  <div class="grid kpi-grid">${kpi("Tổng cá thể ước tính","548.200","<span class='trend-up'>↑ 2,4%</span> so với tháng trước","POP")}${kpi("Tỷ lệ sống trung bình","91,1%","Mục tiêu đề tài ≥ 85%","SURV","#3f83b9","#e4f1fa")}${kpi("Cảnh báo cần xử lý","02","1 độ đục · 1 pin yếu","ALRT","#d75f52","#ffebe7")}${kpi("Nhật ký tháng này","38","<span class='trend-up'>94,7%</span> ghi nhận đúng hạn","LOG","#8d6ec8","#eee8f8")}</div>
  ${sectionHead("Chất lượng nước trực tiếp","Giá trị mới nhất lúc 09:30 · dữ liệu mô phỏng",`<button class="btn btn-secondary" data-nav="sensors">Mở trạm IoT →</button>`)}
  <div class="metric-row">${sensorCards()}</div>
  <div class="grid two-col" style="margin-top:14px"><article class="card card-pad chart-card"><div class="chart-head"><div><h3>Xu thế môi trường 24 giờ</h3><p>Chuẩn hóa theo thời gian trạm ICT (+07:00)</p></div><div class="segmented"><button class="active">24H</button><button>7N</button><button>30N</button></div></div>${lineChart([{values:temp,color:"#f3ad55"},{values:sal,color:"#3f83b9"},{values:oxygen,color:"#0d806f"}])}<div class="legend"><span><i style="background:#f3ad55"></i>Nhiệt độ</span><span><i style="background:#3f83b9"></i>Độ mặn</span><span><i style="background:#0d806f"></i>DO</span></div></article>
  <article class="card card-pad"><div class="chart-head"><div><h3>Cảnh báo & khuyến nghị</h3><p>Ưu tiên theo tác động lên lô nuôi</p></div><span class="badge warn">02 mở</span></div><div class="alert-list"><div class="alert-item"><span class="alert-mark">!</span><div><b>Độ đục cao tại ST-02</b><p>28,4 NTU trong 22 phút. Kiểm tra dòng chảy và hạn chế thao tác trên module M-03.</p></div><time>08:05</time></div><div class="alert-item"><span class="alert-mark">↯</span><div><b>Pin trạm ST-04 còn 42%</b><p>Dự kiến còn 5 ngày vận hành. Lên lịch kiểm tra tấm quang điện.</p></div><time>07:40</time></div><div class="alert-item"><span class="alert-mark" style="background:var(--mint-soft);color:var(--sea)">✓</span><div><b>Đối chiếu đo tay đạt</b><p>5/5 biến số nằm trong giới hạn sai số kiểm soát.</p></div><time>Hôm qua</time></div></div></article></div>
  ${sectionHead("Bản đồ module","Sơ đồ vị trí tương đối trong vùng thực nghiệm")}
  <article class="card card-pad"><div class="map"><div class="land"></div><div class="channel"></div><span class="map-label" style="left:7%;top:18%">BỜ THẠNH PHƯỚC</span><span class="map-label" style="left:55%;top:12%">HƯỚNG CỬA SÔNG →</span>${lots.slice(0,3).map((l,i)=>`<button class="map-pin ${i===1?"warning":""}" style="left:${48+i*13}%;top:${22+i*19}%" data-lot="${l.id}" title="${l.name}"><span>${i+1}</span></button>`).join("")}<div class="map-key"><span><i style="background:var(--sea)"></i>Vận hành ổn định</span><span><i style="background:var(--sand)"></i>Cần theo dõi</span></div></div></article>`;
}

function renderSensors() {
  const series=sensorDefs.map((s,i)=>({values:seedSeries(state.sensorValues[s.key],30,(s.max-s.min)*.035,i*2),color:s.color}));
  return `${sectionHead("Mạng trạm quan trắc","Mô phỏng luồng ESP32/LoRa → Gateway → SeaHub",`<button class="btn ${state.live?"btn-danger":"btn-mint"}" id="toggle-live">${state.live?"Tạm dừng mô phỏng":"Bắt đầu mô phỏng"}</button>`)}
  <div class="metric-row">${sensorCards()}</div>
  <div class="grid two-col" style="margin-top:14px"><article class="card card-pad chart-card"><div class="chart-head"><div><h3>Luồng dữ liệu đa biến</h3><p>30 chu kỳ gần nhất · khoảng ghi 5 phút</p></div><span class="badge ok">97,6% hợp lệ</span></div>${lineChart(series)}<div class="legend">${sensorDefs.map(s=>`<span><i style="background:${s.color}"></i>${s.label}</span>`).join("")}</div></article><article class="card card-pad"><div class="chart-head"><div><h3>Kiểm soát chất lượng</h3><p>Quy tắc kiểm tra dữ liệu gần nhất</p></div></div><div class="activity-list"><div class="activity-item"><span class="alert-mark" style="background:var(--mint-soft);color:var(--sea)">98</span><div><b>Tính đầy đủ</b><p>1.405 / 1.440 bản ghi trong 24 giờ</p></div><time>97,6%</time></div><div class="activity-item"><span class="alert-mark" style="background:#e4f1fa;color:#3f83b9">05</span><div><b>Ngoại lệ phát hiện</b><p>Hampel window 7 điểm; chưa xóa dữ liệu gốc</p></div><time>0,35%</time></div><div class="activity-item"><span class="alert-mark" style="background:var(--mint-soft);color:var(--sea)">OK</span><div><b>Đo tay đối chứng</b><p>Sai số trung bình pH 0,03 · DO 0,18 mg/L</p></div><time>Đạt</time></div><div class="activity-item"><span class="alert-mark">!</span><div><b>Gói tin đến muộn</b><p>ST-04 có 11 bản ghi trễ trên 15 phút</p></div><time>11</time></div></div></article></div>
  ${sectionHead("Thiết bị hiện trường","4 trạm · 20 cảm biến · kết nối LoRaWAN giả lập")}
  <div class="grid kpi-grid">${stations.map(s=>`<article class="card station-card"><div class="station-card-head"><span class="station-icon">${s.id.slice(-2)}</span><span class="badge ${s.status==="online"?"ok":"warn"}">${s.status==="online"?"Trực tuyến":"Suy giảm"}</span></div><h3>${s.name}</h3><p>${s.module} · RSSI ${s.signal} dBm · ${s.last}</p><div class="battery"><span>Pin ${s.battery}%</span><div class="battery-bar"><i style="width:${s.battery}%;${s.battery<50?"background:var(--sand)":""}"></i></div></div></article>`).join("")}</div>
  ${sectionHead("Kiến trúc thu nhận dữ liệu","Thiết kế có thể chuyển từ mô phỏng sang phần cứng thật")}
  <article class="card card-pad"><div class="grid three-col"><div><span class="kicker">01 · HIỆN TRƯỜNG</span><h3 style="margin:8px 0">Cảm biến chống ăn mòn</h3><p style="color:var(--muted);font-size:10px;line-height:1.7">Nhiệt độ, độ mặn, pH, DO và độ đục. Hiệu chuẩn định kỳ, ghi cả giá trị thô và cờ chất lượng.</p></div><div><span class="kicker">02 · TRUYỀN DẪN</span><h3 style="margin:8px 0">ESP32 · LoRa · 4G</h3><p style="color:var(--muted);font-size:10px;line-height:1.7">Bộ đệm tại biên, mã thời gian, thử gửi lại khi mất mạng và đồng bộ theo gói dữ liệu.</p></div><div><span class="kicker">03 · NỀN TẢNG</span><h3 style="margin:8px 0">Chuẩn hóa & cảnh báo</h3><p style="color:var(--muted);font-size:10px;line-height:1.7">Dữ liệu gắn với trạm, module, lô và nghiệm thức; không tự động diễn giải khoa học khi chưa được xác nhận.</p></div></div></article>`;
}

function lotRows(filter="") {
  const q=filter.toLowerCase();
  return lots.filter(l=>Object.values(l).join(" ").toLowerCase().includes(q)).map(l=>`<tr data-lot="${l.id}"><td><span class="id">${l.id}</span><br><small>${l.name}</small></td><td>${l.treatment}</td><td>${l.module}<br><small>${l.substrate}</small></td><td>${l.start}</td><td><div style="display:grid;grid-template-columns:1fr 28px;gap:8px;align-items:center"><div class="progress"><i style="width:${l.progress}%"></i></div><small>${l.progress}%</small></div></td><td>${nf.format(l.survival)}%</td><td><span class="badge ${l.statusClass}">${l.status}</span></td></tr>`).join("");
}
function renderLots() {
  return `${sectionHead("Quản lý lô & module","Định danh xuyên suốt từ nguồn giống đến sản phẩm",`<button class="btn" data-demo-action="new-lot">＋ Tạo lô mới</button>`)}
  <div class="grid kpi-grid">${kpi("Tổng lô","04","03 đang nuôi · 01 đã thu","LOT")}${kpi("Module sử dụng","07/08","Công suất khai thác 87,5%","MOD","#3f83b9","#e4f1fa")}${kpi("Giá thể định danh","84","100% có mã duy nhất","SUB","#8d6ec8","#eee8f8")}${kpi("Sinh khối dự kiến","7,42 tấn","Kỳ thu gần nhất 28/09","BIO","#f3ad55","#fff0dc")}</div>
  ${sectionHead("Danh mục lô","Chọn một dòng để xem hồ sơ chi tiết",`<input id="lot-search" class="field search" placeholder="Tìm mã lô, module, giá thể…" aria-label="Tìm lô"><select id="lot-status" class="select" aria-label="Lọc trạng thái"><option value="">Tất cả trạng thái</option><option>Đang nuôi</option><option>Theo dõi</option><option>Ổn định</option><option>Đã thu hoạch</option></select>`)}
  <article class="card table-wrap"><table class="table"><thead><tr><th>Lô nuôi</th><th>Nghiệm thức</th><th>Module / giá thể</th><th>Ngày thả</th><th>Tiến độ</th><th>Tỷ lệ sống</th><th>Trạng thái</th></tr></thead><tbody id="lot-body">${lotRows()}</tbody></table></article>
  ${sectionHead("Ma trận bố trí nghiệm thức","Cấu trúc giúp so sánh có đối chứng")}
  <div class="grid three-col">${lots.slice(0,3).map((l,i)=>`<article class="card card-pad"><span class="kicker">${l.id} · NHÓM ${i===2?"ĐỐI CHỨNG":String.fromCharCode(65+i)}</span><h3 style="margin:9px 0">${l.treatment}</h3><p style="color:var(--muted);font-size:10px;line-height:1.7">${l.module} · ${l.substrate}<br>Nguồn giống: ${l.seed}</p><div class="progress" style="margin-top:14px"><i style="width:${l.progress}%"></i></div></article>`).join("")}</div>`;
}

function renderJournal() {
  const grouped=state.logs.reduce((acc,l)=>{(acc[l.date] ||= []).push(l); return acc},{});
  return `${sectionHead("Nhật ký hiện trường","Dữ liệu được lưu trong trình duyệt của thiết bị này",`<button class="btn btn-secondary" data-action="export-journal">↓ Xuất CSV</button>`)}
  <div class="journal-layout"><div>${Object.entries(grouped).map(([date,items])=>`<div class="journal-day">${date===new Intl.DateTimeFormat("vi-VN").format(now)?"HÔM NAY · ":""}${date}</div>${items.map(l=>`<article class="card log-card"><span class="log-icon">${l.icon}</span><div><h3>${esc(l.type)} · <span class="id">${esc(l.lot)}</span></h3><p>${esc(l.note)}</p><div class="log-tags"><span class="badge neutral">${esc(l.module)}</span>${l.tags.map(t=>`<span class="badge ok">${esc(t)}</span>`).join("")}</div></div><div class="log-time"><b>${esc(l.time)}</b>${esc(l.author)}</div></article>`).join("")}`).join("")}</div>
  <aside><form id="journal-form" class="card card-pad form-card"><div class="chart-head"><div><h3>Ghi nhận thao tác mới</h3><p>Tự động gắn thời gian và người nhập</p></div><span class="badge ok">Offline</span></div><div class="form-group"><label for="log-type">Loại thao tác</label><select id="log-type" required><option>Kiểm tra giá thể</option><option>Đo đối chứng</option><option>Hiệu chuẩn cảm biến</option><option>Lấy mẫu vi sinh</option><option>Sinh trắc định kỳ</option><option>Ghi nhận bất thường</option></select></div><div class="grid equal-col"><div class="form-group"><label for="log-lot">Lô nuôi</label><select id="log-lot">${lots.slice(0,3).map(l=>`<option>${l.id}</option>`).join("")}</select></div><div class="form-group"><label for="log-module">Module</label><select id="log-module">${[1,2,3,4,5,6,7].map(i=>`<option>M-${String(i).padStart(2,"0")}</option>`).join("")}</select></div></div><div class="form-group"><label for="log-note">Nội dung ghi nhận</label><textarea id="log-note" required placeholder="Mô tả thao tác, kết quả và bất thường…"></textarea></div><div class="form-group"><label for="log-author">Người thực hiện</label><input id="log-author" value="Nguyễn Thị Lan" required></div><button class="btn btn-mint" type="submit" style="width:100%">Lưu vào nhật ký</button><p style="color:var(--muted);font-size:8px;line-height:1.6">Bản mô phỏng lưu cục bộ. Khi tích hợp backend, bản ghi cần chữ ký số, phiên bản và dấu vết kiểm toán.</p></form></aside></div>`;
}

function fallbackQr(text) {
  let seed=[...text].reduce((a,c)=>((a<<5)-a+c.charCodeAt(0))|0,0);
  const cells=Array.from({length:441},(_,i)=>{ seed=(seed*1664525+1013904223)|0; const x=i%21,y=Math.floor(i/21); const finder=(x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13); const ring=finder&&((x%14===0)||(y%14===0)||(x%14===6)||(y%14===6)); const core=finder&&!ring&&x%14>1&&x%14<5&&y%14>1&&y%14<5; return ring||core||(seed>>>30)&1; });
  return `<div class="fake-qr" aria-label="Mã QR mô phỏng">${cells.map(on=>`<i class="${on?"on":""}"></i>`).join("")}</div>`;
}
function traceRecord(id) {
  const lot=lots.find(l=>l.id===id) || lots[0], events=traceEvents[lot.id] || traceEvents["H26-01"];
  return `<article class="card trace-record"><div class="record-head"><div><h2>${lot.name}</h2><p>Hồ sơ truy xuất công khai · cập nhật 14/08/2026 09:30</p></div><span class="badge ${lot.statusClass}">${lot.status}</span></div><div class="record-grid"><aside class="identity"><dl><div><dt>Mã lô</dt><dd class="id">${lot.id}</dd></div><div><dt>RFID EPC</dt><dd class="id">${lot.rfid}</dd></div><div><dt>Vị trí vùng nuôi</dt><dd>${lot.coord}</dd></div><div><dt>Nguồn giống</dt><dd>${lot.seed}</dd></div><div><dt>Ngày thả / dự kiến thu</dt><dd>${lot.start} → ${lot.harvest}</dd></div><div><dt>Module / giá thể</dt><dd>${lot.module}<br>${lot.substrate}</dd></div><div><dt>Kiểm tra gần nhất</dt><dd>Vi sinh: đang phân tích<br>Cảm quan: đạt</dd></div></dl></aside><section class="chain"><span class="kicker">CHUỖI HÀNH TRÌNH</span><div style="margin-top:16px">${events.map((e,i)=>`<div class="chain-item"><i class="chain-dot" style="${i===events.length-1?"background:var(--sand);border-color:var(--sand-soft)":""}"></i><b>${e[0]}</b><p>${e[2]}</p><time>${e[1]}</time></div>`).join("")}</div></section></div></article>`;
}
function renderTrace() {
  const lot=lots.find(l=>l.id===state.selectedTrace) || lots[0];
  return `<div class="trace-hero"><section class="scanner"><span class="kicker">TRUY XUẤT NHANH</span><h2>Quét QR hoặc đọc thẻ RFID</h2><p>Nhập mã lô, mã module, mã giá thể hoặc EPC của thẻ. Trong triển khai thực tế, đầu đọc RFID sẽ gửi mã trực tiếp qua Web Serial/API gateway.</p><div class="scan-row"><input id="trace-input" value="${lot.id}" placeholder="Ví dụ H26-01 hoặc E280-…"><button class="btn btn-mint" id="trace-search">Truy xuất</button></div><div class="sample-codes"><span>Mã thử:</span>${lots.slice(0,3).map(l=>`<button class="code-chip" data-code="${l.id}">${l.id}</button>`).join("")}<button class="code-chip" data-code="${lots[1].rfid}">RFID mẫu</button></div></section><aside class="card qr-panel"><div id="qr-code">${fallbackQr(lot.id)}</div><b>${lot.id} · ${lot.rfid}</b><p style="font-size:8px;color:var(--muted)">QR chứa đường dẫn hồ sơ lô mô phỏng</p><button class="btn btn-secondary" data-action="print-label">In tem truy xuất</button></aside></div><div id="trace-result">${traceRecord(lot.id)}</div>
  ${sectionHead("Danh mục định danh","Mỗi cấp có mã duy nhất và quan hệ cha–con")}
  <div class="grid three-col"><article class="card card-pad"><span class="kicker">CẤP 01</span><h3 style="margin:9px 0">Lô nuôi</h3><p style="color:var(--muted);font-size:10px;line-height:1.7">Mã HYY-NN liên kết nguồn giống, nghiệm thức, lịch sử môi trường và kết quả kiểm tra.</p></article><article class="card card-pad"><span class="kicker">CẤP 02</span><h3 style="margin:9px 0">Module & giá thể</h3><p style="color:var(--muted);font-size:10px;line-height:1.7">Mã module M-NN và giá thể GT-TNN giúp định vị thao tác tại thực địa.</p></article><article class="card card-pad"><span class="kicker">CẤP 03</span><h3 style="margin:9px 0">Sản phẩm thu hoạch</h3><p style="color:var(--muted);font-size:10px;line-height:1.7">Mã đóng gói kế thừa hồ sơ lô, ngày thu, kiểm tra và đơn vị chịu trách nhiệm.</p></article></div>`;
}

function renderAnalytics() {
  const bars=[32,40,35,48,54,61,58,66,74,71,82,79];
  return `${sectionHead("Phân tích & chất lượng dữ liệu","Chỉ số mô phỏng phục vụ thiết kế nghiên cứu",`<select class="select"><option>30 ngày gần nhất</option><option>90 ngày</option><option>Toàn vụ</option></select>`)}
  <div class="grid kpi-grid">${kpi("Bản ghi cảm biến","41.284","Từ 4 trạm quan trắc","REC")}${kpi("Tỷ lệ đầy đủ","97,6%","Mục tiêu vận hành ≥ 95%","COMP","#3f83b9","#e4f1fa")}${kpi("Ngoại lệ tự động","146","0,35% tổng số bản ghi","OUT","#f3ad55","#fff0dc")}${kpi("Sai số nhập liệu","1,8%","Giảm 0,7 điểm phần trăm","ERR","#8d6ec8","#eee8f8")}</div>
  <div class="grid three-col" style="margin-top:14px"><article class="card card-pad"><div class="chart-head"><div><h3>Chất lượng bộ dữ liệu</h3><p>Theo cờ QC của 30 ngày</p></div></div><div class="donut-wrap"><div class="donut" style="background:conic-gradient(var(--mint) 0 88%,var(--sand) 88% 96%,var(--danger) 96% 100%)"><div class="donut-center"><b>88%</b><span>Hợp lệ</span></div></div><div class="quality-list"><div><i style="background:var(--mint)"></i><span>Hợp lệ</span><b>88%</b></div><div><i style="background:var(--sand)"></i><span>Cần xem</span><b>8%</b></div><div><i style="background:var(--danger)"></i><span>Loại trừ</span><b>4%</b></div></div></div></article><article class="card card-pad"><div class="chart-head"><div><h3>Rủi ro môi trường</h3><p>Điểm tổng hợp, không phải chẩn đoán</p></div><span class="badge ok">Thấp</span></div><div class="risk-score"><b>24</b><span>/ 100</span></div><div class="risk-bars">${bars.map((h,i)=>`<i style="height:${h}%;background:${i>9?"var(--sand)":"var(--mint)"}"></i>`).join("")}</div><p style="font-size:9px;color:var(--muted);line-height:1.6">Độ đục là biến đóng góp lớn nhất trong 24 giờ qua. Cần đọc cùng dữ liệu thủy triều và đo tay.</p></article><article class="card card-pad"><div class="chart-head"><div><h3>Tuân thủ nhật ký</h3><p>Tỷ lệ nhiệm vụ ghi đúng hạn</p></div></div><div style="display:grid;gap:15px;margin-top:20px">${[["Quan trắc định kỳ",98],["Sinh trắc",93],["Vệ sinh giá thể",96],["Hiệu chuẩn",88]].map(v=>`<div><div style="display:flex;justify-content:space-between;font-size:9px;margin-bottom:6px"><span>${v[0]}</span><b>${v[1]}%</b></div><div class="progress"><i style="width:${v[1]}%;${v[1]<90?"background:var(--sand)":""}"></i></div></div>`).join("")}</div></article></div>
  ${sectionHead("So sánh nghiệm thức","Dữ liệu giả định — không dùng để kết luận khoa học")}
  <article class="card table-wrap"><table class="table"><thead><tr><th>Nghiệm thức</th><th>n mẫu</th><th>Tỷ lệ sống</th><th>Chiều dài TB</th><th>Khối lượng TB</th><th>Tăng trưởng ngày</th><th>Ghi chú</th></tr></thead><tbody><tr><td><b>NT-A · Dây treo</b></td><td>90</td><td>91,8%</td><td>63,4 mm</td><td>42,8 g</td><td>0,31 mm/ngày</td><td><span class="badge ok">Ổn định</span></td></tr><tr><td><b>NT-B · Khay HDPE</b></td><td>90</td><td>88,4%</td><td>60,8 mm</td><td>39,6 g</td><td>0,28 mm/ngày</td><td><span class="badge warn">Theo dõi đục</span></td></tr><tr><td><b>ĐC · Vỏ hàu</b></td><td>90</td><td>93,1%</td><td>61,5 mm</td><td>40,2 g</td><td>0,29 mm/ngày</td><td><span class="badge ok">Ổn định</span></td></tr></tbody></table></article>
  ${sectionHead("Nguyên tắc diễn giải","Các rào chắn tránh suy luận sai")}
  <div class="grid three-col"><article class="card card-pad"><span class="kicker">BẢO TOÀN DỮ LIỆU GỐC</span><p style="font-size:10px;line-height:1.75;color:var(--muted)">Không ghi đè giá trị thô. Mọi bước làm sạch tạo biến mới và lưu quy tắc xử lý.</p></article><article class="card card-pad"><span class="kicker">ĐỐI CHIẾU THỰC ĐỊA</span><p style="font-size:10px;line-height:1.75;color:var(--muted)">Ngoại lệ cảm biến phải được xem cùng đo tay, nhật ký thao tác và điều kiện thời tiết.</p></article><article class="card card-pad"><span class="kicker">KHÔNG THAY THẾ CHUYÊN GIA</span><p style="font-size:10px;line-height:1.75;color:var(--muted)">Điểm rủi ro chỉ hỗ trợ ưu tiên kiểm tra, không phải kết luận bệnh hay an toàn thực phẩm.</p></article></div>`;
}

function renderReports() {
  return `${sectionHead("Trung tâm báo cáo","Xuất dữ liệu phục vụ quản lý, nghiên cứu và truy xuất")}
  <div class="grid two-col"><article class="card card-pad"><div class="chart-head"><div><h3>Tạo báo cáo mới</h3><p>Chọn phạm vi và định dạng cần xuất</p></div><span class="badge ok">Sẵn sàng</span></div><div class="grid equal-col"><div class="form-group"><label>Loại báo cáo</label><select id="report-type"><option value="environment">Môi trường & chất lượng dữ liệu</option><option value="lot">Hồ sơ lô và nghiệm thức</option><option value="journal">Nhật ký thao tác</option><option value="trace">Hồ sơ truy xuất</option></select></div><div class="form-group"><label>Lô nuôi</label><select id="report-lot"><option value="all">Tất cả lô</option>${lots.map(l=>`<option value="${l.id}">${l.id} · ${l.name}</option>`).join("")}</select></div><div class="form-group"><label>Từ ngày</label><input type="date" value="2026-08-01"></div><div class="form-group"><label>Đến ngày</label><input type="date" value="2026-08-14"></div></div><div class="toolbar" style="margin-top:15px"><button class="btn" data-export="csv">CSV</button><button class="btn btn-secondary" data-export="xls">Excel (.xls)</button><button class="btn btn-secondary" data-export="pdf">PDF / In</button><button class="btn btn-secondary" data-export="json">Sao lưu JSON</button></div><p style="color:var(--muted);font-size:8px;line-height:1.6;margin-top:14px">CSV và Excel chứa dữ liệu giả định. Nút PDF mở bố cục in của trình duyệt để lưu thành PDF.</p></article><article class="card card-pad"><div class="chart-head"><div><h3>Mức độ hoàn thành B4.5</h3><p>Chỉ số quản trị sản phẩm dự kiến</p></div><b style="font:600 17px 'IBM Plex Mono'">72%</b></div><div style="display:grid;gap:15px;margin-top:20px">${[["Dashboard dữ liệu",92,"Đã mô phỏng"],["Hệ thống QR/RFID",78,"Đã mô phỏng"],["Bộ dữ liệu chuẩn hóa",68,"Đang hoàn thiện"],["Hồ sơ bản quyền",30,"Chưa thực hiện"]].map(v=>`<div><div style="display:flex;justify-content:space-between;font-size:9px;margin-bottom:6px"><span>${v[0]} · <small style="color:var(--muted)">${v[2]}</small></span><b>${v[1]}%</b></div><div class="progress"><i style="width:${v[1]}%;${v[1]<50?"background:var(--sand)":""}"></i></div></div>`).join("")}</div></article></div>
  ${sectionHead("Báo cáo gần đây","Danh sách mô phỏng trên thiết bị")}
  <article class="card card-pad"><div class="report-list"><div class="report-item"><span class="file-icon">PDF</span><div><b>Báo cáo môi trường tháng 07/2026</b><small>01/08/2026 · 28 trang · 2,4 MB</small></div><div class="report-actions"><button class="btn btn-secondary" data-export="pdf">Xem</button></div></div><div class="report-item"><span class="file-icon">XLS</span><div><b>Bộ dữ liệu cảm biến — tuần 32</b><small>11/08/2026 · 10.080 bản ghi · 1,1 MB</small></div><div class="report-actions"><button class="btn btn-secondary" data-export="xls">Xuất lại</button></div></div><div class="report-item"><span class="file-icon">CSV</span><div><b>Nhật ký thao tác lô H26-01</b><small>14/08/2026 · 38 bản ghi · 24 KB</small></div><div class="report-actions"><button class="btn btn-secondary" data-export="csv">Xuất lại</button></div></div></div></article>
  ${sectionHead("Cấu trúc dữ liệu chuẩn hóa","Khóa liên kết dùng chung giữa các phân hệ")}
  <article class="card table-wrap"><table class="table"><thead><tr><th>Thực thể</th><th>Khóa chính</th><th>Liên kết</th><th>Trường tối thiểu</th></tr></thead><tbody><tr><td>observation</td><td class="id">observation_id</td><td>station_id, module_id, lot_id</td><td>timestamp, variable, value, unit, qc_flag</td></tr><tr><td>operation_log</td><td class="id">log_id</td><td>lot_id, module_id, actor_id</td><td>timestamp, action_type, note, attachment</td></tr><tr><td>culture_lot</td><td class="id">lot_id</td><td>treatment_id, seed_source_id</td><td>stocked_at, quantity, status, harvest_at</td></tr><tr><td>trace_event</td><td class="id">event_id</td><td>lot_id, product_id, tag_id</td><td>event_type, timestamp, actor, evidence_hash</td></tr></tbody></table></article>`;
}

const renderers={overview:renderOverview,sensors:renderSensors,lots:renderLots,journal:renderJournal,trace:renderTrace,analytics:renderAnalytics,reports:renderReports};
const titles={overview:["TRUNG TÂM ĐIỀU HÀNH","Tổng quan vùng nuôi"],sensors:["HẠ TẦNG QUAN TRẮC","Trạm IoT & cảm biến"],lots:["QUẢN LÝ THỰC NGHIỆM","Lô nuôi & module"],journal:["HỒ SƠ VẬN HÀNH","Nhật ký số"],trace:["ĐỊNH DANH CHUỖI GIÁ TRỊ","QR / RFID truy xuất"],analytics:["KHOA HỌC DỮ LIỆU","Phân tích & chất lượng"],reports:["KẾT XUẤT HỒ SƠ","Báo cáo & bộ dữ liệu"]};

function navigate(page, push=true) {
  if(!renderers[page]) page="overview";
  state.page=page;
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));
  document.getElementById("eyebrow").textContent=titles[page][0];
  document.getElementById("page-title").textContent=titles[page][1];
  document.getElementById("page-root").innerHTML=renderers[page]();
  document.getElementById("sidebar").classList.remove("open");
  if(push) history.replaceState(null,"",`#${page}`);
  window.scrollTo({top:0,behavior:"smooth"});
  if(page==="trace") setTimeout(renderQr,50);
}

function showToast(message) {
  const toast=document.getElementById("toast"); toast.textContent=message; toast.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600);
}
function openModal(html) { document.getElementById("modal-content").innerHTML=html; document.getElementById("modal").hidden=false; document.body.style.overflow="hidden"; }
function closeModal() { document.getElementById("modal").hidden=true; document.body.style.overflow=""; }
function openLot(id) {
  const l=lots.find(x=>x.id===id); if(!l) return;
  openModal(`<span class="kicker">HỒ SƠ LÔ NUÔI</span><h2 id="modal-title">${l.id} · ${l.name}</h2><p class="sub">Dữ liệu giả định cập nhật 14/08/2026 09:30</p><div class="detail-grid"><div class="detail-box"><small>Nghiệm thức</small><b>${l.treatment}</b></div><div class="detail-box"><small>Trạng thái</small><b>${l.status}</b></div><div class="detail-box"><small>Module</small><b>${l.module}</b></div><div class="detail-box"><small>Giá thể</small><b>${l.substrate}</b></div><div class="detail-box"><small>Tỷ lệ sống</small><b>${nf.format(l.survival)}%</b></div><div class="detail-box"><small>Tiến độ vụ nuôi</small><b>${l.progress}% · ${l.days} ngày</b></div><div class="detail-box"><small>Nguồn giống</small><b>${l.seed}</b></div><div class="detail-box"><small>RFID EPC</small><b>${l.rfid}</b></div></div><div class="toolbar"><button class="btn" data-modal-trace="${l.id}">Mở hồ sơ truy xuất</button><button class="btn btn-secondary" data-close-modal>Đóng</button></div>`);
}
function renderQr() {
  const el=document.getElementById("qr-code"); if(!el) return;
  const lot=lots.find(l=>l.id===state.selectedTrace) || lots[0];
  const url=`https://webgis-vinhlong.github.io/seahub/?lot=${lot.id}#trace`;
  if(window.QRCode) { el.innerHTML=""; new QRCode(el,{text:url,width:128,height:128,colorDark:"#082c33",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M}); }
}
function doTrace(code) {
  const normalized=code.trim().toUpperCase();
  const lot=lots.find(l=>l.id===normalized||l.rfid===normalized||l.module.split(", ").includes(normalized)||normalized.startsWith(l.id));
  if(!lot){showToast("Không tìm thấy mã trong dữ liệu mô phỏng");return;}
  state.selectedTrace=lot.id;
  const input=document.getElementById("trace-input"); if(input) input.value=lot.id;
  const result=document.getElementById("trace-result"); if(result) result.innerHTML=traceRecord(lot.id);
  const label=document.querySelector(".qr-panel b"); if(label) label.textContent=`${lot.id} · ${lot.rfid}`;
  renderQr(); showToast(`Đã xác thực hồ sơ ${lot.id}`);
}

function download(name,content,type="text/plain;charset=utf-8") {
  const a=document.createElement("a"), blob=new Blob([content],{type}); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function csvData() {
  const header=["timestamp","station_id","module_id","lot_id","temperature_c","salinity_ppt","ph","do_mg_l","turbidity_ntu","qc_flag"];
  const rows=Array.from({length:48},(_,i)=>{
    const s=stations[i%stations.length], l=lots[i%3], time=new Date(now.getTime()-i*30*60000).toISOString();
    return [time,s.id,`M-${String(i%7+1).padStart(2,"0")}`,l.id,(29.4+Math.sin(i/3)*.6).toFixed(2),(24.8+Math.sin(i/5)*1.1).toFixed(2),(7.84+Math.sin(i/4)*.08).toFixed(2),(5.7+Math.sin(i/6)*.3).toFixed(2),(18.6+Math.sin(i/2)*2.8).toFixed(2),i%17===0?"suspect":"good"];
  }); return [header,...rows];
}
function toCsv(rows) { return "\ufeff"+rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")).join("\r\n"); }
function toSpreadsheetML(rows) {
  const xmlRows=rows.map(r=>`<Row>${r.map(v=>`<Cell><Data ss:Type="String">${esc(v)}</Data></Cell>`).join("")}</Row>`).join("");
  return `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="SeaHub"><Table>${xmlRows}</Table></Worksheet></Workbook>`;
}
function printReport(label="Báo cáo SeaHub") {
  const w=window.open("","_blank","width=900,height=700"); if(!w){showToast("Trình duyệt đã chặn cửa sổ in");return;}
  const lot=lots.find(l=>l.id===(document.getElementById("report-lot")?.value||state.selectedTrace)) || lots[0];
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${label}</title><style>body{font-family:Arial,sans-serif;color:#143337;padding:35px}h1{font-size:24px}h2{margin-top:28px;font-size:16px}small{color:#617779}table{width:100%;border-collapse:collapse;margin-top:15px}th,td{border:1px solid #d8e2dc;padding:8px;text-align:left;font-size:11px}th{background:#eef5f1}.head{border-bottom:3px solid #18a985;padding-bottom:15px}.notice{background:#fff3df;padding:10px;border-radius:6px;font-size:11px}</style></head><body><div class="head"><h1>SeaHub · ${label}</h1><small>Thời điểm lập: 14/08/2026 09:30 · Phiên bản ${VERSION}</small></div><p class="notice"><b>Lưu ý:</b> Toàn bộ số liệu trong báo cáo này là dữ liệu giả định phục vụ mô phỏng.</p><h2>Thông tin lô</h2><table><tr><th>Mã lô</th><td>${lot.id}</td><th>Nghiệm thức</th><td>${lot.treatment}</td></tr><tr><th>Nguồn giống</th><td>${lot.seed}</td><th>Tỷ lệ sống</th><td>${lot.survival}%</td></tr></table><h2>Chất lượng nước gần nhất</h2><table><tr>${sensorDefs.map(s=>`<th>${s.label}</th>`).join("")}</tr><tr>${sensorDefs.map(s=>`<td>${state.sensorValues[s.key]} ${s.unit}</td>`).join("")}</tr></table><h2>Xác nhận</h2><p>Người lập: ____________________ &nbsp;&nbsp; Người kiểm tra: ____________________</p></body></html>`); w.document.close(); setTimeout(()=>w.print(),350);
}
function handleExport(type) {
  const rows=csvData();
  if(type==="csv") download("seahub_du_lieu_cam_bien.csv",toCsv(rows),"text/csv;charset=utf-8");
  if(type==="xls") download("seahub_du_lieu_cam_bien.xls",toSpreadsheetML(rows),"application/vnd.ms-excel");
  if(type==="json") download("seahub_backup_demo.json",JSON.stringify({version:VERSION,exportedAt:now.toISOString(),lots,stations,logs:state.logs,observations:rows.slice(1)},null,2),"application/json");
  if(type==="pdf") printReport(document.getElementById("report-type")?.selectedOptions[0]?.textContent||"Hồ sơ truy xuất");
  if(type!=="pdf") showToast(`Đã tạo tệp ${type.toUpperCase()}`);
}

document.addEventListener("click", e=>{
  const nav=e.target.closest("[data-page],[data-nav]"); if(nav){navigate(nav.dataset.page||nav.dataset.nav);return;}
  const lot=e.target.closest("[data-lot]"); if(lot){openLot(lot.dataset.lot);return;}
  if(e.target.closest("[data-close-modal]")){closeModal();return;}
  const mt=e.target.closest("[data-modal-trace]"); if(mt){state.selectedTrace=mt.dataset.modalTrace;closeModal();navigate("trace");return;}
  const code=e.target.closest("[data-code]"); if(code){doTrace(code.dataset.code);return;}
  const exp=e.target.closest("[data-export]"); if(exp){handleExport(exp.dataset.export);return;}
  if(e.target.closest("#trace-search")){doTrace(document.getElementById("trace-input").value);return;}
  if(e.target.closest("[data-action='print-label']")){printReport("Tem truy xuất nguồn gốc");return;}
  if(e.target.closest("[data-action='export-journal']")){const rows=[["date","time","type","lot","module","author","note"],...state.logs.map(l=>[l.date,l.time,l.type,l.lot,l.module,l.author,l.note])];download("seahub_nhat_ky.csv",toCsv(rows),"text/csv;charset=utf-8");showToast("Đã xuất nhật ký CSV");return;}
  if(e.target.closest("#toggle-live")){state.live=!state.live;navigate("sensors",false);showToast(state.live?"Đã bật mô phỏng trực tiếp":"Đã tạm dừng luồng dữ liệu");return;}
  if(e.target.closest("#menu-toggle")){document.getElementById("sidebar").classList.toggle("open");return;}
  if(e.target.closest("#theme-toggle")){state.theme=state.theme==="dark"?"light":"dark";document.body.classList.toggle("dark",state.theme==="dark");localStorage.setItem("seahub-theme",state.theme);return;}
  if(e.target.closest("[data-demo-action='new-lot']")){showToast("Biểu mẫu tạo lô sẽ kết nối cơ sở dữ liệu trong bản triển khai");}
});
document.addEventListener("input",e=>{
  if(e.target.id==="lot-search"){document.getElementById("lot-body").innerHTML=lotRows(e.target.value);}
});
document.addEventListener("change",e=>{
  if(e.target.id==="lot-status"){const value=e.target.value;document.querySelectorAll("#lot-body tr").forEach(row=>row.hidden=value&&!row.textContent.includes(value));}
});
document.addEventListener("submit",e=>{
  if(e.target.id!=="journal-form")return; e.preventDefault();
  const d=new Date(); const entry={id:Date.now(),date:d.toLocaleDateString("vi-VN"),time:d.toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"}),type:document.getElementById("log-type").value,icon:"＋",lot:document.getElementById("log-lot").value,module:document.getElementById("log-module").value,author:document.getElementById("log-author").value,note:document.getElementById("log-note").value,tags:["Mới nhập","Cục bộ"]};
  state.logs.unshift(entry);save("seahub-logs",state.logs);navigate("journal",false);showToast("Đã lưu bản ghi vào thiết bị");
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if(e.key==="Enter"&&e.target.id==="trace-input")doTrace(e.target.value);});
window.addEventListener("hashchange",()=>navigate(location.hash.replace("#","")||"overview",false));

document.body.classList.toggle("dark",state.theme==="dark");
navigate(state.page,false);
setInterval(()=>{
  const clock=document.getElementById("clock"); if(clock) clock.textContent=new Date().toLocaleTimeString("vi-VN");
  if(state.live&&state.page==="sensors"){
    sensorDefs.forEach((s,i)=>{const delta=(Math.random()-.48)*(s.max-s.min)*.008;state.sensorValues[s.key]=+(state.sensorValues[s.key]+delta).toFixed(s.key==="ph"?2:1)});
    document.querySelectorAll("[data-sensor]").forEach(card=>{const s=sensorDefs.find(x=>x.key===card.dataset.sensor),v=state.sensorValues[s.key],st=statusFor(s,v);card.querySelector(".metric-value b").textContent=nf.format(v);const badge=card.querySelector(".status-badge");badge.textContent=st[0];badge.className=`status-badge ${st[1]}`;});
  }
},3000);
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
