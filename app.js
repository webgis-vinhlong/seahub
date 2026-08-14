const VERSION = "2.0.0-demo";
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

const missionData = [
  {
    id:1, code:"NV1", color:"#3f83b9", progress:100, status:"Hoàn thành thiết kế", budget:250,
    title:"Khảo sát hiện trạng, lựa chọn điểm mô hình và thiết kế thí nghiệm",
    short:"Điều kiện nền → yêu cầu kỹ thuật",
    objective:"Xác lập điều kiện nền vùng nuôi, thủy văn, mùa vụ, thực hành nuôi và chọn 1–2 điểm mô hình bằng phân tích đa tiêu chí.",
    kpis:[["Điểm khảo sát","09","mục tiêu 6–9"],["Phiếu tham vấn","42","mục tiêu 30–50"],["Điểm mô hình","02","đã xếp hạng"],["AHP nhất quán","0,07","CR < 0,10"]],
    stages:[["Tổng hợp dữ liệu nền","Bản đồ, quy hoạch, khí tượng, lịch triều"],["Khảo sát 6–9 điểm","GPS, nước, dòng chảy, neo đậu"],["Tham vấn 30–50 bên","Hộ nuôi, HTX, thương lái, cán bộ"],["Chấm điểm AHP","Sinh thái, vận hành, xã hội, truy xuất"],["Chốt thiết kế","3 nghiệm thức, 3–4 lần lặp"]],
    params:[["Độ sâu","2,8 m","1,5–4,5 m"],["Vận tốc dòng","0,34 m/s","0,15–0,60"],["Biên độ triều","2,1 m","dữ liệu giả định"],["Khoảng cách bờ","420 m","điểm TP-02"],["Điểm AHP","86,4/100","xếp hạng 1"],["Chấp nhận HTX","82%","n=42"]],
    outputs:["Báo cáo hiện trạng có bản đồ và ảnh thực địa","Bộ dữ liệu nền 9 điểm và 42 phiếu khảo sát","Thiết kế 3 nghiệm thức, 4 lần lặp, kế hoạch 42 tháng"],
    risks:"Biến động mặn, sốc ngọt và xung đột không gian có thể làm điểm chọn mất tính đại diện. Dự phòng một điểm thay thế và cập nhật nền theo mùa.",
    next:"Bàn giao điều kiện tải, độ sâu, mặn, sóng và yêu cầu thao tác cho NV2."
  },
  {
    id:2, code:"NV2", color:"#dc8b39", progress:82, status:"Thử ngâm mặn", budget:650,
    title:"Nghiên cứu chế tạo giá thể cải tiến và hệ thống bè nổi module hóa",
    short:"Vật liệu → giá thể → module bè",
    objective:"Phát triển 1–2 công thức bê tông rỗng gia cố sợi sơ dừa/tro trấu và chế tạo 3 module bè nổi có thể gắn cảm biến, QR/RFID.",
    kpis:[["Công thức thử","06","chọn 1–2"],["Giá thể đúc","216","mục tiêu 180–250"],["Module bè","03","đủ bản vẽ"],["Bền nén 90 ngày","18,6 MPa","CT-04"]],
    stages:[["Xử lý sợi dừa","Rửa, phân cỡ, xử lý bề mặt"],["Thiết kế cấp phối","N/X, sợi, tro trấu, độ rỗng"],["Thử cơ lý","Nén, uốn, hút nước, mài mòn"],["Ngâm mặn 30–180 ngày","Theo dõi mất khối lượng, bong mặt"],["Chế tạo & lắp bè","Tải, ổn định, neo, điểm lấy mẫu"]],
    params:[["Độ rỗng CT-04","27,8%","mục tiêu 22–32%"],["Khối lượng thể tích","1.680 kg/m³","giảm 18%"],["Bền uốn","3,9 MPa","ngày 90"],["Mất khối lượng","1,7%","sau 90 ngày"],["Tải module","1,85 tấn","hệ số an toàn 1,6"],["Góc nghiêng","2,4°","gió 6,2 m/s"]],
    outputs:["1–2 công thức có dữ liệu cơ lý/độ rỗng/ngâm mặn","180–250 giá thể thực địa có mã định danh","3 module bè và quy trình lắp đặt/neo/bảo trì","Hồ sơ GH1/ST1 dự kiến"],
    risks:"Sợi dừa có thể phân hủy hoặc làm giảm độ bền; giá thể quá nặng gây khó thao tác. Theo dõi 30/60/90/180 ngày và tối ưu tỷ lệ rỗng.",
    next:"Bàn giao bộ giá thể T1 và module cho thí nghiệm sinh học NV3."
  },
  {
    id:3, code:"NV3", color:"#0d806f", progress:64, status:"Theo dõi tháng 6", budget:560,
    title:"Đánh giá hiệu quả sinh học hàu, môi trường nước và an toàn vi sinh",
    short:"Giá thể → bám giống → tăng trưởng",
    objective:"So sánh bám giống, sinh trưởng, tỷ lệ sống, năng suất và chỉ số điều kiện của hàu Crassostrea sp. trên ba nghiệm thức.",
    kpis:[["Nghiệm thức","03","T1/T2/T3"],["Lần lặp","04","mỗi nghiệm thức"],["Cá thể theo dõi","360","30/lặp"],["Tỷ lệ sống T1","91,8%","cao nhất +3,4đ"]],
    stages:[["Chuẩn hóa nguồn giống","Cùng nguồn, cỡ và thời điểm thả"],["Bám giống 7/14/21 ngày","Đếm ảnh và mật độ bề mặt"],["Sinh trắc định kỳ","2 tuần đầu, hằng tháng sau"],["Nước & vi sinh","≥24 đợt hiện trường, ≥6 đợt lab"],["Mô hình thống kê","Mixed model, survival, PCA"]],
    params:[["Chiều dài vỏ T1","63,4 mm","+4,3% so T2"],["Khối lượng toàn thân","42,8 g","tháng 6"],["Chỉ số điều kiện","8,7","mô phỏng"],["Mật độ bám","0,84 con/cm²","ngày 21"],["Tử vong 7 ngày","0,6%","dưới cảnh báo"],["Năng suất dự báo","24,7 kg/m²","cuối vụ"]],
    outputs:["Mô hình 3 nghiệm thức, 3–4 lần lặp, theo dõi 8–12 tháng","Bộ dữ liệu bám, kích thước, khối lượng, sống và năng suất","≥24 đợt nước và ≥6 đợt lab E. coli/Vibrio","Báo cáo thống kê và khuyến nghị kỹ thuật"],
    risks:"Nguồn giống không đồng đều, biofouling cạnh tranh và sốc mặn có thể gây nhiễu. Phân bổ ngẫu nhiên và dùng module/lần lặp như hiệu ứng ngẫu nhiên.",
    next:"Bàn giao mẫu mô hàu, biofilm và dữ liệu môi trường đồng bộ cho NV4."
  },
  {
    id:4, code:"NV4", color:"#8d6ec8", progress:41, status:"Đợt giải trình tự 2/3", budget:430,
    title:"Phân tích microbiome/biofilm và xây dựng bộ chủng vi sinh vật bản địa",
    short:"Mẫu → 16S → cộng đồng vi sinh",
    objective:"Làm rõ tương tác vật liệu–biofilm–hàu, xác định vi khuẩn chỉ thị và xây dựng bộ chủng bản địa có định danh.",
    kpis:[["Mẫu 16S","72","mục tiêu 60–90"],["Reads đạt QC","4,8 triệu","94,2%"],["Chủng phân lập","108","mục tiêu 80–150"],["Chủng định danh","34","mục tiêu 30–50"]],
    stages:[["Lấy mẫu liên kết","Mô khỏe + biofilm T1/T2/T3"],["Tách DNA & PCR","Vùng 16S, blank và control"],["Pipeline ASV/OTU","Lọc reads, taxonomy, ma trận"],["Phân lập & làm thuần","Dị dưỡng, Vibrio, chịu mặn"],["Phân tích sinh thái","Alpha/beta, PCoA, PERMANOVA"]],
    params:[["Shannon T1","4,82","cao hơn T2 0,31"],["Observed ASV","1.246","sau lọc"],["Vibrio tương đối","2,8%","ngưỡng xem 5%"],["DNA đạt QC","68/72","94,4%"],["Đối kháng dương","11 chủng","sàng lọc sơ bộ"],["Biofilm phủ","36%","ngày 60"]],
    outputs:["Bộ dữ liệu 16S của 60–90 mẫu mô hàu/biofilm","80–150 chủng ban đầu; 30–50 chủng định danh","Báo cáo đa dạng alpha/beta và nhóm chỉ thị","Bài báo Q1/Scopus tùy kết quả"],
    risks:"Mất mẫu lạnh, DNA kém chất lượng và nhiễm chéo có thể làm sai cấu trúc cộng đồng. Áp dụng blank hiện trường, âm PCR và mẫu dự phòng.",
    next:"Đồng bộ taxonomy, cờ an toàn vi sinh và mã mẫu sang NV5 để truy xuất."
  },
  {
    id:5, code:"NV5", color:"#21a9a0", progress:76, status:"Bản thử nghiệm v2", budget:300,
    title:"Xây dựng hệ thống IoT, nhật ký số và QR/RFID truy xuất nguồn gốc",
    short:"IoT là trung tâm liên kết dữ liệu",
    objective:"Số hóa toàn bộ lô, module, giá thể, sinh học, môi trường, vi sinh và thao tác kỹ thuật; cung cấp cảnh báo và hồ sơ truy xuất.",
    kpis:[["Thiết bị","19/20","trực tuyến"],["Chu kỳ ghi","05 phút","288 bản ghi/ngày"],["Dữ liệu hợp lệ","97,6%","sau QC"],["Mã định danh","95","lô/module/giá thể"]],
    stages:[["Thu nhận tại biên","ESP32, bộ đệm và đo tay"],["Truyền & đồng bộ","LoRa/4G, timestamp, retry"],["Chuẩn hóa & QC","Đơn vị, miền hợp lệ, cờ chất lượng"],["Liên kết định danh","Lô–module–mẫu–thao tác"],["Dashboard & truy xuất","Cảnh báo, QR/RFID, báo cáo"]],
    params:[["Độ trễ P95","3,8 s","gateway → dashboard"],["Gói tin mất","0,7%","24 giờ"],["Đối chiếu pH","±0,03","đo tay"],["Đối chiếu DO","±0,18 mg/L","đo tay"],["Thời gian nhập nhật ký","48 s","trung vị"],["Tra cứu lô","1,2 s","P95"]],
    outputs:["Dashboard quản lý lô, nước, nhật ký và báo cáo","QR/RFID cho lô, module, giá thể và 1–2 hồ sơ lô","Bộ dữ liệu chuẩn hóa theo thời gian/nghiệm thức/module","Hồ sơ bản quyền phần mềm nếu đủ điều kiện"],
    risks:"Hỏng cảm biến, mất mạng và đồng hồ thiết bị lệch có thể phá chuỗi thời gian. Bộ đệm tại biên, đo tay đối chứng, thiết bị dự phòng và backup hằng ngày.",
    next:"Cung cấp dữ liệu chi phí, năng suất, môi trường và truy xuất cho NV6."
  },
  {
    id:6, code:"NV6", color:"#d05c65", progress:28, status:"Xây dựng kịch bản", budget:310,
    title:"Đánh giá LCA/CBA, chuỗi giá trị, quy trình kỹ thuật và chuyển giao",
    short:"Bằng chứng → hiệu quả → nhân rộng",
    objective:"Đánh giá bền vững môi trường–kinh tế–xã hội, hoàn thiện quy trình và phương án nhân rộng cho hộ nuôi/HTX.",
    kpis:[["Kịch bản CBA","04","hộ/HTX × truy xuất"],["BCR mô phỏng","1,42","HTX có truy xuất"],["Hoàn vốn","2,7 vụ","kịch bản cơ sở"],["Lớp tập huấn","02","dự kiến"]],
    stages:[["Kiểm kê vòng đời","Vật liệu, vận chuyển, dùng, cuối đời"],["Phân tích chi phí–lợi ích","NPV, BCR, IRR, hoàn vốn"],["Lập chuỗi giá trị","Tác nhân, dòng hàng, điểm nghẽn"],["Hoàn thiện quy trình","Chọn điểm → thu hoạch → bảo trì"],["Tập huấn & nhân rộng","Phản hồi HTX, chính sách, sổ tay"]],
    params:[["Chi phí giá thể","31.500 đ/đv","CT-04"],["Chi phí vận hành","86,4 tr/vụ","3 module"],["Giá bán truy xuất","46.000 đ/kg","+8,2%"],["CO₂e tương đối","−18,6%","so đối chứng"],["NPV 5 năm","284 tr","chiết khấu 8%"],["Chấp nhận HTX","82%","n=42"]],
    outputs:["Báo cáo LCA/CBA sơ bộ và kịch bản độ nhạy","Mô hình chuỗi giá trị và đề xuất liên kết tiêu thụ","Quy trình chế tạo–nuôi–quan trắc–truy xuất","1–2 lớp tập huấn và hồ sơ mô hình trình diễn"],
    risks:"Thiếu dữ liệu kiểm kê hoặc giả định giá bán quá lạc quan làm sai CBA/LCA. Công khai ranh giới, nguồn hệ số và phân tích độ nhạy nhiều kịch bản.",
    next:"Đóng gói toàn bộ bằng chứng thành quy trình chuyển giao và khuyến nghị chính sách."
  }
];

