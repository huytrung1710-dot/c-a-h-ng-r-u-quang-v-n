// Bài mô tả chi tiết cho trang sản phẩm. Viết riêng cho Rượu Quang Vân (không sao chép từ website khác).
// Cấu trúc: lead (đoạn mở), sections [{ h, p:[...], ul:[...] }], faq [[câu hỏi, trả lời]].
// Ảnh được chèn xen kẽ sau từng mục: ảnh chụp thật (public/images/products/real/<slug>-N.webp) rồi tới ảnh sản phẩm.
module.exports = {
  'hennessy-xo': {
    lead: 'Hennessy XO là chai Cognac được nhiều người Việt biết đến nhất, thường xuất hiện trong những dịp trọng đại như ký kết hợp đồng, mừng thăng chức hay biếu tặng đối tác. Chai 700ml có nồng độ 40%, vị đầm, ấm và hậu rất dài, hợp với người thích thưởng thức chậm.',
    sections: [
      { h: 'Dấu ấn Hennessy XO từ năm 1870', p: [
        'XO là viết tắt của "Extra Old". Theo nhà sản xuất, Maurice Hennessy là người tạo ra Hennessy XO vào năm 1870 để dành riêng cho những người thân thiết, trước khi cách gọi XO trở thành tên một hạng Cognac trên toàn thế giới.',
        'Mỗi chai là sự phối trộn của rất nhiều loại eaux-de-vie (rượu tâm) có tuổi khác nhau, thường được nhắc tới trong khoảng từ 10 đến 30 năm ủ trong thùng gỗ sồi Pháp. Bậc thầy pha trộn của nhà Hennessy giữ cho hương vị mỗi mẻ rượu luôn đồng nhất qua từng năm.'] },
      { h: 'Hương vị Hennessy XO', p: ['Rượu có màu hổ phách đậm, ánh đồng. Khi nếm, các tầng hương mở ra lần lượt:'],
        ul: ['Hương thơm: gia vị ấm như quế, đinh hương, quyện với vỏ cam ngọt và chút hoa khô.',
             'Vị: đầy đặn, tròn, có cam sên, sô-cô-la đen và gỗ sồi, độ cay nhẹ của gia vị làm vị rượu thêm chiều sâu.',
             'Hậu vị: rất dài, ấm nơi cổ họng, còn đọng lại vị gỗ và trái cây khô khá lâu sau ngụm cuối.'] },
      { h: 'Diện mạo chai và hộp', p: [
        'Chai Hennessy XO có dáng tròn, vai rộng và đế nặng, thân chai dập nổi họa tiết chùm nho và lá nho. Cổ chai bọc đen, in chữ ký Hennessy, nhãn xoan có chữ "Cognac".',
        'Chai thường đi cùng hộp quà sang trọng nên rất hợp để biếu tặng. Khi cầm chai trên tay, bạn sẽ thấy rõ độ dày của thủy tinh và nét đúc nổi tinh xảo, khác hẳn hàng nhái.'] },
      { h: 'Cách thưởng thức Hennessy XO', p: ['Để cảm nhận trọn vẹn, bạn có thể thử các cách sau:'],
        ul: ['Uống nguyên chất (neat) trong ly tulip hoặc snifter, rót vừa phải, để rượu nghỉ vài phút rồi nhấp từng ngụm nhỏ.',
             'Thêm một viên đá lớn nếu thích vị dịu và mát hơn.',
             'Dùng cùng sô-cô-la đen, hạt khô hoặc phô mai lâu năm. Không nên pha với nước ngọt vì sẽ làm mất độ phức tạp của rượu.'] },
      { h: 'Hennessy XO hợp với dịp nào', p: [
        'Đây là lựa chọn quen thuộc của những người cần một món quà sang, dễ nhận ra thương hiệu: biếu sếp, đối tác, người lớn tuổi trong gia đình, hoặc để dành cho bữa tiệc quan trọng. Với người sưu tầm, chai XO còn có thể cất giữ lâu vì rượu đã đóng nút kín sẽ không hỏng.'] }
    ],
    faq: [
      ['Hennessy XO khác Hennessy VSOP chỗ nào?', 'XO được phối từ những eaux-de-vie ủ lâu hơn nên vị đầm, ấm và hậu dài hơn VSOP. VSOP trẻ, tươi và dễ uống hơn, giá cũng thấp hơn nhiều.'],
      ['Rượu mở nắp rồi bảo quản thế nào?', 'Đậy kín nắp, để chai thẳng đứng ở nơi mát, tránh ánh nắng trực tiếp. Rượu mạnh như Cognac giữ được hương vị khá lâu sau khi mở, nhưng nên dùng hết trong vài tháng để vị còn trọn.'],
      ['Mua Hennessy XO tại Nam Định ở đâu?', 'Bạn có thể ghé cửa hàng Rượu Quang Vân tại 59 Quang Trung, phường Nam Định để xem chai thật, hoặc nhắn Zalo để được tư vấn và giao tận nơi.']
    ]
  },

  'the-balvenie-12-nam-doublewood': {
    lead: 'The Balvenie 12 Năm DoubleWood là dòng Single Malt nổi tiếng của vùng Speyside, được ủ qua hai loại thùng khác nhau nên có vị mật ong và rượu sherry rất êm. Chai 700ml, nồng độ 40%, đi kèm ống đựng màu kem đặc trưng, hợp để tự thưởng thức lẫn làm quà biếu.',
    sections: [
      { h: 'The Balvenie và phương pháp ủ hai thùng', p: [
        'Nhà máy The Balvenie nằm tại Dufftown, vùng Speyside của Scotland, thuộc tập đoàn William Grant & Sons. Trên ống đựng rượu có ghi mốc "Est\'d 1892", cho thấy bề dày lịch sử của thương hiệu.',
        'DoubleWood có nghĩa là "hai loại gỗ". Rượu trước hết được ủ 12 năm trong thùng gỗ sồi từng đựng whisky truyền thống, sau đó chuyển sang thùng sherry (Oloroso) bằng gỗ sồi châu Âu để hoàn thiện thêm một thời gian. Nhờ vậy vị rượu vừa có độ mềm của thùng whisky, vừa có độ ngọt ấm của sherry.'] },
      { h: 'Hương vị Balvenie 12 DoubleWood', p: ['Rượu có màu hổ phách vàng đậm. Khi thưởng thức:'],
        ul: ['Hương thơm: mật ong, vani, trái cây khô và chút hương rượu sherry.',
             'Vị: mượt, tròn, vị ngọt của mật ong quyện với quế và hạt dẻ nhẹ.',
             'Hậu vị: vừa phải, ấm và êm, không gắt.'] },
      { h: 'Ống đựng và nhãn chai', p: [
        'Hộp của Balvenie 12 DoubleWood là một ống tròn màu kem, in tên "The Balvenie", chữ "DoubleWood", số tuổi 12 và hai ô "Whisky Oak", "Sherry Oak" nói lên cách ủ rượu.',
        'Nhãn chai có chữ ký của David Stewart, bậc thầy pha trộn (Malt Master) lâu năm của nhà máy. Mặt sau chai có đầy đủ thông tin sản phẩm, rất tiện để kiểm tra khi mua.'] },
      { h: 'Cách thưởng thức', p: ['Whisky Single Malt hợp nhất với cách uống đơn giản:'],
        ul: ['Uống nguyên chất trong ly Glencairn hoặc ly tulip nhỏ để hương thơm tụ lại.',
             'Thêm vài giọt nước hoặc một viên đá lớn nếu bạn thấy vị còn nồng.',
             'Dùng kèm hạt khô, chocolate đen hoặc bánh ngọt kiểu Anh.'] },
      { h: 'Phù hợp với ai', p: [
        'Balvenie 12 DoubleWood là bước vào thế giới Single Malt của nhiều người: vị dễ chịu, không khói than bùn, giá hợp lý. Nếu bạn cần một món quà lịch sự cho người thích whisky, ống đựng màu kem cũng rất bắt mắt.'] }
    ],
    faq: [
      ['Balvenie 12 DoubleWood là whisky blended hay single malt?', 'Đây là Single Malt, tức chỉ dùng mạch nha từ một nhà máy là The Balvenie.'],
      ['Uống Balvenie 12 với đá được không?', 'Được. Một viên đá lớn sẽ làm dịu vị rượu, nhưng nếu muốn cảm nhận hết hương, bạn nên thử uống nguyên chất trước.'],
      ['Có xem chai thật ở đâu?', 'Rượu Quang Vân có chai Balvenie 12 DoubleWood tại 59 Quang Trung, Nam Định. Ảnh chụp trong bài này là ảnh thật tại cửa hàng.']
    ]
  },

  'singleton-12-nam': {
    lead: 'Singleton 12 Năm (Singleton of Dufftown) là dòng Single Malt Speyside được nhiều người chọn để làm quen với whisky mạch nha. Rượu có vị trái cây chín và mật ngọt, uống mượt, hợp với cả người mới lẫn người đã quen rượu mạnh.',
    sections: [
      { h: 'Nguồn gốc và phong cách', p: [
        'Singleton được làm tại Dufftown, vùng Speyside, nổi tiếng với những chai whisky nhẹ nhàng và thơm trái cây. Chai 12 năm có nhãn màu xanh ngọc, in hình cá hồi nhỏ, rất dễ nhận ra trên kệ.',
        'Rượu được ủ tối thiểu 12 năm trong thùng gỗ sồi, đủ lâu để vị cồn dịu lại và nhường chỗ cho hương gỗ, vani và trái cây.'] },
      { h: 'Hương vị Singleton 12 Năm', p: ['Những ghi nhận thường gặp khi thưởng thức:'],
        ul: ['Hương thơm: trái cây chín như táo, lê, kèm mật ong và vani.',
             'Vị: mượt, tròn, ngọt dịu, có chút kẹo bơ cứng (toffee).',
             'Hậu vị: êm, vừa phải, để lại cảm giác ấm và dễ chịu.'] },
      { h: 'Hộp và nhãn chai', p: [
        'Hộp Singleton 12 màu xanh ngọc với dòng chữ "Luscious Nectar" (tạm dịch "mật ngọt đậm đà"), nhấn mạnh phong cách ngọt ngào của rượu. Chai và hộp có cùng tông màu nên khi đặt cạnh nhau rất đẹp mắt.'] },
      { h: 'Cách thưởng thức', p: ['Singleton 12 dễ uống theo nhiều cách:'],
        ul: ['Nguyên chất: rót một lượng vừa phải, nhấp từng ngụm nhỏ để cảm nhận vị trái cây.',
             'Thêm đá: một viên đá lớn giúp vị rượu mát và nhẹ hơn.',
             'Pha highball với soda và một lát chanh nếu bạn thích kiểu uống nhẹ nhàng.'] },
      { h: 'Phù hợp với ai', p: [
        'Chai này thích hợp làm quà tặng cho người mới tìm hiểu whisky, hoặc để dành cho các buổi gặp gỡ bạn bè vì giá dễ chịu mà hương vị vẫn đủ phong cách Single Malt.'] }
    ],
    faq: [
      ['Singleton 12 khác Singleton 15 chỗ nào?', 'Bản 15 năm được ủ lâu hơn nên vị đầm, sâu và hậu dài hơn bản 12 năm, giá cũng cao hơn.'],
      ['Singleton 12 có phải whisky khói than bùn không?', 'Không. Singleton thuộc phong cách Speyside, thiên về trái cây và mật ong, không có vị khói đậm.'],
      ['Mua Singleton 12 ở đâu tại Nam Định?', 'Bạn có thể đến Rượu Quang Vân, 59 Quang Trung, hoặc nhắn Zalo để được tư vấn. Ảnh chụp trong bài là ảnh thật tại cửa hàng.']
    ]
  },
  'hennessy-vsop': {
    lead: 'Hennessy VSOP là dòng Cognac tiêu biểu của nhà Hennessy, nổi tiếng với hương vị mềm mại, cân bằng và dễ làm quen. Chai 700ml, nồng độ 40%, mang hương trái cây chín, vani và gỗ sồi, hợp cho cả người mới uống Cognac lẫn người muốn một chai biếu có thương hiệu rõ ràng.',
    sections: [
      { h: 'Dấu ấn hoàng gia của Hennessy VSOP', p: [
        'Câu chuyện của Hennessy VSOP bắt đầu từ năm 1817. Theo nhà Hennessy, ông James Hennessy khi ấy đã pha trộn một dòng Cognac riêng theo yêu cầu của Thái tử nhiếp chính nước Anh, người sau này trở thành Vua George IV. Yêu cầu của hoàng gia là một loại Cognac "Very Superior Old Pale", tức rất thượng hạng và lâu năm. Từ đó cái tên VSOP ra đời và dần trở thành một hạng Cognac được cả thế giới dùng.',
        'Ngày nay, mỗi chai VSOP là sự phối trộn của nhiều loại eaux-de-vie (rượu tâm) chưng cất từ nho vùng Cognac của Pháp, ủ trong thùng gỗ sồi Pháp. Số lượng rượu tâm và độ tuổi cụ thể mỗi nguồn nói một khác, nên cửa hàng chỉ nêu điều chắc chắn: rượu được phối trộn từ nhiều mẻ có tuổi khác nhau để giữ hương vị ổn định qua từng năm.'
      ]},
      { h: 'Hương vị Hennessy VSOP', p: [
        'Rượu có màu vàng hổ phách ấm. Theo mô tả của nhà sản xuất, hương thơm gợi nhớ mơ ngọt, còn vị rượu nghiêng về vani mềm và gỗ sồi dịu. Khi thưởng thức, bạn có thể thấy:'
      ], ul: [
        'Hương thơm: trái cây chín như mơ, đào, thêm chút hoa và gia vị ngọt.',
        'Vị: tròn, mượt, nổi vani, caramel nhẹ và gỗ sồi, không gắt.',
        'Hậu vị: vừa phải, ấm và dịu, còn lại chút gỗ và gia vị ngọt.'
      ]},
      { h: 'Diện mạo chai và hộp quà', p: [
        'Chai Hennessy VSOP có dáng chai bầu tròn quen thuộc của hãng, thân thủy tinh dày, in nổi họa tiết chùm nho. Nhãn xoan ghi rõ tên dòng rượu "V.S.O.P", cổ chai bọc nhũ vàng. Phiên bản 700ml thường đi kèm hộp quà màu đỏ viền vàng, rất hợp để biếu tặng.',
        'Khi chọn mua, bạn nên cầm thử chai để thấy độ nặng của thủy tinh và nét nổi của họa tiết, đó là những chi tiết hàng giả khó làm đúng.'
      ]},
      { h: 'Cách thưởng thức Hennessy VSOP', p: [
        'VSOP linh hoạt hơn nhiều dòng Cognac cao tuổi, bạn có thể thử:'
      ], ul: [
        'Uống nguyên chất trong ly tulip hoặc snifter để cảm nhận hương trái cây và vani.',
        'Thêm một viên đá lớn cho vị mát và dịu hơn.',
        'Pha cùng nước tonic hoặc soda lạnh, thêm lát chanh cho một ly giải khát nhẹ.',
        'Dùng cùng sô-cô-la đen, hạt khô hoặc trái cây sấy.'
      ]},
      { h: 'Hennessy VSOP hợp với dịp nào', p: [
        'Đây là chai quen thuộc cho bữa tiệc gia đình, quà biếu Tết hay quà tặng bạn bè, đồng nghiệp. Giá dễ tiếp cận hơn XO nhưng vẫn mang tên một thương hiệu Cognac nổi tiếng, nên người nhận dễ nhận ra giá trị của món quà.'
      ]}
    ],
    faq: [
      ['Hennessy VSOP khác Hennessy VS chỗ nào?', 'VSOP được phối từ những eaux-de-vie ủ lâu hơn VS nên vị mượt, tròn và có thêm nốt vani, gỗ sồi. VS trẻ và đậm vị gỗ hơn, giá cũng thấp hơn.'],
      ['Rượu mở nắp rồi bảo quản thế nào?', 'Đậy kín nắp, để chai thẳng đứng ở nơi mát, tránh ánh nắng trực tiếp. Rượu mạnh như Cognac giữ được hương vị khá lâu sau khi mở, nhưng nên dùng hết trong vài tháng để vị còn trọn.'],
      ['Mua Hennessy VSOP tại Nam Định ở đâu?', 'Bạn có thể ghé cửa hàng Rượu Quang Vân tại 59 Quang Trung, phường Nam Định để xem chai thật, hoặc nhắn Zalo để được tư vấn và giao tận nơi.']
    ]
  },
  'hennessy-vs': {
    lead: 'Hennessy VS (Very Special) là dòng Cognac cơ bản của nhà Hennessy, thường được dùng để pha chế và uống cùng bạn bè nhờ vị đậm, ấm và giá dễ tiếp cận. Chai 700ml, nồng độ 40%, hợp cho người muốn thử một chai Cognac chính hãng không quá đắt.',
    sections: [
      { h: 'Hennessy VS là gì?', p: [
        'Nhà Hennessy do ông Richard Hennessy, người gốc Ireland, sáng lập tại vùng Cognac của Pháp vào năm 1765. Trên chai của hãng vẫn in dòng "Maison fondée en 1765" (nhà được thành lập năm 1765).',
        '"VS" là viết tắt của "Very Special". Theo quy định của vùng Cognac, rượu mang nhãn VS có độ tuổi tối thiểu 2 năm trong thùng gỗ sồi. Mỗi chai Hennessy VS là sự phối trộn của nhiều loại eaux-de-vie (rượu tâm) có tuổi khác nhau để giữ hương vị ổn định.'
      ]},
      { h: 'Hương vị Hennessy VS', p: [
        'Rượu có màu vàng hổ phách. Vị rượu trẻ, rõ gỗ sồi, đậm hơn so với VSOP, và có thể cảm nhận:'
      ], ul: [
        'Hương thơm: gỗ sồi, hạt khô và nho tươi.',
        'Vị: đậm, ấm, hơi cay nhẹ như tiêu đen.',
        'Hậu vị: vừa phải, ấm nơi cổ họng.'
      ]},
      { h: 'Diện mạo chai', p: [
        'Chai Hennessy VS giữ dáng bầu tròn, thân thủy tinh dày, in nổi họa tiết chùm nho giống các dòng cao hơn của hãng. Nhãn xoan ghi tên dòng rượu và dòng chữ "Cognac". Bạn nên cầm thử chai để thấy độ nặng của thủy tinh và nét nổi của họa tiết.'
      ]},
      { h: 'Cách thưởng thức Hennessy VS', p: [
        'Nhờ vị đậm, Hennessy VS hợp với nhiều cách uống:'
      ], ul: [
        'Uống cùng đá viên, thêm vài giọt nước cho vị dịu lại.',
        'Pha với soda, tonic hoặc nước chanh để có ly giải khát nhẹ.',
        'Làm nền cho cocktail Cognac quen thuộc như Sidecar hay Hennessy Sunrise.'
      ]},
      { h: 'Hennessy VS hợp với ai', p: [
        'Dòng VS hợp với người mới làm quen Cognac, tụ tập bạn bè hoặc muốn có chai Hennessy chính hãng với chi phí vừa phải. Nếu cần quà biếu trang trọng hơn, bạn nên cân nhắc VSOP hoặc XO.'
      ]}
    ],
    faq: [
      ['Hennessy VS và VSOP khác nhau thế nào?', 'VS trẻ hơn, vị đậm và rõ gỗ sồi. VSOP ủ lâu hơn nên mượt, tròn và có thêm nốt vani, giá cao hơn.'],
      ['Hennessy VS uống thế nào là ngon?', 'Bạn có thể uống với đá, pha soda hoặc tonic, hoặc dùng làm nền cho cocktail. Nếu uống nguyên chất, nên rót ít và nhấp từng ngụm nhỏ.'],
      ['Mua Hennessy VS tại Nam Định ở đâu?', 'Bạn có thể ghé cửa hàng Rượu Quang Vân tại 59 Quang Trung, phường Nam Định để xem chai thật, hoặc nhắn Zalo để được tư vấn và giao tận nơi.']
    ]
  },
};
