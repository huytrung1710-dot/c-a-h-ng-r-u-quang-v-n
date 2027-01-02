// Rượu mơ Nhật và sake
const drink = "Bạn nên uống lạnh, thêm đá hoặc pha soda, nước chanh; rượu cũng hợp dùng sau bữa ăn nhẹ hoặc làm món tráng miệng.";
const mk = (lead, about, taste, extra, faq) => ({
 lead,
 sections: [
  { h: "Về sản phẩm", p: about },
  { h: "Hương vị", p: ["Vị thường được mô tả:"], ul: taste },
  { h: "Cách thưởng thức", p: extra || [drink] },
 ],
 faq
});
const umeshuNote = "Umeshu là rượu truyền thống của Nhật, ngâm từ quả mơ (ume) với đường, vị ngọt chua cân bằng và dễ uống, nhất là với chị em và người mới làm quen với rượu.";
module.exports = {
"the-choya-single-year": mk(
 "The Choya Single Year là dòng rượu mơ bán chạy nhất của Choya, dễ uống, hợp uống lạnh hoặc với đá. Chai 700ml, 15%.",
 [umeshuNote, "Choya là thương hiệu umeshu nổi tiếng của Nhật, và dòng Single Year dùng mơ ủ trong khoảng một năm, cho vị tươi và cân bằng."],
 ["Hương thơm: mơ chín, ngọt thanh.", "Vị: ngọt chua cân bằng, mượt.", "Hậu vị: sạch và nhẹ."], null,
 [["Single Year nghĩa là gì?", "Nghĩa là mơ được ủ khoảng một năm, khác với các dòng Extra Years ủ lâu hơn."], ["Rượu uống lạnh được không?", "Được, uống lạnh hoặc với đá là cách phổ biến nhất."]]),
"the-choya-extra-years": mk(
 "The Choya Extra Years là rượu mơ ủ lâu năm, hậu vị dày và ngọt thanh, thích hợp làm quà. Chai 700ml, 17%.",
 [umeshuNote, "Dòng Extra Years dùng mơ ủ lâu hơn (nhiều năm) nên vị đậm, dày và sâu hơn Single Year."],
 ["Hương thơm: mơ chín đậm, mật ong.", "Vị: ngọt dày, mượt, ít chua.", "Hậu vị: dày, ngọt thanh và kéo dài hơn."], null,
 [["Extra Years khác Single Year thế nào?", "Extra Years ủ lâu hơn nên vị đậm, dày và ngọt sâu hơn."], ["Rượu có hợp làm quà không?", "Hợp, vì vị đậm đà và chai đẹp."]]),
"the-choya-extra-shiso": mk(
 "The Choya Extra Shiso kết hợp mơ Nhật và tía tô (shiso), màu đẹp, hợp pha soda hoặc uống lạnh. Chai 700ml.",
 [umeshuNote, "Tía tô là loại rau thơm quen thuộc của Nhật, cho rượu màu hồng tím nhẹ và hương thảo mộc tươi."],
 ["Hương thơm: mơ chín và tía tô thơm nhẹ.", "Vị: ngọt chua, thảo mộc thanh.", "Hậu vị: tươi và sạch."], null,
 [["Shiso là gì?", "Là tía tô kiểu Nhật, thơm nhẹ và thường dùng trong ẩm thực Nhật."], ["Rượu hợp pha thế nào?", "Hợp pha soda, thêm đá và một lát chanh."]]),
"the-choya-golden-ume-fruit-180ml": mk(
 "The Choya Golden Ume Fruit 180ml là rượu mơ chai nhỏ có quả mơ ngâm bên trong, đạt huy chương vàng tại San Francisco World Spirits Competition 2021. Nồng độ 15%.",
 [umeshuNote, "Bản 180ml gọn, hợp để thử hoặc làm quà nhỏ. Theo nhà sản xuất, dòng Golden Ume Fruit đạt huy chương vàng tại San Francisco World Spirits Competition 2021."],
 ["Hương thơm: mơ chín, ngọt thanh.", "Vị: ngọt chua, mượt.", "Hậu vị: sạch và nhẹ."], null,
 [["Quả mơ trong chai ăn được không?", "Được, quả mơ ngâm trong rượu ăn kèm rất hợp."], ["Chai nhỏ có hợp làm quà không?", "Hợp, chai gọn và đẹp."]]),
"the-choya-golden-ume-fruit-750ml": mk(
 "The Choya Golden Ume Fruit 750ml là rượu mơ có quả mơ ngâm trong chai, ăn kèm rượu rất hợp. Nồng độ 15%.",
 [umeshuNote, "Bản 750ml có nhiều quả mơ ngâm trong chai, vừa uống rượu vừa ăn quả, thích hợp chia sẻ trong gia đình."],
 ["Hương thơm: mơ chín, ngọt thanh.", "Vị: ngọt chua, mượt.", "Hậu vị: sạch và nhẹ."], null,
 [["Quả mơ có ăn được không?", "Được, quả mơ ngâm rượu ăn kèm rất hợp."], ["Khác bản 180ml thế nào?", "Rượu giống nhau, chỉ khác dung tích."]]),
"the-choya-gold-edition": mk(
 "The Choya Gold Edition là rượu mơ cao cấp với vảy vàng lấp lánh trong chai, thích hợp dịp lễ và quà tặng. Chai 500ml, 19%.",
 [umeshuNote, "Bản Gold Edition thêm vảy vàng ăn được, làm chai nổi bật, phù hợp quà Tết và dịp chúc mừng."],
 ["Hương thơm: mơ chín đậm, mật ong.", "Vị: ngọt dày, mượt.", "Hậu vị: ngọt thanh, ấm."], null,
 [["Vảy vàng có ăn được không?", "Đó là vảy vàng ăn được, dùng để trang trí."], ["Rượu hợp dịp nào?", "Hợp Tết, sinh nhật và các dịp chúc mừng."]]),
"choya-jyuku-rich-umeshu": mk(
 "Choya Jyuku Rich Umeshu có vị mơ chín đậm, ngọt dày, dùng với đá hoặc pha soda. Chai 720ml, 10%.",
 [umeshuNote, "Dòng Jyuku (chín) dùng mơ chín kỹ, cho vị ngọt đậm và hương mơ rõ."],
 ["Hương thơm: mơ chín đậm.", "Vị: ngọt dày, mượt, ít chua.", "Hậu vị: ngọt êm."], null,
 [["Nồng độ bao nhiêu?", "Khoảng 10%, nhẹ hơn rượu mạnh nên dễ uống."], ["Rượu uống với gì?", "Hợp uống với đá hoặc pha soda."]]),
"choya-sarari": mk(
 "Choya Sarari là rượu mơ vị nhẹ, thanh, chai hồng pastel dễ thương, hợp chị em và người mới uống rượu. Chai 720ml.",
 [umeshuNote, "Sarari trong tiếng Nhật gợi cảm giác nhẹ và sạch, đúng với phong cách của dòng rượu này."],
 ["Hương thơm: mơ tươi, nhẹ.", "Vị: thanh, ngọt dịu.", "Hậu vị: sạch."], null,
 [["Sarari có ngọt quá không?", "Vị khá nhẹ và thanh nên dễ uống."], ["Rượu hợp làm quà không?", "Hợp, chai hồng pastel đẹp mắt."]]),
"choya-natural-honey": mk(
 "Choya Natural Honey kết hợp mơ Nhật với mật ong, vị ngọt mềm dễ uống. Chai 325ml gọn, hợp làm quà nhỏ.",
 [umeshuNote, "Mật ong làm vị rượu tròn và mượt hơn, ít chua hơn umeshu thường."],
 ["Hương thơm: mơ chín và mật ong.", "Vị: ngọt mềm, mượt.", "Hậu vị: ngọt dịu và ấm."], null,
 [["Rượu có vị mật ong rõ không?", "Có, mật ong làm vị ngọt dịu và tròn hơn."], ["Uống với gì?", "Hợp uống lạnh, với đá hoặc pha soda."]]),
"choya-yowanai-0": mk(
 "Choya Yowanai 0% giữ hương vị mơ Nhật nhưng không chứa cồn, phù hợp người không uống rượu, người lái xe và bữa tiệc gia đình. Chai 700ml.",
 ["“Yowanai” trong tiếng Nhật nghĩa là “không say”. Đây là phiên bản không cồn của dòng umeshu Choya, vẫn giữ vị mơ chua ngọt đặc trưng.", "Rượu hợp những dịp cần món uống đẹp mắt mà không cần cồn."],
 ["Hương thơm: mơ chín.", "Vị: ngọt chua, sạch.", "Hậu vị: nhẹ và tươi."], null,
 [["Rượu có cồn không?", "Không, nồng độ 0%."], ["Ai có thể uống?", "Phù hợp người không uống rượu và người cần lái xe; bạn vẫn nên kiểm tra nhãn và tham khảo ý kiến phù hợp nếu có lưu ý sức khỏe."]]),
"choya-uji-green-tea-umeshu": mk(
 "Choya Uji Green Tea Umeshu có vị mơ chua nhẹ quyện trà xanh Uji nổi tiếng của Kyoto. Chai 180ml gọn, hợp thử và làm quà nhỏ.",
 [umeshuNote, "Uji là vùng trồng trà xanh nổi tiếng gần Kyoto. Rượu kết hợp mơ và trà xanh tạo vị độc đáo, thơm và hơi chát nhẹ."],
 ["Hương thơm: trà xanh và mơ.", "Vị: chua ngọt nhẹ, thoảng chát của trà.", "Hậu vị: sạch."], null,
 [["Rượu có vị trà xanh rõ không?", "Có, vị trà nhẹ hòa với mơ."], ["Uống với gì hợp?", "Hợp uống lạnh hoặc với đá."]]),
"choya-assari-umeshu-hop-giay-2000ml": mk(
 "Choya Assari Umeshu dạng hộp giấy 2 lít, hợp tiệc đông người và dùng hằng ngày. Vị mơ nhẹ và sạch.",
 [umeshuNote, "Hộp giấy 2000ml tiện rót, ít nặng và tiết kiệm hơn khi dùng nhiều."],
 ["Hương thơm: mơ nhẹ.", "Vị: ngọt chua, thanh.", "Hậu vị: sạch."], null,
 [["Hộp giấy có bảo quản được không?", "Có, nhưng bạn nên cất nơi mát và dùng trong thời gian ghi trên bao bì sau khi mở."], ["Hợp dịp nào?", "Hợp tiệc đông người và gia đình."]]),
"choya-kishu-umeshu-hop-giay": mk(
 "Choya Kishu Umeshu dạng hộp giấy 750ml, hợp dùng hằng ngày và tiệc đông người. Vị mơ ngọt dịu.",
 [umeshuNote, "Kishu là vùng trồng mơ nổi tiếng của Nhật (tỉnh Wakayama), được biết đến với quả mơ thơm và đậm vị."],
 ["Hương thơm: mơ chín.", "Vị: ngọt dịu, mượt.", "Hậu vị: sạch."], null,
 [["Kishu là gì?", "Là vùng trồng mơ nổi tiếng của Nhật, quả thơm và đậm vị."], ["Hộp giấy có tiện không?", "Có, dễ rót và nhẹ hơn chai thủy tinh."]]),
"the-choya-flight": mk(
 "The Choya Flight là bộ 3 chai nhỏ 50ml để thử các vị rượu mơ Choya, đóng hộp làm quà. Hợp cho người mới làm quen umeshu.",
 [umeshuNote, "Bộ Flight gồm ba chai nhỏ để bạn thử nhiều vị khác nhau trước khi chọn chai lớn."],
 ["Hương thơm: mơ chín và các nốt khác tùy chai.", "Vị: ngọt chua cân bằng.", "Hậu vị: sạch."], null,
 [["Bộ này hợp làm quà không?", "Hợp, đóng hộp gọn và đẹp."], ["Bộ gồm các vị nào?", "Tùy đợt hàng, bạn liên hệ cửa hàng để biết chi tiết."]]),
"hakutsuru-umeshu-genshu": mk(
 "Hakutsuru Umeshu Genshu là rượu mơ nguyên chất của nhà Hakutsuru, đậm vị mơ và ngọt sâu. Chai 720ml.",
 ["Hakutsuru là nhà sản xuất sake lâu đời của Nhật. Bản Genshu được làm từ nguyên chất, không pha loãng, nên vị mơ đậm và dày hơn umeshu thường.", umeshuNote],
 ["Hương thơm: mơ chín đậm.", "Vị: ngọt sâu, dày.", "Hậu vị: dài và ngọt."], null,
 [["Genshu nghĩa là gì?", "Nghĩa là nguyên chất, không pha loãng, nên vị đậm hơn."], ["Uống thế nào?", "Bạn nên uống với đá hoặc pha soda."]]),
"sanran-junmai-daiginjo-yumesasara": mk(
 "Sanran Junmai Daiginjo Yumesasara là sake cao cấp, chai đen với dây buộc cổ chai, vị thanh, thơm và tinh tế. Chai 720ml.",
 ["Junmai Daiginjo là cấp sake cao nhất, làm chỉ từ gạo, nước, men và koji, với gạo được xay kỹ để còn tối đa khoảng 50% hạt. Yumesasara là tên loại gạo dùng cho dòng này.", "Sake loại này được ưa chuộng vì hương thơm nhẹ và vị mượt, khác hẳn sake thường."],
 ["Hương thơm: trái cây tươi, hoa.", "Vị: mượt, thanh, ngọt dịu.", "Hậu vị: sạch."], ["Bạn nên uống lạnh nhẹ (khoảng 8 đến 12 độ C), dùng ly nhỏ. Sake hợp với sashimi, sushi và món hải sản."],
 [["Junmai Daiginjo là gì?", "Là cấp sake cao cấp, làm từ gạo xay kỹ và chỉ gồm gạo, nước, men, koji."], ["Nên uống nóng hay lạnh?", "Loại cao cấp như Daiginjo nên uống lạnh nhẹ để giữ hương."]]),
"sanran-daiginjo": mk(
 "Sanran Daiginjo là sake hộp vàng, vị thanh và thơm nhẹ, hợp làm quà và uống cùng món Nhật. Chai 720ml.",
 ["Daiginjo là cấp sake cao cấp, gạo được xay kỹ để còn khoảng 50% hạt, cho hương thơm trái cây và vị mượt.", "Hộp vàng sang trọng nên sake này cũng là quà biếu đẹp."],
 ["Hương thơm: trái cây, hoa nhẹ.", "Vị: thanh, mượt.", "Hậu vị: sạch."], ["Bạn nên uống lạnh nhẹ, dùng ly nhỏ. Sake hợp với sashimi, sushi và món hải sản."],
 [["Daiginjo khác Junmai Daiginjo thế nào?", "Daiginjo có thể thêm một lượng nhỏ cồn nấu rượu; Junmai Daiginjo thì chỉ làm từ gạo, nước, men và koji."], ["Rượu có hộp không?", "Có, chai đi kèm hộp vàng."]]),
};