const entityData = {
  climate:{title:"Khí hậu & thủy văn",code:"MET",color:"#3f83b9",metrics:[["Nhiệt độ không khí","31,2 °C","+0,4 °C/giờ"],["Độ ẩm","78%","ổn định"],["Gió","6,2 m/s","Đông Nam"],["Mưa 24 giờ","12,4 mm","2 đợt"],["Áp suất","1007 hPa","−1,2 hPa"],["Triều hiện tại","1,76 m","đang lên"],["Sóng có nghĩa","0,42 m","thấp"],["Bức xạ","614 W/m²","nguồn pin tốt"]],note:"Dữ liệu khí hậu giả định được dùng để giải thích dao động nước và điều kiện tải lên bè, không thay thế bản tin dự báo chính thức."},
  water:{title:"Môi trường nước",code:"H₂O",color:"#0d806f",metrics:[["Nhiệt độ","29,4 °C","24–32 °C"],["Độ mặn","24,8 ‰","15–30 ‰"],["pH","7,84","7,5–8,5"],["DO","5,7 mg/L","> 4 mg/L"],["Độ đục","18,6 NTU","< 25 NTU"],["NH₄⁺","0,08 mg/L","mẫu lab"],["Chlorophyll-a","6,4 µg/L","dữ liệu giả định"],["Dòng chảy","0,34 m/s","ADCP/ước tính"]],note:"Ngưỡng trên dashboard là ngưỡng vận hành mô phỏng, cần hiệu chỉnh theo điểm nuôi, mùa vụ, QCVN áp dụng và đánh giá chuyên gia."},
  oyster:{title:"Sức khỏe & sinh trưởng hàu",code:"OYS",color:"#dc8b39",metrics:[["Chiều dài vỏ","63,4 mm","n=120"],["Khối lượng","42,8 g","n=120"],["Tỷ lệ sống","91,8%","T1"],["Chỉ số điều kiện","8,7","mô phỏng"],["Mật độ bám","0,84 con/cm²","ngày 21"],["Tử vong 7 ngày","0,6%","bình thường"],["Biofouling","12,3%","diện tích phủ"],["Năng suất dự báo","24,7 kg/m²","cuối vụ"]],note:"Kết quả sinh trắc phải gắn mã cá thể/ô mẫu, người đo, dụng cụ và thời điểm; không suy rộng ra toàn vùng khi chưa kiểm định thống kê."},
  micro:{title:"Vi sinh & microbiome",code:"16S",color:"#8d6ec8",metrics:[["E. coli","23 MPN/100 mL","đợt lab 04"],["Vibrio spp.","2,8%","tỷ lệ reads"],["Shannon index","4,82","T1 biofilm"],["Observed ASV","1.246","sau lọc"],["Reads đạt QC","94,2%","4,8 triệu"],["Chủng phân lập","108","34 định danh"],["DNA đạt QC","68/72","94,4%"],["Đối kháng dương","11 chủng","sơ bộ"]],note:"Tỷ lệ reads không tương đương mật độ vi khuẩn sống. Kết quả 16S, nuôi cấy và chỉ tiêu an toàn phải được diễn giải riêng rồi mới tổng hợp."},
  raft:{title:"Bè nổi & kết cấu",code:"RAFT",color:"#d05c65",metrics:[["Tải hiện tại","1,16 tấn","63% thiết kế"],["Dự trữ nổi","0,69 tấn","hệ số 1,6"],["Góc nghiêng","2,4°","< 5°"],["Lực căng neo","4,8 kN","neo Đông"],["Trôi GPS","0,7 m","24 giờ"],["Pin gateway","86%","solar"],["Nước khoang phao","0,0 L","không rò"],["Ăn mòn liên kết","Cấp 1/5","kiểm tra tuần"]],note:"Cảnh báo kết cấu chỉ hỗ trợ kiểm tra hiện trường. Quyết định vận hành khi thời tiết xấu phải theo quy trình an toàn và người chịu trách nhiệm tại bè."},
  economy:{title:"Kinh tế & chuỗi giá trị",code:"CBA",color:"#c07d25",metrics:[["Chi phí vụ","86,4 triệu","3 module"],["Doanh thu dự kiến","146,8 triệu","kịch bản cơ sở"],["BCR","1,42","HTX + truy xuất"],["Hoàn vốn","2,7 vụ","mô phỏng"],["Giá bán","46.000 đ/kg","+8,2%"],["CO₂e tương đối","−18,6%","so đối chứng"],["Hộ chấp nhận","82%","n=42"],["Rủi ro giá","±12%","độ nhạy"]],note:"LCA/CBA hiện là mô phỏng sơ bộ. Cần công bố ranh giới hệ thống, năm giá, hệ số phát thải, suất chiết khấu và độ nhạy trước khi sử dụng ra quyết định."}
};

