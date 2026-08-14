# SeaHub — Trạm vận hành nuôi hàu số

![SeaHub](https://img.shields.io/badge/SeaHub-IoT%20%26%20Traceability-18a985?style=for-the-badge) ![License](https://img.shields.io/badge/License-MIT-f0aa54?style=for-the-badge) ![PWA](https://img.shields.io/badge/PWA-offline--ready-143b42?style=for-the-badge)

SeaHub là ứng dụng web mô phỏng hệ thống IoT, nhật ký số và truy xuất nguồn gốc QR/RFID cho mô hình nuôi hàu. Ứng dụng hợp nhất dữ liệu môi trường, lô nuôi, module, nghiệm thức, giá thể, thao tác kỹ thuật và hành trình sản phẩm trong một giao diện tiếng Việt.

> **Phạm vi bản này:** toàn bộ số liệu là dữ liệu giả định phục vụ trình diễn UI/UX và kiểm chứng quy trình. Chỉ số rủi ro không phải chẩn đoán bệnh, kết luận khoa học hay chứng nhận an toàn thực phẩm.

## Dashboard chuỗi 6 nhiệm vụ

Phiên bản 2.0 mô phỏng đầy đủ pipeline 42 tháng, tổng kinh phí 2.500 triệu đồng theo hồ sơ thuyết minh:

1. **NV1 — Khảo sát nền:** 6–9 điểm, 30–50 phiếu tham vấn, AHP chọn điểm và thiết kế ba nghiệm thức.
2. **NV2 — Giá thể và bè nổi:** 1–2 công thức tối ưu, 180–250 giá thể, ba module bè và thử ngâm mặn 30–180 ngày.
3. **NV3 — Sinh học hàu:** ba nghiệm thức, 3–4 lần lặp, theo dõi 8–12 tháng, tối thiểu 24 đợt nước và sáu đợt lab.
4. **NV4 — Microbiome/biofilm:** 60–90 mẫu 16S, 80–150 chủng phân lập và 30–50 chủng định danh.
5. **NV5 — IoT và truy xuất:** bus dữ liệu thời gian thực, nhật ký số, QR/RFID, QC và xuất báo cáo.
6. **NV6 — LCA/CBA:** kiểm kê vòng đời, bốn kịch bản kinh tế, chuỗi giá trị, quy trình và chuyển giao.

Mỗi nhiệm vụ có trang dashboard riêng, năm bước quy trình, thông số kỹ thuật, sản phẩm, rủi ro và popup hồ sơ. Trang điều hành hiển thị trực tiếp quan hệ đầu ra–đầu vào giữa các nhiệm vụ.

## Trải nghiệm nhanh

- **Dashboard vận hành:** KPI, cảnh báo, xu thế 24 giờ và sơ đồ vùng nuôi.
- **Mạng trạm IoT:** nhiệt độ, độ mặn, pH, DO, độ đục; mô phỏng luồng dữ liệu trực tiếp, pin và RSSI.
- **Lô và module:** mã lô, nghiệm thức, module, giá thể, nguồn giống, tiến độ và tỷ lệ sống.
- **Nhật ký số:** thêm bản ghi mới, lưu `localStorage`, nhóm theo ngày và xuất CSV.
- **QR/RFID:** tìm bằng mã lô hoặc EPC, tạo QR, xem chuỗi hành trình và in tem.
- **Phân tích:** chất lượng dữ liệu, ngoại lệ, tuân thủ nhật ký và so sánh nghiệm thức.
- **Báo cáo:** CSV, Excel-compatible SpreadsheetML, JSON và bố cục in/lưu PDF.
- **PWA:** giao diện responsive, chế độ sáng/tối và bộ nhớ đệm ngoại tuyến cho tệp lõi.
- **Trực quan khoa học:** sơ đồ vùng khảo sát, module bè nổi, hình thái hàu, cộng đồng 16S và vòng LCA/CBA bằng SVG tự dựng, không phụ thuộc ảnh độc quyền.

## Chạy cục bộ

Ứng dụng không cần bước build:

```bash
python -m http.server 8080
```

Mở `http://localhost:8080`. Không mở trực tiếp bằng `file://` vì service worker cần HTTP(S).

## Kiến trúc

```mermaid
flowchart TD
  A["Cảm biến nước<br/>TEMP · SAL · pH · DO · NTU"] --> B["Node biên<br/>ESP32 · bộ đệm"]
  B --> C["LoRa / 4G Gateway"]
  C --> D["API tiếp nhận & QC"]
  D --> E["Cơ sở dữ liệu thời gian"]
  E --> F["Dashboard & cảnh báo"]
  E --> G["Nhật ký & báo cáo"]
  E --> H["QR / RFID truy xuất"]
```

Bản demo hiện thực lớp giao diện và mô phỏng dữ liệu trong trình duyệt. Khi triển khai thật, thay nguồn dữ liệu trong `app.js` bằng REST/WebSocket và bổ sung xác thực, cơ sở dữ liệu, hàng đợi sự kiện cùng dịch vụ cảnh báo.

## Mô hình dữ liệu tối thiểu

| Thực thể | Khóa chính | Liên kết chính | Trường bắt buộc gợi ý |
|---|---|---|---|
| `observation` | `observation_id` | `station_id`, `module_id`, `lot_id` | `timestamp`, `variable`, `value`, `unit`, `qc_flag` |
| `operation_log` | `log_id` | `lot_id`, `module_id`, `actor_id` | `timestamp`, `action_type`, `note`, `attachment` |
| `culture_lot` | `lot_id` | `treatment_id`, `seed_source_id` | `stocked_at`, `quantity`, `status`, `harvest_at` |
| `trace_event` | `event_id` | `lot_id`, `product_id`, `tag_id` | `event_type`, `timestamp`, `actor`, `evidence_hash` |

## Quy tắc chất lượng dữ liệu

1. Giữ nguyên dữ liệu thô; dữ liệu làm sạch phải là phiên bản dẫn xuất.
2. Gắn múi giờ, đơn vị, mã thiết bị, phiên bản hiệu chuẩn và cờ QC cho từng quan trắc.
3. Phát hiện thiếu dữ liệu, trùng bản ghi, ngoài miền hợp lệ và biến động đột ngột.
4. Đối chiếu cảm biến với đo tay theo lịch và lưu cả sai số trước/sau hiệu chuẩn.
5. Không tự động loại ngoại lệ nếu chưa có quy tắc được phê duyệt và dấu vết kiểm toán.

## Lộ trình từ mô phỏng đến vận hành

- **Giai đoạn 1 — thí điểm:** 1–2 lô, đầu đọc QR trên điện thoại, RFID UHF cho module/giá thể, cơ chế offline-first.
- **Giai đoạn 2 — tích hợp IoT:** MQTT/LoRaWAN, TimescaleDB hoặc InfluxDB, cảnh báo ngưỡng có thời gian duy trì, RBAC.
- **Giai đoạn 3 — nghiên cứu:** dữ liệu vi sinh/sinh học, phiên bản bộ dữ liệu, phân tích có đối chứng và nhật ký phương pháp.
- **Giai đoạn 4 — chuyển giao:** đào tạo HTX/hộ nuôi, kiểm thử khả dụng, quy trình sao lưu và ngân sách bảo trì.

## Tham khảo và ghi nhận

- [SeaSenseLib](https://github.com/ocean-uhh/seasenselib) — tham khảo tư duy đọc, chuẩn hóa và bảo toàn siêu dữ liệu cảm biến biển; dự án phát hành theo MIT. SeaHub không nhúng mã Python của SeaSenseLib.
- [Fishcare](https://github.com/Bukharney/Fishcare) — tham khảo bối cảnh ứng dụng quản lý trang trại thủy sản. Tại thời điểm khảo sát, repo không công bố tệp giấy phép; SeaHub không sao chép mã nguồn từ dự án này.
- GS1. (2023). *EPCIS and Core Business Vocabulary Standard, Release 2.0.1*.
- W3C. (2017). *Semantic Sensor Network Ontology*.
- Salah, K., Nizamuddin, N., Jayaraman, R., & Omar, M. (2019). Blockchain-based soybean traceability in agricultural supply chain. *IEEE Access, 7*, 73295–73305. https://doi.org/10.1109/ACCESS.2019.2918000

## Bảo mật và riêng tư khi triển khai thật

- Không đưa khóa API, mật khẩu Wi-Fi hay thông tin cá nhân vào mã phía trình duyệt.
- Xác thực thiết bị bằng khóa riêng từng node; xoay khóa và thu hồi khi thiết bị mất.
- Phân quyền tối thiểu theo vai trò; ghi nhật ký truy cập và thay đổi hồ sơ.
- Ký sự kiện truy xuất quan trọng; băm tệp bằng chứng và sao lưu ngoài vùng nuôi.
- Công khai hồ sơ QR ở mức cần thiết, tách dữ liệu nội bộ và dữ liệu người tiêu dùng.

## Giấy phép

SeaHub được phát hành theo [MIT License](LICENSE). © 2026 Long Ngo và cộng đồng đóng góp.
