// Vang ngọt, vang sủi và vang trắng
const mk = (lead, about, taste, serve, faq) => ({
 lead,
 sections: [
  { h: "Nguồn gốc và phong cách", p: about },
  { h: "Hương vị", p: ["Vị thường được mô tả:"], ul: taste },
  { h: "Thưởng thức và kết hợp món", p: serve },
 ],
 faq
});
const sweet = "Bạn nên ướp lạnh khoảng 8 đến 10 độ C. Vang ngọt hợp với khai vị, tráng miệng, trái cây và tiệc gia đình, nhất là với chị em.";
const white = "Bạn nên ướp lạnh khoảng 8 đến 10 độ C. Vang hợp với hải sản, gỏi, salad và món nhẹ.";
module.exports = {
"sole-d-italia": mk(
 "Sole d'Italia Vino Rosso Dolce là vang ngọt Ý vùng Puglia, nồng độ nhẹ 10,5%, vị ngọt mượt mà hương hoa quả chín. Chai 750ml, dễ uống, hợp tiệc và phái nữ.",
 ["Vang ngọt có chút đường còn lại, vị ngọt dịu và ít chát, nên rất dễ uống. Sole d'Italia có hai nhãn: nhãn ngọt 10,5% (Dolce) và nhãn vang khô 14% (Rosso).", "Bạn kiểm tra nhãn khi chọn để đúng loại mình thích."],
 ["Hương thơm: trái cây chín, hoa.", "Vị: ngọt, mượt, ít chát.", "Hậu vị: ngọt nhẹ."], [sweet],
 [["Vang ngọt có chát không?", "Rất ít chát, vị ngọt và dễ uống."], ["Rượu khác Sole d'Italia Rosso thế nào?", "Bản Dolce ngọt và nhẹ; bản Rosso khô và đậm hơn."]]),
"david": mk(
 "David Semi Dolce Vino Rosso là vang ngọt Ý hương quả mọng đậm đà, chai 750ml, 10,5%. Thích hợp khai vị, tiệc gia đình và phái nữ.",
 ["Vang bán ngọt (semi dolce) cân bằng giữa vị ngọt và chua, dễ uống hơn vang khô. Ngoài chai 750ml, dòng này còn có bản bịch 3 lít tiện lợi.", "Rượu nhẹ, phù hợp người mới uống vang."],
 ["Hương thơm: quả mọng đỏ.", "Vị: ngọt dịu, mềm.", "Hậu vị: ngọt nhẹ."], [sweet],
 [["Bịch 3 lít có khác không?", "Rượu giống nhau, chỉ khác dung tích và bao bì."], ["Rượu hợp dịp nào?", "Hợp tiệc gia đình và tụ họp bạn bè."]]),
"luciano": mk(
 "Luciano Rosso Semi Dolce Puglia IGT là vang bán ngọt Puglia, thân chai thanh thoát, nhãn trắng hoa văn hoàng gia sang trọng. Chai 750ml, 10,5%; có bản tem trắng Semi Dolce và tem vàng Semi Dolce Gold.",
 ["Semi Dolce là kiểu vang bán ngọt, vị ngọt dịu, dễ uống và ít chát. Bản tem vàng Gold là phiên bản cao cấp hơn.", "Chai đẹp nên hợp làm quà."],
 ["Hương thơm: trái cây đỏ chín.", "Vị: ngọt dịu, mềm.", "Hậu vị: ngọt nhẹ."], [sweet],
 [["Tem trắng và tem vàng khác nhau thế nào?", "Tem vàng là bản Gold cao cấp hơn."], ["Rượu hợp làm quà không?", "Hợp, chai và nhãn đẹp."]]),
"queen-bee": mk(
 "Casa Vinicola Caldirola Queen Bee Sweet Red Wine là vang đỏ ngọt của Ý, biểu tượng chú ong chúa vàng “Queen Bee”, vị ngọt thanh thơm phức mận đào mật ong. Chai 750ml, 10%.",
 ["Casa Vinicola Caldirola là nhà vang của Ý. Queen Bee là dòng vang ngọt dễ uống với nồng độ nhẹ.", "Chai có hình ong chúa nên rất dễ nhận ra."],
 ["Hương thơm: mận, đào, mật ong.", "Vị: ngọt thanh, mượt.", "Hậu vị: ngọt nhẹ."], [sweet],
 [["Vang ngọt có hợp người mới uống không?", "Rất hợp, vì vị ngọt và ít chát."], ["Rượu hợp món gì?", "Hợp tráng miệng, trái cây và phô mai mềm."]]),
"visciole": mk(
 "Velenosi Querciantica Vino e Visciole là vang độc đáo của nhà Velenosi (vùng Marche, Ý), gồm 70% vang Lacrima lên men cùng 30% siro quả anh đào dại Visciole. Chai 500ml dáng bầu quý phái, 14,5%.",
 ["Visciole là loại anh đào dại của vùng Marche, vị chua ngọt đặc trưng. Rượu kết hợp vang Lacrima và siro visciole cho vị ngọt, thơm trái cây.", "Chai 500ml gọn, hợp làm quà."],
 ["Hương thơm: anh đào dại, trái cây đỏ.", "Vị: ngọt, đậm, chua nhẹ.", "Hậu vị: ngọt dài."], ["Bạn nên ướp mát nhẹ khoảng 12 đến 14 độ C. Rượu hợp tráng miệng, phô mai, bánh sô-cô-la và kem."],
 [["Rượu có giống vang thường không?", "Đây là vang ngọt pha siro trái cây, ngọt và đậm hơn vang thường."], ["Chai 500ml có hợp làm quà không?", "Hợp, dáng chai đẹp và nhỏ gọn."]]),
"luna": mk(
 "Gemma di Luna Moscato Vino Spumante là vang sủi ngọt cao cấp, vỏ chai màu xanh ngọc bích Tiffany quyến rũ, làm 100% nho Moscato. Chai 750ml, 7,5% sảng khoái.",
 ["Moscato là giống nho thơm, cho rượu ngọt nhẹ và hương hoa, trái cây. Spumante là kiểu vang sủi của Ý.", "Nồng độ chỉ 7,5% nên rất nhẹ và dễ uống."],
 ["Hương thơm: hoa, đào, nho chín.", "Vị: ngọt nhẹ, bọt mịn, sảng khoái.", "Hậu vị: sạch, ngọt dịu."], ["Bạn nên ướp lạnh khoảng 6 đến 8 độ C. Rượu hợp khai vị, tráng miệng, trái cây và tiệc chúc mừng nhẹ."],
 [["Spumante là gì?", "Là vang sủi kiểu Ý."], ["Rượu có ngọt quá không?", "Ngọt nhẹ và sảng khoái, rất dễ uống."]]),
"chapel-hill-sauvignon-blanc": mk(
 "Chapel Hill Sauvignon Blanc là vang trắng Hungary làm từ nho Sauvignon Blanc, dòng Winemaker's Collection. Chai 750ml, 12%, vị tươi, chua nhẹ, thơm trái cây xanh, dễ uống lạnh.",
 ["Hungary có truyền thống làm vang lâu đời. Sauvignon Blanc là giống nho trắng cho rượu tươi và thơm.", "Rượu phù hợp người mới và các bữa ăn nhẹ."],
 ["Hương thơm: táo xanh, cam quýt, thảo mộc.", "Vị: tươi, chua nhẹ, sảng khoái.", "Hậu vị: sạch."], [white],
 [["Sauvignon Blanc có ngọt không?", "Không, đây là vang trắng khô."], ["Rượu hợp món gì?", "Hợp hải sản, gỏi và salad."]]),
"tavernello-pinot-grigio": mk(
 "Tavernello Pinot Grigio là vang trắng Ý Pinot Grigio delle Venezie DOC, vị nhẹ, thanh, thơm hoa và trái cây. Chai 750ml, 12%, hợp bữa ăn hằng ngày và người mới làm quen với vang.",
 ["Pinot Grigio là giống nho trắng phổ biến của Ý, cho rượu nhẹ và tươi. Delle Venezie là vùng sản xuất rộng ở đông bắc nước Ý.", "Rượu dễ uống và dễ kết hợp món."],
 ["Hương thơm: hoa trắng, táo, lê.", "Vị: nhẹ, thanh, khô.", "Hậu vị: sạch."], [white],
 [["Pinot Grigio có chua không?", "Vị thanh và chua nhẹ, rất dễ uống."], ["Rượu hợp món gì?", "Hợp hải sản, gà và món nhẹ."]]),
"kimi-sauvignon-blanc": mk(
 "KIMI Sauvignon Blanc là vang trắng từ vùng Marlborough, New Zealand, nơi nổi tiếng với dòng vang trắng tươi và thơm. Chai 750ml, 12,5%, vị sáng, thơm chanh và trái cây nhiệt đới.",
 ["Marlborough là vùng vang nổi tiếng nhất của New Zealand, đặc biệt với Sauvignon Blanc. Khí hậu mát cho rượu tươi và thơm.", "Rượu rất hợp thời tiết nóng."],
 ["Hương thơm: chanh, bưởi, trái cây nhiệt đới, thảo mộc.", "Vị: tươi, sáng, chua nhẹ.", "Hậu vị: sạch và dài vừa phải."], [white],
 [["Marlborough nổi tiếng về gì?", "Nổi tiếng với vang Sauvignon Blanc tươi và thơm."], ["Rượu hợp món gì?", "Hợp hải sản, gỏi và món cay nhẹ."]]),
"biscardo-oropasso-garganega-chardonnay": mk(
 "Biscardo Oropasso Garganega Chardonnay là vang trắng Ý vùng Veneto, phối nho Garganega và Chardonnay. Chai 750ml, 13%, vị tròn, thơm hoa trắng và trái cây, hậu êm.",
 ["Veneto là vùng vang lớn ở đông bắc nước Ý. Garganega là giống nho trắng bản địa của vùng, kết hợp Chardonnay cho rượu tròn và thơm.", "Rượu phù hợp bữa ăn nhẹ."],
 ["Hương thơm: hoa trắng, trái cây, chút hạnh nhân.", "Vị: tròn, mềm, cân bằng.", "Hậu vị: êm."], [white],
 [["Garganega là gì?", "Là giống nho trắng bản địa của vùng Veneto."], ["Rượu hợp món gì?", "Hợp hải sản, gà và món nhẹ."]]),
"cote-mas-sauvignon-vermentino": mk(
 "Côte Mas Sauvignon Vermentino là vang trắng Pháp vùng Sud de France, phối nho Sauvignon và Vermentino. Chai 750ml, vị tươi mát, thơm chanh và hoa trắng.",
 ["Sud de France là vùng vang lớn ở miền Nam nước Pháp. Sauvignon cho độ tươi, Vermentino thêm hương cam quýt và hoa.", "Rượu hợp thời tiết nóng."],
 ["Hương thơm: chanh, hoa trắng, thảo mộc.", "Vị: tươi mát, khô, sảng khoái.", "Hậu vị: sạch."], [white],
 [["Vermentino là gì?", "Là giống nho trắng thơm, phổ biến ở vùng Địa Trung Hải."], ["Rượu hợp món gì?", "Hợp hải sản, gỏi và salad."]]),
"feudo-arancio-tinchite-grillo": mk(
 "Feudo Arancio Tinchitè Grillo là vang trắng đảo Sicilia (Ý) làm từ nho Grillo, dòng Tinchitè của Feudo Arancio. Chai 750ml, 12%, vị tươi, thơm cam quýt và hoa trắng.",
 ["Sicilia là đảo lớn nhất của Ý, nắng nhiều và cho rượu thơm. Grillo là giống nho trắng bản địa của đảo.", "Rượu tươi và dễ uống."],
 ["Hương thơm: cam quýt, hoa trắng, trái cây nhiệt đới.", "Vị: tươi, thanh, cân bằng.", "Hậu vị: sạch."], [white],
 [["Grillo là gì?", "Là giống nho trắng bản địa của Sicilia."], ["Rượu hợp món gì?", "Hợp hải sản, gỏi và món cay nhẹ."]]),
"banrock-station-moscato": mk(
 "Banrock Station Moscato là vang trắng Moscato từ Nam Úc của Banrock Station. Chai 750ml, vị ngọt nhẹ, thơm hoa và trái cây chín, hợp người mới uống vang.",
 ["Banrock Station là thương hiệu vang của Nam Úc, nổi tiếng với các dòng vang dễ uống. Moscato là giống nho thơm, cho rượu ngọt nhẹ.", "Rượu nhẹ, hợp tráng miệng và tiệc."],
 ["Hương thơm: hoa, đào, nho chín.", "Vị: ngọt nhẹ, tươi.", "Hậu vị: sạch."], [sweet],
 [["Moscato có ngọt không?", "Ngọt nhẹ và dễ uống."], ["Rượu hợp món gì?", "Hợp tráng miệng, trái cây và món cay nhẹ."]]),
"banrock-station-shiraz": mk(
 "Banrock Station Shiraz là vang đỏ Shiraz từ Nam Úc của Banrock Station. Chai 750ml, vị trái cây đen chín, tannin mềm, dễ uống.",
 ["Banrock Station là thương hiệu vang của Nam Úc. Shiraz là giống nho đỏ nổi tiếng của Úc, cho rượu đậm, thơm quả đen và gia vị.", "Rượu phù hợp bữa ăn hằng ngày và tụ họp."],
 ["Hương thơm: mận, mâm xôi đen, gia vị.", "Vị: mềm, đậm vừa, ngọt trái cây.", "Hậu vị: vừa phải."], ["Bạn nên để rượu thở 15 phút, uống ở 16 đến 18 độ C. Vang hợp với thịt nướng, burger và phô mai."],
 [["Shiraz là gì?", "Là tên gọi của giống nho Syrah ở Úc."], ["Rượu có dễ uống không?", "Có, vị mềm và trái cây."]]),
};