const state = {
  page: location.hash.replace("#", "") || "overview",
  live: true,
  sensorValues: Object.fromEntries(sensorDefs.map(s => [s.key, s.value])),
  selectedTrace: new URLSearchParams(location.search).get("lot") || "H26-01",
  logs: load("seahub-logs", seedLogs),
  theme: localStorage.getItem("seahub-theme") || "light",
  liveStreams: {
    temperature: seedSeries(29.4,36,.45), salinity:seedSeries(24.8,36,.8,4), do:seedSeries(5.7,36,.22,2), turbidity:seedSeries(18.6,36,2.6,6)
  }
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

function realtimeChart() {
  const colors={temperature:"#f3ad55",salinity:"#54a6d8",do:"#37d3ad",turbidity:"#e2726b"};
  const paths=Object.entries(state.liveStreams).map(([key,values])=>{
    const min=Math.min(...values),max=Math.max(...values),span=max-min||1;
    const points=values.map((v,i)=>`${32+i*(620/(values.length-1))},${202-(v-min)/span*150}`).join(" ");
    return `<polyline data-stream="${key}" points="${points}" fill="none" stroke="${colors[key]}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  }).join("");
  return `<svg class="console-chart" viewBox="0 0 680 235" role="img" aria-label="Luồng dữ liệu thời gian thực">
    ${[52,89,126,163,200].map(y=>`<line class="gridline" x1="32" y1="${y}" x2="652" y2="${y}"/>`).join("")}
    ${[0,1,2,3,4,5].map((v,i)=>`<text x="${32+i*124}" y="225">−${5-i} phút</text>`).join("")}${paths}</svg>`;
}

function normalizedChart(series) {
  const paths=series.map(s=>{
    const min=Math.min(...s.values),max=Math.max(...s.values),span=max-min||1;
    const points=s.values.map((v,i)=>`${36+i*(452/(s.values.length-1))},${190-(v-min)/span*145}`).join(" ");
    return `<polyline points="${points}" fill="none" stroke="${s.color}" stroke-width="2.2" vector-effect="non-scaling-stroke"/>`;
  }).join("");
  return `<svg class="chart-svg" viewBox="0 0 520 220" role="img" aria-label="Biểu đồ xu thế chuẩn hóa">${[45,81,117,153,189].map(y=>`<line class="gridline" x1="36" y1="${y}" x2="488" y2="${y}"/>`).join("")}${[0,6,12,18,23].map((v,i)=>`<text x="${36+i*113}" y="210">${String(v).padStart(2,"0")}:00</text>`).join("")}${paths}</svg>`;
}

function commandTiles() {
  const items=[
    ["climate","MET","Khí hậu · thủy văn","31,2 °C","Gió 6,2 m/s","#3f83b9"],
    ["water","H₂O","Môi trường nước",`${nf.format(state.sensorValues.temperature)} °C`,`DO ${nf.format(state.sensorValues.do)} mg/L`,"#0d806f"],
    ["oyster","OYS","Sinh học hàu","91,8%","sống · 63,4 mm","#dc8b39"],
    ["micro","16S","Vi sinh · biofilm","4,82","Shannon · 72 mẫu","#8d6ec8"],
    ["raft","RAFT","Bè nổi · kết cấu","63%","tải thiết kế · 2,4°","#d05c65"],
    ["economy","CBA","Kinh tế · thị trường","1,42","BCR · +8,2% giá","#c07d25"]
  ];
  return `<div class="command-grid">${items.map(i=>`<button class="command-tile" data-entity="${i[0]}" style="--tile:${i[5]}"><span class="command-icon">${i[1]}</span><small>${i[2]}</small><b>${i[3]}</b><em>${i[4]}</em><i class="pulse-mini"></i></button>`).join("")}</div>`;
}

function renderMissionOverview() {
  const overall=Math.round(missionData.reduce((a,m)=>a+m.progress,0)/missionData.length);
  return `<div class="hero-strip"><div class="hero-copy"><span class="kicker">CHƯƠNG TRÌNH 42 THÁNG · 2.500 TRIỆU ĐỒNG</span><h2>Trung tâm điều phối chuỗi nghiên cứu nuôi hàu thông minh.</h2><p>IoT hợp nhất điều kiện nền, vật liệu, bè nổi, sinh học hàu, microbiome, truy xuất và hiệu quả vòng đời thành một dòng bằng chứng có thể kiểm tra.</p><div class="toolbar" style="margin-top:18px"><button class="btn btn-mint" data-nav="sensors">Mở trung tâm IoT</button><button class="btn btn-secondary" data-mission-open="5">Xem pipeline dữ liệu</button></div></div><div class="hero-meta"><div class="hero-stat"><small>Tiến độ mô phỏng</small><b>${overall}%</b></div><div class="hero-stat"><small>Nhiệm vụ thành phần</small><b>06</b></div><div class="hero-stat"><small>Thiết bị trực tuyến</small><b>19/20</b></div><div class="hero-stat"><small>Bản ghi / ngày</small><b>5.760</b></div></div></div>
  ${sectionHead("Pipeline 6 nhiệm vụ","Chọn từng nhiệm vụ để mở hồ sơ phương pháp, KPI, thông số và rủi ro")}
  <div class="mission-rail">${missionData.map(m=>`<button class="mission-node" data-mission-open="${m.id}" style="--mission:${m.color}"><span class="mission-number">${m.code}</span><h3>${m.title}</h3><p>${m.short}</p><div class="mission-progress"><div class="progress"><i style="width:${m.progress}%"></i></div><b>${m.progress}%</b></div></button>`).join("")}</div><div class="pipeline-legend"><span>Điều kiện nền</span><span>Digital thread: SITE → RAFT → TREATMENT → SUBSTRATE → LOT → SAMPLE → PRODUCT</span><span>Chuyển giao</span></div>
  ${sectionHead("Bức tranh hệ thống thời gian thực","Sáu miền dữ liệu cùng tham chiếu mã lô, module và thời gian",`<span class="badge ok">● LIVE · 5 GIÂY</span>`)}
  ${commandTiles()}
  <div class="iot-console" style="margin-top:14px"><section class="console-screen"><div class="console-top"><div><h3>Luồng cảm biến hợp nhất</h3><p>TEMP · SAL · DO · NTU, cửa sổ 6 phút gần nhất</p></div><span class="console-live">● STREAMING <b data-live-clock>--:--:--</b></span></div><div id="live-console-chart">${realtimeChart()}</div><div class="legend"><span><i style="background:#f3ad55"></i>Nhiệt độ</span><span><i style="background:#54a6d8"></i>Độ mặn</span><span><i style="background:#37d3ad"></i>DO</span><span><i style="background:#e2726b"></i>Độ đục</span></div></section><aside class="card card-pad"><div class="chart-head"><div><h3>Bus sự kiện nghiên cứu</h3><p>Đầu ra nhiệm vụ trước → đầu vào nhiệm vụ sau</p></div><span class="badge ok">12 sự kiện</span></div><div class="data-route"><div class="route-event"><i></i><div><b>NV3 → NV4 · mẫu BF-T1-062</b><p>Biofilm đã nhận; nhiệt độ bảo quản 3,8 °C.</p></div><time>09:28</time></div><div class="route-event"><i></i><div><b>NV2 → NV3 · giá thể CT-04</b><p>Đủ 90 ngày ngâm mặn; chuyển trạng thái sẵn sàng.</p></div><time>09:16</time></div><div class="route-event"><i class="warn"></i><div><b>ST-02 · độ đục cận ngưỡng</b><p>28,4 NTU; mở nhiệm vụ đo tay đối chứng.</p></div><time>09:05</time></div><div class="route-event"><i></i><div><b>NV5 → NV6 · chi phí vận hành</b><p>Đã khóa sổ tháng 7 cho kịch bản CBA.</p></div><time>08:42</time></div></div></aside></div>
  ${sectionHead("Điểm kiểm soát liên nhiệm vụ","Mốc bàn giao nội bộ bảo đảm chuỗi không vận hành rời rạc")}
  <article class="card table-wrap"><table class="table"><thead><tr><th>Dòng liên kết</th><th>Đầu ra bắt buộc</th><th>Đầu vào sử dụng</th><th>Trạng thái</th></tr></thead><tbody><tr data-mission-open="2"><td class="id">NV1 → NV2</td><td>Điểm mô hình, nền nước, tải sóng/dòng</td><td>Quy cách giá thể, neo và module</td><td><span class="badge ok">Đã bàn giao</span></td></tr><tr data-mission-open="3"><td class="id">NV2 → NV3</td><td>CT-04, 216 giá thể, 3 module</td><td>Thí nghiệm T1/T2/T3</td><td><span class="badge ok">Đang sử dụng</span></td></tr><tr data-mission-open="4"><td class="id">NV3 → NV4</td><td>Mô hàu, biofilm, nước, sinh trưởng</td><td>16S, phân lập và chỉ thị</td><td><span class="badge warn">Đợt 2/3</span></td></tr><tr data-mission-open="5"><td class="id">NV3/4 → NV5</td><td>Dữ liệu lô, mẫu và cờ an toàn</td><td>Nhật ký, cảnh báo, QR/RFID</td><td><span class="badge ok">Đồng bộ 97,6%</span></td></tr><tr data-mission-open="6"><td class="id">NV1–5 → NV6</td><td>Kỹ thuật, chi phí, năng suất, truy xuất</td><td>LCA/CBA và chuyển giao</td><td><span class="badge neutral">Đang tích lũy</span></td></tr></tbody></table></article>`;
}

function missionVisual(id) {
  if(id===1) return `<div class="science-visual"><svg viewBox="0 0 520 260"><rect width="520" height="260" fill="#bfe1df"/><path d="M0 0h185c-15 44 13 79-9 116-29 51-15 104 19 144H0z" fill="#dce8d5"/><path d="M230 0c-35 54-16 92-43 136-20 32 2 81 23 124" fill="none" stroke="#8bc6c2" stroke-width="36" opacity=".7"/>${[[260,55],[340,88],[405,45],[285,155],[370,180],[445,138],[320,225],[460,220]].map((p,i)=>`<g transform="translate(${p[0]} ${p[1]})"><circle r="11" fill="${i===3||i===5?'#dc8b39':'#0d806f'}" stroke="white" stroke-width="4"/><text y="3" text-anchor="middle" fill="white" font-size="7">${i+1}</text></g>`).join("")}<text x="24" y="38" fill="#587d70" font-size="10">VEN BỜ THẠNH PHƯỚC</text><text x="286" y="28" fill="#4f8a86" font-size="9">9 ĐIỂM KHẢO SÁT</text></svg><span class="science-caption">Sơ đồ giả định: điểm 4 và 6 được chọn sau chấm điểm AHP.</span></div>`;
  if(id===2) return `<div class="science-visual"><svg viewBox="0 0 520 260"><g class="water-wave"><path d="M0 175q42-18 84 0t84 0t84 0t84 0t84 0t100 0v85H0z" fill="#86c8c5"/><path d="M0 191q42-15 84 0t84 0t84 0t84 0t84 0t100 0" fill="none" stroke="#fff" opacity=".5"/></g><g class="raft-float"><rect x="95" y="117" width="330" height="18" rx="5" fill="#394f50"/><rect x="110" y="135" width="70" height="30" rx="15" fill="#e7a64e"/><rect x="340" y="135" width="70" height="30" rx="15" fill="#e7a64e"/>${[150,210,270,330,390].map(x=>`<path d="M${x} 134v67" stroke="#526a68" stroke-width="2"/><rect x="${x-8}" y="155" width="16" height="35" rx="4" fill="#a88b6a"/>`).join("")}<rect x="230" y="83" width="60" height="34" rx="6" fill="#0d806f"/><path d="M260 83V57" stroke="#0d806f" stroke-width="4"/><circle cx="260" cy="52" r="7" fill="#37d3ad"/></g></svg><span class="science-caption">Mô phỏng module bè: phao, khung treo, giá thể và node IoT trung tâm.</span></div>`;
  if(id===3) return `<div class="science-visual"><svg viewBox="0 0 520 260"><g transform="translate(260 128)"><path d="M0-88C78-80 121-23 92 48 62 119-58 109-95 40-127-20-74-84 0-88z" fill="#e8c59a" stroke="#b98c59" stroke-width="4"/><path d="M-3-70C54-61 82-13 64 36 42 88-40 84-67 31-86-8-51-59-3-70z" fill="#f8e6c8" stroke="#c99a63" stroke-width="3"/><path d="M-8-45C35-38 51-5 40 26 25 57-24 56-41 23-54-2-31-36-8-45z" fill="#d69b70"/><circle cx="-4" cy="2" r="13" fill="#f1b75d"/></g><path d="M40 216h440" stroke="#99b3ad"/><text x="44" y="235" fill="#68847e" font-size="9">Chiều dài 63,4 mm · Khối lượng 42,8 g · CI 8,7</text></svg><span class="science-caption">Minh họa sinh trắc Crassostrea sp.; không phải ảnh chẩn đoán giải phẫu.</span></div>`;
  if(id===4) return `<div class="science-visual"><svg viewBox="0 0 520 260"><circle cx="260" cy="130" r="95" fill="#f3ecfb" stroke="#8d6ec8" stroke-width="4"/><g class="micro-ring" transform="translate(260 130)">${Array.from({length:18},(_,i)=>{const a=i/18*Math.PI*2,r=55+(i%3)*12,x=Math.cos(a)*r,y=Math.sin(a)*r,c=['#8d6ec8','#37b6a0','#dc8b39'][i%3];return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i*20})"><ellipse rx="${5+i%4}" ry="4" fill="${c}" opacity=".8"/><circle cx="${8+i%3}" cy="${-5+i%4}" r="2" fill="${c}"/></g>`}).join("")}</g><circle cx="260" cy="130" r="22" fill="#fff"/><text x="260" y="126" text-anchor="middle" fill="#7052aa" font-size="12" font-weight="bold">16S</text><text x="260" y="140" text-anchor="middle" fill="#8d6ec8" font-size="7">1.246 ASV</text></svg><span class="science-caption">Trực quan hóa khái niệm cộng đồng biofilm; kích thước/màu không biểu diễn taxonomy thực.</span></div>`;
  if(id===5) return `<div class="science-visual"><svg viewBox="0 0 520 260">${[[70,130,"SENSOR"],[190,70,"GATEWAY"],[190,190,"OFFLINE"],[330,130,"DATA/QC"],[450,70,"DASH"],[450,190,"QR/RFID"]].map(n=>`<g><rect x="${n[0]-42}" y="${n[1]-22}" width="84" height="44" rx="10" fill="#fff" stroke="#21a9a0"/><text x="${n[0]}" y="${n[1]+3}" text-anchor="middle" fill="#157a74" font-size="8" font-weight="bold">${n[2]}</text></g>`).join("")}<path d="M112 130L148 83M112 130l36 47M232 70l56 47M232 190l56-47M372 130l36-47M372 130l36 47" stroke="#21a9a0" stroke-width="2" stroke-dasharray="5 4"/><circle cx="260" cy="130" r="5" fill="#37d3ad"/></svg><span class="science-caption">Pipeline offline/online: thu nhận → truyền → QC → dashboard và truy xuất.</span></div>`;
  return `<div class="science-visual"><svg viewBox="0 0 520 260"><g transform="translate(255 126)"><circle r="88" fill="none" stroke="#dfe7e1" stroke-width="25"/><circle r="88" fill="none" stroke="#d05c65" stroke-width="25" stroke-dasharray="210 343" transform="rotate(-90)"/><circle r="88" fill="none" stroke="#dc8b39" stroke-width="25" stroke-dasharray="110 443" stroke-dashoffset="-210" transform="rotate(-90)"/><text y="-4" text-anchor="middle" fill="#102e31" font-size="12">BCR</text><text y="22" text-anchor="middle" fill="#d05c65" font-size="30" font-weight="bold">1,42</text></g><text x="390" y="95" fill="#d05c65" font-size="9">LỢI ÍCH</text><text x="390" y="115" fill="#dc8b39" font-size="9">CHI PHÍ</text><text x="390" y="135" fill="#718481" font-size="9">RỦI RO</text></svg><span class="science-caption">Kịch bản HTX có truy xuất; số liệu giả định, chưa phải kết quả thẩm định đầu tư.</span></div>`;
}

function missionSpecific(m) {
  if(m.id===1) return `<div class="grid two-col"><article class="card card-pad">${missionVisual(1)}</article><article class="card card-pad"><div class="chart-head"><div><h3>Xếp hạng điểm mô hình</h3><p>Ma trận AHP giả định · CR 0,07</p></div></div>${[["TP-02",86.4],["BD-04",81.2],["TP-05",77.8],["BT-01",72.3],["BD-07",68.5]].map(x=>`<div style="margin:13px 0"><div style="display:flex;justify-content:space-between;font-size:9px;margin-bottom:5px"><span>${x[0]}</span><b>${x[1]}/100</b></div><div class="progress"><i style="width:${x[1]}%;background:${m.color}"></i></div></div>`).join("")}</article></div>`;
  if(m.id===2) return `<div class="grid two-col"><article class="card card-pad">${missionVisual(2)}</article><article class="card card-pad chart-card"><div class="chart-head"><div><h3>Độ bền nén khi ngâm mặn</h3><p>MPa · 6 công thức giả định</p></div></div>${lineChart([{values:[14.2,15.8,16.7,17.4,18.1,18.6],color:m.color},{values:[15.1,15.4,15.6,15.8,16.0,16.1],color:"#9aa9a4"}])}<div class="legend"><span><i style="background:${m.color}"></i>CT-04</span><span><i style="background:#9aa9a4"></i>Đối chứng</span></div></article></div>`;
  if(m.id===3) return `<div class="grid two-col"><article class="card card-pad">${missionVisual(3)}</article><article class="card card-pad chart-card"><div class="chart-head"><div><h3>Tăng trưởng chiều dài vỏ</h3><p>mm · 6 tháng theo nghiệm thức</p></div></div>${lineChart([{values:[18,27,36,46,55,63.4],color:"#0d806f"},{values:[18,26,34,43,51,60.8],color:"#3f83b9"},{values:[18,26.5,35,44,52,61.5],color:"#dc8b39"}])}<div class="legend"><span><i style="background:#0d806f"></i>T1 cải tiến</span><span><i style="background:#3f83b9"></i>T2 fibro</span><span><i style="background:#dc8b39"></i>T3 vỏ xe</span></div></article></div>`;
  if(m.id===4) return `<div class="grid two-col"><article class="card card-pad">${missionVisual(4)}</article><article class="card card-pad"><div class="chart-head"><div><h3>Kho mẫu lạnh</h3><p>Trạng thái 12 mẫu đại diện</p></div><span class="badge ok">−80 °C</span></div><div class="sample-grid">${Array.from({length:12},(_,i)=>`<div class="sample-vial" style="--liquid:${i%4===0?'#e6b76c':'#9a7fc9'};--fill:${50+(i%5)*7}%">${i%2?'BF':'OT'}-${String(i+1).padStart(2,'0')}</div>`).join("")}</div><p style="font-size:8px;color:var(--muted);line-height:1.6;margin-top:14px">BF: biofilm · OT: mô hàu. 68/72 mẫu DNA đạt QC; blank âm tính.</p></article></div>`;
  if(m.id===5) return `<div class="grid two-col"><article class="card card-pad">${missionVisual(5)}</article><article class="card card-pad"><div class="chart-head"><div><h3>Chất lượng pipeline dữ liệu</h3><p>24 giờ gần nhất</p></div></div>${[["Đầy đủ",97.6],["Đúng thời gian",96.8],["Liên kết mã",99.2],["QC tự động",98.7],["Đối chiếu tay",95.0]].map(x=>`<div style="margin:13px 0"><div style="display:flex;justify-content:space-between;font-size:9px;margin-bottom:5px"><span>${x[0]}</span><b>${x[1]}%</b></div><div class="progress"><i style="width:${x[1]}%;background:${m.color}"></i></div></div>`).join("")}</article></div>`;
  return `<div class="grid two-col"><article class="card card-pad">${missionVisual(6)}</article><article class="card table-wrap"><table class="table"><thead><tr><th>Kịch bản</th><th>BCR</th><th>Hoàn vốn</th><th>Giá bán</th><th>Rủi ro</th></tr></thead><tbody><tr><td>Hộ riêng · không truy xuất</td><td>1,08</td><td>4,1 vụ</td><td>42.500 đ/kg</td><td><span class="badge warn">Cao</span></td></tr><tr><td>Hộ riêng · có QR</td><td>1,19</td><td>3,5 vụ</td><td>44.000 đ/kg</td><td><span class="badge neutral">Vừa</span></td></tr><tr><td>HTX · không truy xuất</td><td>1,28</td><td>3,1 vụ</td><td>43.800 đ/kg</td><td><span class="badge neutral">Vừa</span></td></tr><tr><td><b>HTX · QR/RFID</b></td><td><b>1,42</b></td><td>2,7 vụ</td><td>46.000 đ/kg</td><td><span class="badge ok">Thấp</span></td></tr></tbody></table></article></div>`;
}

function renderMission(id) {
  const m=missionData[id-1];
  return `<section class="mission-hero" style="--mission:${m.color};--mission-dark:#082f35" data-code="${m.code}"><div><span class="kicker">NHIỆM VỤ THÀNH PHẦN ${String(m.id).padStart(2,"0")}</span><h2>${m.title}</h2><p>${m.objective}</p><div class="toolbar" style="margin-top:16px"><button class="btn btn-mint" data-mission-open="${m.id}">Hồ sơ nhiệm vụ đầy đủ</button>${m.id===5?`<button class="btn btn-secondary" data-nav="trace">Mở QR/RFID</button>`:""}</div></div><div class="mission-facts"><div class="mission-fact"><small>Kinh phí</small><b>${m.budget} triệu</b></div><div class="mission-fact"><small>Tiến độ mô phỏng</small><b>${m.progress}%</b></div><div class="mission-fact"><small>Trạng thái</small><b>${m.status}</b></div><div class="mission-fact"><small>Mốc báo cáo</small><b>6 tháng/lần</b></div></div></section>
  ${sectionHead("Quy trình thực hiện","Năm công đoạn tạo đầu ra có thể kiểm chứng")}
  <div class="stage-grid">${m.stages.map((s,i)=>`<article class="stage-card" style="--mission:${m.color};--stage-opacity:${i<m.progress/20?1:.35}"><span>BƯỚC ${String(i+1).padStart(2,"0")}</span><h3>${s[0]}</h3><p>${s[1]}</p><span class="badge ${i<m.progress/20?"ok":"neutral"}">${i<m.progress/20?"Đã ghi nhận":"Kế hoạch"}</span></article>`).join("")}</div>
  ${sectionHead("Thông số kỹ thuật trọng tâm","Số liệu giả định có đơn vị và ngữ cảnh")}
  <div class="spec-grid">${m.params.map(p=>`<article class="spec"><small>${p[0]}</small><b>${p[1]}</b><em>${p[2]}</em></article>`).join("")}</div>
  ${sectionHead("Trực quan nhiệm vụ","Chọn các khối số liệu để mở hồ sơ chuyên sâu")}
  ${missionSpecific(m)}
  ${sectionHead("Điều phối dữ liệu IoT","Nước và khí hậu là biến nền xuyên suốt mọi nhiệm vụ",`<button class="btn btn-secondary" data-nav="sensors">Chi tiết trung tâm IoT →</button>`)}
  ${commandTiles()}
  <article class="card card-pad" style="margin-top:14px;border-left:4px solid ${m.color}"><span class="kicker">BÀN GIAO KẾ TIẾP</span><p style="font-size:10px;line-height:1.7;margin:8px 0 0">${m.next}</p></article>`;
}

function renderSensorCenter() {
  return `<div class="mission-hero" style="--mission:#0d806f;--mission-dark:#062b32" data-code="IoT"><div><span class="kicker">TRUNG TÂM ĐIỀU PHỐI KỸ THUẬT</span><h2>IoT không chỉ đo nước — đây là bus dữ liệu của cả sáu nhiệm vụ.</h2><p>Luồng thời gian thực liên kết khí hậu, nước, bè nổi, lô hàu, mẫu vi sinh, thao tác và chi phí bằng một hệ mã định danh thống nhất.</p></div><div class="mission-facts"><div class="mission-fact"><small>Chu kỳ ghi</small><b>05 phút</b></div><div class="mission-fact"><small>Độ trễ P95</small><b>3,8 giây</b></div><div class="mission-fact"><small>Hoàn chỉnh dữ liệu</small><b>97,6%</b></div><div class="mission-fact"><small>MQTT topics</small><b>24</b></div></div></div>
  ${sectionHead("Sáu miền dữ liệu điều phối","Chọn để mở popup thông số, xu thế và lưu ý diễn giải",`<span class="badge ok">● REALTIME</span>`)}${commandTiles()}
  <div class="iot-console" style="margin-top:14px"><section class="console-screen"><div class="console-top"><div><h3>Streaming telemetry</h3><p>36 điểm mới nhất · cập nhật mỗi 3 giây trong bản mô phỏng</p></div><span class="console-live">● CONNECTED <b data-live-clock>--:--:--</b></span></div><div id="live-console-chart">${realtimeChart()}</div><div class="legend"><span><i style="background:#f3ad55"></i>TEMP</span><span><i style="background:#54a6d8"></i>SAL</span><span><i style="background:#37d3ad"></i>DO</span><span><i style="background:#e2726b"></i>NTU</span></div></section><aside class="card card-pad"><div class="chart-head"><div><h3>Trạng thái đường truyền</h3><p>Node → gateway → dữ liệu</p></div></div><div class="data-route"><div class="route-event"><i></i><div><b>ST-01 · Cửa sông</b><p>RSSI −67 dBm · pin 86% · buffer 0</p></div><time>1s</time></div><div class="route-event"><i></i><div><b>ST-02 · Giữa bè</b><p>RSSI −72 dBm · pin 73% · QC warning</p></div><time>2s</time></div><div class="route-event"><i></i><div><b>ST-03 · Ven bờ</b><p>RSSI −64 dBm · pin 91% · buffer 0</p></div><time>1s</time></div><div class="route-event"><i class="warn"></i><div><b>ST-04 · Đối chứng</b><p>RSSI −88 dBm · pin 42% · 11 gói trễ</p></div><time>8m</time></div></div></aside></div>
  ${sectionHead("Ma trận cảm biến & ngưỡng vận hành","Giá trị mô phỏng; ngưỡng phải được hiệu chỉnh khi triển khai thật")}
  <div class="metric-row">${sensorCards()}</div>
  ${sectionHead("Kiến trúc dữ liệu liên nhiệm vụ","Cấu trúc sự kiện bảo toàn dữ liệu thô và dấu vết QC")}
  <article class="card table-wrap"><table class="table"><thead><tr><th>Lớp</th><th>Đầu vào</th><th>Xử lý</th><th>Đầu ra</th><th>Liên kết nhiệm vụ</th></tr></thead><tbody><tr><td><b>Edge</b></td><td>Sensor + RTC + GPS</td><td>Hiệu chuẩn, buffer, timestamp</td><td>Gói MQTT/JSON</td><td>NV1/2/3/5</td></tr><tr><td><b>Ingestion</b></td><td>LoRa/4G gateway</td><td>Deduplicate, schema, unit</td><td>Observation L0</td><td>NV3/5</td></tr><tr><td><b>QC</b></td><td>L0 + đo tay</td><td>Range, spike, missing, drift</td><td>L1 + qc_flag</td><td>NV3/4/5</td></tr><tr><td><b>Research graph</b></td><td>L1 + nhật ký + mẫu</td><td>Liên kết mã và phiên bản</td><td>Dataset phân tích</td><td>NV1–6</td></tr><tr><td><b>Delivery</b></td><td>Dataset + sản phẩm</td><td>Phân quyền, tổng hợp, ký sự kiện</td><td>Dashboard/QR/report</td><td>NV5/6</td></tr></tbody></table></article>`;
}

function renderProgramReports() {
  return `<div class="mission-hero" style="--mission:#455f63;--mission-dark:#092c32" data-code="RP"><div><span class="kicker">HỒ SƠ QUẢN TRỊ 42 THÁNG</span><h2>Báo cáo liên nhiệm vụ và gói bằng chứng nghiệm thu.</h2><p>Định dạng báo cáo bám mục tiêu, sản phẩm, chỉ tiêu, dữ liệu nguồn và mốc chuyển giao của từng nhiệm vụ thành phần.</p></div><div class="mission-facts"><div class="mission-fact"><small>Tổng kinh phí</small><b>2.500 triệu</b></div><div class="mission-fact"><small>Bài báo quốc tế</small><b>04 dự kiến</b></div><div class="mission-fact"><small>SHTT</small><b>01 GH1/ST1</b></div><div class="mission-fact"><small>Đào tạo</small><b>3 NCS + 3 ThS</b></div></div></div>
  ${sectionHead("Tiến độ và ngân sách 6 nhiệm vụ","Số liệu tiến độ là giả định mô phỏng; kinh phí lấy từ thuyết minh")}
  <article class="card table-wrap"><table class="table"><thead><tr><th>Nhiệm vụ</th><th>Nội dung</th><th>Kinh phí</th><th>Tiến độ</th><th>Trạng thái</th><th>Hồ sơ</th></tr></thead><tbody>${missionData.map(m=>`<tr data-mission-open="${m.id}"><td class="id">${m.code}</td><td>${m.title}</td><td>${m.budget} triệu</td><td><div style="display:grid;grid-template-columns:1fr 30px;gap:7px;align-items:center"><div class="progress"><i style="width:${m.progress}%;background:${m.color}"></i></div><b>${m.progress}%</b></div></td><td><span class="badge ${m.progress>70?"ok":m.progress>40?"warn":"neutral"}">${m.status}</span></td><td><button class="btn btn-secondary" data-mission-open="${m.id}">Mở</button></td></tr>`).join("")}</tbody><tfoot><tr><td colspan="2"><b>Tổng</b></td><td><b>2.500 triệu</b></td><td colspan="3">Báo cáo 6 tháng/lần · cập nhật dữ liệu tối thiểu hằng tháng</td></tr></tfoot></table></article>
  ${renderReports()}`;
}

const renderers={overview:renderMissionOverview,sensors:renderSensorCenter,mission1:()=>renderMission(1),mission2:()=>renderMission(2),mission3:()=>renderMission(3),mission4:()=>renderMission(4),mission5:()=>renderMission(5),mission6:()=>renderMission(6),lots:renderLots,journal:renderJournal,trace:renderTrace,analytics:renderAnalytics,reports:renderProgramReports};
const titles={overview:["ĐIỀU HÀNH CHUỖI","Dashboard 6 nhiệm vụ"],sensors:["DIGITAL THREAD","Trung tâm điều phối IoT"],mission1:["NHIỆM VỤ 01","Khảo sát nền & thiết kế"],mission2:["NHIỆM VỤ 02","Giá thể & bè module"],mission3:["NHIỆM VỤ 03","Sinh học hàu & môi trường"],mission4:["NHIỆM VỤ 04","Microbiome & biofilm"],mission5:["NHIỆM VỤ 05","IoT, nhật ký & truy xuất"],mission6:["NHIỆM VỤ 06","LCA/CBA & chuyển giao"],lots:["QUẢN LÝ THỰC NGHIỆM","Lô nuôi & module"],journal:["HỒ SƠ VẬN HÀNH","Nhật ký số"],trace:["ĐỊNH DANH CHUỖI GIÁ TRỊ","QR / RFID truy xuất"],analytics:["KHOA HỌC DỮ LIỆU","Phân tích & chất lượng"],reports:["KẾT XUẤT HỒ SƠ","Báo cáo & bộ dữ liệu"]};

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
function closeModal() { document.getElementById("modal").hidden=true; document.body.style.overflow=""; document.querySelector(".modal-card")?.classList.remove("modal-xl"); }
function openLot(id) {
  const l=lots.find(x=>x.id===id); if(!l) return;
  openModal(`<span class="kicker">HỒ SƠ LÔ NUÔI</span><h2 id="modal-title">${l.id} · ${l.name}</h2><p class="sub">Dữ liệu giả định cập nhật 14/08/2026 09:30</p><div class="detail-grid"><div class="detail-box"><small>Nghiệm thức</small><b>${l.treatment}</b></div><div class="detail-box"><small>Trạng thái</small><b>${l.status}</b></div><div class="detail-box"><small>Module</small><b>${l.module}</b></div><div class="detail-box"><small>Giá thể</small><b>${l.substrate}</b></div><div class="detail-box"><small>Tỷ lệ sống</small><b>${nf.format(l.survival)}%</b></div><div class="detail-box"><small>Tiến độ vụ nuôi</small><b>${l.progress}% · ${l.days} ngày</b></div><div class="detail-box"><small>Nguồn giống</small><b>${l.seed}</b></div><div class="detail-box"><small>RFID EPC</small><b>${l.rfid}</b></div></div><div class="toolbar"><button class="btn" data-modal-trace="${l.id}">Mở hồ sơ truy xuất</button><button class="btn btn-secondary" data-close-modal>Đóng</button></div>`);
}

function openMission(id) {
  const m=missionData.find(x=>x.id===Number(id)); if(!m)return;
  const modal=document.querySelector(".modal-card"); modal.classList.add("modal-xl");
  openModal(`<span class="kicker" style="color:${m.color}">${m.code} · HỒ SƠ ĐIỀU PHỐI</span><h2 id="modal-title">${m.title}</h2><p class="sub">Kinh phí ${m.budget} triệu đồng · báo cáo 6 tháng/lần · dữ liệu vận hành giả định</p>
  <div class="modal-tabs"><button class="active" data-modal-tab="summary">Tổng quan</button><button data-modal-tab="workflow">Quy trình</button><button data-modal-tab="parameters">Thông số</button><button data-modal-tab="outputs">Sản phẩm & rủi ro</button></div>
  <div class="modal-pane" data-pane="summary"><p style="font-size:10px;line-height:1.75">${m.objective}</p><div class="popup-metrics" style="margin-top:14px">${m.kpis.map(k=>`<div class="popup-metric"><small>${k[0]}</small><b>${k[1]}</b><em>${k[2]}</em></div>`).join("")}</div><div class="modal-section"><h3>Vai trò trong chuỗi bằng chứng</h3><p style="font-size:9px;line-height:1.7;color:var(--muted)">${m.short}. ${m.next}</p></div></div>
  <div class="modal-pane" data-pane="workflow" hidden><div class="workflow-list">${m.stages.map(s=>`<div class="workflow-step"><b>${s[0]}</b><br><span style="color:var(--muted)">${s[1]}</span></div>`).join("")}</div><div class="modal-section"><h3>Ba điểm kiểm soát bắt buộc</h3><div class="detail-grid"><div class="detail-box"><small>Trước thao tác</small><b>Kế hoạch · vật tư · mã mẫu · phân công</b></div><div class="detail-box"><small>Trong thao tác</small><b>Thời gian · GPS · nghiệm thức · ảnh</b></div><div class="detail-box"><small>Sau thao tác</small><b>Mã hóa · bảo quản · nhập liệu · QC</b></div><div class="detail-box"><small>Dấu vết</small><b>Phiên bản · người duyệt · thời điểm khóa</b></div></div></div></div>
  <div class="modal-pane" data-pane="parameters" hidden><div class="popup-metrics">${m.params.map(p=>`<div class="popup-metric"><small>${p[0]}</small><b>${p[1]}</b><em>${p[2]}</em></div>`).join("")}</div><div class="modal-section"><h3>Dữ liệu IoT liên quan</h3><p style="font-size:9px;line-height:1.7;color:var(--muted)">Mọi thông số được gắn <code>site_id</code>, <code>station_id</code>, <code>module_id</code>, <code>treatment_id</code>, <code>substrate_id</code>, <code>lot_id</code>, <code>sample_id</code>, thời gian ICT/UTC, đơn vị và <code>qc_flag</code>. Giá trị gốc không bị ghi đè khi làm sạch.</p></div></div>
  <div class="modal-pane" data-pane="outputs" hidden><div class="modal-section"><h3>Sản phẩm và chỉ tiêu đánh giá</h3><div class="activity-list">${m.outputs.map((o,i)=>`<div class="activity-item"><span class="alert-mark" style="background:${m.color}18;color:${m.color}">${i+1}</span><div><b>${o}</b><p>Minh chứng phải có mã phiên bản, thời điểm nghiệm thu và liên kết bộ dữ liệu.</p></div><span class="badge ${i<m.progress/25?"ok":"neutral"}">${i<m.progress/25?"Đạt mô phỏng":"Theo kế hoạch"}</span></div>`).join("")}</div><div class="modal-section"><h3>Rủi ro và kiểm soát</h3><div class="risk-callout">${m.risks}</div></div></div>
  <div class="toolbar" style="margin-top:20px"><button class="btn" data-nav-from-modal="mission${m.id}">Mở dashboard ${m.code}</button><button class="btn btn-secondary" data-close-modal>Đóng</button></div>`);
}

function openEntity(key) {
  const e=entityData[key]; if(!e)return;
  const modal=document.querySelector(".modal-card"); modal.classList.add("modal-xl");
  const trends=e.metrics.slice(0,4).map((m,i)=>({values:seedSeries(parseFloat(m[1].replace(',','.'))||20,24,Math.max((parseFloat(m[1])||10)*.025,.15),i*2),color:[e.color,"#37d3ad","#f3ad55","#3f83b9"][i]}));
  openModal(`<span class="kicker" style="color:${e.color}">${e.code} · POPUP HỒ SƠ CHUYÊN SÂU</span><h2 id="modal-title">${e.title}</h2><p class="sub">Cập nhật thời gian thực · mã trạm ST-02 · 14/08/2026 09:30 ICT</p><div class="popup-metrics" style="margin-top:18px">${e.metrics.map(m=>`<div class="popup-metric"><small>${m[0]}</small><b>${m[1]}</b><em>${m[2]}</em></div>`).join("")}</div><div class="grid two-col" style="margin-top:16px"><article class="card card-pad chart-card"><div class="chart-head"><div><h3>Xu thế 24 chu kỳ</h3><p>Chuẩn hóa riêng từng biến để so sánh hình dạng</p></div><span class="badge ok">QC PASS</span></div>${normalizedChart(trends)}<div class="legend">${e.metrics.slice(0,4).map((m,i)=>`<span><i style="background:${trends[i].color}"></i>${m[0]}</span>`).join("")}</div></article><article class="card card-pad"><div class="chart-head"><div><h3>Nguồn & độ tin cậy</h3><p>Dấu vết dữ liệu đang hiển thị</p></div></div><div class="activity-list"><div class="activity-item"><span class="alert-mark" style="background:var(--mint-soft);color:var(--sea)">01</span><div><b>Nguồn tự động</b><p>ST-02 · gateway GW-01 · firmware 1.4.2</p></div><span class="badge ok">Đồng bộ</span></div><div class="activity-item"><span class="alert-mark">02</span><div><b>Đối chiếu hiện trường</b><p>Người đo Trần Minh Khoa · thiết bị cầm tay MT-03</p></div><span class="badge ok">Đạt</span></div><div class="activity-item"><span class="alert-mark" style="background:#e9e7f6;color:#7359aa">03</span><div><b>Liên kết nghiên cứu</b><p>LOT H26-02 · M-04 · T1 · SAMPLE ${e.code}-0814</p></div><span class="badge neutral">Đã khóa</span></div></div></article></div><div class="risk-callout" style="margin-top:15px"><b>Lưu ý diễn giải:</b> ${e.note}</div><div class="toolbar" style="margin-top:18px"><button class="btn" data-nav-from-modal="sensors">Mở trung tâm IoT</button><button class="btn btn-secondary" data-close-modal>Đóng</button></div>`);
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
  const mission=e.target.closest("[data-mission-open]"); if(mission){openMission(mission.dataset.missionOpen);return;}
  const entity=e.target.closest("[data-entity]"); if(entity){openEntity(entity.dataset.entity);return;}
  const tab=e.target.closest("[data-modal-tab]"); if(tab){document.querySelectorAll("[data-modal-tab]").forEach(x=>x.classList.toggle("active",x===tab));document.querySelectorAll("[data-pane]").forEach(x=>x.hidden=x.dataset.pane!==tab.dataset.modalTab);return;}
  const modalNav=e.target.closest("[data-nav-from-modal]"); if(modalNav){const page=modalNav.dataset.navFromModal;closeModal();navigate(page);return;}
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
  document.querySelectorAll("[data-live-clock]").forEach(el=>el.textContent=new Date().toLocaleTimeString("vi-VN"));
  if(state.live){
    sensorDefs.forEach((s,i)=>{const delta=(Math.random()-.48)*(s.max-s.min)*.008;state.sensorValues[s.key]=+(state.sensorValues[s.key]+delta).toFixed(s.key==="ph"?2:1)});
    const streamMap={temperature:"temperature",salinity:"salinity",do:"do",turbidity:"turbidity"};
    Object.entries(streamMap).forEach(([stream,key])=>{const values=state.liveStreams[stream];values.push(state.sensorValues[key]);if(values.length>36)values.shift();});
    document.querySelectorAll("[data-sensor]").forEach(card=>{const s=sensorDefs.find(x=>x.key===card.dataset.sensor),v=state.sensorValues[s.key],st=statusFor(s,v);card.querySelector(".metric-value b").textContent=nf.format(v);const badge=card.querySelector(".status-badge");badge.textContent=st[0];badge.className=`status-badge ${st[1]}`;});
    const liveChart=document.getElementById("live-console-chart"); if(liveChart) liveChart.innerHTML=realtimeChart();
  }
},3000);
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
