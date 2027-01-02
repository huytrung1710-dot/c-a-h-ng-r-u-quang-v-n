// Vang Pháp, Úc, Chile, Champagne
const mk = (lead, about, taste, serve, faq) => ({
 lead,
 sections: [
  { h: "Nguồn gốc và phong cách", p: about },
  { h: "Hương vị", p: ["Vị thường được mô tả:"], ul: taste },
  { h: "Thưởng thức và kết hợp món", p: serve },
 ],
 faq
});
const red = "Bạn nên mở nắp trước khi uống khoảng 15 đến 20 phút, uống ở 16 đến 18 độ C. Vang hợp với thịt bò, thịt nướng, phô mai và món hầm.";
const white = "Bạn nên ướp lạnh khoảng 8 đến 10 độ C. Vang hợp với hải sản, gỏi, salad và món nhẹ.";
module.exports = {
"veuve-clicquot-brut-yellow-label": mk(
 "Veuve Clicquot Brut Yellow Label là Champagne nổi tiếng của Pháp với nhãn vàng cam đặc trưng. Chai 700ml, 12%, rượu tươi, đầy đặn, hương trái cây và bánh mì nướng, hợp tiệc chúc mừng và quà biếu.",
 ["Veuve Clicquot là nhà Champagne lâu đời của vùng Champagne, Pháp, gắn với tên bà Clicquot và nhãn vàng cam dễ nhận ra. Yellow Label là dòng Brut chủ lực của nhà.", "Rượu pha từ các giống nho Pinot Noir, Meunier và Chardonnay, ủ trên men cặn để có độ béo và hương bánh mì nướng."],
 ["Hương thơm: táo, lê, bơ bánh mì nướng.", "Vị: tươi, đầy đặn, bọt mịn.", "Hậu vị: sạch, dài vừa phải."],
 ["Bạn nên ướp lạnh khoảng 6 đến 8 độ C và rót vào ly flute hoặc ly vang trắng. Rượu hợp với hải sản, sushi, phô mai và tráng miệng trái cây."],
 [["Brut là gì?", "Là mức ngọt rất ít đường, vị khô và tươi."], ["Champagne khác vang sủi thường thế nào?", "Champagne chỉ gọi cho rượu sủi làm tại vùng Champagne (Pháp) theo quy định riêng."]]),
"penfolds-bin-389-cabernet-shiraz": mk(
 "Penfolds Bin 389 Cabernet Shiraz là vang đỏ nổi tiếng của Úc, thường được gọi là “Baby Grange”. Chai 750ml, 14,5%, rượu đậm, nhiều tầng và hợp để cất giữ lẫn thưởng thức.",
 ["Penfolds là nhà vang lớn nhất nước Úc, thành lập từ năm 1844 ở Nam Úc. Bin 389 pha từ Cabernet Sauvignon và Shiraz, ủ thùng sồi Mỹ, cho vị đậm và cấu trúc chắc.", "Dòng này được nhiều người coi là chai vào cửa của bộ sưu tập Penfolds cao cấp."],
 ["Hương thơm: trái cây đen chín, gia vị, gỗ sồi.", "Vị: đầy đặn, tannin chắc, ngọt trái cây.", "Hậu vị: dài và ấm."],
 [red, "Vang có thể để thêm vài năm nên bạn có thể cất nơi mát và tối."],
 [["Vì sao gọi là Baby Grange?", "Vì phong cách pha Cabernet và Shiraz ủ sồi Mỹ giống dòng Grange nhưng giá mềm hơn."], ["Vang này có cất lâu được không?", "Được, nếu bảo quản nơi mát, tối và nằm ngang."]]),
"penfolds-grange": mk(
 "Penfolds Grange là chai vang đỏ biểu tượng của nước Úc, chủ yếu từ nho Shiraz, 750ml, 14,5%. Rượu đậm, sâu và có tiềm năng cất giữ rất lâu, là chai sưu tầm và quà biếu đẳng cấp.",
 ["Grange do Max Schubert của Penfolds khởi xướng từ năm 1951 và được xem là vang huyền thoại của Úc. Rượu chủ yếu từ Shiraz, ủ thùng sồi Mỹ.", "Vì số lượng hạn chế và giá trị sưu tầm cao, bạn nên liên hệ cửa hàng để kiểm tra hàng."],
 ["Hương thơm: trái cây đen, gia vị, gỗ sồi, sô-cô-la.", "Vị: rất đậm, dày, cấu trúc chắc.", "Hậu vị: rất dài."],
 ["Bạn nên mở trước khi uống ít nhất 30 đến 60 phút để rượu thở. Vang hợp với thịt bò hảo hạng, thịt cừu và phô mai già. Chai rất hợp để cất giữ hoặc biếu tặng."],
 [["Grange có cất lâu được không?", "Có, đây là dòng vang nổi tiếng với khả năng cất giữ nhiều năm."], ["Chai này còn hàng không?", "Vì số lượng hạn chế, bạn nên liên hệ cửa hàng để kiểm tra."]]),
"sibaris-cabernet-sauvignon": mk(
 "Viña Undurraga Sibaris Gran Reserva Cabernet Sauvignon là vang đỏ Chile từ thung lũng Maule (Cauquenes), ủ 12 tháng trong thùng sồi Pháp và Mỹ. Chai 750ml, 13,5%, vị đậm, trái cây đen và gỗ sồi.",
 ["Undurraga là một trong những nhà vang lâu đời của Chile. Dòng Sibaris Gran Reserva làm từ Cabernet Sauvignon, ủ 12 tháng trong thùng sồi Pháp và Mỹ.", "Chai mẫu mới nhãn đen tối giản; chai cũ nhãn trắng viền hoa văn."],
 ["Hương thơm: trái cây đen, vani, gỗ sồi.", "Vị: đậm, tannin mềm, ngọt trái cây.", "Hậu vị: dài vừa phải."], [red],
 [["Gran Reserva nghĩa là gì?", "Là cấp vang ủ lâu hơn và tuyển chọn hơn dòng thường, theo cách gọi của Chile."], ["Chai mẫu cũ và mới khác gì?", "Chỉ khác nhãn; rượu cùng dòng."]]),
"rawen-gran-reserva": mk(
 "Rawen Gran Reserva Cabernet Sauvignon là vang đỏ Chile từ thung lũng Colchagua, ủ 12 tháng trong gỗ sồi Pháp. Chai 750ml, 13,5%, dáng cao thanh lịch, nhãn đồng cổ điển.",
 ["Colchagua là thung lũng vang nổi tiếng của Chile, hợp với các giống nho đỏ đậm như Cabernet Sauvignon. Dòng Gran Reserva ủ 12 tháng trong sồi Pháp để thêm độ mượt.", "Chai có dáng cao và nhãn đồng cổ điển."],
 ["Hương thơm: trái cây đen, vani, gia vị.", "Vị: đậm, mềm, cân bằng.", "Hậu vị: dài vừa phải."], [red],
 [["Colchagua nổi tiếng về gì?", "Là thung lũng cho vang đỏ đậm và chất lượng ổn định của Chile."], ["Rượu có hợp làm quà không?", "Có, chai dáng cao và nhãn đẹp."]]),
"ravanal-grand-reserva": mk(
 "Viña Ravanal Gran Reserva Cabernet Sauvignon là vang đỏ từ thung lũng Colchagua, Chile, làm từ vườn nho Centennial cổ thụ hơn 100 năm tuổi. Chai 750ml, 13,5%, đậm đà và sâu.",
 ["Vườn nho Centennial có cây nho hơn 100 năm tuổi, cho sản lượng thấp nhưng nho đậm vị. Rượu ủ trong thùng sồi để thêm độ mượt.", "Phiên bản nhãn mới dập nổi huy chương vàng; mẫu cũ nhãn giấy viền vàng."],
 ["Hương thơm: trái cây đen chín, gia vị, gỗ sồi.", "Vị: đậm, tannin mềm, nhiều tầng.", "Hậu vị: dài."], [red],
 [["Vườn nho cổ thụ có gì đặc biệt?", "Cây nho già cho ít nho nhưng vị đậm và phức hợp hơn."], ["Mẫu nhãn cũ và mới khác gì?", "Chỉ khác nhãn; rượu cùng dòng."]]),
"caballo-dorcado": mk(
 "Caballo Dorado Premium Carménère – Syrah là vang đỏ Chile từ Colchagua, nồng độ 15% đậm đà (full-bodied), ủ thùng sồi Mỹ. Biểu tượng “Ngựa Vàng” dập nổi kim loại làm chai rất sang.",
 ["Carménère là giống nho biểu tượng của Chile, thường cho vị ngọt trái cây đen và gia vị nhẹ. Kết hợp cùng Syrah, rượu thêm độ đậm và hương tiêu.", "Nồng độ 15% làm rượu rất đầy đặn."],
 ["Hương thơm: trái cây đen, tiêu, gỗ sồi, vani.", "Vị: đậm, dày, ngọt ấm.", "Hậu vị: dài và ấm."], [red],
 [["Vang 15% có mạnh không?", "Rượu đậm và ấm hơn vang thường, nên bạn uống chậm và dùng kèm món ăn."], ["Chai có hộp không?", "Tùy đợt hàng, bạn liên hệ cửa hàng để xem mẫu đang có."]]),
"cachos-de-oro": mk(
 "Casa Donoso Palmira Super Premium Cachos de Oro là dòng Super Premium của Casa Donoso (Maule Valley, Chile), pha 50% Cabernet Sauvignon và 50% Carménère, ủ 18 tháng trong sồi. Chai 750ml, 13,5%.",
 ["Casa Donoso là nhà vang ở thung lũng Maule, Chile. Dòng Super Premium Cachos de Oro ủ lâu 18 tháng để rượu mượt và sâu.", "Bản nhãn mới có huy hiệu sừng bò ánh kim."],
 ["Hương thơm: trái cây đen, gia vị, vani, gỗ sồi.", "Vị: đậm, mượt, cân bằng.", "Hậu vị: dài."], [red],
 [["Super Premium nghĩa là gì?", "Là cấp cao của nhà vang, ủ lâu và tuyển chọn kỹ hơn dòng thường."], ["Rượu hợp dịp nào?", "Hợp tiệc, quà biếu và bữa ăn gia đình có thịt đỏ."]]),
"magia-negra": mk(
 "Casa Donoso Palmira Icono Magia Negra là dòng vang biểu tượng (Icono) đỉnh cao của Casa Donoso, pha Cabernet Sauvignon 40%, Carménère 30%, Malbec 20% và Cabernet Franc 10%, ủ 24 tháng trong sồi Pháp. Chai 750ml, 14%.",
 ["Icono là cấp cao nhất của nhà vang, tuyển chọn những thùng tốt nhất để pha trộn. Magia Negra nghĩa là “phép thuật đen”, gợi vẻ bí ẩn và đậm đà.", "Ủ 24 tháng trong sồi Pháp giúp rượu mượt và nhiều tầng."],
 ["Hương thơm: trái cây đen, gia vị, vani, gỗ sồi.", "Vị: rất đậm, mượt, cấu trúc chắc.", "Hậu vị: rất dài."], [red],
 [["Icono nghĩa là gì?", "Là dòng biểu tượng, cấp cao nhất của nhà vang."], ["Chai này hợp làm quà không?", "Có, vì là dòng cao cấp nhất của nhà và có thiết kế đẹp."]]),
"grand-sud-syrah": mk(
 "Grand Sud Syrah là vang đỏ Pays d'Oc IGP miền Nam nước Pháp, chai 750ml, 13%. Rượu có hương quả mọng đen và gia vị, nhãn đen dập chỉ số vintage vàng.",
 ["Pays d'Oc là vùng vang rộng ở miền Nam nước Pháp, nổi tiếng với các dòng vang theo giống nho dễ nhận biết như Syrah. Thương hiệu Grand Sud còn có chai vuông 1 lít độc đáo.", "Syrah cho rượu màu đậm, thơm quả đen và tiêu."],
 ["Hương thơm: mâm xôi đen, tiêu, gia vị.", "Vị: đậm vừa, mềm, ngọt trái cây.", "Hậu vị: vừa phải."], [red],
 [["IGP là gì?", "Là nhãn chỉ dẫn địa lý của Pháp cho vang theo vùng."], ["Vang hợp món gì?", "Hợp thịt nướng, thịt hầm và phô mai."]]),
"grand-sud-cabernet": mk(
 "Grand Sud Cabernet Sauvignon là vang đỏ Pays d'Oc IGP làm 100% Cabernet Sauvignon, đậm đà với hương lý chua đen và tiêu chuông. Chai 750ml, 13%, vai ngang đặc trưng.",
 ["Pays d'Oc là vùng vang rộng ở miền Nam nước Pháp. Cabernet Sauvignon là giống nho đỏ phổ biến, cho rượu chắc và đậm.", "Chai vai ngang là nét nhận diện của Grand Sud."],
 ["Hương thơm: lý chua đen, tiêu chuông, gỗ.", "Vị: đậm, tannin chắc.", "Hậu vị: vừa phải đến dài."], [red],
 [["Cabernet Sauvignon có chát không?", "Tannin khá rõ nên rượu hợp uống cùng món thịt."], ["Rượu hợp người mới không?", "Bạn có thể thử Merlot hoặc Grenache nếu thích vị mềm hơn."]]),
"grand-sud-merlot": mk(
 "Grand Sud Merlot là vang đỏ Pays d'Oc IGP làm từ nho Merlot, êm dịu và mượt mà, vị mận chín và dâu đen. Chai 750ml, 13%, nhãn viền đỏ thẫm tinh tế.",
 ["Pays d'Oc là vùng vang rộng ở miền Nam nước Pháp. Merlot là giống nho cho rượu mềm, tròn và dễ uống.", "Rượu phù hợp người mới làm quen với vang đỏ."],
 ["Hương thơm: mận chín, dâu đen.", "Vị: êm, mượt, tannin mềm.", "Hậu vị: vừa phải, dễ chịu."], [red],
 [["Merlot có dễ uống không?", "Có, Merlot thường mềm và ít chát."], ["Rượu hợp món gì?", "Hợp thịt gà, thịt heo nướng và mì Ý."]]),
"grand-sud-grenache": mk(
 "Grand Sud Grenache là vang đỏ Pays d'Oc IGP làm từ nho Grenache, thơm quả mọng đỏ tươi tắn, tannin mềm mịn. Chai 750ml, 12,5%.",
 ["Pays d'Oc là vùng vang rộng ở miền Nam nước Pháp. Grenache là giống nho chịu nắng tốt, cho rượu mềm, thơm quả đỏ.", "Nồng độ nhẹ hơn các loại vang đỏ đậm."],
 ["Hương thơm: dâu, anh đào, quả mọng đỏ.", "Vị: tươi, mềm, tannin nhẹ.", "Hậu vị: vừa phải."], [red, "Vang cũng có thể uống mát nhẹ khoảng 14 đến 16 độ C."],
 [["Grenache khác Cabernet thế nào?", "Grenache mềm và thơm quả đỏ; Cabernet đậm và chắc hơn."], ["Rượu hợp người mới không?", "Hợp, vì vị mềm và dễ uống."]]),
"grand-sud-chardonnay": mk(
 "Grand Sud Chardonnay là vang trắng Pays d'Oc IGP làm từ nho Chardonnay, ngậy hương vani, bơ hạt và quả lê chín. Chai 750ml, 12,5%, thân chai thủy tinh trong suốt sang trọng.",
 ["Pays d'Oc là vùng vang rộng ở miền Nam nước Pháp. Chardonnay là giống nho trắng cho rượu đầy đặn, có thể có hương bơ và vani khi ủ thùng.", "Chai trong suốt cho thấy màu vàng rơm của rượu."],
 ["Hương thơm: lê chín, vani, bơ hạt.", "Vị: tròn, béo nhẹ, cân bằng.", "Hậu vị: vừa phải."], [white],
 [["Chardonnay có ngọt không?", "Không, đây là vang trắng khô, thơm trái cây và bơ."], ["Rượu hợp món gì?", "Hợp gà, hải sản sốt kem và phô mai mềm."]]),
"grand-sud-sauvignon-blanc": mk(
 "Grand Sud Sauvignon Blanc là vang trắng Pays d'Oc IGP, nồng độ thanh nhẹ 11,5%, hương bưởi, đào tươi mát và khoáng đạt. Chai 750ml.",
 ["Pays d'Oc là vùng vang rộng ở miền Nam nước Pháp. Sauvignon Blanc là giống nho trắng cho rượu tươi, thơm cam quýt và thảo mộc.", "Nồng độ thấp nên rất dễ uống."],
 ["Hương thơm: bưởi, đào, thảo mộc.", "Vị: tươi, chua nhẹ, thanh.", "Hậu vị: sạch."], [white],
 [["Sauvignon Blanc có chua không?", "Có chút chua tươi, làm rượu sảng khoái."], ["Rượu hợp món gì?", "Hợp gỏi, hải sản và salad."]]),
"chateau-pey-la-tour-dourthe": mk(
 "Château Pey La Tour – Vignobles Dourthe là vang đỏ AOC Bordeaux của nhà Dourthe (thành lập năm 1840), pha 77% Merlot, 11% Cabernet Sauvignon, 7% Cabernet Franc và 2% Petit Verdot. Chai 750ml, 13,5%.",
 ["Dourthe là nhà vang lâu đời của Bordeaux. Pey La Tour là dòng chủ lực với cách pha thiên về Merlot nên rượu mềm và tròn.", "Nhãn mới tông vàng kem thanh lịch; có bản Réserve du Château cao cấp hơn."],
 ["Hương thơm: trái cây đỏ và đen, gỗ sồi.", "Vị: tròn, mềm, cân bằng.", "Hậu vị: vừa phải."], [red],
 [["AOC Bordeaux là gì?", "Là vang mang nhãn kiểm soát xuất xứ của vùng Bordeaux, Pháp."], ["Rượu hợp món gì?", "Hợp thịt bò, thịt nướng và phô mai."]]),
"beau-jardin": mk(
 "Géricot Beau Jardin Bordeaux AOC là vang đỏ từ Maison Géricot (thành lập năm 1823), theo triết lý vườn nho gia đình với sản lượng chọn lọc. Chai 750ml, 13,5%, thiên về Cabernet Franc và Cabernet Sauvignon.",
 ["Maison Géricot là nhà vang lâu đời của Bordeaux. Beau Jardin nghĩa là “khu vườn đẹp”, ám chỉ cách chăm sóc vườn nho tỉ mỉ.", "Theo nhà sản xuất, sản lượng chọn lọc khoảng 30.000 chai."],
 ["Hương thơm: trái cây đỏ, gia vị, gỗ.", "Vị: cân bằng, tannin mềm.", "Hậu vị: vừa phải."], [red],
 [["Beau Jardin nghĩa là gì?", "Nghĩa là “khu vườn đẹp” trong tiếng Pháp."], ["Rượu khác vang Merlot thế nào?", "Rượu thiên về Cabernet nên chắc và thơm gia vị hơn."]]),
"chateau-les-martineaux": mk(
 "Château Les Martineaux Bordeaux là vang đỏ AOC Bordeaux của nhà Louis Eschenauer (thương hiệu từ năm 1821). Chai 750ml, 13,5%, nhãn chữ thư pháp cổ điển, hương mâm xôi, anh đào và gỗ sồi.",
 ["Louis Eschenauer là thương hiệu vang lâu đời của Bordeaux. Les Martineaux là dòng Bordeaux dễ uống với hương trái cây đỏ rõ.", "Nhãn chữ thư pháp cổ điển làm chai rất đẹp."],
 ["Hương thơm: mâm xôi, anh đào, gỗ sồi.", "Vị: mềm, tròn, cân bằng.", "Hậu vị: vừa phải."], [red],
 [["Rượu hợp dịp nào?", "Hợp bữa ăn gia đình và tiệc bạn bè."], ["Rượu có cần để thở không?", "Bạn nên để 15 đến 20 phút để hương mở ra."]]),
"chateau-grand-madison": mk(
 "Château Grand Madison Bordeaux là vang đỏ AOC Bordeaux pha Cabernet Sauvignon, Merlot và Cabernet Franc. Chai 750ml, 13%, thuộc phân khúc dễ tiếp cận, nhãn in lâu đài cổ Bordeaux.",
 ["Bordeaux là vùng vang nổi tiếng của Pháp. Dòng Grand Madison hướng tới người muốn thử Bordeaux với giá dễ tiếp cận.", "Cách pha ba giống nho cho rượu cân bằng giữa trái cây và tannin."],
 ["Hương thơm: trái cây đỏ, gỗ nhẹ.", "Vị: mềm, cân bằng.", "Hậu vị: vừa phải."], [red],
 [["Rượu hợp người mới không?", "Hợp, vị mềm và cân bằng."], ["Rượu hợp món gì?", "Hợp thịt nướng, thịt gà và phô mai."]]),
"scarlett-dark": mk(
 "Lamothe Parrot Scarlet Dark là vang Pháp phong cách bán ngọt (semi-sweet), ngọt dịu, chai 750ml, 11,5%. Vỏ chai tối màu huyền bí với nhãn đỏ sẫm ánh kim.",
 ["Vang bán ngọt có chút đường còn lại, vị ngọt dịu và ít chát nên hợp người mới uống và phái nữ.", "Chai tối màu với nhãn ánh kim tạo vẻ sang trọng."],
 ["Hương thơm: trái cây đỏ chín.", "Vị: ngọt dịu, mềm.", "Hậu vị: ngọt nhẹ."], ["Bạn nên ướp mát khoảng 10 đến 12 độ C. Vang hợp với tráng miệng, phô mai mềm và món nhẹ."],
 [["Vang bán ngọt có chát không?", "Rất ít chát, vị ngọt dịu và dễ uống."], ["Rượu hợp làm quà không?", "Hợp, chai đẹp và vị dễ uống."]]),
"dauzac-haut-medoc": mk(
 "Comte de Dauzac Haut-Médoc là vang đỏ của Château Dauzac (Margaux Grand Cru Classé 1855), vinh danh bá tước Jean-Baptiste Lynch. Chai 750ml, 13%; có hai nhãn phân vùng Haut-Médoc và Margaux AOC.",
 ["Château Dauzac là một trong những lâu đài được xếp hạng năm 1855 của Bordeaux, tại vùng Margaux. Dòng Comte de Dauzac là bản dễ tiếp cận của nhà.", "Vang vùng Médoc thường dựa trên Cabernet Sauvignon nên rượu chắc và thanh lịch."],
 ["Hương thơm: trái cây đen, gỗ sồi, gia vị.", "Vị: chắc, thanh lịch, tannin mượt.", "Hậu vị: dài vừa phải."], [red],
 [["Grand Cru Classé 1855 là gì?", "Là bảng xếp hạng các lâu đài nổi tiếng của Bordeaux năm 1855."], ["Rượu khác Haut-Médoc và Margaux ở đâu?", "Chỉ khác phân vùng ghi trên nhãn."]]),
"vignobles-vellas": mk(
 "Vignobles Vellas là vang của nhà vang gia đình bốn thế hệ (từ năm 1929) ở vùng Languedoc, Pháp. Chai 750ml, 14%, thiết kế vỏ chai Signature nghệ thuật độc bản, cá tính.",
 ["Languedoc là vùng vang rộng ở miền Nam nước Pháp, nổi tiếng với rượu đậm và dễ uống. Nhà Vellas giữ truyền thống gia đình qua bốn thế hệ.", "Chai có thiết kế riêng, rất bắt mắt trên kệ."],
 ["Hương thơm: trái cây chín, gia vị.", "Vị: đậm vừa đến đậm, mềm.", "Hậu vị: vừa phải."], [red],
 [["Languedoc ở đâu?", "Là vùng vang lớn ở miền Nam nước Pháp."], ["Chai có hợp làm quà không?", "Có, thiết kế chai độc đáo."]]),
};
