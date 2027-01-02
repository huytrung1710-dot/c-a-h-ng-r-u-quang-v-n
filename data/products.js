// Dữ liệu MẪU. Thay giá, ảnh và mô tả bằng thông tin thật của showroom.
// shape: whisky | cognac | vodka | wine | champagne | liqueur | rum | gift
// price: số (VNĐ) hoặc null để hiện "Liên hệ"
const P = (cat, sub, name, price, shape, o = {}) => ({
  cat, sub, name, price, shape,
  volume: o.volume !== undefined ? o.volume : '700ml', abv: o.abv !== undefined ? o.abv : '40%', origin: o.origin !== undefined ? o.origin : 'Scotland',
  glass: o.glass || '#3a2412', liquid: o.liquid || '#c98a2b', box: o.box || '#6b1d2f',
  accent: o.accent || '#d8b36a', label: o.label || '#f3ead6',
  limited: o.limited || '', featured: !!o.featured, desc: o.desc || '',
  lead: o.lead || '', bullets: o.bullets || [], tags: o.tags || [], loai: o.loai || '', kind: o.kind || '', qty: o.qty || 0, casePrice: o.casePrice || null, stt: o.stt || 0, tag: o.tag || '', colour: o.colour || '', tasting: o.tasting || [], items: o.items || []
});

