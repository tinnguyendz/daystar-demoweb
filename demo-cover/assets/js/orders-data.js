/* Dữ liệu đơn hàng dùng chung cho 3 trang chương trình & trang chi tiết đơn hàng */
window.DAYSTAR_ORDERS = [
  /* ===== VIỆC LÀM NHẬT BẢN (XKLĐ / TTS) ===== */
  {
    id: 'xkld-ong-nuoc-kanagawa',
    code: 'DS-XK01',
    program: 'xkld',
    programLabel: 'Việc làm Nhật Bản',
    programUrl: 'viec-lam-nhat-ban.html',
    title: 'Lắp đặt ống nước công trình',
    tag: 'Phỏng vấn 21/12',
    industry: 'Xây dựng',
    region: 'Kanto',
    prefecture: 'Kanagawa',
    qty: '3 nam',
    salary: '211.835 yên/tháng',
    salaryNote: 'Chưa tính làm thêm giờ (~35–40 triệu/tháng)',
    age: '19 – 32 tuổi',
    gender: 'Nam',
    japanese: 'Đào tạo sau trúng tuyển',
    target: 'Thực tập sinh 3 năm',
    interview: '21/12/2026 (Trực tiếp tại Huế)',
    departure: 'Dự kiến sau 5 – 6 tháng đào tạo',
    image: '../demo/assets/img/hero-xuat-canh.webp',
    summary: 'Thi công, lắp đặt hệ thống đường ống cấp thoát nước cho các công trình dân dụng và thương mại tại tỉnh Kanagawa (giáp Tokyo).',
    duties: [
      'Đọc bản vẽ cơ bản và lắp đặt đường ống cấp thoát nước theo hướng dẫn của tổ trưởng.',
      'Kiểm tra áp lực, độ kín mối nối và bảo trì thiết bị đường ống.',
      'Làm việc theo nhóm, được trang bị đầy đủ đồ bảo hộ lao động đạt chuẩn Nhật Bản.'
    ],
    requirements: [
      'Nam từ 19 đến 32 tuổi, tốt nghiệp THPT trở lên, sức khỏe tốt.',
      'Chăm chỉ, chịu khó, không sợ độ cao, không có hình xăm lộ.',
      'Chưa từng tham gia chương trình thực tập sinh tại Nhật Bản.'
    ],
    benefits: [
      'Lương cơ bản 211.835 yên/tháng, làm thêm ổn định 25–40 giờ/tháng.',
      'Đóng đầy đủ bảo hiểm y tế, bảo hiểm hưu trí (nhận lại tiền Nenkin khi về nước).',
      'Ký túc xá gần công ty, đầy đủ tiện nghi sinh hoạt; hỗ trợ phương tiện đi lại.'
    ]
  },
  {
    id: 'xkld-bao-tri-tokyo',
    code: 'DS-XK02',
    program: 'xkld',
    programLabel: 'Việc làm Nhật Bản',
    programUrl: 'viec-lam-nhat-ban.html',
    title: 'Bảo trì & vệ sinh tòa nhà',
    tag: 'Phỏng vấn 05/12',
    industry: 'Dịch vụ',
    region: 'Kanto',
    prefecture: 'Tokyo',
    qty: '2 nam/nữ',
    salary: '222.400 yên/tháng',
    salaryNote: 'Làm việc trong nhà, môi trường sạch sẽ',
    age: '18 – 30 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'Đào tạo tại Daystar',
    target: 'Thực tập sinh 3 năm',
    interview: '05/12/2026 (Online / Trực tiếp)',
    departure: 'Dự kiến sau 5 tháng',
    image: '../demo/assets/img/van-phong.webp',
    summary: 'Bảo trì, kiểm tra định kỳ và vệ sinh chuyên nghiệp tại các tòa nhà văn phòng, trung tâm thương mại ở khu vực trung tâm Tokyo.',
    duties: [
      'Vận hành máy móc vệ sinh công nghiệp sàn, kính và khu vực chung trong tòa nhà.',
      'Kiểm tra tình trạng thiết bị cơ bản, báo cáo sự cố cho bộ phận kỹ thuật.',
      'Làm việc hoàn toàn trong nhà, không chịu ảnh hưởng thời tiết.'
    ],
    requirements: [
      'Nam hoặc nữ từ 18 đến 30 tuổi, tác phong gọn gàng, cẩn thận.',
      'Thị lực tốt, không mắc các bệnh truyền nhiễm theo quy định xuất cảnh.',
      'Ưu tiên ứng viên có tinh thần làm việc nhóm và ý thức kỷ luật cao.'
    ],
    benefits: [
      'Lương cơ bản 222.400 yên/tháng (mức lương vùng Tokyo cao nhất Nhật Bản).',
      'Trợ cấp đi lại 100%, thưởng chuyên cần theo quy định công ty.',
      'Được cán bộ văn phòng Daystar Tokyo hỗ trợ trực tiếp suốt hợp đồng.'
    ]
  },
  {
    id: 'xkld-cop-pha-shizuoka',
    code: 'DS-XK03',
    program: 'xkld',
    programLabel: 'Việc làm Nhật Bản',
    programUrl: 'viec-lam-nhat-ban.html',
    title: 'Cốp pha xây dựng dân dụng',
    tag: 'Phỏng vấn 17/12',
    industry: 'Xây dựng',
    region: 'Chubu',
    prefecture: 'Shizuoka',
    qty: '3 nam',
    salary: '190.000 yên/tháng',
    salaryNote: 'Nhiều việc làm thêm, chi phí sinh hoạt thấp',
    age: '19 – 35 tuổi',
    gender: 'Nam',
    japanese: 'Đào tạo sau trúng tuyển',
    target: 'Thực tập sinh 3 năm',
    interview: '17/12/2026',
    departure: 'Dự kiến sau 6 tháng',
    image: '../demo/assets/img/hero-lop-hoc.webp',
    summary: 'Lắp dựng, tháo dỡ hệ thống cốp pha cho các công trình dân dụng và hạ tầng tại tỉnh Shizuoka (gần núi Phú Sĩ).',
    duties: [
      'Gia công, lắp dựng cốp pha gỗ/thép theo bản vẽ công trình.',
      'Kiểm tra độ chắc chắn trước khi đổ bê tông và tháo dỡ sau khi hoàn thiện.',
      'Thực hiện nghiêm túc quy trình an toàn lao động tại công trường.'
    ],
    requirements: [
      'Nam từ 19 đến 35 tuổi, thể lực tốt, chiều cao từ 1m62 trở lên.',
      'Không yêu cầu kinh nghiệm trước (được hướng dẫn bài bản từ đầu).',
      'Trung thực, chịu khó, mong muốn tích lũy thu nhập cao.'
    ],
    benefits: [
      'Lương cơ bản 190.000 yên/tháng, tăng ca đều đặn giúp tăng thu nhập đáng kể.',
      'Tỉnh Shizuoka có chi phí nhà ở và ăn uống hợp lý, dễ tiết kiệm.',
      'Cơ hội chuyển sang diện Tokutei Gino 5 năm ngay sau khi hoàn thành 3 năm.'
    ]
  },
  {
    id: 'xkld-may-mac-ibaraki',
    code: 'DS-XK04',
    program: 'xkld',
    programLabel: 'Việc làm Nhật Bản',
    programUrl: 'viec-lam-nhat-ban.html',
    title: 'May mặc công nghiệp',
    tag: 'Phỏng vấn 16/12',
    industry: 'May mặc',
    region: 'Kanto',
    prefecture: 'Ibaraki',
    qty: '2 nữ',
    salary: '197.500 yên/tháng',
    salaryNote: 'Xưởng sạch sẽ, điều hòa quanh năm',
    age: '18 – 34 tuổi',
    gender: 'Nữ',
    japanese: 'Đào tạo tại Daystar',
    target: 'Thực tập sinh 3 năm',
    interview: '16/12/2026 (Thi tay nghề cơ bản)',
    departure: 'Dự kiến sau 5 tháng',
    image: '../demo/assets/img/hero-hoi-nghi.webp',
    summary: 'May hoàn thiện trang phục thời trang và đồng phục cao cấp trong nhà xưởng hiện đại tại tỉnh Ibaraki.',
    duties: [
      'Vận hành máy may 1 kim, máy vắt sổ theo chuyền sản xuất.',
      'Kiểm tra đường may, cắt chỉ và đóng gói sản phẩm đạt chuẩn Nhật.',
      'Làm việc cố định trong xưởng mát mẻ, an toàn.'
    ],
    requirements: [
      'Nữ từ 18 đến 34 tuổi, khéo tay, mắt tốt, không mù màu.',
      'Biết sử dụng máy may cơ bản là lợi thế (Daystar có lớp bổ túc tay nghề).',
      'Sức khỏe tốt, hòa đồng, tuân thủ nội quy xưởng.'
    ],
    benefits: [
      'Lương cơ bản 197.500 yên/tháng, nhiều đơn hàng đều quanh năm.',
      'Ký túc xá ngay gần xưởng, đi bộ hoặc đi xe đạp đi làm.',
      'Hỗ trợ đầy đủ chế độ bảo hiểm và nghỉ lễ theo luật lao động Nhật Bản.'
    ]
  },
  {
    id: 'xkld-dieu-duong-kanagawa',
    code: 'DS-XK05',
    program: 'xkld',
    programLabel: 'Việc làm Nhật Bản',
    programUrl: 'viec-lam-nhat-ban.html',
    title: 'Hộ lý – Điều dưỡng viện dưỡng lão',
    tag: 'Đang tuyển',
    industry: 'Điều dưỡng',
    region: 'Kanto',
    prefecture: 'Kanagawa',
    qty: '20 nam/nữ',
    salary: '200.000 yên/tháng',
    salaryNote: 'Môi trường nhân văn, lộ trình dài hạn',
    age: '18 – 32 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'Đào tạo đạt N4 trước bay',
    target: 'Thực tập sinh 3 năm',
    interview: 'Hàng tháng',
    departure: 'Dự kiến sau 6 – 8 tháng',
    image: '../demo/assets/img/tin-quay-lai.webp',
    summary: 'Chăm sóc sinh hoạt hàng ngày và hỗ trợ phục hồi chức năng cho người cao tuổi tại hệ thống viện dưỡng lão uy tín ở Kanagawa.',
    duties: [
      'Hỗ trợ người cao tuổi trong ăn uống, di chuyển và sinh hoạt cá nhân.',
      'Tổ chức các hoạt động giao lưu, tập thể dục nhẹ nhàng hàng ngày.',
      'Ghi chép tình trạng sức khỏe và phối hợp cùng y tá Nhật Bản.'
    ],
    requirements: [
      'Nam/nữ từ 18 đến 32 tuổi, kiên nhẫn, yêu thích công việc chăm sóc sức khỏe.',
      'Không yêu cầu bằng cấp y dược (ưu tiên ứng viên tốt nghiệp Trung cấp/Cao đẳng Điều dưỡng).',
      'Sẵn sàng học tiếng Nhật nghiêm túc tại trung tâm Daystar.'
    ],
    benefits: [
      'Lương cơ bản 200.000 yên/tháng + phụ cấp ca đêm rõ ràng.',
      'Được hỗ trợ thi chứng chỉ Điều dưỡng quốc gia Nhật Bản để làm việc lâu dài.',
      'Môi trường làm việc văn minh, sạch sẽ, điều hòa 4 mùa.'
    ]
  },
  {
    id: 'xkld-thuc-pham-hokkaido',
    code: 'DS-XK06',
    program: 'xkld',
    programLabel: 'Việc làm Nhật Bản',
    programUrl: 'viec-lam-nhat-ban.html',
    title: 'Chế biến thực phẩm thủy sản',
    tag: 'Đang tuyển',
    industry: 'Thực phẩm',
    region: 'Hokkaido',
    prefecture: 'Hokkaido',
    qty: '10 nam/nữ',
    salary: '188.000 yên/tháng',
    salaryNote: 'Đơn hàng truyền thống, tuyển số lượng lớn',
    age: '18 – 32 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'Đào tạo tại Daystar',
    target: 'Thực tập sinh 3 năm',
    interview: 'Hàng tháng',
    departure: 'Dự kiến sau 5 – 6 tháng',
    image: '../demo/assets/img/san-bay.webp',
    summary: 'Sơ chế, tẩm ướp và đóng gói thực phẩm thủy sản theo dây chuyền khép kín tại nhà máy hiện đại ở Hokkaido.',
    duties: [
      'Sơ chế nguyên liệu, cân định lượng và đóng gói sản phẩm trên dây chuyền.',
      'Kiểm tra hạn sử dụng, tem nhãn và vệ sinh khu vực làm việc cuối ca.',
      'Làm việc trong nhà máy sạch, đảm bảo tiêu chuẩn vệ sinh an toàn thực phẩm.'
    ],
    requirements: [
      'Nam/nữ từ 18 đến 32 tuổi, nhanh nhẹn, sạch sẽ, không dị ứng hải sản.',
      'Sức khỏe tốt, chịu được môi trường nhiệt độ mát trong xưởng thực phẩm.',
      'Chăm chỉ, tuân thủ quy trình sản xuất.'
    ],
    benefits: [
      'Lương cơ bản 188.000 yên/tháng, tăng ca nhiều vào các mùa cao điểm.',
      'Hỗ trợ chỗ ở tiện nghi và một phần chi phí thực phẩm.',
      'Nhiều thực tập sinh Daystar đang làm việc ổn định tại xí nghiệp.'
    ]
  },

  /* ===== TOKUTEI GINO ===== */
  {
    id: 'tk-son-kim-loai-ishikawa',
    code: 'DS-TK01',
    program: 'tokutei',
    programLabel: 'Tokutei Gino',
    programUrl: 'tokutei-gino.html',
    title: 'Sơn kim loại công nghiệp',
    tag: 'Phỏng vấn 25/11',
    industry: 'Cơ khí',
    region: 'Chubu',
    prefecture: 'Ishikawa',
    qty: '2 nam',
    salary: '208.000 yên/tháng',
    salaryNote: 'Lương ngang lao động bản xứ + thưởng năm',
    age: '20 – 38 tuổi',
    gender: 'Nam',
    japanese: 'N4 / JFT-Basic',
    target: 'Chuyển việc tại Nhật & Trong nước',
    interview: '25/11/2026',
    departure: 'Nhận việc nhanh sau 2 – 3 tháng',
    image: '../demo/assets/img/tin-tokutei.webp',
    summary: 'Sơn phủ bề mặt linh kiện và kết cấu kim loại trong nhà máy sản xuất công nghiệp tại tỉnh Ishikawa.',
    duties: [
      'Làm sạch bề mặt kim loại, pha sơn và vận hành súng phun sơn theo tiêu chuẩn.',
      'Kiểm tra độ dày, độ bóng lớp sơn và xử lý lỗi bề mặt.',
      'Bảo dưỡng thiết bị phun sơn và tuân thủ an toàn hóa chất.'
    ],
    requirements: [
      'Nam 20 – 38 tuổi, đã hoàn thành TTS 3 năm ngành sơn/cơ khí hoặc có chứng chỉ Tokutei tương ứng.',
      'Trình độ tiếng Nhật giao tiếp tương đương N4 trở lên.',
      'Sức khỏe tốt, không dị ứng mùi sơn.'
    ],
    benefits: [
      'Lương cơ bản 208.000 yên/tháng + thưởng 2 lần/năm theo năng lực.',
      'Thời hạn lưu trú tối đa 5 năm, được hỗ trợ chuyển đổi thủ tục visa miễn phí.',
      'Đầy đủ chế độ bảo hiểm xã hội, nghỉ phép năm có lương.'
    ]
  },
  {
    id: 'tk-thi-cong-dien-yamanashi',
    code: 'DS-TK02',
    program: 'tokutei',
    programLabel: 'Tokutei Gino',
    programUrl: 'tokutei-gino.html',
    title: 'Thi công hệ thống điện công trình',
    tag: 'Phỏng vấn 20/09',
    industry: 'Xây dựng',
    region: 'Chubu',
    prefecture: 'Yamanashi',
    qty: '2 nam',
    salary: '320.000 yên/tháng',
    salaryNote: 'Thu nhập cao hàng đầu nhóm Tokutei',
    age: '21 – 38 tuổi',
    gender: 'Nam',
    japanese: 'N4 trở lên',
    target: 'Chuyển việc tại Nhật & Trong nước',
    interview: 'Phỏng vấn trực tiếp / Online',
    departure: 'Nhận việc nhanh',
    image: '../demo/assets/img/hero-xuat-canh.webp',
    summary: 'Lắp đặt, đấu nối và kiểm tra hệ thống điện dân dụng và công nghiệp tại tỉnh Yamanashi.',
    duties: [
      'Kéo dây cáp, lắp đặt tủ điện, thiết bị chiếu sáng và hệ thống ổ cắm.',
      'Đọc hiểu bản vẽ điện cơ bản và kiểm tra an toàn mạch điện.',
      'Phối hợp với đội kỹ sư giám sát tiến độ công trình.'
    ],
    requirements: [
      'Nam 21 – 38 tuổi, có chứng chỉ Tokutei ngành Xây dựng hoặc hoàn thành TTS ngành điện.',
      'Tiếng Nhật giao tiếp tốt (tương đương N4 trở lên).',
      'Cẩn thận, có trách nhiệm cao trong an toàn điện.'
    ],
    benefits: [
      'Lương cơ bản 320.000 yên/tháng (~52 triệu VNĐ chưa tính tăng ca).',
      'Có văn phòng đại diện Daystar ngay tại Yamanashi hỗ trợ 24/7.',
      'Hỗ trợ chỗ ở và phụ cấp đi lại, cơ hội lên Tokutei số 2.'
    ]
  },
  {
    id: 'tk-han-xi-ibaraki',
    code: 'DS-TK03',
    program: 'tokutei',
    programLabel: 'Tokutei Gino',
    programUrl: 'tokutei-gino.html',
    title: 'Hàn bán tự động & cơ khí',
    tag: 'Phỏng vấn 07/09',
    industry: 'Cơ khí',
    region: 'Kanto',
    prefecture: 'Ibaraki',
    qty: '2 nam',
    salary: '300.000 yên/tháng',
    salaryNote: 'Đãi ngộ tốt, tăng lương hàng năm',
    age: '20 – 38 tuổi',
    gender: 'Nam',
    japanese: 'N4 / JFT-Basic',
    target: 'Trong nước & Tại Nhật',
    interview: 'Linh hoạt theo hồ sơ',
    departure: 'Dự kiến 2 – 3 tháng',
    image: '../demo/assets/img/hero-hoi-nghi.webp',
    summary: 'Hàn kết cấu thép và gia công chi tiết cơ khí chính xác tại xưởng sản xuất hiện đại ở tỉnh Ibaraki.',
    duties: [
      'Thực hiện hàn MIG/MAG/TIG theo bản vẽ kỹ thuật của nhà máy.',
      'Mài nhẵn mối hàn, kiểm tra kích thước bằng thước kẹp chuyên dụng.',
      'Vận hành máy cắt, máy uốn kim loại hỗ trợ dây chuyền.'
    ],
    requirements: [
      'Nam 20 – 38 tuổi, có kinh nghiệm hàn hoặc chứng chỉ Tokutei ngành Cơ khí.',
      'Tiếng Nhật giao tiếp cơ bản N4.',
      'Tác phong công nghiệp, ưu tiên TTS đã về nước.'
    ],
    benefits: [
      'Lương cơ bản 300.000 yên/tháng + phụ cấp tay nghề.',
      'Chế độ tăng lương định kỳ 1 năm/lần, thưởng theo hiệu quả công việc.',
      'Hỗ trợ tìm nhà và làm thủ tục hành chính khi nhập cảnh.'
    ]
  },
  {
    id: 'tk-do-an-san-osaka',
    code: 'DS-TK04',
    program: 'tokutei',
    programLabel: 'Tokutei Gino',
    programUrl: 'tokutei-gino.html',
    title: 'Chế biến đồ ăn sẵn & cơm hộp',
    tag: 'Phỏng vấn 19/09',
    industry: 'Thực phẩm',
    region: 'Kansai',
    prefecture: 'Osaka',
    qty: '4 nam/nữ',
    salary: '260.000 yên/tháng',
    salaryNote: 'Gần trung tâm Osaka, giao thông thuận tiện',
    age: '19 – 35 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'N4 / JFT-Basic',
    target: 'Trong nước & Tại Nhật',
    interview: 'Tuyển liên tục',
    departure: 'Dự kiến 2 – 3 tháng',
    image: '../demo/assets/img/tin-quay-lai.webp',
    summary: 'Chế biến, chia suất và đóng gói cơm hộp, thực phẩm tiện lợi cung cấp cho chuỗi siêu thị lớn tại Osaka.',
    duties: [
      'Sơ chế nguyên liệu, nấu theo định lượng chuẩn và đóng khay tự động.',
      'Kiểm soát chất lượng, nhiệt độ bảo quản và vệ sinh dây chuyền.',
      'Làm việc theo ca linh hoạt trong nhà máy sạch đẹp.'
    ],
    requirements: [
      'Nam/nữ 19 – 35 tuổi, có chứng chỉ Tokutei ngành Thực phẩm (hoặc TTS 3 năm đúng ngành).',
      'Tiếng Nhật N4/JFT-Basic, sức khỏe tốt, sạch sẽ.',
      'Sẵn sàng làm việc theo ca sáng/chiều.'
    ],
    benefits: [
      'Lương cơ bản 260.000 yên/tháng, phụ cấp ca và hỗ trợ bữa ăn.',
      'Môi trường làm việc thân thiện, nhiều đồng nghiệp Việt Nam.',
      'Chế độ bảo hiểm và nghỉ phép đầy đủ theo luật Nhật Bản.'
    ]
  },
  {
    id: 'tk-nha-hang-kanagawa',
    code: 'DS-TK05',
    program: 'tokutei',
    programLabel: 'Tokutei Gino',
    programUrl: 'tokutei-gino.html',
    title: 'Nhân viên nhà hàng – dịch vụ',
    tag: 'Đang tuyển',
    industry: 'Nhà hàng',
    region: 'Kanto',
    prefecture: 'Kanagawa',
    qty: '6 nam/nữ',
    salary: '235.000 yên/tháng',
    salaryNote: 'Cơ hội thăng tiến lên quản lý cửa hàng',
    age: '19 – 32 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'N3 / N4 giao tiếp tốt',
    target: 'Tại Nhật & Trong nước',
    interview: 'Hàng tuần (Online)',
    departure: 'Nhận việc nhanh',
    image: '../demo/assets/img/van-phong.webp',
    summary: 'Phục vụ khách hàng, phụ bếp và hỗ trợ vận hành tại chuỗi nhà hàng ẩm thực Nhật Bản ở tỉnh Kanagawa.',
    duties: [
      'Đón tiếp khách, nhận gọi món và phục vụ theo phong cách Omotenashi.',
      'Hỗ trợ sơ chế, chuẩn bị đồ uống và giữ gìn không gian nhà hàng.',
      'Được đào tạo kỹ năng quản lý ca nếu có năng lực tốt.'
    ],
    requirements: [
      'Nam/nữ 19 – 32 tuổi, có chứng chỉ Tokutei ngành Nhà hàng.',
      'Giao tiếp tiếng Nhật tốt (tương đương N4 khá hoặc N3).',
      'Ngoại hình ưa nhìn, thân thiện, nhanh nhẹn.'
    ],
    benefits: [
      'Lương cơ bản 235.000 yên/tháng + trợ cấp bữa ăn tại nhà hàng.',
      'Lộ trình rõ ràng lên Tokutei số 2 (lưu trú không giới hạn, bảo lãnh gia đình).',
      'Đóng bảo hiểm đầy đủ, xét tăng lương mỗi năm.'
    ]
  },
  {
    id: 'tk-co-khi-aichi',
    code: 'DS-TK06',
    program: 'tokutei',
    programLabel: 'Tokutei Gino',
    programUrl: 'tokutei-gino.html',
    title: 'Gia công cơ khí & linh kiện ô tô',
    tag: 'Đang tuyển',
    industry: 'Cơ khí',
    region: 'Chubu',
    prefecture: 'Aichi',
    qty: '5 nam',
    salary: '245.000 yên/tháng',
    salaryNote: 'Thủ phủ công nghiệp ô tô Nhật Bản',
    age: '20 – 36 tuổi',
    gender: 'Nam',
    japanese: 'N4 / JFT-Basic',
    target: 'Trong nước & Tại Nhật',
    interview: 'Hàng tháng',
    departure: 'Dự kiến 2 – 3 tháng',
    image: '../demo/assets/img/tru-so.webp',
    summary: 'Vận hành máy gia công CNC, dập kim loại và kiểm tra linh kiện ô tô tại nhà máy đối tác ở tỉnh Aichi.',
    duties: [
      'Gá lắp phôi, vận hành máy gia công tự động theo quy trình chuẩn.',
      'Đo kiểm dung sai chi tiết và ghi nhận thông số sản xuất.',
      'Vệ sinh máy móc định kỳ cuối ca.'
    ],
    requirements: [
      'Nam 20 – 36 tuổi, có chứng chỉ Tokutei ngành Gia công vật liệu / Cơ khí.',
      'Tiếng Nhật N4/JFT-Basic, tác phong kỷ luật.',
      'Ưu tiên ứng viên từng làm việc trong xưởng cơ khí.'
    ],
    benefits: [
      'Lương cơ bản 245.000 yên/tháng, tăng ca ổn định, thưởng 2 lần/năm.',
      'Có văn phòng Daystar Aichi hỗ trợ trực tiếp về đời sống và giấy tờ.',
      'Ký túc xá sạch đẹp, đầy đủ đồ gia dụng.'
    ]
  },

  /* ===== KỸ SƯ NHẬT BẢN ===== */
  {
    id: 'ks-co-khi-kanto',
    code: 'DS-KS01',
    program: 'kysu',
    programLabel: 'Kỹ sư Nhật Bản',
    programUrl: 'ky-su.html',
    title: 'Kỹ sư Cơ khí – Thiết kế & Chế tạo',
    tag: 'Đang tuyển',
    industry: 'Cơ khí',
    region: 'Kanto',
    prefecture: 'Kanto, Tohoku',
    qty: '20 người',
    salary: '44 – 70 triệu/tháng',
    salaryNote: 'Visa Kỹ sư dài hạn, bảo lãnh gia đình',
    age: '22 – 38 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'N4 trở lên (hỗ trợ đào tạo)',
    target: 'Cao đẳng / Đại học chính quy',
    interview: 'Phỏng vấn trực tiếp / Online',
    departure: 'Dự kiến 3 – 4 tháng',
    image: '../demo/assets/img/hero-hoi-nghi.webp',
    summary: 'Thiết kế chi tiết máy, lập trình vận hành CNC và quản lý sản xuất tại các doanh nghiệp cơ khí lớn khu vực Kanto và Tohoku.',
    duties: [
      'Thiết kế bản vẽ 2D/3D (AutoCAD, SolidWorks, CATIA) cho chi tiết máy công nghiệp.',
      'Lập trình, vận hành và tối ưu hóa quy trình gia công CNC.',
      'Phối hợp với đội ngũ kỹ sư Nhật kiểm soát chất lượng sản phẩm.'
    ],
    requirements: [
      'Tốt nghiệp Cao đẳng chính quy hoặc Đại học chuyên ngành Cơ khí, Chế tạo máy, Ô tô.',
      'Tiếng Nhật tương đương N4 trở lên (ứng viên chưa đủ tiếng được đào tạo cấp tốc tại Daystar).',
      'Sử dụng được ít nhất 1 phần mềm CAD 2D/3D là lợi thế lớn.'
    ],
    benefits: [
      'Thu nhập 44 – 70 triệu VNĐ/tháng tùy kinh nghiệm và năng lực tiếng Nhật.',
      'Chế độ nhân viên chính thức: thưởng 2 lần/năm, tăng lương định kỳ, nghỉ phép đầy đủ.',
      'Quyền bảo lãnh vợ/chồng, con cái sang Nhật và lộ trình xin vĩnh trú.'
    ]
  },
  {
    id: 'ks-dien-kanto',
    code: 'DS-KS02',
    program: 'kysu',
    programLabel: 'Kỹ sư Nhật Bản',
    programUrl: 'ky-su.html',
    title: 'Kỹ sư Điện – Tự động hóa',
    tag: 'Đang tuyển',
    industry: 'Điện – Tự động hóa',
    region: 'Kanto',
    prefecture: 'Kanto',
    qty: '20 người',
    salary: '42 – 60 triệu/tháng',
    salaryNote: 'Nhân viên chính thức doanh nghiệp Nhật',
    age: '22 – 38 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'N4 trở lên',
    target: 'Cao đẳng / Đại học chính quy',
    interview: 'Hàng tháng',
    departure: 'Dự kiến 3 – 4 tháng',
    image: '../demo/assets/img/tru-so.webp',
    summary: 'Thiết kế mạch điều khiển, lập trình PLC và bảo trì hệ thống dây chuyền tự động hóa tại các nhà máy ở vùng Kanto.',
    duties: [
      'Thiết kế tủ điện điều khiển, lập trình và kiểm thử hệ thống PLC.',
      'Giám sát vận hành, phân tích và khắc phục sự cố dây chuyền tự động.',
      'Lập tài liệu kỹ thuật và báo cáo tiến độ dự án.'
    ],
    requirements: [
      'Tốt nghiệp Cao đẳng/Đại học chuyên ngành Điện – Điện tử, Tự động hóa, Cơ điện tử.',
      'Trình độ tiếng Nhật N4 trở lên (hoặc cam kết học đạt N4 trước khi xuất cảnh).',
      'Có tư duy kỹ thuật tốt, ham học hỏi.'
    ],
    benefits: [
      'Thu nhập 42 – 60 triệu VNĐ/tháng + phụ cấp chuyên môn và đi lại.',
      'Visa Kỹ sư không giới hạn số lần gia hạn, bảo lãnh người thân.',
      'Môi trường làm việc chuyên nghiệp, cơ hội tiếp cận công nghệ Nhật Bản.'
    ]
  },
  {
    id: 'ks-cad-bim-tokyo',
    code: 'DS-KS03',
    program: 'kysu',
    programLabel: 'Kỹ sư Nhật Bản',
    programUrl: 'ky-su.html',
    title: 'Kỹ sư Xây dựng – CAD/BIM Operator',
    tag: 'Đang tuyển',
    industry: 'Xây dựng – CAD/BIM',
    region: 'Kanto',
    prefecture: 'Chiba, Tokyo',
    qty: '15 người',
    salary: '48 – 54 triệu/tháng',
    salaryNote: 'Làm việc văn phòng hiện đại tại Tokyo/Chiba',
    age: '22 – 36 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'N3 / N4 khá',
    target: 'Đại học / Cao đẳng Xây dựng – Kiến trúc',
    interview: 'Phỏng vấn Online trực tiếp',
    departure: 'Dự kiến 3 tháng',
    image: '../demo/assets/img/van-phong.webp',
    summary: 'Dựng mô hình BIM 3D, triển khai bản vẽ kiến trúc – kết cấu cho các dự án xây dựng lớn tại Chiba và Tokyo.',
    duties: [
      'Triển khai bản vẽ thi công 2D/3D bằng AutoCAD, Revit hoặc ArchiCAD.',
      'Kiểm tra xung đột kỹ thuật trên mô hình BIM và cập nhật bản vẽ theo yêu cầu chủ đầu tư.',
      'Làm việc tại văn phòng thiết kế ở trung tâm Chiba / Tokyo.'
    ],
    requirements: [
      'Tốt nghiệp Cao đẳng/Đại học chuyên ngành Xây dựng, Kiến trúc, Hạ tầng kỹ thuật.',
      'Thành thạo AutoCAD hoặc Revit; tiếng Nhật giao tiếp từ N4 khá trở lên.',
      'Cẩn thận, có khả năng làm việc nhóm tốt.'
    ],
    benefits: [
      'Lương 48 – 54 triệu VNĐ/tháng + thưởng 2 kỳ/năm.',
      'Làm việc 5 ngày/tuần, nghỉ thứ 7, Chủ nhật và các ngày lễ Nhật Bản.',
      'Hỗ trợ chi phí thuê nhà ban đầu và toàn bộ thủ tục lưu trú.'
    ]
  },
  {
    id: 'ks-developer-kanto',
    code: 'DS-KS04',
    program: 'kysu',
    programLabel: 'Kỹ sư Nhật Bản',
    programUrl: 'ky-su.html',
    title: 'Kỹ sư CNTT – Developer đa ngôn ngữ',
    tag: 'Đang tuyển',
    industry: 'CNTT – Phần mềm',
    region: 'Kanto',
    prefecture: 'Kanto',
    qty: '15 người',
    salary: '48 – 70 triệu/tháng',
    salaryNote: 'Lộ trình lên BrSE / PM tại Nhật',
    age: '22 – 36 tuổi',
    gender: 'Nam, Nữ',
    japanese: 'N3 trở lên (hoặc tiếng Anh tốt)',
    target: 'Đại học / Cao đẳng CNTT',
    interview: 'Phỏng vấn Online 2 vòng',
    departure: 'Dự kiến 2 – 3 tháng',
    image: '../demo/assets/img/hero-lop-hoc.webp',
    summary: 'Phát triển hệ thống web, ứng dụng doanh nghiệp và phần mềm nhúng cho các công ty công nghệ tại khu vực Kanto.',
    duties: [
      'Thiết kế, lập trình và kiểm thử ứng dụng bằng Java, PHP, JavaScript/TypeScript hoặc Python.',
      'Tham gia họp kỹ thuật với khách hàng Nhật Bản, tối ưu hiệu năng hệ thống.',
      'Cơ hội phát triển lên Kỹ sư cầu nối (BrSE) hoặc Quản lý dự án.'
    ],
    requirements: [
      'Tốt nghiệp Cao đẳng/Đại học chuyên ngành CNTT, Khoa học máy tính hoặc tương đương.',
      'Có tối thiểu 1 năm kinh nghiệm lập trình thực tế.',
      'Tiếng Nhật N3 trở lên (hoặc tiếng Anh giao tiếp tốt + sẵn sàng học tiếng Nhật).'
    ],
    benefits: [
      'Thu nhập 48 – 70 triệu VNĐ/tháng, review lương 1–2 lần/năm.',
      'Chế độ làm việc linh hoạt (Hybrid tùy dự án), đầy đủ bảo hiểm.',
      'Hỗ trợ vé máy bay và thủ tục bảo lãnh gia đình sang Nhật.'
    ]
  },
  {
    id: 'ks-xay-dung-aichi',
    code: 'DS-KS05',
    program: 'kysu',
    programLabel: 'Kỹ sư Nhật Bản',
    programUrl: 'ky-su.html',
    title: 'Kỹ sư Giám sát thi công xây dựng',
    tag: 'Đang tuyển',
    industry: 'Xây dựng – CAD/BIM',
    region: 'Chubu',
    prefecture: 'Aichi',
    qty: '10 nam',
    salary: '45 – 58 triệu/tháng',
    salaryNote: 'Không yêu cầu tiếng Nhật đầu vào',
    age: '22 – 38 tuổi',
    gender: 'Nam',
    japanese: 'Không yêu cầu (đào tạo tại Daystar)',
    target: 'Cao đẳng / Đại học Xây dựng',
    interview: 'Hàng tháng',
    departure: 'Dự kiến 4 – 5 tháng',
    image: '../demo/assets/img/thu-truong-crop.webp',
    summary: 'Quản lý tiến độ, giám sát chất lượng và an toàn lao động tại các công trình dân dụng và công nghiệp ở tỉnh Aichi.',
    duties: [
      'Theo dõi tiến độ thi công, đối chiếu bản vẽ và nghiệm thu hạng mục.',
      'Quản lý vật tư, điều phối tổ đội thi công tại công trường.',
      'Báo cáo tiến độ hàng ngày với chỉ huy trưởng người Nhật.'
    ],
    requirements: [
      'Nam 22 – 38 tuổi, tốt nghiệp Cao đẳng/Đại học ngành Xây dựng dân dụng, Cầu đường.',
      'Chưa biết tiếng Nhật vẫn có thể ứng tuyển (Daystar đào tạo bài bản trước khi bay).',
      'Sức khỏe tốt, có tinh thần trách nhiệm cao.'
    ],
    benefits: [
      'Thu nhập 45 – 58 triệu VNĐ/tháng + phụ cấp công trình.',
      'Được hỗ trợ thi chứng chỉ quản lý xây dựng Nhật Bản để tăng lương.',
      'Văn phòng Daystar Aichi đồng hành trực tiếp.'
    ]
  },
  {
    id: 'ks-cnc-osaka',
    code: 'DS-KS06',
    program: 'kysu',
    programLabel: 'Kỹ sư Nhật Bản',
    programUrl: 'ky-su.html',
    title: 'Kỹ sư Vận hành & Lập trình CNC',
    tag: 'Đang tuyển',
    industry: 'Cơ khí',
    region: 'Kansai',
    prefecture: 'Osaka',
    qty: '8 nam',
    salary: '43 – 55 triệu/tháng',
    salaryNote: 'Nhà máy hiện đại, đãi ngộ ổn định',
    age: '22 – 36 tuổi',
    gender: 'Nam',
    japanese: 'N4 trở lên',
    target: 'Cao đẳng / Đại học Cơ khí',
    interview: 'Tuyển liên tục',
    departure: 'Dự kiến 3 – 4 tháng',
    image: '../demo/assets/img/tin-tokutei.webp',
    summary: 'Lập trình gia công, cài đặt thông số và vận hành hệ thống máy phay/tiện CNC độ chính xác cao tại Osaka.',
    duties: [
      'Lập trình đường chạy dao CNC dựa trên bản vẽ chi tiết.',
      'Cài đặt dao cụ, gá phôi và kiểm tra sản phẩm mẫu trước khi chạy hàng loạt.',
      'Cải tiến quy trình gia công nhằm nâng cao năng suất và độ chính xác.'
    ],
    requirements: [
      'Nam 22 – 36 tuổi, tốt nghiệp Cao đẳng/Đại học chuyên ngành Cơ khí, Công nghệ chế tạo.',
      'Hiểu biết cơ bản về máy CNC hoặc phần mềm Mastercam/AutoCAD.',
      'Tiếng Nhật tương đương N4 trở lên.'
    ],
    benefits: [
      'Thu nhập 43 – 55 triệu VNĐ/tháng + thưởng 2 lần/năm.',
      'Đầy đủ chế độ nhân viên chính thức và visa Kỹ sư dài hạn.',
      'Hỗ trợ chỗ ở gần nhà máy, giao thông thuận tiện.'
    ]
  }
];
