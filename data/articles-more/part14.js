// Vang đỏ Ý
const mk = (lead, about, taste, serve, faq) => ({
 lead,
 sections: [
  { h: "Nguồn gốc và phong cách", p: about },
  { h: "Hương vị", p: ["Vị thường được mô tả:"], ul: taste },
  { h: "Thưởng thức và kết hợp món", p: serve },
 ],
 faq
});
const red = "Bạn nên mở nắp trước khi uống khoảng 15 đến 20 phút, uống ở 16 đến 18 độ C. Vang hợp với thịt nướng, mì Ý sốt đậm, pizza và phô mai cứng.";
const big = "Vì rượu đậm và nồng độ cao, bạn nên để thở 30 phút, rót ít một lần và dùng kèm món ăn. Vang hợp với thịt đỏ nướng, thịt cừu và phô mai già.";
module.exports = {
"cubardi-limited-edition": mk(
 "Schola Sarmenti Cubardi Limited Edition là phiên bản đặc biệt giới hạn của Cubardi, đóng trong hộp gỗ cao cấp, ủ sâu hơn nên hương vị đậm đà và phức hợp. Chai 750ml, 15%.",
 ["Schola Sarmenti là nhà vang của vùng Salento, miền nam nước Ý, làm từ nho Primitivo và Negroamaro cổ thụ. Bản Limited Edition ủ lâu hơn bản thường và đi kèm hộp gỗ.", "Vì là bản giới hạn, bạn nên liên hệ cửa hàng để kiểm tra hàng."],
 ["Hương thơm: trái cây đen chín, gia vị, vani.", "Vị: đậm, dày, ngọt ấm.", "Hậu vị: dài."], [big],
 [["Limited Edition khác Cubardi thường thế nào?", "Ủ sâu hơn, đậm và phức hợp hơn, đi kèm hộp gỗ."], ["Rượu hợp quà biếu không?", "Hợp, nhờ hộp gỗ cao cấp."]]),
"primitivo-di-manduria": mk(
 "Primitivo di Manduria là vang đỏ DOP từ vùng Manduria nổi tiếng nhất của giống nho Primitivo ở miền nam nước Ý. Chai 750ml, 14,5%, cốt rượu đậm đà, tannin ngọt mượt như nhung.",
 ["Manduria là vùng trồng Primitivo nổi tiếng của Puglia. Nho chín kỹ dưới nắng ấm cho rượu đậm, ngọt trái cây và nồng độ khá cao.", "Nhãn DOP bảo chứng nguồn gốc của vùng."],
 ["Hương thơm: mận, anh đào đen, gia vị.", "Vị: đậm, mượt, tannin mềm.", "Hậu vị: dài và ấm."], [red],
 [["DOP nghĩa là gì?", "Là nhãn bảo hộ xuất xứ của Ý cho vang theo vùng."], ["Primitivo có ngọt không?", "Vị ngọt trái cây nhưng rượu vẫn là vang khô."]]),
"vecchie-vigne-80": mk(
 "Cignomoro 80 Vecchie Vigne Primitivo di Manduria DOP là vang đỏ từ gốc nho cổ 80 năm tuổi tại Manduria, năng suất rất thấp chỉ khoảng 800g mỗi gốc, ủ 12 tháng trong barrique Pháp. Chai 750ml, 14,5%.",
 ["Vecchie Vigne nghĩa là “vườn nho già”. Cây nho già cho ít nho nhưng đậm vị và phức hợp hơn.", "Theo nhà sản xuất, rượu từng đạt huy chương vàng tại Concours Mondial de Bruxelles và Mundus Vini."],
 ["Hương thơm: trái cây đen chín, gia vị, vani.", "Vị: đậm, dày, mượt.", "Hậu vị: rất dài."], [big],
 [["Gốc nho 80 năm có ý nghĩa gì?", "Nho từ cây già cho vị đậm và phức hợp hơn nhưng sản lượng thấp."], ["Barrique là gì?", "Là thùng gỗ sồi dung tích nhỏ thường dùng ủ vang cao cấp."]]),
"pazzia-primitivo": mk(
 "Pazzia Primitivo Puglia IGT là vang đỏ đậm của Puglia, hương mận đen, mứt dâu rừng, cam thảo và tiêu thơm. Chai 750ml, 13,5%, thiết kế chai đen tuyền bí ẩn.",
 ["Puglia là vùng vang nổi tiếng ở gót giày nước Ý. Primitivo cho rượu đậm, ngọt trái cây và hương gia vị.", "Pazzia nghĩa là “điên rồ”, gợi cá tính của chai."],
 ["Hương thơm: mận đen, mứt dâu rừng, cam thảo, tiêu.", "Vị: đậm, mềm, ngọt trái cây.", "Hậu vị: vừa phải đến dài."], [red],
 [["Primitivo là gì?", "Là giống nho đỏ của miền nam nước Ý, cho rượu đậm và ngọt trái cây."], ["Rượu có hợp làm quà không?", "Có, chai đen nổi bật."]]),
"conte-igp-2020": mk(
 "Tenute Girolamo Conte Giangirolamo Puglia IGP niên vụ 2020 là vang đỏ từ thung lũng Itria (Puglia), pha 50% Primitivo và 50% Negroamaro, ủ 18 tháng barrique Pháp rồi 6 tháng trong chai. Chai 750ml, 14,5%.",
 ["Thung lũng Itria của Puglia nổi tiếng với nhiều vườn nho đẹp. Sự kết hợp Primitivo và Negroamaro cho rượu vừa đậm vừa có chiều sâu.", "Nhà sản xuất đánh giá niên vụ 2020 xuất sắc."],
 ["Hương thơm: mận, anh đào đen, gia vị, vani.", "Vị: đậm, mượt, tannin mềm.", "Hậu vị: dài."], [red],
 [["IGP là gì?", "Là nhãn chỉ dẫn địa lý của Ý cho vang theo vùng."], ["Vang ủ 18 tháng có lợi gì?", "Ủ lâu giúp rượu mượt và thêm hương gỗ, vani."]]),
"conte-gold-2018": mk(
 "Conte Giangirolamo Gold Edition Puglia IGP niên vụ 2018 là phiên bản vàng giới hạn, lên men nguyên thể trong thùng gỗ sồi 24 tháng và đóng hộp gỗ sang trọng. Chai 750ml, 14,5%.",
 ["Gold Edition là bản cao cấp nhất trong dòng Conte Giangirolamo của nhà Tenute Girolamo. Ủ lâu 24 tháng giúp rượu mượt và nhiều tầng.", "Vì là bản giới hạn, bạn nên liên hệ cửa hàng để kiểm tra hàng."],
 ["Hương thơm: trái cây đen, vani, gia vị.", "Vị: đậm, dày, mượt.", "Hậu vị: dài."], [big],
 [["Gold Edition có hộp không?", "Có, chai đi kèm hộp gỗ."], ["Rượu hợp dịp nào?", "Hợp quà biếu và dịp trọng đại."]]),
"argese-primitivo-2022": mk(
 "Tenute Girolamo Argese Primitivo IGP Puglia là vang sấy (Appassimento) đẳng cấp với nồng độ 18% tự nhiên. Nho thu hoạch muộn, sấy khô 4 tuần, ủ 12 tháng trong sồi Pháp. Chai 750ml.",
 ["Appassimento là kỹ thuật sấy nho cho bớt nước trước khi ép, làm rượu đậm, ngọt trái cây và nồng độ cao. Argese là bản đậm nhất trong dòng.", "Rượu rất đầy đặn, gần như vang tráng miệng khô."],
 ["Hương thơm: mận khô, nho khô, sô-cô-la, gia vị.", "Vị: rất đậm, dày, ngọt ấm.", "Hậu vị: rất dài."], [big],
 [["Appassimento là gì?", "Là kỹ thuật sấy nho trước khi làm vang để rượu đậm và ngọt hơn."], ["Rượu 18% có mạnh không?", "Có, bạn nên rót ít và uống chậm."]]),
"terre-di-mario": mk(
 "Progetti Agricoli Terre di Mario Vino Rosso là vang đỏ vùng Abruzzo, Ý, pha các giống nho bản địa, màu đỏ ruby đậm, vị anh đào đen mượt mà. Chai 750ml, 13%.",
 ["Abruzzo là vùng ven biển Adriatic của Ý, nổi tiếng với vang đỏ dễ uống. Terre di Mario pha các giống bản địa cho rượu cân bằng.", "Rượu hợp bữa ăn hằng ngày."],
 ["Hương thơm: anh đào đen, gia vị nhẹ.", "Vị: mượt, cân bằng, dễ uống.", "Hậu vị: vừa phải."], [red],
 [["Rượu có dễ uống không?", "Có, vị mượt và cấu trúc cân bằng."], ["Rượu hợp món gì?", "Hợp mì Ý, thịt nướng và pizza."]]),
"campo-appio": mk(
 "Cantine San Pancrazio Campo Appio Negroamaro là vang đỏ Salento IGT từ gốc nho cổ 30 đến 50 năm tuổi. Chai 750ml, 14,5%, theo nhà sản xuất đạt huy chương vàng Mundus Vini và Selezione del Sindaco.",
 ["Negroamaro là giống nho bản địa nổi tiếng của Salento, miền nam nước Ý. Gốc nho cổ cho rượu đậm và nhiều hương.", "Cantine San Pancrazio là nhà vang của vùng."],
 ["Hương thơm: mận, anh đào đen, gia vị.", "Vị: đậm, mềm, tannin tròn.", "Hậu vị: dài vừa phải."], [red],
 [["Negroamaro nghĩa là gì?", "Nghĩa là “đen và đắng”, ám chỉ màu đậm của nho."], ["Rượu hợp món gì?", "Hợp thịt nướng, thịt cừu và phô mai."]]),
"collefrisio-b-b": mk(
 "Collefrisio B&B Vino Rosso (Boy & Buffalo) lấy tranh truyền thống mục đồng thổi sáo chăn trâu làm nhãn, tri ân thiên thời địa lợi nhân hòa. Chai 750ml, 14%, pha 60% Montepulciano, 20% Sangiovese và 20% Merlot.",
 ["Collefrisio là nhà vang của vùng Abruzzo, Ý, chú trọng phương pháp làm vang tự nhiên. Nhãn B&B là hình ảnh mục đồng và trâu, gợi hình ảnh làng quê thanh bình.", "Cách pha ba giống nho cho rượu mềm và cân bằng."],
 ["Hương thơm: anh đào, mận, gia vị.", "Vị: mềm, cân bằng, tannin tròn.", "Hậu vị: vừa phải."], [red],
 [["B&B nghĩa là gì?", "Là Boy & Buffalo, tên gọi hình mục đồng chăn trâu trên nhãn."], ["Rượu hợp người Việt không?", "Hợp, nhờ vị mềm và dễ kết hợp món Việt."]]),
"monde-dei-cocci": mk(
 "Tenute Girolamo Monte dei Cocci Primitivo Appassimento IGP là vang 100% Primitivo làm theo phương pháp nho sấy Appassimento 4 tuần, ủ 6 tháng sồi Pháp. Chai 750ml, 16%, phiên bản giới hạn vintage 2022.",
 ["Appassimento là kỹ thuật sấy nho trước khi làm vang để rượu đậm hơn. Monte dei Cocci có hương mứt mận, vỏ cam kẹo, quế và hoa violet.", "Vì là bản giới hạn, bạn nên liên hệ cửa hàng để kiểm tra hàng."],
 ["Hương thơm: mứt mận, vỏ cam kẹo, quế, hoa violet.", "Vị: rất đậm, ngọt ấm, mượt.", "Hậu vị: dài."], [big],
 [["Appassimento là gì?", "Là kỹ thuật sấy nho trước khi làm vang để rượu đậm và ngọt trái cây hơn."], ["Rượu 16% có mạnh không?", "Có, bạn nên rót ít và uống chậm."]]),
"tini": mk(
 "Caviro Tini Vino Rosso d'Italia là vang đỏ bán chạy của tập đoàn Caviro (Ý), làm 100% nho Sangiovese và lên men malolactic để rượu tròn mượt. Chai 750ml, 14,5%, hương lý chua đen.",
 ["Caviro là tập đoàn vang lớn của Ý. Sangiovese là giống nho chủ lực của nước Ý, cho rượu có độ tươi và hương trái cây đỏ.", "Lên men malolactic giúp làm dịu vị chua và tạo độ mượt."],
 ["Hương thơm: lý chua đen, anh đào.", "Vị: tròn, mượt, ngọt trái cây.", "Hậu vị: vừa phải."], [red],
 [["Sangiovese là gì?", "Là giống nho đỏ phổ biến nhất của Ý."], ["Rượu hợp người mới không?", "Hợp, vì vị tròn và dễ uống."]]),
"caravaggio": mk(
 "Cantina Caravaggio Rosso Vino d'Italia là vang Ý tôn vinh danh họa Caravaggio, phong cách nhẹ nhàng 12%, tươi tắn, thơm hương dâu đỏ thanh lịch. Chai 750ml.",
 ["Caravaggio là họa sĩ bậc thầy của nước Ý thế kỷ 17, nhãn chai lấy cảm hứng từ nghệ thuật của ông.", "Rượu nhẹ, phù hợp người mới làm quen với vang đỏ."],
 ["Hương thơm: dâu đỏ, trái cây tươi.", "Vị: tươi, nhẹ, mềm.", "Hậu vị: sạch."], [red, "Vang cũng có thể uống mát nhẹ."],
 [["Rượu có dễ uống không?", "Có, vị nhẹ và tươi."], ["Rượu hợp món gì?", "Hợp mì Ý, pizza và món nhẹ."]]),
"pazzia-igp": mk(
 "Pazzia Puglia IGP là vang đỏ Puglia, hương hoa quả đen chín mọng, hạt tiêu cay và tannin mượt mà. Chai 750ml, 13,5%.",
 ["Puglia là vùng vang nổi tiếng ở miền nam nước Ý, cho rượu đậm và ngọt trái cây. Pazzia nghĩa là “điên rồ”, gợi cá tính của chai.", "Đây là bản dễ uống trong dòng Pazzia."],
 ["Hương thơm: trái cây đen chín, tiêu cay.", "Vị: mượt, đậm vừa.", "Hậu vị: vừa phải."], [red],
 [["Pazzia IGP khác Pazzia Primitivo thế nào?", "Primitivo làm từ nho Primitivo thuần; bản IGP là blend dễ uống."], ["Rượu hợp món gì?", "Hợp thịt nướng và mì Ý."]]),
"cantina-vierre": mk(
 "Caviro Cantina Vierre Vino Rosso d'Italia là vang đỏ đậm đà từ các giống nho đỏ Puglia, hương mứt mận chín, quế, hồi và đinh hương. Chai 750ml, 14,5%.",
 ["Caviro là tập đoàn vang lớn của Ý. Dòng Vierre pha các giống nho đỏ miền nam nước Ý, cho rượu đậm và ngọt trái cây.", "Hương gia vị ấm làm rượu rất hợp mùa lạnh."],
 ["Hương thơm: mứt mận chín, quế, hồi, đinh hương.", "Vị: đậm, mượt, ngọt ấm.", "Hậu vị: dài vừa phải."], [red],
 [["Rượu có đậm không?", "Có, rượu đậm và ngọt trái cây."], ["Rượu hợp món gì?", "Hợp thịt nướng, món hầm và phô mai."]]),
"tini-vino-rosso": mk(
 "Caviro Tini Vino Rosso d'Italia (Bản tuyển chọn) là phiên bản tuyển chọn đặc biệt của dòng Tini, nồng độ 14,5% đậm đà, tannin mịn và hậu vị kéo dài. Chai 750ml.",
 ["Caviro là tập đoàn vang lớn của Ý. Bản tuyển chọn của Tini được chọn lọc kỹ hơn để rượu mượt, đậm và hậu vị dài hơn.", "Rượu phù hợp bữa ăn gia đình và tiệc."],
 ["Hương thơm: trái cây đen, gia vị nhẹ.", "Vị: đậm, mịn, tròn.", "Hậu vị: dài."], [red],
 [["Bản tuyển chọn khác bản thường ở điểm nào?", "Được chọn lọc kỹ hơn, tannin mịn và hậu vị dài hơn."], ["Rượu hợp món gì?", "Hợp thịt nướng và mì Ý."]]),
"talo-negroamaro": mk(
 "Cantine San Marzano Talò Negroamaro Salento IGP là dòng Talò nổi danh của San Marzano, làm 100% Negroamaro. Chai 750ml, 13,5%, vai tròn dày dặn, nhãn hình bàn tay biểu tượng nghệ nhân làm nho.",
 ["San Marzano là nhà vang lớn của Puglia. Talò là dòng giới thiệu Negroamaro ở phong cách mềm và dễ uống.", "Hình bàn tay trên nhãn tượng trưng cho người làm vang."],
 ["Hương thơm: mận, anh đào đen, gia vị.", "Vị: mềm, tròn, ngọt trái cây.", "Hậu vị: vừa phải."], [red],
 [["Talò khác F Negroamaro thế nào?", "Talò là dòng dễ tiếp cận, F Negroamaro là dòng cao hơn."], ["Rượu hợp món gì?", "Hợp thịt nướng, mì Ý và phô mai."]]),
};