const list = [
  // Whisky - Macallan
  P("whisky", "Macallan", "Macallan 12 Năm Double Cask", 2350000, "whisky", {
    "box": "#8d2332",
    "liquid": "#c47a1c",
    "featured": true,
    "abv": "",
    "tag": "Fudge, cam chanh, gia vị nhẹ",
    "desc": "Một single malt hài hòa, kết hợp gỗ sồi châu Âu và sồi Mỹ, đều được ủ rượu sherry tại Jerez de la Frontera, Tây Ban Nha. Vị béo mịn, ngọt dịu, dễ làm quen với người mới và đủ chiều sâu cho người sành.",
    "colour": "Màu tự nhiên hoàn toàn",
    "tasting": [
      [
        "Hương",
        "Fudge, cam và chanh ngâm đường, vani, chút gia vị nhẹ."
      ],
      [
        "Vị",
        "Nho khô phủ sô-cô-la sữa, caramel béo mịn, cân bằng bởi vỏ cam và gia vị dịu."
      ],
      [
        "Hậu vị",
        "Vừa phải, ngọt dịu của gỗ sồi."
      ]
    ]
  }),
  P("whisky", "Macallan", "Macallan 15 Năm Double Cask", 4300000, "whisky", {
    "box": "#8d2332",
    "liquid": "#b86a15",
    "abv": "",
    "tag": "Caramel bơ, táo, gia vị ngọt",
    "desc": "Single malt cân bằng với tính cách ấm áp, ủ tối thiểu 15 năm. Sồi Mỹ giữ cho vani và những nốt nhẹ nhàng tỏa sáng, sồi châu Âu thêm chiều sâu và độ phức tạp. Một chai Macallan kinh điển, đậm đà mà vẫn mượt.",
    "colour": "Màu tự nhiên hoàn toàn",
    "tasting": [
      [
        "Hương",
        "Trái cây khô và caramel bơ, táo nướng, sô-cô-la và gỗ sồi mượt."
      ],
      [
        "Vị",
        "Nho khô ngọt dần lên cùng quế và nhục đậu khấu, vani béo mịn."
      ],
      [
        "Hậu vị",
        "Vừa phải, gỗ sồi và gia vị lưu lại lâu."
      ]
    ]
  }),
  P("whisky", "Macallan", "Macallan 18 Năm Double Cask", 8500000, "whisky", {
    "box": "#1c1416",
    "liquid": "#8f4a10",
    "featured": true,
    "abv": "",
    "tag": "Toffee, gừng ngọt, nho sultana",
    "desc": "Ủ 18 năm trong sự cân bằng giữa sồi Mỹ và sồi châu Âu từng ủ sherry. Phát hành hằng năm, mang vị ngọt đậm hơn các chai trẻ tuổi. Mỗi thùng được chọn đều nằm trọn gần hai thập kỷ trong gỗ sồi sherry.",
    "colour": "Màu tự nhiên hoàn toàn",
    "tasting": [
      [
        "Hương vị chính",
        "Toffee, gừng ngọt và nho sultana."
      ]
    ]
  }),
  P("whisky", "Macallan", "Macallan Classic Cut 2024", 4300000, "whisky", {
    "box": "#b3202c",
    "liquid": "#d6a33a",
    "abv": "52,4%",
    "tag": "Vani, trái cây nhiệt đới, chanh",
    "desc": "Phiên bản thứ tám của dòng Classic Cut phát hành hằng năm, đóng chai ở nguyên độ mạnh 52,4%. Ủ trong sồi châu Âu và sồi Mỹ từng ủ sherry, cùng những thùng bourbon cũ. Thêm vài giọt nước, hương vị sẽ chuyển dần và mở ra nhiều tầng mới.",
    "colour": "Vàng bình minh",
    "tasting": [
      [
        "Hương",
        "Vani đậm, vỏ cam chanh, gỗ sồi ngọt."
      ],
      [
        "Vị",
        "Sữa trứng nướng, táo xanh ngọt và vani."
      ],
      [
        "Khi thêm nước",
        "Ở độ cồn 40%, trái cây nhiệt đới và chanh nổi lên rõ hơn."
      ]
    ]
  }),
  P("whisky", "Macallan", "Macallan Rare Cask 2022", 8200000, "whisky", {
    "box": "#5a1a22",
    "liquid": "#9a5a14",
    "abv": "",
    "tag": "Nho khô ngọt, mượt như nhung",
    "desc": "Rare Cask được tạo từ những thùng sồi hiếm, do các chuyên gia pha chế tự tay chọn vì vẻ nổi bật riêng. Nốt nho khô ngọt đậm quyện với độ phức tạp giàu và mượt. Phát hành giới hạn.",
    "colour": "Nâu đỏ hồng ngọc, hoàn toàn tự nhiên",
    "tasting": [
      [
        "Hương vị chính",
        "Nho khô ngọt đậm, cảm giác mượt như nhung trên vòm miệng."
      ]
    ]
  }),
  P("whisky", "Macallan", "Macallan Harmony Collection Amber Meadow", 4100000, "whisky", {
    "box": "#d9b48a",
    "liquid": "#e0a93a",
    "abv": "",
    "accent": "#c26a2a",
    "tag": "Đồng cỏ ấm, lúa mạch chín",
    "desc": "Phiên bản thứ ba của Harmony Collection, hợp tác cùng Stella và Mary McCartney để tôn vinh những cánh đồng Scotland. Hương vị gợi đồng cỏ ấm áp và lúa mạch chín, kết thúc thơm cam chanh. Ủ trong sồi từng ủ sherry và thùng bourbon. Hộp và nhãn làm từ cỏ cắt bỏ được tái sử dụng.",
    "colour": "Chiều hè",
    "tasting": [
      [
        "Hương vị chính",
        "Đồng cỏ ấm, lúa mạch chín, hậu vị cam chanh thơm đậm."
      ]
    ]
  }),
  P("whisky", "Macallan", "Macallan A Night on Earth The First Light", 4200000, "whisky", {
    "box": "#b3202c",
    "liquid": "#d8a040",
    "abv": "",
    "featured": true,
    "tag": "Ấm, nhiều trái cây",
    "desc": "Bản giới hạn thứ tư trong series A Night on Earth, mừng bình minh đầu tiên của năm mới trên đất New Zealand. Ủ trong sồi châu Âu và sồi Mỹ từng ủ sherry, thêm một lượng nhỏ thùng bourbon cũ. Hương vị ấm, nhiều trái cây, gợi những buổi tụ họp mùa hè bên biển. Vỏ hộp do họa sĩ Bonnie Brown minh họa.",
    "colour": "Vàng cát đậm",
    "tasting": [
      [
        "Hương vị chính",
        "Ấm áp, nhiều trái cây, như một buổi sum họp mùa hè bên bờ biển."
      ]
    ]
  }),
  P("whisky", "Macallan", "Macallan A Night on Earth The Finale", 4300000, "whisky", {
    "box": "#b3202c",
    "liquid": "#c9801f",
    "abv": "43%",
    "volume": "700ml",
    "tag": "Gia vị đậm, vani béo, cam rực rỡ",
    "desc": "Chương cuối (The Finale) của series A Night on Earth, hợp tác cùng họa sĩ Hill Spriggins. Hộp và nhãn mang tranh sơn dầu rực rỡ về một đêm hội, bên trong là single malt Highland vị gia vị đậm, vani béo và cam tươi. Phiên bản hàng UK, chai 700ml, nồng độ 43%.",
    "colour": "Hổ phách đậm",
    "tasting": [
      [
        "Hương vị chính",
        "Gia vị đậm, vani béo ngậy và vị cam rực rỡ."
      ]
    ]
  }),
  // Chivas
  P('whisky', 'Chivas', 'Chivas Regal 12 Năm', 630000, 'whisky', { glass: '#2c2417', liquid: '#c98a2b', box: '#5b3a12', featured: true, desc: 'Blended Scotch mượt mà, hương mật ong và táo chín.' }),
  P('whisky', 'Chivas', 'Chivas Regal 18 Năm Gold Signature', 1430000, 'whisky', { liquid: '#a96a1a', box: '#1b2340', accent: '#c9a45c' }),
  P('whisky', 'Chivas', 'Chivas Regal 25 Năm', 6000000, 'whisky', { liquid: '#8f5413', box: '#16120f' }),
  // Hibiki
  P('whisky-nhat', 'Hibiki', 'Hibiki Harmony', 2650000, 'whisky', { origin: 'Nhật Bản', glass: '#b9c9a8', liquid: '#cf9a3a', box: '#171717', accent: '#c9a45c', featured: true, desc: 'Blended Nhật Bản với 24 mặt cắt trên chai, tượng trưng cho 24 tiết khí.' }),
  P('whisky-nhat', 'Hibiki', 'Hibiki 21 Năm', 16000000, 'whisky', { volume: '700ml', abv: '43%', origin: 'Nhật Bản', glass: '#b9c9a8', liquid: '#9a5a1a', box: '#3a1a22', accent: '#c9a45c', limited: 'Số lượng giới hạn - Liên hệ đặt trước', desc: 'Whisky pha trộn Nhật Bản ủ 21 năm của Suntory, chai 24 mặt cắt, hộp đỏ sẫm chữ Hán khắc nổi.' }),
  // Johnnie Walker
  P("whisky", "Johnnie Walker", "Johnnie Walker Black Label", 680000, "whisky", {
    "glass": "#14100c",
    "liquid": "#9a5a14",
    "box": "#1a1a1a",
    "label": "#222",
    "accent": "#c9a45c",
    "volume": "750ml",
    "abv": "40%",
    "tag": "Vị ngọt trong làn khói",
    "desc": "Blended Scotch đậm đà và mượt, chỉ pha từ single malt và grain whisky ủ ít nhất 12 năm, tuyển chọn từ khắp Scotland. Nhiều lớp trái cây ngọt, gia vị và vani, phủ một làn khói nhẹ. Một chai hợp để uống hằng ngày.",
    "tasting": [
      [
        "Hương vị chính",
        "Trái cây ngọt, gia vị, vani, bao bọc bởi làn khói mượt."
      ]
    ]
  }),
  P("whisky", "Johnnie Walker", "Johnnie Walker Red Label", 370000, "whisky", {
    "glass": "#3a2412",
    "liquid": "#c4601a",
    "box": "#a8141f",
    "abv": "40%",
    "tag": "Quế cay, tiêu đen tươi",
    "desc": "Pha từ tới 35 loại whisky, trong đó có Cardhu, Caol Ila, Cameronbridge và Teaninich. Đây là dòng bán chạy nhất của hãng, với vị quế cay và tiêu đen tươi, đậm cá tính của những nhà chưng cất Scotland.",
    "tasting": [
      [
        "Hương vị chính",
        "Quế cay, tiêu đen tươi, sống động và đậm cá tính."
      ]
    ]
  }),
  P('whisky', 'Johnnie Walker', 'Johnnie Walker Blue Label', 3900000, 'whisky', { volume: '750ml', glass: '#1c2a52', liquid: '#b88a2c', box: '#16224a', featured: true }),
  P('whisky', 'Johnnie Walker', 'Johnnie Walker Gold Label Reserve', 1150000, 'whisky', { volume: '750ml', liquid: '#d7a63a', box: '#7b5a14' }),
  // Ballantine's
  P('whisky', 'Ballantine\'s', 'Ballantine\'s Finest', 360000, 'whisky', { liquid: '#b8741c', box: '#1d2a44', desc: 'Blended Scotch của Ballantine\'s, vị êm, dễ uống.' }),
  P('whisky', 'Ballantine\'s', 'Ballantine\'s 17 Năm', 1750000, 'whisky', { liquid: '#b97a22', box: '#1d2a44' }),
  P('whisky', 'Ballantine\'s', 'Ballantine\'s 21 Năm', 4100000, 'whisky', { liquid: '#a2661a', box: '#2a1a33' }),
  P('whisky', "Macallan", "Macallan Harmony Collection Intense Arabica", 4500000, 'whisky', {"abv":"","box":"#3a2a22","liquid":"#9a5a14"}),
  P('whisky', "Macallan", "Macallan Oscuro", 27000000, 'whisky', {"abv":"","limited":'Số lượng giới hạn - Liên hệ đặt trước',"box":"#14100f","liquid":"#6a300c"}),
  P('whisky', "Chivas", "Chivas Regal 18 Năm Gold Signature (1000ml)", 2100000, 'whisky', {"abv":"","volume":"1000ml","liquid":"#a96a1a","box":"#1b2340","accent":"#c9a45c"}),
  P('whisky', "Chivas", "Chivas Regal 21 Năm", 2950000, 'whisky', {"abv":"","liquid":"#965a14","box":"#2a1a2e"}),
  P('whisky', "Chivas", "Chivas Regal 21 Năm (1000ml)", 3950000, 'whisky', {"abv":"","volume":"1000ml","liquid":"#965a14","box":"#2a1a2e"}),
  P('whisky', "Chivas", "Chivas Regal 32 Năm", 8500000, 'whisky', {"abv":"","liquid":"#8a4f12","box":"#1a1210"}),
  P('whisky', "Chivas", "Chivas Regal 38 Năm", 17500000, 'whisky', {"abv":"","liquid":"#7a420f","box":"#120d0a"}),
  P("whisky", "Chivas", "Chivas Royal Salute 62 Gun Salute (1000ml)", 74000000, "whisky", {
    "volume": "1000ml",
    "abv": "",
    "origin": "Scotland",
    "liquid": "#8a4f12",
    "box": "#14213f",
    "accent": "#c9a45c",
    "tag": "Chai pha lê xanh, hộp gỗ xanh navy",
    "desc": "Royal Salute 62 Gun Salute là dòng blended Scotch cao cấp của Chivas, đựng trong chai pha lê xanh cobalt, nắp pha lê cắt mặt và đai vàng chạm hoa văn. Bộ sản phẩm đi kèm hộp gỗ xanh navy và cuốn sổ nhỏ in logo. Chai dung tích 1000ml, thích hợp sưu tầm và biếu tặng đối tác quan trọng."
  }),
  P('whisky', "Johnnie Walker", "Johnnie Walker Double Black Label", 950000, 'whisky', {"abv":"","glass":"#14100c","liquid":"#7a420f","box":"#1a1a1a","label":"#222","accent":"#c9a45c"}),
  P('whisky', "Johnnie Walker", "Johnnie Walker Double Black Label (1000ml)", 1100000, 'whisky', {"abv":"40%","volume":"1000ml","glass":"#14100c","liquid":"#7a420f","box":"#1a1a1a","label":"#222","accent":"#c9a45c"}),
  P('whisky', "Johnnie Walker", "Johnnie Walker Gold Label Reserve (1000ml)", 1350000, 'whisky', {"abv":"","volume":"1000ml","liquid":"#d7a63a","box":"#7b5a14"}),
  P('whisky', "Johnnie Walker", "Johnnie Walker Green Label", 1100000, 'whisky', {"abv":"43%","glass":"#1d3a22","liquid":"#a8761c","box":"#1d4a2a"}),
  P('whisky', "Johnnie Walker", "Johnnie Walker Platinum Label 18 Năm", 1600000, 'whisky', {"volume":"750ml","abv":"40%","liquid":"#c47a1c","box":"#6b6b68"}),
  P('whisky', "Johnnie Walker", "Johnnie Walker XR 21 Năm", 2750000, 'whisky', {"volume":"700ml","abv":"40%","liquid":"#b5651d","box":"#c9a45c"}),
  P('whisky', "The Glenlivet", "The Glenlivet Triple Cask (1000ml)", 1150000, 'whisky', {"abv":"","volume":"1000ml","liquid":"#d9a33a","box":"#7a5a1a"}),
  P('whisky', "The Glenlivet", "The Glenlivet 12 Năm", 1200000, 'whisky', {"abv":"40%","volume":"700ml","origin":"Scotland","liquid":"#d9a33a","box":"#1d4a2a"}),
  P('whisky', "The Glenlivet", "The Glenlivet 12 Năm (1000ml)", 1500000, 'whisky', {"abv":"","volume":"1000ml","liquid":"#d9a33a","box":"#1d4a2a"}),
  P('whisky', "The Glenlivet", "The Glenlivet 15 Năm", 1700000, 'whisky', {"abv":"","liquid":"#c4862a","box":"#3a1a2a"}),
  P('whisky', "The Glenlivet", "The Glenlivet 15 Năm (1000ml)", 2150000, 'whisky', {"volume":"1000ml","abv":"40%","origin":"Scotland","liquid":"#c4862a","box":"#3a1a2a","lead":"Rượu The Glenlivet 15 Năm 1000ml","bullets":["Xuất xứ: Scotland","Dung tích: 1000ml","Nồng độ: 40% Vol","Single malt Speyside ủ tối thiểu 15 năm trong thùng sồi Pháp","Vị mật ong, trái cây chín, hạnh nhân và gia vị nhẹ"],"desc":"The Glenlivet 15 Năm là single malt êm, đậm đà, ủ trong thùng sồi Pháp, hợp thưởng thức và làm quà biếu.","tags":["the glenlivet","rượu the glenlivet 15 năm 1000ml","rượu ngoại cao cấp","single malt scotch whisky nhập khẩu","chính hãng","scotland"]}),
  P('whisky', "The Glenlivet", "The Glenlivet 21 Năm", 6500000, 'whisky', {"abv":"","liquid":"#a8641a","box":"#1a1a2e"}),
  P('whisky', "Singleton", "Singleton 12 Năm", 980000, 'whisky', {"abv":"","liquid":"#d6a03a","box":"#1a3a4a"}),
  P('whisky', "Singleton", "Singleton 15 Năm", 1550000, 'whisky', {"abv":"","liquid":"#c4862a","box":"#1a2a3a"}),
  // Brandy
  P('brandy', 'Hennessy', 'Hennessy VSOP', 1650000, 'cognac', { origin: 'Pháp', liquid: '#a8561a', box: '#6b3a12', featured: true, desc: 'Cognac cân bằng, hương hoa quả khô, gỗ sồi và vani.' }),
  P('brandy', 'Hennessy', 'Hennessy XO', 4300000, 'cognac', { origin: 'Pháp', liquid: '#8f4510', box: '#1c1210', featured: true, limited: 'Số lượng giới hạn - Liên hệ đặt trước' }),
  // Vodka
  P('vodka', "Smirnoff", "Smirnoff No.21 Red Label", 250000, 'vodka', {"volume":"700ml","abv":"37,5%","origin":"Anh","glass":"#dfeaf2","liquid":"#eef4f8","box":"#cc1f26","lead":"Rượu Vodka Smirnoff No.21 Red Label 700ml","bullets":["Xuất xứ: Anh","Dung tích: 700ml","Nồng độ: 37,5% Vol","Vodka phổ thông nổi tiếng thế giới, chưng cất ba lần","Vị sạch, êm, dễ uống","Phù hợp uống lạnh hoặc pha cocktail"],"desc":"Smirnoff No.21 Red Label là dòng vodka bán chạy hàng đầu thế giới, vị trong và nhẹ, dễ pha chế.","tags":["smirnoff red label","smirnoff 700ml","rượu vodka smirnoff no.21 red label 700ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka anh"]}),
  P('vodka', "Beluga", "Beluga Noble Russian Vodka", 950000, 'vodka', {"volume":"700ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#9aa3ad","lead":"Rượu Vodka Beluga Noble Russian 700ml","bullets":["Xuất xứ: Nga","Dung tích: 700ml","Nồng độ: 40% Vol","Vodka cao cấp Nga, nấu từ lúa mạch và nước suối Siberia","Vị mềm mượt, hậu ngọt nhẹ","Thiết kế chai bạc sang trọng, hợp làm quà tặng"],"desc":"Beluga Noble là dòng vodka biểu tượng của Nga, được lọc qua than và ủ nghỉ 30 ngày để có vị êm.","tags":["beluga noble","vodka beluga","rượu vodka beluga noble russian vodka 700ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka nga"]}),
  P('vodka', "Beluga", "Beluga Transatlantic Racing", 1150000, 'vodka', {"volume":"700ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#13284a","lead":"Rượu Vodka Beluga Transatlantic Racing 700ml","bullets":["Xuất xứ: Nga","Dung tích: 700ml","Nồng độ: 40% Vol","Phiên bản đặc biệt lấy cảm hứng từ cuộc đua thuyền vượt Đại Tây Dương","Vị mềm mại, thanh sạch","Chai thiết kế nổi bật, hợp trưng bày và biếu tặng"],"desc":"Beluga Transatlantic Racing mang hương vị tinh khiết của Beluga Noble trong thiết kế chai xanh navy đặc trưng.","tags":["beluga transatlantic","beluga racing","rượu vodka beluga transatlantic racing 700ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka nga"]}),
  P('vodka', "Beluga", "Beluga Transatlantic Racing 1000ml", 1450000, 'vodka', {"volume":"1000ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#13284a","lead":"Rượu Vodka Beluga Transatlantic Racing 1000ml","bullets":["Xuất xứ: Nga","Dung tích: 1000ml","Nồng độ: 40% Vol","Phiên bản đặc biệt lấy cảm hứng từ cuộc đua thuyền vượt Đại Tây Dương","Vị mềm mại, thanh sạch","Chai thiết kế nổi bật, hợp trưng bày và biếu tặng"],"desc":"Beluga Transatlantic Racing bản chai 1000ml mang hương vị tinh khiết của Beluga Noble trong thiết kế chai xanh navy đặc trưng.","tags":["beluga transatlantic","beluga racing","rượu vodka beluga transatlantic racing 1000ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka nga"]}),
  P('vodka', "Beluga", "Beluga Celebration", 1150000, 'vodka', {"volume":"700ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#b8975a","lead":"Rượu Vodka Beluga Celebration 700ml","bullets":["Xuất xứ: Nga","Dung tích: 700ml","Nồng độ: 40% Vol","Chai ánh vàng champagne sang trọng","Vị vodka êm, tinh khiết","Phù hợp làm quà biếu và tiệc lễ"],"desc":"Beluga Celebration là phiên bản vỏ vàng dành cho các dịp chúc mừng, giữ nguyên chất vodka mềm mượt của Beluga.","tags":["beluga celebration","beluga gold","rượu vodka beluga celebration 700ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka nga"]}),
  P('vodka', "Beluga", "Beluga Celebration 1000ml", 1450000, 'vodka', {"volume":"1000ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#b8975a","lead":"Rượu Vodka Beluga Celebration 1000ml","bullets":["Xuất xứ: Nga","Dung tích: 1000ml","Nồng độ: 40% Vol","Chai ánh vàng champagne sang trọng","Vị vodka êm, tinh khiết","Phù hợp làm quà biếu và tiệc lễ"],"desc":"Beluga Celebration bản chai 1000ml là phiên bản vỏ vàng dành cho các dịp chúc mừng, giữ nguyên chất vodka mềm mượt của Beluga.","tags":["beluga celebration","beluga gold","rượu vodka beluga celebration 1000ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka nga"]}),
  P('vodka', "Alligator", "Alligator Vodka Đen", 180000, 'vodka', {"volume":"500ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#1a1a1a","lead":"Rượu Vodka Alligator Đen 500ml","bullets":["Xuất xứ: Nga","Dung tích: 500ml","Nồng độ: 40% Vol","Chai vuông phối hình cá sấu độc đáo","Vị sạch, dễ uống","Giá dễ tiếp cận, hợp tiệc tụ họp"],"desc":"Vodka Alligator Đen có vị trong, nhẹ, đóng chai thiết kế riêng nên rất dễ nhận diện.","tags":["vodka cá sấu","alligator đen","rượu vodka alligator vodka đen 500ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka nga"]}),
  P('vodka', "Alligator", "Alligator Vodka Đỏ", 130000, 'vodka', {"volume":"500ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#b3202a","lead":"Rượu Vodka Alligator Đỏ 500ml","bullets":["Xuất xứ: Nga","Dung tích: 500ml","Nồng độ: 40% Vol","Chai vuông phối hình cá sấu độc đáo","Vị sạch, dễ uống","Giá dễ tiếp cận, hợp tiệc tụ họp"],"desc":"Vodka Alligator Đỏ có vị trong, nhẹ, nắp đỏ nổi bật và dễ nhận diện trên quầy.","tags":["vodka cá sấu","alligator đỏ","rượu vodka alligator vodka đỏ 500ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka nga"]}),
  P('vodka', "Danzka", "Danzka Vodka 750ml", 280000, 'vodka', {"volume":"750ml","abv":"40%","origin":"Đan Mạch","glass":"#dfeaf2","liquid":"#eef4f8","box":"#9ea3a8","lead":"Rượu Vodka Danzka 750ml","bullets":["Xuất xứ: Đan Mạch","Dung tích: 750ml","Nồng độ: 40% Vol","Thiết kế chai nhôm độc quyền","Hương vị vodka tinh khiết, mềm mại","Thích hợp uống lạnh hoặc pha cocktail"],"desc":"Vodka Danzka phong cách Bắc Âu hiện đại, chai nhôm nhẹ, giữ lạnh tốt.","tags":["danzka original","vodka đan mạch","rượu vodka danzka vodka 750ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu"]}),
  P('vodka', "Danzka", "Danzka Vodka 1000ml", 320000, 'vodka', {"volume":"1000ml","abv":"40%","origin":"Đan Mạch","glass":"#dfeaf2","liquid":"#eef4f8","box":"#9ea3a8","lead":"Rượu Vodka Danzka 1000ml","bullets":["Xuất xứ: Đan Mạch","Dung tích: 1000ml","Nồng độ: 40% Vol","Thiết kế chai nhôm độc quyền","Hương vị vodka tinh khiết, mềm mại","Thích hợp uống lạnh hoặc pha cocktail"],"desc":"Vodka Danzka Original 1000ml chính hãng với phong cách Bắc Âu hiện đại, lựa chọn hoàn hảo cho người yêu thích vodka cao cấp.","tags":["danzka original","vodka đan mạch","rượu vodka danzka vodka 1000ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu"]}),
  P('vodka', "X5", "Vodka X5 Premium", 250000, 'vodka', {"volume":"1000ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#b3202a","lead":"Rượu Vodka X5 Premium 1000ml","bullets":["Xuất xứ: Nga","Dung tích: 1000ml","Nồng độ: 40% Vol","Dòng vodka Nga cao cấp, chai đỏ vàng nổi bật","Vị êm, ít gắt","Hợp uống thẳng hoặc pha chế"],"desc":"Vodka X5 Premium có vị êm và hậu sạch, thiết kế chai đỏ vàng bắt mắt.","tags":["vodka x5","vodka nga","rượu vodka vodka x5 premium 1000ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu"]}),
  P('vodka', "Russian Standard", "Russian Standard Gold", 350000, 'vodka', {"volume":"750ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#b8912f","lead":"Rượu Vodka Russian Standard Gold 750ml","bullets":["Xuất xứ: Nga","Dung tích: 750ml","Nồng độ: 40% Vol","Chưng cất từ lúa mì mùa đông, thêm chiết xuất nhân sâm Siberia","Vị mượt, ấm, thoảng vani và caramel","Thích hợp uống lạnh hoặc pha cocktail"],"desc":"Russian Standard Gold là vodka Nga bổ sung chiết xuất nhân sâm Siberia, vị mượt và ấm, chai nhãn vàng nổi bật.","tags":["russian standard","vodka standard","rượu vodka russian standard gold 750ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka nga"]}),
  P('vodka', "Ice Kube", "Ice Kube Gold Limited Edition", 550000, 'vodka', {"volume":"750ml","abv":"37,5%","origin":"Pháp","glass":"#dfeaf2","liquid":"#eef4f8","box":"#c9a24a","lead":"Rượu Vodka Ice Kube Gold Limited Edition 750ml","bullets":["Xuất xứ: Pháp","Dung tích: 750ml","Nồng độ: 37,5% Vol","Chai ánh vàng kim cương, phiên bản giới hạn","Vodka Pháp vị nhẹ, thanh","Hợp làm quà tặng và trưng bày"],"desc":"Ice Kube Gold Limited Edition là vodka Pháp với chai mạ vàng tạo hình khối tinh thể, nổi bật trên mọi kệ rượu.","tags":["ice kube gold","vodka pháp","rượu vodka ice kube gold limited edition 750ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu"]}),
  P('vodka', "Absolut", "Absolut Pears", 380000, 'vodka', {"volume":"750ml","abv":"40%","origin":"Thụy Điển","glass":"#dfeaf2","liquid":"#eef4f8","box":"#6aa83a","lead":"Rượu Vodka Absolut Pears 750ml","bullets":["Xuất xứ: Thụy Điển","Dung tích: 750ml","Nồng độ: 40% Vol","Vodka hương lê tự nhiên, không thêm đường","Vị thanh, thơm trái cây","Hợp pha cocktail và uống lạnh"],"desc":"Absolut Pears là vodka vị lê của Thụy Điển, thơm nhẹ và dễ uống.","tags":["absolut pears","vodka absolut","rượu vodka absolut pears 750ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka thụy điển"]}),
  P('vodka', "Absolut", "Absolut Raspberri", 430000, 'vodka', {"volume":"1000ml","abv":"38%","origin":"Thụy Điển","glass":"#dfeaf2","liquid":"#eef4f8","box":"#b0245a","lead":"Rượu Vodka Absolut Raspberri 1000ml","bullets":["Xuất xứ: Thụy Điển","Dung tích: 1000ml","Nồng độ: 38% Vol","Vodka hương mâm xôi tự nhiên","Vị thanh, thơm trái cây","Hợp pha cocktail và uống lạnh"],"desc":"Absolut Raspberri là vodka vị mâm xôi của Thụy Điển, chua ngọt nhẹ và rất hợp pha chế.","tags":["absolut raspberry","vodka absolut","rượu vodka absolut raspberri 1000ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu","vodka thụy điển"]}),
  P('vodka', "Akvadiv", "Akvadiv Gubernatorskaya Premium", 250000, 'vodka', {"volume":"1000ml","abv":"40%","origin":"Belarus","glass":"#dfeaf2","liquid":"#eef4f8","box":"#b3202a","lead":"Rượu Vodka Akvadiv Gubernatorskaya Premium 1000ml","bullets":["Xuất xứ: Belarus","Dung tích: 1000ml","Nồng độ: 40% Vol","Vodka Belarus cao cấp","Vị êm, sạch","Chai thuôn thanh lịch, hợp tiệc và biếu tặng"],"desc":"Vodka Akvadiv Gubernatorskaya Premium đến từ Belarus, vị mềm và sạch, nhãn đỏ nổi bật.","tags":["akvadiv","vodka belarus","rượu vodka akvadiv gubernatorskaya premium 1000ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu"]}),
  P('vodka', "Belenkaya", "Belenkaya Lux", 160000, 'vodka', {"volume":"700ml","abv":"40%","origin":"Nga","glass":"#dfeaf2","liquid":"#eef4f8","box":"#6b7480","lead":"Rượu Vodka Belenkaya Lux 700ml","bullets":["Xuất xứ: Nga","Dung tích: 700ml","Nồng độ: 40% Vol","Vodka Nga nhãn Lux, chai trong thanh lịch","Vị nhẹ, êm","Hợp uống lạnh và pha chế"],"desc":"Vodka Belenkaya Lux có vị trong, nhẹ, thiết kế chai nhã nhặn với nhãn bạc.","tags":["belenkaya","vodka nga","rượu vodka belenkaya lux 700ml","rượu ngoại cao cấp","vodka cao cấp","vodka chính hãng","vodka nhập khẩu"]}),
  // Pha chế, whisky Scotland/Mỹ mới
  P("ruou-pha-che", "Bacardi", "Bacardí Carta Blanca", 420000, "rum", {"volume":"1000ml","abv":"37,5%","origin":"Puerto Rico","glass":"#d7e2ea","liquid":"#f0f4f6","box":"#7a1a1a","lead":"Rượu Bacardí Carta Blanca 1000ml","bullets":["Xuất xứ: Puerto Rico","Dung tích: 1000ml","Nồng độ: 37,5% Vol","Rum trắng nhẹ, êm, ít ngọt","Nền cocktail kinh điển: Mojito, Daiquiri, Cuba Libre"],"desc":"Bacardí Carta Blanca là rum trắng bán chạy bậc nhất thế giới, hương vani và hạnh nhân nhẹ.","tags":["bacardi","rượu bacardí carta blanca 1000ml","rượu ngoại cao cấp","rum trắng nhập khẩu","chính hãng","puerto rico"]}),
  P("ruou-pha-che", "Kahlúa", "Kahlúa Coffee Liqueur", 420000, "liqueur", {"volume":"700ml","abv":"16%","origin":"Mexico","glass":"#2a1a10","liquid":"#2a1608","box":"#4a1f12","lead":"Rượu Kahlúa Coffee Liqueur 700ml","bullets":["Xuất xứ: Mexico","Dung tích: 700ml","Nồng độ: 16% Vol","Rượu mùi cà phê arabica, vị ngọt đậm","Thành phần của White Russian, Espresso Martini"],"desc":"Kahlúa là rượu mùi cà phê nổi tiếng của Mexico, hợp pha cocktail và rưới kem, bánh.","tags":["kahlúa","rượu kahlúa coffee liqueur 700ml","rượu ngoại cao cấp","rượu mùi cà phê nhập khẩu","chính hãng","mexico"]}),
  P("ruou-pha-che", "Gordon's", "Gordon's London Dry Gin", 310000, "vodka", {"volume":"700ml","abv":"37,5%","origin":"Anh","glass":"#2f6a45","liquid":"#eef4f2","box":"#1f5a38","lead":"Rượu Gordon's London Dry Gin 700ml","bullets":["Xuất xứ: Anh","Dung tích: 700ml","Nồng độ: 37,5% Vol","Gin London Dry kinh điển, hương thông juniper","Hợp pha Gin Tonic"],"desc":"Gordon's London Dry Gin là gin lâu đời của Anh, vị khô, thơm juniper và chanh.","tags":["gordon's","rượu gordon's london dry gin 700ml","rượu ngoại cao cấp","gin nhập khẩu","chính hãng","anh"]}),
  P("ruou-pha-che", "Baileys", "Baileys Original Irish Cream", 500000, "liqueur", {"volume":"700ml","abv":"17%","origin":"Ireland","glass":"#7a5638","liquid":"#c9a27a","box":"#3a2418","lead":"Rượu Baileys Original Irish Cream 700ml","bullets":["Xuất xứ: Ireland","Dung tích: 700ml","Nồng độ: 17% Vol","Rượu mùi kem Ireland, vị béo ngọt mịn","Uống với đá hoặc cho vào cà phê, tráng miệng"],"desc":"Baileys Original là rượu mùi kem từ whiskey Ireland, kem sữa và sô-cô-la, dễ uống.","tags":["baileys","rượu baileys original irish cream 700ml","rượu ngoại cao cấp","rượu mùi kem nhập khẩu","chính hãng","ireland"]}),
  P("ruou-pha-che", "Jose Cuervo", "Jose Cuervo Especial Tequila", 370000, "liqueur", {"volume":"700ml","abv":"38%","origin":"Mexico","glass":"#d9c487","liquid":"#d9b25a","box":"#1f5a38","lead":"Rượu Jose Cuervo Especial Tequila 700ml","bullets":["Xuất xứ: Mexico","Dung tích: 700ml","Nồng độ: 38% Vol","Tequila nổi tiếng thế giới từ agave xanh","Hợp uống shot kèm muối chanh hoặc pha Margarita"],"desc":"Jose Cuervo Especial là dòng tequila bán chạy của Mexico, vị agave rõ và dễ pha.","tags":["jose cuervo","rượu jose cuervo especial tequila 700ml","rượu ngoại cao cấp","tequila nhập khẩu","chính hãng","mexico"]}),
  P("ruou-pha-che", "Bombay Sapphire", "Bombay Sapphire London Dry Gin", 450000, "vodka", {"volume":"700ml","abv":"40%","origin":"Anh","glass":"#3a78c8","liquid":"#cfe0ee","box":"#2a5aa0","lead":"Rượu Bombay Sapphire London Dry Gin 700ml","bullets":["Xuất xứ: Anh","Dung tích: 700ml","Nồng độ: 40% Vol","Gin London Dry với 10 loại thảo mộc, chai xanh đặc trưng","Hương hoa, chanh và juniper, hợp Gin Tonic"],"desc":"Bombay Sapphire là gin cao cấp của Anh, chai xanh sapphire nổi bật và hương vị thanh, tươi.","tags":["bombay sapphire","rượu bombay sapphire london dry gin 700ml","rượu ngoại cao cấp","gin nhập khẩu","chính hãng","anh"]}),
  P("ruou-pha-che", "Jägermeister", "Jägermeister", 380000, "liqueur", {"volume":"700ml","abv":"35%","origin":"Đức","glass":"#1d4a2a","liquid":"#2a1a0a","box":"#e07a14","lead":"Rượu Jägermeister 700ml","bullets":["Xuất xứ: Đức","Dung tích: 700ml","Nồng độ: 35% Vol","Rượu mùi thảo mộc với 56 loại thảo dược","Uống lạnh hoặc pha cocktail, Jägerbomb"],"desc":"Jägermeister là rượu mùi thảo mộc nổi tiếng của Đức, vị ngọt đắng đặc trưng, uống lạnh là ngon nhất.","tags":["jägermeister","rượu jägermeister 700ml","rượu ngoại cao cấp","rượu mùi thảo mộc nhập khẩu","chính hãng","đức"]}),
  P("ruou-pha-che", "Cointreau", "Cointreau", 480000, "liqueur", {"volume":"700ml","abv":"40%","origin":"Pháp","glass":"#d7e2ea","liquid":"#eef4f8","box":"#c13a1a","lead":"Rượu Cointreau 700ml","bullets":["Xuất xứ: Pháp","Dung tích: 700ml","Nồng độ: 40% Vol","Rượu mùi vỏ cam ngọt và đắng từ Pháp","Thành phần chủ chốt của Margarita, Cosmopolitan"],"desc":"Cointreau là rượu mùi cam của Pháp, hương cam rõ nét, cân bằng giữa ngọt và đắng.","tags":["cointreau","rượu cointreau 700ml","rượu ngoại cao cấp","rượu mùi cam nhập khẩu","chính hãng","pháp"]}),
  P("whisky", "Passport", "Passport Scotch", 400000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#c98a2b","box":"#1f5a38","lead":"Rượu Passport Scotch 700ml","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Blended Scotch dễ uống, giá phổ thông","Hợp uống cùng đá hoặc pha soda"],"desc":"Passport Scotch là blended Scotch whisky vị nhẹ, êm, ngọt dịu, dành cho người mới bắt đầu.","tags":["passport","rượu passport scotch 700ml","rượu ngoại cao cấp","blended scotch whisky nhập khẩu","chính hãng","scotland"]}),
  P("whisky", "Balvenie", "The Balvenie 12 Năm DoubleWood", 2120000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#c0791c","box":"#5a1a2e","lead":"Rượu The Balvenie 12 Năm DoubleWood 700ml","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Single malt ủ hai loại thùng: sồi Mỹ rồi thùng sherry","Vị mật ong, vani, hạt dẻ và chút gia vị"],"desc":"The Balvenie DoubleWood 12 Năm là single malt Speyside mềm mượt, được ủ hoàn thiện trong thùng sherry Oloroso.","tags":["balvenie","rượu the balvenie 12 năm doublewood 700ml","rượu ngoại cao cấp","single malt scotch whisky nhập khẩu","chính hãng","scotland"]}),
  P("whisky", "Mortlach", "Mortlach 12 Năm", 1400000, "whisky", {"volume":"700ml","abv":"43,4%","origin":"Scotland","liquid":"#a8561a","box":"#2a1a12","lead":"Rượu Mortlach 12 Năm 700ml","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 43,4% Vol","Single malt Speyside, chưng cất 2,81 lần","Vị đậm, thịt nướng nhẹ, trái cây khô và gia vị"],"desc":"Mortlach 12 Năm, còn gọi là \"The Wee Witchie\", là single malt đậm đà, nhiều thân vị.","tags":["mortlach","rượu mortlach 12 năm 700ml","rượu ngoại cao cấp","single malt scotch whisky nhập khẩu","chính hãng","scotland"]}),
  P("whisky-my", "Jim Beam", "Jim Beam White Label", 400000, "whisky", {"volume":"1000ml","abv":"40%","origin":"Mỹ","liquid":"#b36a1c","box":"#e8dca8","lead":"Rượu Jim Beam White Label 1000ml","bullets":["Xuất xứ: Mỹ","Dung tích: 1000ml","Nồng độ: 40% Vol","Kentucky Straight Bourbon, ủ tối thiểu 4 năm","Vị ngô ngọt, vani và caramel, hợp pha Coca"],"desc":"Jim Beam White Label là bourbon bán chạy hàng đầu nước Mỹ, vị ngọt, nhẹ và dễ uống.","tags":["jim beam","rượu jim beam white label 1000ml","rượu ngoại cao cấp","bourbon whiskey nhập khẩu","chính hãng","mỹ"]}),
  P("whisky-my", "Jack Daniel's", "Jack Daniel's Old No.7", 750000, "whisky", {"volume":"1000ml","abv":"40%","origin":"Mỹ","liquid":"#a8561a","box":"#1a1a1a","lead":"Rượu Jack Daniel's Old No.7 1000ml","bullets":["Xuất xứ: Mỹ","Dung tích: 1000ml","Nồng độ: 40% Vol","Tennessee whiskey lọc qua than củi phong","Vị vani, caramel và chút khói nhẹ"],"desc":"Jack Daniel's Old No.7 là Tennessee whiskey nổi tiếng thế giới, êm và đậm vị gỗ sồi cháy.","tags":["jack daniel's","rượu jack daniel's old no.7 1000ml","rượu ngoại cao cấp","tennessee whiskey nhập khẩu","chính hãng","mỹ"]}),
  // Rượu mơ Nhật
  P('ruou-mo-nhat', "Choya", "The Choya Single Year", 390000, 'liqueur', {"volume":"700ml","abv":"15%","origin":"Nhật Bản","liquid":"#d79a2e","box":"#a8761c","lead":"Rượu The Choya Single Year 700ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 700ml","Nồng độ: 15% Vol","Ủ một năm từ mơ Nanko-ume Kishu","Vị chua ngọt cân bằng, hương mơ tươi"],"desc":"The Choya Single Year là dòng rượu mơ bán chạy nhất của Choya, dễ uống, hợp uống lạnh hoặc với đá.","tags":["choya","rượu the choya single year","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "The Choya Extra Years", 450000, 'liqueur', {"volume":"700ml","abv":"17%","origin":"Nhật Bản","liquid":"#c98a2b","box":"#2a3a1a","lead":"Rượu The Choya Extra Years 700ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 700ml","Nồng độ: 17% Vol","Ủ lâu năm, vị đậm và sâu hơn Single Year","Làm từ mơ Nanko-ume vùng Kishu"],"desc":"The Choya Extra Years là rượu mơ ủ lâu năm, hậu vị dày và ngọt thanh, thích hợp làm quà.","tags":["choya","rượu the choya extra years","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "The Choya Extra Shiso", 450000, 'liqueur', {"volume":"700ml","abv":"","origin":"Nhật Bản","liquid":"#a01c2c","box":"#7a1020","lead":"Rượu The Choya Extra Shiso 700ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 700ml","Rượu mơ ngâm lá tía tô đỏ, màu đỏ rubi","Vị chua nhẹ, thơm thảo mộc"],"desc":"The Choya Extra Shiso kết hợp mơ Nhật và tía tô, màu đẹp, hợp pha soda hoặc uống lạnh.","tags":["choya","rượu the choya extra shiso","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "The Choya Golden Ume Fruit 180ml", 120000, 'liqueur', {"volume":"180ml","abv":"15%","origin":"Nhật Bản","liquid":"#d79a2e","box":"#a8761c","lead":"Rượu The Choya Golden Ume Fruit 180ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 180ml","Nồng độ: 15% Vol","Chai cốc nhỏ, có quả mơ ngâm bên trong","Vị ngọt đậm, thơm mơ chín"],"desc":"The Choya Golden Ume Fruit 180ml đạt huy chương vàng tại San Francisco World Spirits Competition 2021.","tags":["choya","rượu the choya golden ume fruit 180ml","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "The Choya Golden Ume Fruit 750ml", 360000, 'liqueur', {"volume":"750ml","abv":"15%","origin":"Nhật Bản","liquid":"#d79a2e","box":"#a8761c","lead":"Rượu The Choya Golden Ume Fruit 750ml 750ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 750ml","Nồng độ: 15% Vol","650ml rượu mơ kèm 100ml quả mơ ngâm","Vị ngọt đậm, thơm mơ chín"],"desc":"The Choya Golden Ume Fruit 750ml có quả mơ ngâm trong chai, ăn kèm rượu rất hợp.","tags":["choya","rượu the choya golden ume fruit 750ml","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "The Choya Gold Edition", 350000, 'liqueur', {"volume":"500ml","abv":"19%","origin":"Nhật Bản","liquid":"#d9a33a","box":"#c9202a","lead":"Rượu The Choya Gold Edition 500ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 500ml","Nồng độ: 19% Vol","Có vảy vàng 24K trong chai","Dòng cao cấp nhất của Choya, hợp quà biếu"],"desc":"The Choya Gold Edition là rượu mơ cao cấp với vảy vàng lấp lánh, thích hợp dịp lễ và quà tặng.","tags":["choya","rượu the choya gold edition","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "Choya Jyuku Rich Umeshu", 380000, 'liqueur', {"volume":"720ml","abv":"10%","origin":"Nhật Bản","liquid":"#d9822b","box":"#a8441c","lead":"Rượu Choya Jyuku Rich Umeshu 720ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 720ml","Nồng độ: 10% Vol","100% mơ Nanko-ume vùng Kishu","Vị đậm đà, ngọt sâu"],"desc":"Choya Jyuku Rich Umeshu có vị mơ chín đậm, ngọt dày, dùng với đá hoặc pha soda.","tags":["choya","rượu choya jyuku rich umeshu","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "Choya Sarari", 260000, 'liqueur', {"volume":"720ml","abv":"","origin":"Nhật Bản","liquid":"#f0b8c8","box":"#d86a8a","lead":"Rượu Choya Sarari 720ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 720ml","Vị nhẹ, thanh và ít ngọt","Dễ uống, hợp người mới thử rượu mơ"],"desc":"Choya Sarari là rượu mơ vị nhẹ, thanh, chai hồng pastel dễ thương.","tags":["choya","rượu choya sarari","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "Choya Natural Honey", 230000, 'liqueur', {"volume":"325ml","abv":"","origin":"Nhật Bản","liquid":"#d9a33a","box":"#a8761c","lead":"Rượu Choya Natural Honey 325ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 325ml","Rượu mơ pha mật ong tự nhiên","Vị ngọt dịu, hậu thơm mật"],"desc":"Choya Natural Honey kết hợp mơ Nhật với mật ong, vị ngọt mềm dễ uống.","tags":["choya","rượu choya natural honey","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "Choya Yowanai 0%", 240000, 'liqueur', {"volume":"700ml","abv":"0%","origin":"Nhật Bản","liquid":"#b8627a","box":"#8a3a52","lead":"Rượu Choya Yowanai 0% 700ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 700ml","Nồng độ: 0% Vol","Vị rượu mơ nhưng không cồn (0%)","Hợp người lái xe hoặc không uống rượu"],"desc":"Choya Yowanai 0% giữ hương vị mơ Nhật nhưng không chứa cồn.","tags":["choya","rượu choya yowanai 0%","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "Choya Uji Green Tea Umeshu", 100000, 'liqueur', {"volume":"180ml","abv":"","origin":"Nhật Bản","liquid":"#a8c060","box":"#5a8a2a","lead":"Rượu Choya Uji Green Tea Umeshu 180ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 180ml","Kết hợp mơ Nhật và trà xanh Uji","Chai cốc tiện, hương trà thanh"],"desc":"Choya Uji Green Tea Umeshu có vị mơ chua nhẹ quyện trà xanh Uji nổi tiếng của Kyoto.","tags":["choya","rượu choya uji green tea umeshu","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "Choya Assari Umeshu (hộp giấy 2000ml)", 320000, 'liqueur', {"volume":"2000ml","abv":"","origin":"Nhật Bản","liquid":"#b8c860","box":"#8aa83a","lead":"Rượu Choya Assari Umeshu 2000ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 2000ml","Hộp giấy dung tích lớn tiết kiệm","Vị mơ nhẹ, dễ uống"],"desc":"Choya Assari Umeshu dạng hộp giấy 2 lít, hợp tiệc đông người.","tags":["choya","rượu choya assari umeshu hộp giấy 2000ml","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "Choya Kishu Umeshu (hộp giấy)", 325000, 'liqueur', {"volume":"750ml","abv":"","origin":"Nhật Bản","liquid":"#a8b840","box":"#4a7a2a","lead":"Rượu Choya Kishu Umeshu 750ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 750ml","Làm từ mơ Kishu, hộp giấy dung tích lớn","Vị mơ truyền thống, dễ uống"],"desc":"Choya Kishu Umeshu dạng hộp giấy, hợp dùng hằng ngày và tiệc đông người.","tags":["choya","rượu choya kishu umeshu hộp giấy","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Choya", "The Choya Flight", 240000, 'liqueur', {"volume":"3 chai x 50ml","abv":"","origin":"Nhật Bản","liquid":"#d79a2e","box":"#1d4a9a","lead":"Rượu The Choya Flight 3 chai x 50ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 3 chai x 50ml","Bộ 3 chai cốc nhỏ: Single Year, Aged 3 Years và Golden Ume","Hộp xanh đẹp, hợp thử nhiều vị hoặc làm quà"],"desc":"The Choya Flight là bộ 3 chai nhỏ để thử các vị rượu mơ Choya, đóng hộp làm quà.","tags":["choya","rượu the choya flight","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Hakutsuru", "Hakutsuru Umeshu Genshu", 420000, 'liqueur', {"volume":"720ml","abv":"","origin":"Nhật Bản","liquid":"#c9a23a","box":"#4a7a2a","lead":"Rượu Hakutsuru Umeshu Genshu 720ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 720ml","Rượu mơ nguyên chất (genshu), vị đậm","Làm từ mơ Nanko-ume chọn lọc"],"desc":"Hakutsuru Umeshu Genshu là rượu mơ nguyên chất, đậm vị mơ và ngọt sâu.","tags":["hakutsuru","rượu hakutsuru umeshu genshu","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  P('ruou-mo-nhat', "Kikkoman", "Rượu mơ vảy vàng Kikkoman", 310000, 'liqueur', {"volume":"500ml","abv":"","origin":"Nhật Bản","liquid":"#d9a33a","box":"#c9202a","lead":"Rượu Rượu mơ vảy vàng Kikkoman 500ml","bullets":["Xuất xứ: Nhật Bản","Dung tích: 500ml","Rượu mơ có vảy vàng trong chai","Hợp làm quà biếu"],"desc":"Rượu mơ vảy vàng Kikkoman có vị ngọt dịu, vảy vàng lấp lánh, hợp quà tặng.","tags":["kikkoman","rượu rượu mơ vảy vàng kikkoman","rượu mơ nhật","umeshu","rượu ngoại cao cấp","nhật bản","chính hãng"]}),
  // Bia nhập khẩu
  P('bia-nhap-khau', "Heineken", "Heineken chai Pháp", 39000, 'beer', {"volume":"250ml","abv":"","origin":"Pháp","kind":"chai","qty":24,"casePrice":880000,"stt":1,"note":"","desc":""}),
  P('bia-nhap-khau', "Chimay", "Chimay Bleue (Grande Réserve)", 110000, 'beer', {"volume":"330ml","abv":"9%","origin":"Bỉ","kind":"chai","qty":24,"casePrice":2500000,"stt":2,"note":"Bia Trappist Bỉ","desc":"Bia Trappist Bỉ"}),
  P('bia-nhap-khau', "Corona", "Corona Extra", 27000, 'beer', {"volume":"355ml","abv":"","origin":"Mexico","kind":"chai","qty":24,"casePrice":620000,"stt":3,"note":"","desc":""}),
  P('bia-nhap-khau', "Budweiser Budvar", "Budweiser Budvar Original Czech Lager chai 330ml", 55000, 'beer', {"volume":"330ml","abv":"","origin":"Séc","kind":"chai","qty":24,"casePrice":1300000,"stt":4,"note":"","desc":""}),
  P('bia-nhap-khau', "Kristoffel", "Kristoffel Blond", 42000, 'beer', {"volume":"330ml","abv":"","origin":"Bỉ","kind":"chai","qty":24,"casePrice":980000,"stt":5,"note":"Brouwerij Martens, Bỉ","desc":"Brouwerij Martens, Bỉ"}),
  P('bia-nhap-khau', "Pilsner Urquell", "Pilsner Urquell", 57000, 'beer', {"volume":"330ml","abv":"","origin":"Séc","kind":"chai","qty":24,"casePrice":1350000,"stt":6,"note":"","desc":""}),
  P('bia-nhap-khau', "Warsteiner", "Warsteiner Premium", 55000, 'beer', {"volume":"330ml","abv":"","origin":"Đức","kind":"chai","qty":24,"casePrice":1320000,"stt":7,"note":"","desc":""}),
  P('bia-nhap-khau', "1583", "1583 Diwangyuan", 55000, 'beer', {"volume":"1000ml","abv":"","origin":"","kind":"lon","qty":6,"casePrice":310000,"stt":8,"note":"Thùng 6 lon gồm 3 vị: lúa mì, đen, trắng","desc":"Thùng 6 lon gồm 3 vị: lúa mì, đen, trắng"}),
  P('bia-nhap-khau', "1583", "1583 Chalimar Craft lon 500ml", 30000, 'beer', {"volume":"500ml","abv":"","origin":"","kind":"lon","qty":24,"casePrice":720000,"stt":9,"note":"","desc":""}),
  P('bia-nhap-khau', "1583", "1583 Chalimar Craft lon 330ml", 15000, 'beer', {"volume":"330ml","abv":"","origin":"","kind":"lon","qty":24,"casePrice":360000,"stt":10,"note":"","desc":""}),
  P('bia-nhap-khau', "Asahi", "Asahi Style Free", 29000, 'beer', {"volume":"330ml","abv":"","origin":"Nhật Bản","kind":"lon","qty":24,"casePrice":650000,"stt":11,"note":"","desc":""}),
  P('bia-nhap-khau', "Paderborner", "Paderborner Export lon 330ml", 28000, 'beer', {"volume":"330ml","abv":"","origin":"Đức","kind":"lon","qty":24,"casePrice":640000,"stt":12,"note":"","desc":""}),
  P('bia-nhap-khau', "Budweiser Budvar", "Budweiser Budvar Original Czech Lager lon 330ml", 46000, 'beer', {"volume":"330ml","abv":"","origin":"Séc","kind":"lon","qty":24,"casePrice":1100000,"stt":13,"note":"","desc":""}),
  P('bia-nhap-khau', "Steiger", "Steiger Stein vàng", 34000, 'beer', {"volume":"500ml","abv":"","origin":"Slovakia","kind":"lon","qty":24,"casePrice":800000,"stt":14,"note":"","desc":""}),
  P('bia-nhap-khau', "Steiger", "Steiger Stein đen", 34000, 'beer', {"volume":"500ml","abv":"","origin":"Slovakia","kind":"lon","qty":24,"casePrice":800000,"stt":15,"note":"","desc":""}),
  P('bia-nhap-khau', "Steiger", "Steiger Stein đỏ", 35000, 'beer', {"volume":"500ml","abv":"","origin":"Slovakia","kind":"lon","qty":24,"casePrice":824000,"stt":16,"note":"","desc":""}),
  P('bia-nhap-khau', "Steiger", "Steiger Sitnan", 35000, 'beer', {"volume":"500ml","abv":"","origin":"Slovakia","kind":"lon","qty":24,"casePrice":824000,"stt":17,"note":"","desc":""}),
  P('bia-nhap-khau', "Steiger", "Steiger Palatín", 38000, 'beer', {"volume":"500ml","abv":"","origin":"Slovakia","kind":"lon","qty":24,"casePrice":900000,"stt":18,"note":"","desc":""}),
  P('bia-nhap-khau', "Budweiser Budvar", "Budweiser Budvar Original Czech Lager lon 500ml", 60000, 'beer', {"volume":"500ml","abv":"","origin":"Séc","kind":"lon","qty":24,"casePrice":1430000,"stt":19,"note":"","desc":""}),
  P('bia-nhap-khau', "Royal Dutch", "Royal Dutch Premium Strong", 35000, 'beer', {"volume":"500ml","abv":"8,5%","origin":"Hà Lan","kind":"lon","qty":24,"casePrice":840000,"stt":20,"note":"","desc":""}),
  P('bia-nhap-khau', "Paulaner", "Paulaner Münchner Hell", 62000, 'beer', {"volume":"500ml","abv":"","origin":"Đức","kind":"lon","qty":24,"casePrice":1470000,"stt":21,"note":"","desc":""}),
  P('bia-nhap-khau', "Estrella Galicia", "Estrella Galicia Especial", 62000, 'beer', {"volume":"500ml","abv":"","origin":"Tây Ban Nha","kind":"lon","qty":24,"casePrice":1470000,"stt":22,"note":"","desc":""}),
  P('bia-nhap-khau', "Paulaner", "Paulaner Oktoberfest Bier", 62000, 'beer', {"volume":"500ml","abv":"","origin":"Đức","kind":"lon","qty":24,"casePrice":1470000,"stt":23,"note":"","desc":""}),
  P('bia-nhap-khau', "Paulaner", "Paulaner Hefe-Weissbier", 64000, 'beer', {"volume":"500ml","abv":"","origin":"Đức","kind":"lon","qty":24,"casePrice":1530000,"stt":24,"note":"","desc":""}),
  P('bia-nhap-khau', "Bear Beer", "Bear Beer Xtra Strong", 39000, 'beer', {"volume":"500ml","abv":"12%","origin":"","kind":"lon","qty":24,"casePrice":930000,"stt":25,"note":"","desc":""}),
  P('bia-nhap-khau', "Oettinger", "Oettinger Strong Beer", 40000, 'beer', {"volume":"500ml","abv":"","origin":"Đức","kind":"lon","qty":24,"casePrice":950000,"stt":26,"note":"","desc":""}),
  P('bia-nhap-khau', "Oettinger", "Oettinger Weissbier", 39000, 'beer', {"volume":"500ml","abv":"","origin":"Đức","kind":"lon","qty":24,"casePrice":930000,"stt":27,"note":"","desc":""}),
  P('bia-nhap-khau', "Paderborner", "Paderborner Pilger", 40000, 'beer', {"volume":"500ml","abv":"","origin":"Đức","kind":"lon","qty":24,"casePrice":950000,"stt":28,"note":"","desc":""}),
  P('bia-nhap-khau', "Paderborner", "Paderborner Export lon 500ml", 37000, 'beer', {"volume":"500ml","abv":"","origin":"Đức","kind":"lon","qty":24,"casePrice":880000,"stt":29,"note":"","desc":""}),
  P('bia-nhap-khau', "Merlion", "Merlion", 30000, 'beer', {"volume":"500ml","abv":"","origin":"","kind":"lon","qty":24,"casePrice":700000,"stt":30,"note":"","desc":""}),
  // Whisky, rượu Nhật bổ sung
  P("whisky", "Glenfiddich", "Glenfiddich XX", 1900000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#a8561a","box":"#1a1a1a","lead":"Rượu Glenfiddich XX 700ml","loai":"Single malt Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Single malt Speyside, ủ trong thùng sồi Mỹ và thùng rượu vang","Vị trái cây chín, vani và chút gia vị"],"desc":"Glenfiddich XX là single malt Speyside phiên bản đặc biệt, hộp tròn đen sang trọng."}),
  P("whisky", "Glenfiddich", "Glenfiddich IPA Experiment", 1800000, "whisky", {"volume":"700ml","abv":"43%","origin":"Scotland","liquid":"#a8561a","box":"#b8975a","lead":"Rượu Glenfiddich IPA Experiment 700ml","loai":"Single malt Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 43% Vol","Ủ hoàn thiện trong thùng bia IPA","Hương hoa bia, cam chanh và mạch nha"],"desc":"Glenfiddich IPA Experiment là single malt thử nghiệm, kết hợp whisky và thùng bia IPA."}),
  P("whisky", "Macallan", "The Macallan Estate", 8945000, "whisky", {"volume":"700ml","abv":"43%","origin":"Scotland","liquid":"#a8561a","box":"#1a1a1a","lead":"Rượu The Macallan Estate 700ml","loai":"Single malt Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 43% Vol","Single malt cao cấp từ vùng Speyside","Hộp đen sang trọng, hợp quà biếu"],"desc":"The Macallan Estate là single malt cao cấp, lấy cảm hứng từ khu đất Easter Elchies của nhà Macallan."}),
  P("whisky", "Chivas", "Chivas Regal 18 Năm Gold Signature Hộp Quà", 1700000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#a96a1a","box":"#d7a63a","lead":"Rượu Chivas Regal 18 Năm Gold Signature Hộp Quà 700ml","loai":"Blended Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Chivas 18 Gold Signature, hộp quà kèm ly","Vị mật ong, sô-cô-la, hạnh nhân"],"desc":"Bộ quà Chivas Regal 18 Năm Gold Signature (hộp vàng) kèm ly, hợp quà biếu dịp Tết."}),
  P("whisky", "Chivas", "Chivas Regal 18 Năm Blue Signature", 1800000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#1d2a6a","box":"#1b2340","lead":"Rượu Chivas Regal 18 Năm Blue Signature 700ml","loai":"Blended Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Phiên bản Blue Signature, chai xanh đậm đặc trưng","Vị êm, đậm, hậu dài"],"desc":"Chivas Regal 18 Năm Blue Signature là phiên bản chai xanh riêng biệt, khác với bản Gold Signature (chai trong, hộp vàng-xanh)."}),
  P("whisky", "Chivas", "Chivas Regal 18 Năm Blue Signature Hộp Quà", 2000000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#1d2a6a","box":"#1b2340","lead":"Rượu Chivas Regal 18 Năm Blue Signature Hộp Quà 700ml","loai":"Blended Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Blue Signature, hộp quà kèm ly pha lê","Hợp quà biếu dịp Tết"],"desc":"Bộ quà Chivas Regal 18 Năm Blue Signature hộp xanh kèm ly, thích hợp làm quà."}),
  P("whisky", "Chivas", "Chivas Regal 21 Năm Hộp Quà Tết", 3550000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#965a14","box":"#1b2a5a","lead":"Rượu Chivas Regal 21 Năm Hộp Quà Tết 700ml","loai":"Blended Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Phiên bản hộp quà Tết, họa tiết rực rỡ","Chai gốm xanh đậm sang trọng"],"desc":"Chivas Regal 21 Năm hộp quà Tết với chai gốm xanh và hộp họa tiết, hợp quà biếu cao cấp."}),
  P("whisky", "Johnnie Walker", "Johnnie Walker Black Ruby", 720000, "whisky", {"volume":"750ml","abv":"40%","origin":"Scotland","liquid":"#a8561a","box":"#8a1a4a","lead":"Rượu Johnnie Walker Black Ruby 750ml","loai":"Blended Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 750ml","Nồng độ: 40% Vol","Phiên bản Black Label vỏ hồng ruby","Vị khói nhẹ, trái cây đỏ"],"desc":"Johnnie Walker Black Ruby là phiên bản đặc biệt của Black Label, nhãn hồng ruby nổi bật."}),
  P("whisky", "Singleton", "Singleton 12 Năm Hộp Quà Tết", 1250000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#d6a03a","box":"#1a7a8a","lead":"Rượu Singleton 12 Năm Hộp Quà Tết 700ml","loai":"Single malt Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Hộp quà Tết kèm ly","Vị táo, vani, mật ong"],"desc":"Singleton 12 Năm hộp quà Tết kèm ly, màu xanh ngọc nổi bật."}),
  P("whisky", "Singleton", "Singleton 15 Năm Hộp Quà Tết", 1850000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#c4862a","box":"#1a7a8a","lead":"Rượu Singleton 15 Năm Hộp Quà Tết 700ml","loai":"Single malt Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Hộp quà Tết kèm 2 ly","Vị mượt, trái cây khô và sô-cô-la"],"desc":"Singleton 15 Năm hộp quà Tết kèm hai ly, hợp quà biếu."}),
  P("whisky", "Johnnie Walker", "Johnnie Walker Red Label Hộp Quà Chữ Nhật", 430000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#b8741c","box":"#c0202a","lead":"Rượu Johnnie Walker Red Label Hộp Quà Chữ Nhật 700ml","loai":"Blended Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Hộp quà lớn hình chữ nhật","Vị trái cây và gia vị, hợp pha chế"],"desc":"Johnnie Walker Red Label hộp quà lớn hình chữ nhật, màu đỏ đặc trưng."}),
  P("whisky", "Johnnie Walker", "Johnnie Walker Red Label Hộp Quà Chữ V", 410000, "whisky", {"volume":"700ml","abv":"40%","origin":"Scotland","liquid":"#b8741c","box":"#c0202a","lead":"Rượu Johnnie Walker Red Label Hộp Quà Chữ V 700ml","loai":"Blended Scotch whisky","bullets":["Xuất xứ: Scotland","Dung tích: 700ml","Nồng độ: 40% Vol","Hộp quà nhỏ mở ra hình chữ V","Vị trái cây và gia vị, hợp pha chế"],"desc":"Johnnie Walker Red Label hộp quà nhỏ, hộp mở ra hình chữ V độc đáo."}),
  P("whisky-nhat", "Nikka", "Black Nikka Clear", 300000, "whisky", {"volume":"700ml","abv":"37%","origin":"Nhật Bản","liquid":"#c98a2b","box":"#1a1a1a","lead":"Rượu Black Nikka Clear 700ml","loai":"Blended whisky","bullets":["Xuất xứ: Nhật Bản","Dung tích: 700ml","Nồng độ: 37% Vol","Blended whisky Nhật nhẹ, dễ uống","Hợp uống với đá hoặc pha soda"],"desc":"Black Nikka Clear là blended whisky Nhật vị nhẹ, giá dễ tiếp cận."}),
  P("whisky-nhat", "Nikka", "Black Nikka Special", 480000, "whisky", {"volume":"700ml","abv":"42%","origin":"Nhật Bản","liquid":"#b8741c","box":"#1a1a1a","lead":"Rượu Black Nikka Special 700ml","loai":"Blended whisky","bullets":["Xuất xứ: Nhật Bản","Dung tích: 700ml","Nồng độ: 42% Vol","Blended whisky Nhật nồng độ 42%","Vị đậm hơn bản Clear"],"desc":"Black Nikka Special là blended whisky Nhật, đậm đà hơn dòng Clear."}),
  P("whisky-nhat", "Nikka", "Nikka Gold & Gold Samurai", 2200000, "whisky", {"volume":"600ml","abv":"43%","origin":"Nhật Bản","liquid":"#b8741c","box":"#1a1a1a","lead":"Rượu Nikka Gold & Gold Samurai 600ml","loai":"Blended whisky","bullets":["Xuất xứ: Nhật Bản","Dung tích: 600ml","Nồng độ: 43% Vol","Chai hình mũ giáp Samurai độc đáo","Hợp trưng bày và biếu tặng"],"desc":"Nikka Gold & Gold Samurai là whisky Nhật đựng trong chai hình mũ giáp Samurai."}),
  P("whisky-nhat", "Suntory", "Yamazaki Distiller's Reserve", 2800000, "whisky", {"volume":"700ml","abv":"43%","origin":"Nhật Bản","liquid":"#b8741c","box":"#d6d8bf","lead":"Rượu Yamazaki Distiller's Reserve 700ml","loai":"Single malt Nhật Bản","bullets":["Xuất xứ: Nhật Bản (nhà máy Yamazaki, thành lập năm 1923)","Dung tích: 700ml","Nồng độ: 43% Vol","Single malt, kèm hộp giấy","Hương quả mọng đỏ, vani, quế, dừa, gỗ đàn hương"],"desc":"Yamazaki Distiller's Reserve là dòng single malt phổ biến của Suntory, đến từ nhà máy chưng cất whisky lâu đời nhất Nhật Bản, hương trái cây đỏ chín, vani và quế ấm, vị êm, hậu ngọt."}),
  P("whisky-nhat", "Suntory", "Suntory Old Whisky", 630000, "whisky", {"volume":"700ml","abv":"43%","origin":"Nhật Bản","liquid":"#a8561a","box":"#7a1a1a","lead":"Rượu Suntory Old Whisky 700ml","loai":"Blended whisky","bullets":["Xuất xứ: Nhật Bản","Dung tích: 700ml","Nồng độ: 43% Vol","Chai tròn bụng đặc trưng","Vị êm, thơm mạch nha"],"desc":"Suntory Old Whisky là blended whisky Nhật kinh điển với chai tròn đặc trưng."}),
  P("sake", "Sanran", "Sanran Junmai Daiginjo Yumesasara", 1150000, "wine", {"volume":"720ml","abv":"","origin":"Nhật Bản","liquid":"#eef4f8","box":"#1a1a1a","lead":"Rượu Sanran Junmai Daiginjo Yumesasara 720ml","loai":"Sake Junmai Daiginjo","bullets":["Xuất xứ: Nhật Bản","Dung tích: 720ml","Sake Junmai Daiginjo, chai đen nút thắt","Vị thanh, thơm trái cây"],"desc":"Sanran Junmai Daiginjo Yumesasara là sake cao cấp, chai đen với dây buộc cổ chai."}),
  P("sake", "Sanran", "Sanran Daiginjo", 1050000, "wine", {"volume":"720ml","abv":"","origin":"Nhật Bản","liquid":"#eef4f8","box":"#b8975a","lead":"Rượu Sanran Daiginjo 720ml","loai":"Sake Daiginjo","bullets":["Xuất xứ: Nhật Bản","Dung tích: 720ml","Sake Daiginjo hộp vàng","Vị thanh, thơm nhẹ"],"desc":"Sanran Daiginjo là sake hộp vàng, vị thanh và thơm nhẹ."}),
  // Pha chế
  // Glenfiddich & Hennessy VS (giá để "Liên hệ", cập nhật khi có giá)
  P('whisky', 'Glenfiddich', 'Glenfiddich 12 Năm', 1150000, 'whisky', { liquid: '#c98a2b', box: '#1f4a35' }),
  P('whisky', 'Glenfiddich', 'Glenfiddich 15 Năm', 1600000, 'whisky', { liquid: '#b36a1c', box: '#5a1a2e' }),
  P('whisky', 'Glenfiddich', 'Glenfiddich 18 Năm', 2250000, 'whisky', { liquid: '#a85a14', box: '#1d4a55' }),
  P('whisky', 'Glenfiddich', 'Glenfiddich 21 Năm', 5500000, 'whisky', { liquid: '#a8561a', box: '#b8431f' }),
  P('brandy', 'Hennessy', 'Hennessy VS', 850000, 'cognac', { origin: 'Pháp', liquid: '#b8641a', box: '#1a1a1a' }),
  // Vang/Champagne
  P('vang-champagne', 'Pháp', 'Moët & Chandon Impérial Brut', 1550000, 'champagne', { origin: 'Pháp', abv: '12%', glass: '#233a24', liquid: '#e8d9a0', box: '#2a2a2a', featured: true, desc: 'Champagne rực rỡ, hương táo xanh và lê, hợp tiệc chúc mừng.' }),
  P('vang-champagne', 'Pháp', 'Veuve Clicquot Brut Yellow Label', 1750000, 'champagne', { origin: 'Pháp', abv: '12%', glass: '#2a3a1c', liquid: '#e8d28a', box: '#e0a014', accent: '#e0a014' }),
  P('vang-champagne', 'Úc', 'Penfolds Bin 389 Cabernet Shiraz', 2400000, 'wine', { origin: 'Úc', abv: '14.5%', volume: '750ml', glass: '#1a1014', liquid: '#4a0f1f', box: '#5a1a2a', featured: true }),
  P('vang-champagne', 'Úc', 'Penfolds Grange', 14500000, 'wine', { origin: 'Úc', abv: '14.5%', volume: '750ml', glass: '#14090c', liquid: '#3a0a18', box: '#1a1a1a' }),
  P('vang-champagne', "Chile", "Sibaris Cabernet Sauvignon", 850000, 'wine', {"volume":"750ml","abv":"","origin":"Chile","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Chile", "Rawen Gran Reserva", 600000, 'wine', {"volume":"750ml","abv":"","origin":"Chile","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Chile", "Ravanal Grand Reserva", 600000, 'wine', {"volume":"750ml","abv":"","origin":"Chile","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Chile", "Caballo Dorcado", 600000, 'wine', {"volume":"750ml","abv":"","origin":"Chile","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Chile", "Cachos de Oro", 1100000, 'wine', {"volume":"750ml","abv":"","origin":"Chile","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Chile", "Magia Negra", 1500000, 'wine', {"volume":"750ml","abv":"","origin":"Chile","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Grand Sud Syrah", 400000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Grand Sud Cabernet", 400000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Grand Sud Merlot", 400000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Grand Sud Grenache", 400000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Grand Sud Chardonnay", 400000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng"}),
  P('vang-champagne', "Pháp", "Grand Sud Sauvignon Blanc", 400000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng"}),
  P('vang-champagne', "Pháp", "Chateau Pey La Tour Dourthe", 550000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Beau Jardin", 680000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Chateau Les Martineaux", 280000, 'wine', {"volume":"750ml","abv":"13%","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Chateau Grand Madison", 160000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Scarlett Dark", 450000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Pháp", "Dauzac Haut-Medoc", 750000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","desc":"Vang đỏ vùng Haut-Médoc, Bordeaux, Pháp."}),
  P('vang-champagne', "Pháp", "Vignobles Vellas", 1200000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "F Silver", 800000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "F Gold 24 Karat", 1450000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Armentino", 800000, 'wine', {"volume":"750ml","abv":"14%","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","desc":"Vang đỏ Salento IGT của nhà Schola Sarmenti, pha Negroamaro và Primitivo mỗi loại một nửa, từ vườn nho trên 50 năm tuổi ở Nardò, Lecce. Ủ trong bồn thép, nghỉ thêm khoảng 5 tháng trong chai."}),
  P('vang-champagne', "Ý", "Cubardi", 1150000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","desc":"Primitivo Salento IGT của nhà Schola Sarmenti, vùng Puglia. Thân vang đầy đặn, hương mâm xôi, mận và tiêu đen."}),
  P('vang-champagne', "Ý", "Cubardi Limited Edition", 1350000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Diciotto", 3300000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","desc":"Primitivo Salento của nhà Schola Sarmenti, vùng Puglia."}),
  P('vang-champagne', "Ý", "Primitivo di Manduria", 1500000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Vecchie Vigne 80", 1550000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Pazzia Primitivo", 1550000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","desc":"Primitivo vùng Puglia, miền nam nước Ý."}),
  P('vang-champagne', "Ý", "Conte IGP 2020", 1500000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Conte Gold 2018", 1950000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Argese Primitivo 2022", 1750000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","desc":"Primitivo vùng Puglia, miền nam nước Ý."}),
  P('vang-champagne', "Ý", "Terre Di Mario", 600000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Allegranza", 650000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Campo Appio", 650000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Viquadra", 680000, 'wine', {"volume":"750ml","abv":"14%","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Collefrisio B&B", 850000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Monde Dei Cocci", 980000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Tini", 500000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Caravaggio", 400000, 'wine', {"volume":"750ml","abv":"14%","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Pazzia IGP", 450000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","desc":"Primitivo Puglia IGP, vị mận chín và anh đào đen, thân vang đầy đặn."}),
  P('vang-champagne', "Ý", "Cantina Vierre", 500000, 'wine', {"volume":"750ml","abv":"14.5%","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Tini Vino Rosso", 500000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a"}),
  P('vang-champagne', "Ý", "Talo Negroamaro", 520000, 'wine', {"volume":"750ml","abv":"","origin":"Ý","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","desc":"100% Negroamaro, Salento IGP, của nhà San Marzano (Puglia). Ủ trong thùng sồi, thân vang đầy đặn, mềm và cân bằng."}),
  P('vang-champagne', "Vang ngọt", "Sole D'Italia", 190000, 'wine', {"volume":"750ml","abv":"","origin":"Đang cập nhật","glass":"#3a2a14","liquid":"#e2b85a","box":"#7a4a1a"}),
  P('vang-champagne', "Vang ngọt", "David", 210000, 'wine', {"volume":"750ml","abv":"","origin":"Đang cập nhật","glass":"#3a2a14","liquid":"#e2b85a","box":"#7a4a1a"}),
  P('vang-champagne', "Vang ngọt", "Luciano", 260000, 'wine', {"volume":"750ml","abv":"","origin":"Đang cập nhật","glass":"#3a2a14","liquid":"#e2b85a","box":"#7a4a1a"}),
  P('vang-champagne', "Vang ngọt", "Queen Bee", 260000, 'wine', {"volume":"750ml","abv":"","origin":"Đang cập nhật","glass":"#3a2a14","liquid":"#e2b85a","box":"#7a4a1a"}),
  P('vang-champagne', "Vang ngọt", "Monteverdi", 320000, 'wine', {"volume":"750ml","abv":"","origin":"Đang cập nhật","glass":"#3a2a14","liquid":"#e2b85a","box":"#7a4a1a"}),
  P('vang-champagne', "Vang ngọt", "Visciole", 450000, 'wine', {"volume":"750ml","abv":"","origin":"Đang cập nhật","glass":"#3a2a14","liquid":"#e2b85a","box":"#7a4a1a"}),
  P('vang-champagne', "Vang ngọt", "Luna", 550000, 'wine', {"volume":"750ml","abv":"","origin":"Đang cập nhật","glass":"#3a2a14","liquid":"#e2b85a","box":"#7a4a1a"}),
  P('vang-champagne', "trắng", "Chapel Hill Sauvignon Blanc", 350000, 'wine', {"volume":"750ml","abv":"12%","origin":"Hungary","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng","lead":"Rượu vang trắng Chapel Hill Sauvignon Blanc 750ml","bullets":["Xuất xứ: Hungary","Dung tích: 750ml (75cl)","Nồng độ: 12% Vol","Dòng Winemaker's Collection, nho Sauvignon Blanc","Vang trắng tươi, hương trái cây xanh"],"desc":"Vang trắng Hungary làm từ nho Sauvignon Blanc, dòng Winemaker's Collection. Vị tươi, chua nhẹ, thơm trái cây xanh, dễ uống lạnh."}),
  P('vang-champagne', "trắng", "Tavernello Pinot Grigio", 250000, 'wine', {"volume":"750ml","abv":"12%","origin":"Ý","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng","lead":"Rượu vang trắng Tavernello Pinot Grigio delle Venezie DOC 750ml","bullets":["Xuất xứ: Ý (vùng Venezie, DOC)","Dung tích: 750ml","Nồng độ: 12% Vol","Nho Pinot Grigio","Vang trắng nhẹ, dễ uống"],"desc":"Vang trắng Ý Pinot Grigio delle Venezie DOC. Vị nhẹ, thanh, thơm hoa và trái cây, hợp bữa ăn hằng ngày và khi mới làm quen với vang."}),
  P('vang-champagne', "trắng", "KIMI Sauvignon Blanc", 850000, 'wine', {"volume":"750ml","abv":"12,5%","origin":"New Zealand","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng","lead":"Rượu vang trắng KIMI Sauvignon Blanc Marlborough 750ml","bullets":["Xuất xứ: New Zealand (vùng Marlborough)","Dung tích: 750ml","Nồng độ: 12,5% Vol","Nho Sauvignon Blanc","Vang trắng tươi, thơm trái cây nhiệt đới"],"desc":"Vang trắng Sauvignon Blanc từ vùng Marlborough, New Zealand, nơi nổi tiếng với dòng vang trắng tươi và thơm. Vị sáng, thơm chanh và trái cây nhiệt đới."}),
  P('vang-champagne', "trắng", "Biscardo Oropasso Garganega Chardonnay", 750000, 'wine', {"volume":"750ml","abv":"13%","origin":"Ý","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng","lead":"Rượu vang trắng Biscardo Oropasso Garganega Chardonnay Veneto IGT 750ml","bullets":["Xuất xứ: Ý (vùng Veneto, IGT)","Dung tích: 750ml","Nồng độ: 13% Vol","Phối nho Garganega và Chardonnay","Vang trắng tròn vị, thơm hoa và trái cây"],"desc":"Vang trắng Ý vùng Veneto, phối nho Garganega và Chardonnay. Vị tròn, thơm hoa trắng và trái cây, hậu êm."}),
  P('vang-champagne', "trắng", "Côte Mas Sauvignon Vermentino", 300000, 'wine', {"volume":"750ml","abv":"","origin":"Pháp","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng","lead":"Rượu vang trắng Côte Mas Sauvignon Vermentino 750ml","bullets":["Xuất xứ: Pháp (Sud de France)","Dung tích: 750ml","Phối nho Sauvignon và Vermentino","Vang trắng tươi mát"],"desc":"Vang trắng Pháp vùng Sud de France, phối nho Sauvignon và Vermentino. Vị tươi mát, thơm chanh và hoa trắng."}),
  P('vang-champagne', "trắng", "Feudo Arancio Tinchitè Grillo", 450000, 'wine', {"volume":"750ml","abv":"12%","origin":"Ý","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng","lead":"Rượu vang trắng Feudo Arancio Tinchitè Grillo Sicilia DOC 750ml","bullets":["Xuất xứ: Ý (đảo Sicilia, DOC)","Dung tích: 750ml (75cl)","Nồng độ: 12% Vol","Nho Grillo, dòng Tinchitè của Feudo Arancio","Vang trắng thơm cam quýt"],"desc":"Vang trắng đảo Sicilia (Ý) làm từ nho Grillo, dòng Tinchitè của Feudo Arancio. Vị tươi, thơm cam quýt và hoa trắng."}),
  P('vang-champagne', "trắng", "Banrock Station Moscato", 450000, 'wine', {"volume":"750ml","abv":"","origin":"Úc","glass":"#2a3a1c","liquid":"#e6d68a","box":"#6b6a3a","colour":"Vang trắng","lead":"Rượu vang trắng Banrock Station Moscato 750ml","bullets":["Xuất xứ: Úc (Nam Úc)","Dung tích: 750ml","Nho Moscato","Vang trắng ngọt nhẹ, dễ uống"],"desc":"Vang trắng Moscato từ Nam Úc của Banrock Station. Vị ngọt nhẹ, thơm hoa và trái cây chín, hợp người mới uống vang."}),
  P('vang-champagne', "Úc", "Banrock Station Shiraz", 450000, 'wine', {"volume":"750ml","abv":"","origin":"Úc","glass":"#1a1014","liquid":"#4a0f1f","box":"#5a1a2a","colour":"Vang đỏ","lead":"Rượu vang đỏ Banrock Station Shiraz 750ml","bullets":["Xuất xứ: Úc (Nam Úc)","Dung tích: 750ml","Nho Shiraz","Vang đỏ mềm, trái cây chín"],"desc":"Vang đỏ Shiraz từ Nam Úc của Banrock Station. Vị trái cây đen chín, tannin mềm, dễ uống."}),
  // Quà tặng
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S01 Vang Sierra Chata", 400000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà đỏ","items":["Vang chát Sierra Chata 750ml 13%","Bánh quy hạnh nhân Ballenor","Táo đỏ sấy Greenhome 120g","Xoài sấy dẻo Greenhome 130g","Nho khô sấy tự nhiên Queen 90g","Kẹo sữa trái cây Bonart 100g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S02 Vang Julio Lopez", 520000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà xanh","items":["Vang Chile Julio Lopez 750ml 13.5%","Bánh quy bơ ca cao Danisa Abbracci 168g","Táo đỏ sấy Greenhome 120g","Hạnh nhân rang bơ Greenhome 120g","Nho khô sấy tự nhiên Queen 90g","Kẹo sữa trái cây Bonart 100g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S03 Vang Corrios", 730000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà trắng mở 2 cánh","items":["Vang Úc Corrios 750ml 13,5%","Bánh quy kem bơ đậu phộng Jacob Jensen 150g","Trà hương trái cây Anh Ahmad 40g","Táo đỏ sấy Greenhome 120g","Bánh xốp kem socola Ý Rossini 208g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S04 Vang Ý 1989", 1050000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà đỏ","items":["Vang Ý 1989 750ml 14%","Hạt điều Maishe tẩm vị Mala 120g","Hạt điều Maishe tẩm vị cốt dừa 120g","Bánh quy kem Pháp St.Georges 300g","Kẹo Anh Walker Toffees hỗn hợp 175g","Trà hoàng gia Nga Richard 34g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S05 Vang Ý 1989 Hộp Công", 1050000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà đỏ 2 cánh công","items":["Vang Ý 1989 750ml 14%","Bánh quy kem Pháp St.Georges 300g","Hạt điều Maishe tẩm vị tỏi ớt 120g","Hạt điều Maishe tẩm vị BBQ 120g","Kẹo Anh Walker Toffees hỗn hợp 175g","Trà đen bá tước Jimbaz 40g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S06 Vang Chateau Les Martineaux", 1150000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà trắng","items":["Vang Pháp Chateau Les Martineaux 750ml 13%","Kẹo sữa trái cây Nga Kpemka 123g","Bánh mứt dứa Đài Loan Yeou Bin 490g","Hạt điều Maishe tẩm vị tỏi ớt 120g","Socola Bi Truffle 200g","Trà đen bá tước Jimbaz 40g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S07 Vang Caravaggio", 1250000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà trắng","items":["Vang Ý Caravaggio 750ml 14%","Bánh quy bơ Pháp Galettes 130g","Hạt điều Maishe tẩm vị Mala 120g","Hạt điều Maishe tẩm vị tỏi ớt 120g","Socola Bi Truffle 200g","Trà lá đen Cylon KingLeaf 85g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S08 Vang Cantina", 1250000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà đỏ","items":["Vang Ý Cantina 750ml 14.5%","Trà lá đen Ceylon Basilur 50g","Kẹo sữa trái cây Nga Kpemka 123g","Kẹo hạnh nhân phủ socola Nga Kookaht 180g","Socola Jinkeli 12 viên 150g","Hạt điều nguyên vị Saint Luxe 120g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S09 Vang Collefrisio Viquadra", 1470000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà xanh mở 2 cánh","items":["Vang Ý Collefrisio Viquadra 750ml 14%","Kẹo caramel kem mặn Anh Toffees 200g","Hạt điều Maishe tẩm vị cốt dừa 120g","Trà đen bá tước Jimbaz 40g","Bánh quy bơ Danish GPR 340g"]}),
  P('qua-tang', 'Hộp quà Tết 2027', "Hộp quà Tết S10 Hộp 3 Tầng Đỏ", 2000000, 'gift', {"volume":"","abv":"","origin":"","box":"#8d2332","liquid":"#a96a1a","tag":"Hộp quà 3 tầng đỏ","items":["Tầng 1: Kẹo Anh Walker Toffees hỗn hợp 175g; Bánh xốp kem socola Ý Quadratini 105g; Trà hương trái cây Anh Ahmad 40g","Tầng 2: Socola Ferrero Rocher 375g; Táo đỏ sấy Greenhome 120g; Xoài sấy dẻo Greenhome 130g","Tầng 3: Vang chén thánh Ý Armentino 750ml 14%"]}),
];

const slugify = s => s.toLowerCase()
  .replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Tên chuẩn, độ cồn và ghi chú các chai vang lấy từ bảng "Danh mục Rượu Vang - Quang Vân".
// slug (đường dẫn + tên file ảnh) luôn tính từ tên gốc trong danh sách trên, nên đổi tên hiển thị không làm hỏng ảnh/đường dẫn.
const notes = require('./wine-notes.json');
// Mã hộp quà vuông A1..A10 xếp theo giá thấp → cao. Chỉ đổi tên hiển thị; đường dẫn và ảnh vẫn theo tên gốc (S01..S10).
const giftBoxNames = {
  'hop-qua-tet-s01-vang-sierra-chata': 'Hộp quà Tết A1 Vang Sierra Chata',
  'hop-qua-tet-s02-vang-julio-lopez': 'Hộp quà Tết A2 Năm Mới Rực Rỡ',
  'hop-qua-tet-s03-vang-corrios': 'Hộp quà Tết A3 Én Báo Xuân',
  'hop-qua-tet-s04-vang-y-1989': 'Hộp quà Tết A4 Phúc Lộc Xuân',
  'hop-qua-tet-s05-vang-y-1989-hop-cong': 'Hộp quà Tết A5 Tết Việt',
  'hop-qua-tet-s06-vang-chateau-les-martineaux': 'Hộp quà Tết A6 Kim Hoa Xuân',
  'hop-qua-tet-s07-vang-caravaggio': 'Hộp quà Tết A7 Hạc Báo Xuân',
  'hop-qua-tet-s08-vang-cantina': 'Hộp quà Tết A8 Hội Xuân',
  'hop-qua-tet-s09-vang-collefrisio-viquadra': 'Hộp quà Tết A9 Xuân Lam Ngọc',
  'hop-qua-tet-s10-hop-3-tang-do': 'Hộp quà Tết A10 Hộp 3 Tầng Đỏ',
};

module.exports = list.map((p, i) => {
  const slug = slugify(p.name), n = notes[slug];
  return { id: i + 1, slug, ...p, ...(n ? { name: n.name, abv: n.abv || p.abv, note: n.note, desc: n.note } : {}), ...(giftBoxNames[slug] ? { name: giftBoxNames[slug] } : {}) };
});
module.exports.slugify = slugify;
