// Thông tin cửa hàng: sửa tại đây, toàn bộ website tự cập nhật.
module.exports = {
  name: 'Rượu Quang Vân',
  tagline: 'Showroom rượu ngoại nhập khẩu',
  phone: '039.616.0429',
  phoneRaw: '0396160429',
  phone2: '083.438.0969',
  phone2Raw: '0834380969',
  zalo: '0396160429',
  email: 'ruouquangvan6868@gmail.com',
  address: '59 Quang Trung, phường Nam Định, tỉnh Ninh Bình',
  hours: '7:00 – 21:30, tất cả các ngày trong tuần',
  siteUrl: process.env.SITE_URL || 'https://ruouquangvan.com',
  mapQuery: '59 Quang Trung, phường Nam Định, tỉnh Ninh Bình, Việt Nam',
  categories: [
    { slug: 'whisky', name: 'Whisky Scotland', side: 'thương hiệu', desc: 'Single malt và blended Scotch từ Scotland.',
      subs: ['Macallan', 'Chivas', 'Johnnie Walker', 'The Glenlivet', 'Glenfiddich', 'Balvenie', 'Mortlach', 'Singleton', 'Ballantine\'s', 'Passport'] },
    { slug: 'whisky-my', name: 'Whisky Mỹ', side: 'thương hiệu', desc: 'Bourbon và Tennessee whiskey từ nước Mỹ.',
      subs: ['Jim Beam', 'Jack Daniel\'s'] },
    { slug: 'whisky-nhat', name: 'Whisky Nhật', side: 'thương hiệu', desc: 'Whisky Nhật Bản.',
      subs: ['Hibiki'] },
    { slug: 'brandy', name: 'Brandy', desc: 'Cognac và brandy lâu năm từ vùng Cognac, Pháp.',
      subs: ['Hennessy', 'Rémy Martin', 'Martell'] },
    { slug: 'vodka', name: 'Vodka', desc: 'Vodka cao cấp, trong và êm.',
      subs: ['Absolut', 'Beluga', 'Smirnoff', 'Russian Standard', 'Danzka', 'Alligator', 'Belenkaya', 'Akvadiv', 'X5', 'Ice Kube', 'Grey Goose', 'Belvedere'] },
    { slug: 'ruou-pha-che', name: 'Rượu pha chế', desc: 'Liqueur, rum, gin và aperitif cho quầy bar.',
      subs: ['Bacardi', 'Kahlúa', 'Gordon\'s', 'Baileys', 'Jose Cuervo', 'Bombay Sapphire', 'Jägermeister', 'Cointreau', 'Campari'] },
    { slug: 'vang-champagne', name: 'Vang / Champagne', desc: 'Vang đỏ, vang trắng và champagne nhập khẩu.',
      subs: ['Chile', 'Pháp', 'Ý', 'Úc', 'Vang ngọt'] },
    { slug: 'qua-tang', name: 'Quà tặng', desc: 'Hộp quà rượu sang trọng cho dịp lễ, Tết, đối tác.',
      subs: ['Hộp quà Tết 2027', 'Hộp quà'] }
  ],
  news: [
    { slug: 'cach-thuong-thuc-single-malt', title: 'Cách thưởng thức single malt đúng điệu', date: '2026-11-20',
      excerpt: 'Ly tulip, vài giọt nước và một chút kiên nhẫn: ba điều giúp bạn cảm nhận trọn vẹn hương vị của một chai single malt.',
      body: ['Một chai single malt lâu năm xứng đáng được thưởng thức chậm rãi. Hãy bắt đầu bằng chiếc ly tulip có miệng hẹp, giúp giữ hương thơm ở lại gần mũi.', 'Rót khoảng 30 ml, xoay nhẹ ly rồi ngửi trước khi nhấp ngụm đầu tiên. Thêm vài giọt nước tinh khiết sẽ làm hương vị mở ra, nhất là với rượu có độ cồn trên 43%.', 'Tránh dùng quá nhiều đá. Đá làm lạnh rượu, khiến các tầng hương bị che mất. Nếu thích uống lạnh, hãy dùng một viên đá lớn, tan chậm.'] },
    { slug: 'chon-qua-tang-ruou-tet', title: 'Chọn quà tặng rượu cho dịp Tết', date: '2026-11-08',
      excerpt: 'Gợi ý chọn chai rượu và hộp quà theo ngân sách, theo người nhận và theo mức độ trang trọng.',
      body: ['Quà rượu thành công khi phù hợp với người nhận. Với đối tác lớn tuổi, cognac VSOP hoặc XO là lựa chọn quen thuộc. Với người trẻ, một chai whisky Nhật hoặc champagne sẽ gây ấn tượng hơn.', 'Hãy xác định ngân sách trước, sau đó chọn chai có hộp đẹp. Hộp nguyên bản của nhà sản xuất cho thấy xuất xứ rõ ràng và giữ giá trị khi tặng.', 'Showroom nhận gói quà, in thiệp và giao tận nơi trong nội thành. Liên hệ để được tư vấn theo từng ngân sách.'] },
    { slug: 'phan-biet-ruou-chinh-hang', title: 'Phân biệt rượu ngoại chính hãng', date: '2026-10-25',
      excerpt: 'Tem nhập khẩu, mã lô, nắp chai và hộp: những dấu hiệu giúp bạn nhận ra chai rượu chính hãng.',
      body: ['Rượu nhập khẩu chính hãng luôn có tem phụ tiếng Việt ghi tên nhà nhập khẩu, dung tích và nồng độ cồn. Nhãn chính in sắc nét, không lem mực, không lệch mép.', 'Kiểm tra mã lô khắc trên chai và so với mã trên hộp. Nắp phải kín, vòng đai niêm phong liền mạch, không có dấu mở.', 'Cách an toàn nhất là mua tại cửa hàng có hóa đơn, chứng từ nhập khẩu và chính sách đổi trả rõ ràng.'] }
  ]
};
