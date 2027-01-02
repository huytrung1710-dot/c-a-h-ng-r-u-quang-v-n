// Bia nhập khẩu
const mk = (lead, about, taste, serve, faq) => ({
 lead,
 sections: [
  { h: "Nguồn gốc và phong cách", p: about },
  { h: "Hương vị", p: ["Vị thường được mô tả:"], ul: taste },
  { h: "Cách thưởng thức", p: serve },
 ],
 faq
});
const cold = "Bạn nên uống bia lạnh khoảng 4 đến 7 độ C, rót vào ly để hương mở ra.";
const food = (x) => cold + " " + x;
module.exports = {
"heineken-chai-phap": mk(
 "Heineken chai 250ml bản sản xuất tại Pháp là lager Hà Lan quen thuộc với vị tròn, thoảng đắng và chai xanh dễ nhận ra. Chai nhỏ hợp uống nhanh trong tiệc.",
 ["Heineken là thương hiệu lager của Hà Lan, ra đời từ năm 1873 và được bán ở hầu hết các quốc gia. Bản chai nhỏ 250ml tiện cho buổi tụ họp và bar.", "Bia có vị cân bằng giữa mạch nha và hoa bia."],
 ["Hương thơm: mạch nha nhẹ, hoa bia.", "Vị: tròn, đắng nhẹ, sảng khoái.", "Hậu vị: sạch."],
 [food("Bia hợp với đồ nướng, hải sản và món chiên.")],
 [["Chai 250ml khác chai lớn không?", "Bia giống nhau, chỉ khác dung tích."], ["Bản Pháp có khác bản khác không?", "Công thức của hãng thống nhất; khác nhau nhà máy sản xuất."]]),
"corona-extra": mk(
 "Corona Extra là bia lager Mexico nhẹ và sảng khoái, thường uống kèm lát chanh xanh. Chai 355ml, hợp những buổi tiệc mát và tụ họp.",
 ["Corona Extra là bia nổi tiếng nhất của Mexico, có vị nhẹ, ít đắng và mát. Cách uống quen thuộc là nhét một lát chanh vào cổ chai.", "Bia hợp thời tiết nóng và món ăn cay."],
 ["Hương thơm: mạch nha nhẹ, chút trái cây.", "Vị: nhẹ, mát, ít đắng.", "Hậu vị: sạch."],
 [food("Bia hợp với hải sản, tacos và đồ nướng.")],
 [["Vì sao uống Corona với chanh?", "Lát chanh làm bia tươi hơn và hợp vị mát của bia."], ["Corona có đắng không?", "Không nhiều, bia nhẹ và dễ uống."]]),
"budweiser-budvar-original-czech-lager-chai-330ml": mk(
 "Budweiser Budvar Original Czech Lager chai 330ml là lager Séc từ thị trấn České Budějovice, vị đậm đà và đắng thanh. Không phải Budweiser của Mỹ.",
 ["Budvar là nhà máy bia của Séc ở České Budějovice, thành lập năm 1895. Bia dùng hoa bia Saaz nổi tiếng của Séc, cho vị đắng thanh và thơm dễ chịu.", "Tên Budweiser Budvar là bia Séc, khác với Budweiser của Mỹ."],
 ["Hương thơm: mạch nha, hoa bia Saaz.", "Vị: đậm, đắng thanh, cân bằng.", "Hậu vị: sạch và khô."],
 [food("Bia hợp với thịt heo quay, xúc xích và món hầm.")],
 [["Budvar có phải Budweiser Mỹ không?", "Không. Đây là bia Séc của nhà máy Budějovický Budvar, khác bia Mỹ cùng tên."], ["Bia có vị gì?", "Đậm, đắng thanh và cân bằng kiểu lager Séc."]]),
"budweiser-budvar-original-czech-lager-lon-330ml": mk(
 "Budweiser Budvar Original Czech Lager lon 330ml là lager Séc vị đậm đà và đắng thanh, đóng lon gọn tiện mang đi.",
 ["Budvar là nhà máy bia của Séc ở České Budějovice, thành lập năm 1895, dùng hoa bia Saaz cho vị đắng thanh.", "Bản lon nhẹ và tiện bảo quản lạnh."],
 ["Hương thơm: mạch nha, hoa bia Saaz.", "Vị: đậm, đắng thanh, cân bằng.", "Hậu vị: sạch và khô."],
 [food("Bia hợp với thịt heo quay, xúc xích và món hầm.")],
 [["Lon và chai có khác vị không?", "Công thức giống nhau, chỉ khác bao bì."], ["Có phải Budweiser Mỹ không?", "Không, đây là bia Séc."]]),
"budweiser-budvar-original-czech-lager-lon-500ml": mk(
 "Budweiser Budvar Original Czech Lager lon 500ml là lager Séc vị đậm đà và đắng thanh, dung tích lớn hợp chia sẻ.",
 ["Budvar là nhà máy bia của Séc ở České Budějovice, thành lập năm 1895, dùng hoa bia Saaz cho vị đắng thanh và thơm dễ chịu.", "Lon 500ml phù hợp uống lúc ăn hoặc chia sẻ."],
 ["Hương thơm: mạch nha, hoa bia Saaz.", "Vị: đậm, đắng thanh, cân bằng.", "Hậu vị: sạch và khô."],
 [food("Bia hợp với thịt heo quay, xúc xích và món hầm.")],
 [["Lon 500ml khác lon 330ml không?", "Bia giống nhau, chỉ khác dung tích."], ["Bia hợp món gì?", "Hợp thịt nướng, xúc xích và món hầm."]]),
"kristoffel-blond": mk(
 "Kristoffel Blond là bia vàng của Bỉ do Brouwerij Martens sản xuất. Bia có hương trái cây và gia vị nhẹ kiểu bia Bỉ, hợp thưởng thức chậm. Chai 330ml.",
 ["Bỉ nổi tiếng với nhiều phong cách bia có hương vị phong phú. Kristoffel Blond thuộc nhóm blond ale, có màu vàng và hương trái cây, men nhẹ.", "Nhà máy Brouwerij Martens ở Bỉ."],
 ["Hương thơm: trái cây, gia vị nhẹ.", "Vị: mượt, ngọt dịu, đắng nhẹ.", "Hậu vị: vừa phải."],
 ["Bạn nên uống mát khoảng 6 đến 8 độ C, rót vào ly chân cao. Bia hợp với phô mai, gà nướng và hải sản."],
 [["Blond ale là gì?", "Là bia vàng kiểu Bỉ, có hương trái cây và vị mượt."], ["Bia có mạnh không?", "Mạnh hơn lager thường, bạn nên xem nhãn và uống có trách nhiệm."]]),
"pilsner-urquell": mk(
 "Pilsner Urquell là bia pilsner nguyên bản của thế giới, ra đời năm 1842 ở thành phố Plzeň (Séc). Bia có vị đậm, đắng thanh và hương hoa bia Saaz. Chai 330ml.",
 ["Pilsner Urquell nghĩa là “pilsner nguyên bản”. Năm 1842, ở Plzeň, công thức này đã tạo nên kiểu bia vàng trong mà ngày nay gọi là pilsner.", "Bia dùng hoa bia Saaz, mạch nha và nước mềm của vùng Plzeň."],
 ["Hương thơm: mạch nha, hoa bia.", "Vị: đậm, đắng thanh, cân bằng.", "Hậu vị: sạch và khô."],
 [food("Bia hợp với thịt heo quay, xúc xích và món hầm.")],
 [["Vì sao gọi là pilsner nguyên bản?", "Vì đây là bia đầu tiên của kiểu pilsner, ra đời ở Plzeň năm 1842."], ["Bia có đắng không?", "Đắng thanh và cân bằng, không gắt."]]),
"warsteiner-premium": mk(
 "Warsteiner Premium là bia pilsner Đức từ thành phố Warstein, vị thanh, đắng nhẹ và sảng khoái. Chai 330ml, hợp tụ họp và bữa ăn.",
 ["Warsteiner là một trong những thương hiệu bia lớn của Đức, từ thành phố Warstein ở vùng North Rhine-Westphalia. Bia theo kiểu pilsner, dùng mạch nha và hoa bia chọn lọc.", "Bia nổi tiếng với chất lượng ổn định và vị dễ uống."],
 ["Hương thơm: mạch nha, hoa bia nhẹ.", "Vị: thanh, đắng nhẹ, sảng khoái.", "Hậu vị: sạch."],
 [food("Bia hợp với xúc xích, thịt nướng và các món chiên.")],
 [["Pilsner là gì?", "Là kiểu bia vàng, trong, vị đắng thanh, bắt nguồn từ Plzeň (Séc)."], ["Bia có nhẹ không?", "Vị thanh và dễ uống."]]),
"1583-diwangyuan": mk(
 "1583 Diwangyuan là thùng 6 lon 1000ml gồm 3 vị: lúa mì, đen và trắng, hợp thử nhiều phong cách và chia sẻ trong tiệc.",
 ["Đây là bộ bia craft dạng lon, mỗi thùng gồm 3 vị khác nhau để bạn thử: bia lúa mì, bia đen và bia trắng.", "Bản lon lớn 1000ml phù hợp nhóm đông."],
 ["Hương thơm: mạch nha, hương lúa mì, cà phê rang (ở bản đen).", "Vị: thay đổi theo từng loại: thanh, đậm hoặc nhẹ.", "Hậu vị: vừa phải."],
 [food("Bạn có thể chọn vị bia hợp món ăn: bia trắng và lúa mì hợp hải sản; bia đen hợp thịt nướng.")],
 [["Thùng gồm những vị nào?", "Gồm bia lúa mì, bia đen và bia trắng, mỗi vị hai lon."], ["Lon 1000ml có uống một mình được không?", "Lon lớn hợp chia sẻ cho 2 đến 3 người."]]),
"1583-chalimar-craft-lon-500ml": mk(
 "1583 Chalimar Craft lon 500ml là bia craft dạng lon, vị tươi và dễ uống, hợp thử phong cách mới.",
 ["Đây là dòng bia craft của thương hiệu 1583, đóng lon để tiện bảo quản và mang đi.", "Bản 500ml phù hợp uống trong bữa ăn hoặc chia sẻ."],
 ["Hương thơm: mạch nha, hoa bia.", "Vị: tươi, cân bằng.", "Hậu vị: sạch."],
 [food("Bia hợp với món nướng, đồ chiên và món nhậu.")],
 [["Bia craft khác bia thường thế nào?", "Bia craft thường nhiều hương vị hơn và sản xuất theo mẻ nhỏ."], ["Lon 500ml khác 330ml không?", "Bia giống nhau, chỉ khác dung tích."]]),
"1583-chalimar-craft-lon-330ml": mk(
 "1583 Chalimar Craft lon 330ml là bia craft dạng lon gọn, vị tươi và dễ uống, hợp thử phong cách mới.",
 ["Đây là dòng bia craft của thương hiệu 1583, đóng lon để tiện bảo quản và mang đi.", "Bản 330ml gọn nhẹ, hợp uống một mình."],
 ["Hương thơm: mạch nha, hoa bia.", "Vị: tươi, cân bằng.", "Hậu vị: sạch."],
 [food("Bia hợp với món nướng, đồ chiên và món nhậu.")],
 [["Bia craft khác bia thường thế nào?", "Bia craft thường nhiều hương vị hơn và sản xuất theo mẻ nhỏ."], ["Lon 330ml khác 500ml không?", "Bia giống nhau, chỉ khác dung tích."]]),
"asahi-style-free": mk(
 "Asahi Style Free là bia không cồn của Nhật, giữ hương vị bia sảng khoái mà không có cồn. Chai 330ml, hợp người lái xe và người không uống rượu.",
 ["Asahi là một trong những thương hiệu bia lớn của Nhật. Style Free là bản không cồn (0,0%), vẫn giữ vị bia mát và đắng nhẹ.", "Bia hợp bữa ăn và những lúc cần đồ uống mà không muốn cồn."],
 ["Hương thơm: mạch nha nhẹ, hoa bia.", "Vị: sảng khoái, đắng nhẹ.", "Hậu vị: sạch."],
 [food("Bia hợp với món Nhật, đồ nướng và món chiên.")],
 [["Bia có cồn không?", "Không, đây là bia không cồn (0,0%)."], ["Ai nên dùng?", "Hợp người lái xe, người không uống rượu và tiệc gia đình."]]),
"paderborner-export-lon-330ml": mk(
 "Paderborner Export lon 330ml là bia Export Đức, vị tròn và cân bằng, đóng lon gọn tiện mang đi.",
 ["Paderborner là nhà máy bia ở Paderborn, Đức. Kiểu Export có vị đậm hơn pilsner, tròn và cân bằng giữa mạch nha và hoa bia.", "Bản lon 330ml gọn nhẹ."],
 ["Hương thơm: mạch nha, hoa bia.", "Vị: tròn, cân bằng, đắng nhẹ.", "Hậu vị: sạch."],
 [food("Bia hợp với xúc xích, thịt nướng và đồ chiên.")],
 [["Export là gì?", "Là kiểu lager Đức, vị đậm và tròn hơn pilsner."], ["Lon 330ml khác 500ml không?", "Bia giống nhau, chỉ khác dung tích."]]),
"paderborner-export-lon-500ml": mk(
 "Paderborner Export lon 500ml là bia Export Đức, vị tròn và cân bằng, dung tích lớn hợp chia sẻ.",
 ["Paderborner là nhà máy bia ở Paderborn, Đức. Kiểu Export có vị đậm hơn pilsner, tròn và cân bằng giữa mạch nha và hoa bia.", "Bản lon 500ml phù hợp uống trong bữa ăn."],
 ["Hương thơm: mạch nha, hoa bia.", "Vị: tròn, cân bằng, đắng nhẹ.", "Hậu vị: sạch."],
 [food("Bia hợp với xúc xích, thịt nướng và đồ chiên.")],
 [["Export là gì?", "Là kiểu lager Đức, vị đậm và tròn hơn pilsner."], ["Lon 500ml khác 330ml không?", "Bia giống nhau, chỉ khác dung tích."]]),
"paderborner-pilger": mk(
 "Paderborner Pilger là bia vàng kiểu Đức của nhà máy Paderborner, vị nhẹ, thanh và dễ uống. Lon 500ml.",
 ["Paderborner là nhà máy bia ở Paderborn, Đức. Dòng Pilger theo kiểu pilsner, vị thanh và đắng nhẹ.", "Bản lon 500ml tiện mang đi."],
 ["Hương thơm: mạch nha, hoa bia nhẹ.", "Vị: thanh, đắng nhẹ.", "Hậu vị: sạch."],
 [food("Bia hợp với xúc xích, thịt nướng và đồ chiên.")],
 [["Pilger khác Export thế nào?", "Pilger theo kiểu pilsner, thanh và nhẹ hơn Export."], ["Bia có hợp người mới uống không?", "Hợp, vì vị thanh và dễ uống."]]),
"steiger-stein-vang": mk(
 "Steiger Stein vàng là bia lager vàng của Steiger, một nhà máy bia ở Slovakia. Vị thanh, đắng nhẹ, dễ uống. Lon 500ml.",
 ["Steiger là thương hiệu bia của Slovakia, có các dòng vàng, đen và đỏ. Bản vàng là lager nhẹ, dễ uống và phổ biến nhất.", "Bia hợp bữa ăn và tụ họp."],
 ["Hương thơm: mạch nha, hoa bia nhẹ.", "Vị: thanh, đắng nhẹ.", "Hậu vị: sạch."],
 [food("Bia hợp với thịt nướng, xúc xích và đồ chiên.")],
 [["Steiger có các vị nào?", "Có vàng, đen và đỏ, ngoài ra còn các dòng như Sitnan và Palatín."], ["Bia vàng có đắng không?", "Đắng nhẹ, dễ uống."]]),
"steiger-stein-den": mk(
 "Steiger Stein đen là bia đen của Steiger, Slovakia. Vị đậm hơn bản vàng với hương mạch nha rang và caramel. Lon 500ml.",
 ["Steiger là thương hiệu bia của Slovakia, có các dòng vàng, đen và đỏ. Bản đen dùng mạch nha rang nên màu sẫm và vị đậm.", "Bia hợp với món nướng và món hầm."],
 ["Hương thơm: mạch nha rang, caramel, cà phê nhẹ.", "Vị: đậm, ngọt dịu, đắng nhẹ.", "Hậu vị: vừa phải."],
 [food("Bia hợp với thịt nướng, thịt hầm và món nhiều gia vị.")],
 [["Bia đen có đắng nhiều không?", "Vị đắng nhẹ của mạch nha rang, không gắt."], ["Khác bản vàng thế nào?", "Bản đen đậm hơn, nhiều hương mạch nha rang."]]),
"steiger-stein-do": mk(
 "Steiger Stein đỏ là bia đỏ của Steiger, Slovakia. Vị mạch nha ngọt ấm, hơi béo, màu hổ phách đỏ. Lon 500ml.",
 ["Steiger là thương hiệu bia của Slovakia, có các dòng vàng, đen và đỏ. Bản đỏ có màu hổ phách đỏ đặc trưng từ mạch nha.", "Bia nằm giữa bản vàng và bản đen về độ đậm."],
 ["Hương thơm: mạch nha, caramel.", "Vị: ngọt ấm, hơi béo, đắng nhẹ.", "Hậu vị: vừa phải."],
 [food("Bia hợp với thịt nướng, xúc xích và món hầm.")],
 [["Bia đỏ khác bia vàng thế nào?", "Bia đỏ đậm hơn, nhiều mạch nha và vị ngọt ấm hơn."], ["Bia có mạnh không?", "Đậm vị hơn bản vàng; bạn xem nhãn và uống có trách nhiệm."]]),
"steiger-sitnan": mk(
 "Steiger Sitnan là dòng bia của Steiger, Slovakia, vị thanh và cân bằng, hợp bữa ăn và tụ họp. Lon 500ml.",
 ["Steiger là thương hiệu bia của Slovakia, với nhiều dòng như Stein, Sitnan và Palatín. Sitnan là dòng lager dễ uống.", "Bia hợp uống trong bữa ăn."],
 ["Hương thơm: mạch nha, hoa bia.", "Vị: thanh, cân bằng.", "Hậu vị: sạch."],
 [food("Bia hợp với thịt nướng, xúc xích và đồ chiên.")],
 [["Sitnan khác Stein thế nào?", "Mỗi dòng có công thức riêng; Sitnan nghiêng về vị thanh và dễ uống."], ["Bia có hợp người mới uống không?", "Hợp, vì vị cân bằng."]]),
"steiger-palatin": mk(
 "Steiger Palatín là dòng bia của Steiger, Slovakia, vị đậm đà và tròn, hợp bữa ăn và tụ họp. Lon 500ml.",
 ["Steiger là thương hiệu bia của Slovakia, với nhiều dòng như Stein, Sitnan và Palatín. Palatín là dòng đậm vị hơn.", "Bia hợp món nướng và món hầm."],
 ["Hương thơm: mạch nha, hoa bia.", "Vị: đậm đà, tròn.", "Hậu vị: vừa phải."],
 [food("Bia hợp với thịt nướng, xúc xích và món hầm.")],
 [["Palatín khác Sitnan thế nào?", "Palatín đậm đà hơn, Sitnan thanh và nhẹ hơn."], ["Bia có mạnh không?", "Bạn nên xem nhãn và uống có trách nhiệm."]]),
"royal-dutch-premium-strong": mk(
 "Royal Dutch Premium Strong là bia mạnh của Hà Lan, nồng độ 8,5%, vị đậm và ấm. Lon 500ml, hợp người thích bia đậm.",
 ["Bia mạnh (strong lager) có nồng độ cao hơn bia thường, cho vị đậm, ngọt ấm và ít sảng khoái như lager nhẹ. Royal Dutch Premium Strong là dòng bia mạnh nhập từ Hà Lan.", "Vì nồng độ 8,5%, bạn nên uống chậm."],
 ["Hương thơm: mạch nha, trái cây chín.", "Vị: đậm, ấm, ngọt dịu.", "Hậu vị: dài và ấm."],
 [food("Bạn nên uống chậm, kèm đồ ăn. Bia hợp với thịt nướng, phô mai và món hầm.")],
 [["Bia mạnh có hợp uống nhiều không?", "Không, vì nồng độ cao bạn nên uống chậm và có trách nhiệm."], ["Bia có hợp người mới uống không?", "Không khuyến khích; bia nhẹ sẽ dễ uống hơn."]]),
"paulaner-munchner-hell": mk(
 "Paulaner Münchner Hell là bia vàng kiểu Munich (Helles) của nhà máy Paulaner, vị nhẹ, mượt và cân bằng. Lon 500ml.",
 ["Paulaner là nhà máy bia nổi tiếng của Munich, Đức. Helles là kiểu lager vàng nhẹ, mượt và ít đắng, phổ biến ở Bavaria.", "Bia hợp bữa ăn hằng ngày."],
 ["Hương thơm: mạch nha, hoa bia nhẹ.", "Vị: mượt, ngọt dịu, cân bằng.", "Hậu vị: sạch."],
 [food("Bia hợp với xúc xích trắng, bánh pretzel và thịt nướng.")],
 [["Helles là gì?", "Là kiểu bia vàng nhẹ của Bavaria, mượt và ít đắng."], ["Paulaner ở đâu?", "Nhà máy ở Munich, Đức."]]),
"paulaner-oktoberfest-bier": mk(
 "Paulaner Oktoberfest Bier là bia theo phong cách Märzen dành cho lễ hội Oktoberfest của Munich, vị đậm mạch nha, ấm và hơi ngọt. Lon 500ml.",
 ["Oktoberfest là lễ hội bia lớn nhất thế giới ở Munich. Các nhà máy bia của thành phố như Paulaner làm bia riêng cho mùa lễ hội, thường là kiểu Märzen màu hổ phách, đậm hơn lager vàng.", "Bia đậm vừa và ấm."],
 ["Hương thơm: mạch nha, bánh mì, caramel.", "Vị: đậm, ngọt ấm, tròn.", "Hậu vị: vừa phải."],
 [food("Bia hợp với thịt heo quay, xúc xích và món hầm.")],
 [["Oktoberfest Bier là gì?", "Là bia riêng cho lễ hội Oktoberfest ở Munich, màu hổ phách và đậm vị."], ["Bia có mạnh không?", "Đậm hơn lager thường; bạn xem nhãn và uống có trách nhiệm."]]),
"paulaner-hefe-weissbier": mk(
 "Paulaner Hefe-Weissbier là bia lúa mì của Munich, đục, thơm chuối và đinh hương, mượt và sảng khoái. Lon 500ml.",
 ["Hefe-Weissbier là bia lúa mì chưa lọc (còn men), đặc trưng của Bavaria. Men làm bia có vị chuối và đinh hương, thân bia mượt và ít đắng.", "Paulaner là nhà máy bia nổi tiếng của Munich."],
 ["Hương thơm: chuối, đinh hương, trái cây.", "Vị: mượt, sảng khoái, ít đắng.", "Hậu vị: sạch, hơi ngọt."],
 ["Bạn nên uống mát khoảng 6 đến 8 độ C, rót vào ly cao và đổ cả phần men. Bia hợp với xúc xích trắng, salad và hải sản."],
 [["Vì sao bia đục?", "Vì bia chưa lọc, còn men, đây là đặc trưng của Hefe-Weissbier."], ["Bia có vị chuối thật không?", "Không có chuối, hương chuối đến từ men làm bia."]]),
"estrella-galicia-especial": mk(
 "Estrella Galicia Especial là bia lager của Galicia, Tây Ban Nha, vị tròn, sảng khoái và đắng nhẹ. Lon 500ml.",
 ["Estrella Galicia là nhà máy bia của A Coruña, vùng Galicia, Tây Ban Nha, thành lập từ đầu thế kỷ 20. Bản Especial là lager vàng dễ uống.", "Bia hợp bữa ăn và tụ họp."],
 ["Hương thơm: mạch nha, hoa bia.", "Vị: tròn, sảng khoái, đắng nhẹ.", "Hậu vị: sạch."],
 [food("Bia hợp với hải sản, tapas và thịt nướng.")],
 [["Bia có nhẹ không?", "Vị tròn và sảng khoái, dễ uống."], ["Tapas là gì?", "Là các món ăn nhỏ kiểu Tây Ban Nha, hợp nhâm nhi cùng bia."]]),
"bear-beer-xtra-strong": mk(
 "Bear Beer Xtra Strong là bia mạnh nồng độ 12%, vị đậm, ngọt ấm. Lon 500ml, dành cho người thích bia đậm.",
 ["Bia mạnh có nồng độ cao hơn bia thường, vị đậm và ấm. Bear Beer Xtra Strong có nồng độ 12%.", "Vì nồng độ cao, bạn nên uống chậm."],
 ["Hương thơm: mạch nha, trái cây chín.", "Vị: đậm, ngọt ấm.", "Hậu vị: dài và ấm."],
 ["Bạn nên uống chậm, kèm đồ ăn. Bia hợp với thịt nướng và món hầm. Không uống khi lái xe."],
 [["Bia 12% có mạnh không?", "Có, gần bằng nồng độ của một số loại vang, nên bạn uống chậm và có trách nhiệm."], ["Bia hợp người mới uống không?", "Không khuyến khích; bia nhẹ sẽ dễ uống hơn."]]),
"oettinger-strong-beer": mk(
 "Oettinger Strong Beer là bia mạnh của Đức, vị đậm và ấm. Lon 500ml, dành cho người thích bia đậm.",
 ["Oettinger là thương hiệu bia lớn của Đức, nổi tiếng với giá dễ tiếp cận và chất lượng ổn định. Bản Strong có nồng độ cao hơn bia thường.", "Bạn nên xem nhãn và uống chậm."],
 ["Hương thơm: mạch nha, trái cây chín.", "Vị: đậm, ấm, ngọt dịu.", "Hậu vị: vừa phải đến dài."],
 ["Bạn nên uống mát và chậm, kèm đồ ăn. Bia hợp với thịt nướng và món hầm."],
 [["Oettinger ở đâu?", "Là thương hiệu bia của Đức."], ["Bia mạnh có hợp người mới uống không?", "Không khuyến khích; bia nhẹ sẽ dễ uống hơn."]]),
"oettinger-weissbier": mk(
 "Oettinger Weissbier là bia lúa mì của Đức, thơm chuối và đinh hương, mượt và sảng khoái. Lon 500ml.",
 ["Weissbier là bia lúa mì đặc trưng của Đức, có thân mượt, ít đắng và hương trái cây từ men. Oettinger là thương hiệu bia lớn của Đức.", "Bia hợp thời tiết nóng."],
 ["Hương thơm: chuối, đinh hương.", "Vị: mượt, sảng khoái, ít đắng.", "Hậu vị: sạch, hơi ngọt."],
 ["Bạn nên uống mát khoảng 6 đến 8 độ C và rót vào ly cao. Bia hợp với xúc xích, salad và hải sản."],
 [["Weissbier là gì?", "Là bia lúa mì của Đức, mượt và thơm trái cây."], ["Bia có vị chuối thật không?", "Không có chuối, hương đến từ men làm bia."]]),
"merlion": mk(
 "Merlion là bia nhập khẩu vị nhẹ, sảng khoái, lon 500ml, hợp tụ họp và bữa ăn.",
 ["Merlion là dòng bia nhập khẩu dạng lon, có vị nhẹ và dễ uống. Bạn có thể uống lạnh cùng bữa ăn hoặc buổi tụ họp.", "Bia có giá dễ tiếp cận."],
 ["Hương thơm: mạch nha nhẹ.", "Vị: nhẹ, sảng khoái.", "Hậu vị: sạch."],
 [food("Bia hợp với món nướng, đồ chiên và món nhậu.")],
 [["Bia có hợp người mới uống không?", "Hợp, vì vị nhẹ và dễ uống."], ["Nên uống lạnh không?", "Có, bia lạnh sẽ sảng khoái hơn."]]),
};
