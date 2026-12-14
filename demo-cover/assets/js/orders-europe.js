/* Đơn hàng Việc làm châu Âu (demo) – nhập từ bảng 21 dòng trong feedback.
   Mỗi dòng: [quốc gia, thành phố, lĩnh vực, vị trí, lương, yêu cầu ngôn ngữ/tuổi, ghi chú chỗ ở]
   Chỉ dùng thông tin có trong tài liệu; phần chưa có để "đang cập nhật". */
(function () {
  var HOUSING = 'Chỗ ở tại nước ngoài do người sử dụng lao động chi trả 100%, miễn phí hoàn toàn cho ứng viên.';
  var ROWS = [
    ['Phần Lan', 'Tampere, Turku', 'Sản xuất & CN', 'CN Chế tạo, Dây chuyền, Hỗ trợ CN, Phụ việc', '€1.650 – €1.900/tháng', '', ''],
    ['Cộng hòa Síp', 'Limassol, Larnaca', 'Xây dựng', 'CN Xây dựng, LĐ phổ thông, Phụ hồ', '€1.300 – €1.400/tháng', '', ''],
    ['Hy Lạp', 'Thessaloniki, Patras', 'Xây dựng & NN', 'CN Xây dựng, CN Nông nghiệp / Trang trại', '€1.000 – €1.200/tháng', '', ''],
    ['Luxembourg', 'Esch-sur-Alzette, Differdange', 'Xây dựng & CN', 'CN Xây dựng, Phụ hồ, Hỗ trợ CN, Trợ lý bảo trì', '€2.400 – €2.650/tháng', '', ''],
    ['Ý', 'Milan, Turin', 'Giao nhận & Kho', 'NV Giao hàng, Chuyển phát, Kho bãi, Logistics', '€1.300 – €1.500/tháng', '', ''],
    ['Bồ Đào Nha', 'Lisbon, Faro', 'Kho & NH-KS', 'NV Kho, CN Thực phẩm (Lisbon); Buồng phòng, Phụ bếp (Faro)', '€774/tháng (ước tính)', '', ''],
    ['Đức', 'Leipzig, Dortmund', 'LĐ Phổ thông', 'Lao động phổ thông không yêu cầu tay nghề', 'Từ €2.200/tháng', '', ''],
    ['Đan Mạch', 'Copenhagen, Aarhus', 'Vệ sinh ca đêm', 'NV Vệ sinh ca đêm Trường học, Mầm non, Văn phòng', '€2.700/tháng', '', ''],
    ['Tây Ban Nha', '', 'SX Thực phẩm', 'CN Vận hành sản xuất thực phẩm / Dây chuyền nhà máy', '€1.350/tháng', '', ''],
    ['Tây Ban Nha', '', 'Xây dựng', 'Trợ lý xây dựng / LĐ phổ thông xây dựng', '€1.400/tháng', '', 'Có cung cấp chỗ ở'],
    ['Croatia', 'Zagreb', 'Vận tải & Kho', 'Lái xe giao hàng bằng B, Lái xe tải nặng bằng C/CE', '€1.350/tháng', '', ''],
    ['Pháp', 'Marseille', 'SX Thực phẩm', 'CN Vận hành SX thực phẩm', '€1.600/tháng', '', 'Bao ở, 1 bữa/ngày & xe đưa đón'],
    ['Pháp', 'Paris', 'Nhà hàng - KS', 'Phục vụ bàn & Phụ bếp', '€1.450/tháng', 'Bắt buộc tiếng Pháp', 'Bao ở & 3 bữa/ngày'],
    ['Ý', 'Rimini', 'Nhà hàng - KS', 'Trợ lý buồng phòng khách sạn', '€1.500/tháng', 'Tiếng Anh cơ bản, từ 18 tuổi', ''],
    ['Ý', 'Venice', 'Nhà hàng - KS', 'Trợ lý bếp & Vệ sinh khách sạn', '€1.500/tháng', 'Tiếng Anh cơ bản, từ 18 tuổi', ''],
    ['Hy Lạp', 'Heraklion (Crete)', 'Du lịch & KS', 'Trợ lý buồng phòng & Vệ sinh khu nghỉ dưỡng', '€1.450/tháng', '', ''],
    ['Đức', 'Berlin', 'Chăm sóc NCT', 'Trợ lý hỗ trợ chăm sóc người cao tuổi', '€3.250/tháng', 'Bắt buộc tiếng Đức', ''],
    ['Phần Lan', 'Helsinki', 'Chăm sóc tại nhà', 'NV Hỗ trợ chăm sóc tại nhà & người cao tuổi', '€2.400/tháng', 'Tiếng Anh cơ bản', ''],
    ['Hà Lan', 'Rotterdam', 'Chăm sóc tại nhà', 'Trợ lý hỗ trợ chăm sóc người cao tuổi tại nhà', '€2.200/tháng', 'Tiếng Anh cơ bản', ''],
    ['Hà Lan', 'Utrecht', 'Chăm sóc tại nhà', 'Trợ lý chăm sóc tại nhà & hỗ trợ cá nhân', '€2.200/tháng', 'Tiếng Anh cơ bản', ''],
    ['Canada', 'Montreal, Quebec, Fort McMurray', 'Lái xe, Kho, SX', 'Lái xe tải (Montreal), Kho bãi (Quebec), SX Dầu khí (Fort McMurray)', 'CAD 24 – 32/giờ', '', '']
  ];

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function slug(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  var list = ROWS.map(function (r, i) {
    var country = r[0], city = r[1], field = r[2], role = r[3], pay = r[4], req = r[5], house = r[6];
    var where = city ? country + ' · ' + city : country;
    var benefits = [HOUSING];
    if (house) benefits.push('Chi tiết chỗ ở: ' + house + '.');
    benefits.push('Mức lương thực nhận (net): ' + pay + '.');
    return {
      id: 'eu-' + pad(i + 1) + '-' + slug(country + '-' + (city || field)).slice(0, 40),
      code: 'DS-EU' + pad(i + 1),
      program: 'chauau',
      programLabel: 'Việc làm châu Âu',
      programUrl: 'viec-lam-chau-au.html',
      title: role,
      tag: 'Đang tuyển',
      industry: field,
      region: country,
      prefecture: where,
      qty: '',
      salary: pay,
      salaryLabel: 'Lương thực nhận (net)',
      salaryNote: 'Mức lương tham khảo, chuyên viên Daystar sẽ xác nhận khi tư vấn',
      japanese: req,
      image: '../demo/assets/img/europe-berlin.webp',
      subtitle: where + ' · ' + field,
      hideSchedule: true,
      specs: [
        ['Quốc gia', country],
        ['Địa điểm', city || 'Đang cập nhật'],
        ['Lĩnh vực', field],
        ['Yêu cầu', req || 'Đang cập nhật'],
        ['Chỗ ở', house || 'Do người sử dụng lao động chi trả']
      ],
      summary: 'Vị trí: ' + role + ' tại ' + where + '.',
      duties: role.indexOf('(') > -1 ? [role] : role.split(/,\s*|\s\/\s/).map(function (t) { return t.trim(); }).filter(Boolean),
      requirements: [req ? req + '.' : 'Yêu cầu chi tiết đang được cập nhật; chuyên viên Daystar sẽ tư vấn khi bạn đăng ký.'],
      benefits: benefits
    };
  });

  window.DAYSTAR_ORDERS = (window.DAYSTAR_ORDERS || []).concat(list);
})();
