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
  }
};
