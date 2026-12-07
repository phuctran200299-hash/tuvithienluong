/* Tử Vi Thiên Lương — Dữ liệu và hiển thị bài viết
 *
 * Một trang duy nhất (bai-viet.html) làm hai việc:
 *   bai-viet.html              -> danh sách, lọc theo chuyên mục
 *   bai-viet.html#bai-<slug>   -> bài chi tiết
 * Dùng "#" chứ không tách thành nhiều file để giữ đúng bố cục bản demo đã chốt.
 *
 * Thân bài là mảng các khối [kiểu, nội dung]:
 *   p  đoạn văn   h  tiểu mục   ul/ol  danh sách   note  khối nhấn
 *   hours  lưới giờ âm lịch     table  [[tiêu đề...], [hàng...]]
 */
(function (root) {
  'use strict';

  var TAC_GIA = 'Thầy Thiên Lương';

  var POSTS = [
    /* ---- Mười bài chuyên mục "Góc nhìn Tử Vi" (bộ nội dung do bộ phận Marketing soạn) ---- */
    {
      slug: 'tu-vi-khong-phai-boi-toan-la-ban-do-tam-ly', cat: 'Góc nhìn Tử Vi', min: 7, date: '07/12/2026',
      title: 'Tử Vi chưa bao giờ là bói toán: lá số là bản đồ tâm lý của chính bạn',
      sapo: 'Nhiều người tìm đến Tử Vi với một câu hỏi duy nhất: “Tôi sẽ ra sao?”. Nhưng lá số chưa bao giờ được tạo ra để trả lời câu hỏi đó. Nó trả lời một câu hỏi sâu hơn: “Tôi là ai, và tôi đang vận hành như thế nào?”.',
      body: [
        ['p', 'Nhiều người tìm đến Tử Vi với một câu hỏi duy nhất: “Tôi sẽ ra sao?”. Nhưng lá số chưa bao giờ được tạo ra để trả lời câu hỏi đó. Nó trả lời một câu hỏi sâu hơn: “Tôi là ai, và tôi đang vận hành như thế nào?”.'],
        ['h', 'Một hiểu lầm kéo dài hàng trăm năm'],
        ['p', 'Trong tâm thức phổ thông, Tử Vi thường bị đặt chung chỗ với xem quẻ, xem bói: người xem đưa ngày giờ sinh, người luận “phán” chuyện giàu nghèo, hôn nhân, thọ yểu. Cách tiếp cận ấy khiến người nghe hoặc tin tuyệt đối, hoặc bác bỏ hoàn toàn. Cả hai thái độ đều bỏ lỡ giá trị thật của bộ môn.'],
        ['p', 'Tử Vi Đẩu Số là một hệ thống mô hình hóa. Từ thời điểm sinh, hệ thống an định vị trí của các tinh đẩu vào mười hai cung, mỗi cung tượng trưng cho một lĩnh vực của đời sống: bản thân, anh em, hôn phối, con cái, tài chính, sức khỏe, môi trường bên ngoài, bạn bè, sự nghiệp, nhà cửa, đời sống tinh thần, cha mẹ. Cái mà hệ thống ghi lại là cấu trúc, không phải sự kiện.'],
        ['h', 'Lá số ghi lại cấu trúc, không ghi lại kết cục'],
        ['p', 'Hãy hình dung lá số như bản vẽ kết cấu của một ngôi nhà. Bản vẽ cho biết đâu là cột chịu lực, đâu là khoảng trống, hướng nào đón gió. Nó không cho biết ai sẽ sống trong căn nhà ấy, họ bày biện ra sao, sống vui hay buồn. Phần đó thuộc về người ở.'],
        ['p', 'Cũng vậy, lá số cho thấy khuynh hướng: bạn phản ứng nhanh hay chậm trước áp lực, tìm kiếm an toàn hay thử thách, đặt giá trị vào thành tựu hay vào các mối quan hệ, lĩnh vực nào khiến bạn dồn nhiều cảm xúc nhất. Đó chính là ngôn ngữ của tâm lý học: động cơ, nhu cầu, cơ chế phòng vệ, mô thức hành vi.'],
        ['note', 'Lá số không nói bạn sẽ gặp chuyện gì. Lá số nói bạn sẽ gặp chuyện theo cách nào.'],
        ['h', 'Từ “đoán” sang “hiểu”'],
        ['p', 'Người luận giải theo lối bói toán đi tìm câu trả lời có hoặc không. Người luận giải theo lối tâm lý học đi tìm cơ chế: vì sao một người cứ lặp lại cùng một kiểu quan hệ, vì sao họ thành công ở môi trường này mà kiệt sức ở môi trường khác, vì sao một giai đoạn nào đó họ muốn đập bỏ mọi thứ để làm lại.'],
        ['p', 'Khi hiểu được cơ chế, con người có lựa chọn. Khi chỉ nghe một lời phán, con người chỉ có hai đường: chấp nhận hoặc sợ hãi. Tử Vi Thiên Lương chọn con đường thứ nhất, vì chỉ con đường ấy trả quyền làm chủ cuộc đời về cho chính người xem.'],
        ['h', 'Bản đồ không đi thay người lữ hành'],
        ['p', 'Một tấm bản đồ tốt giúp bạn biết địa hình phía trước có đèo dốc hay đồng bằng, nên mang theo gì, nên nghỉ ở đâu. Nhưng bản đồ không bước thay bạn, cũng không quyết định bạn đi đến đâu. Hai người có lá số tương đồng vẫn có thể sống hai cuộc đời rất khác, bởi giáo dục, môi trường, ý chí và những lựa chọn mỗi ngày.'],
        ['p', 'Vì thế, mọi buổi luận giải tại Tử Vi Thiên Lương kết thúc bằng câu hỏi: “Biết điều này rồi, bạn muốn làm gì với nó?”, chứ không kết thúc bằng một lời tiên đoán.'],
        ['h', 'Cam kết của Tử Vi Thiên Lương'],
        ['ul', ['Không phán định số phận, không gieo nỗi sợ, không bán các dịch vụ “giải hạn”.',
                'Mọi kết luận đều có lập luận: dựa trên sao nào, cung nào, quan hệ tam phương tứ chính ra sao.',
                'Đặt con người ở trung tâm: lá số là công cụ để hiểu mình, hiểu người, không phải để dán nhãn.']]
      ]
    },
    {
      slug: 'khong-co-sao-tot-khong-co-sao-xau', cat: 'Góc nhìn Tử Vi', min: 6, date: '07/12/2026',
      title: 'Không có ngôi sao tốt, không có ngôi sao xấu',
      sapo: '“Lá số tôi có sao xấu không?” là câu hỏi Thầy Thiên Lương nghe nhiều nhất. Câu trả lời luôn là: không có sao nào xấu cả. Chỉ có năng lượng được dùng đúng chỗ hoặc chưa đúng chỗ.',
      body: [
        ['p', '“Lá số tôi có sao xấu không?” là câu hỏi Thầy Thiên Lương nghe nhiều nhất. Câu trả lời luôn là: không có sao nào xấu cả. Chỉ có năng lượng được dùng đúng chỗ hoặc chưa đúng chỗ.'],
        ['h', 'Nhãn “cát – hung” đến từ đâu'],
        ['p', 'Các sách Tử Vi cổ được viết trong bối cảnh xã hội nông nghiệp và khoa cử. Thước đo thành công khi ấy khá hẹp: đỗ đạt, làm quan, gia đạo yên ổn, con cháu đông đủ. Ngôi sao nào hỗ trợ sự ổn định ấy được gọi là cát; ngôi sao nào gắn với biến động, cạnh tranh, rời bỏ quê hương thì bị gọi là hung.'],
        ['p', 'Thước đo ấy hợp lý với thời đại của nó, nhưng không còn đủ cho con người hôm nay. Một doanh nhân khởi nghiệp, một nghệ sĩ, một nhà nghiên cứu sống ở nước ngoài có thể đang dùng chính những năng lượng mà sách xưa xếp vào loại “hung” để tạo nên thành tựu của mình.'],
        ['h', 'Một ngôi sao, hai biểu hiện'],
        ['p', 'Mỗi tinh đẩu là một khuynh hướng tâm lý, và mọi khuynh hướng đều có hai mặt:'],
        ['ul', ['Thất Sát: khi trưởng thành là sự quyết liệt, dám nhận trách nhiệm ở tuyến đầu; khi chưa được dẫn dắt là bốc đồng, khó hợp tác.',
                'Thiên Đồng: một mặt là sự hòa nhã, biết tận hưởng, xoa dịu người xung quanh; mặt kia là thụ động, ngại va chạm.',
                'Cự Môn: một mặt là năng lực phân tích, chất vấn, đào sâu vấn đề; mặt kia là đa nghi, dễ vướng thị phi lời nói.',
                'Thiên Phủ: một mặt là năng lực quản trị, tích lũy, giữ gìn; mặt kia là bảo thủ, ngại thay đổi.']],
        ['p', 'Nhìn như vậy, ngay cả những ngôi sao được coi là “tốt” cũng có mặt trái, và những ngôi sao bị coi là “xấu” cũng có phẩm chất quý.'],
        ['note', 'Tốt hay xấu không nằm trong ngôi sao. Tốt hay xấu nằm trong quy ước và lựa chọn của mỗi người.'],
        ['h', 'Tốt xấu là quy ước của mỗi người'],
        ['p', 'Một người coi trọng sự an toàn sẽ thấy sao biến động là bất lợi. Một người khao khát trải nghiệm sẽ thấy chính ngôi sao ấy là động lực. Cùng một cấu hình lá số, kế toán trưởng và nhà thám hiểm sẽ đánh giá hoàn toàn khác nhau. Lá số trung lập; giá trị là do con người gán vào.'],
        ['h', 'Đọc lực, không đọc nhãn'],
        ['p', 'Thay vì hỏi “sao này tốt hay xấu”, người luận giải nghiêm túc hỏi: sao này mạnh hay yếu (miếu, vượng, đắc, hãm), được hỗ trợ hay bị xung phá từ tam phương tứ chính, nằm ở lĩnh vực nào của đời sống. Câu trả lời cho biết năng lượng ấy đang chảy thuận hay đang bị dồn nén, chứ không đưa ra phán quyết đạo đức về con người.'],
        ['h', 'Câu hỏi nên mang theo'],
        ['p', 'Lần tới khi nhìn lá số của mình, hãy thử đổi câu hỏi: “Ngôi sao này cho tôi năng lượng gì, và tôi đang dùng nó vào đâu?”. Đó là khởi đầu của việc dùng Tử Vi như một công cụ hiểu mình.']
      ]
    },
    {
      slug: 'luc-sat-tinh-nguon-nang-luong-chua-duoc-goi-ten', cat: 'Góc nhìn Tử Vi', min: 8, date: '07/12/2026',
      title: 'Lục sát tinh: những nguồn năng lượng chưa được gọi tên',
      sapo: 'Nghe đến sát tinh, nhiều người lo lắng. Thực ra, sáu ngôi sao này là những dòng năng lượng cường độ cao. Chúng chỉ gây tổn thương khi con người chưa nhận diện và chưa biết dẫn dắt chúng.',
      body: [
        ['p', 'Nghe đến sát tinh, nhiều người lo lắng. Thực ra, sáu ngôi sao này là những dòng năng lượng cường độ cao. Chúng chỉ gây tổn thương khi con người chưa nhận diện và chưa biết dẫn dắt chúng.'],
        ['h', 'Vì sao gọi là “sát”'],
        ['p', 'Chữ “sát” trong sách cổ hàm ý sự cắt đứt, va chạm, phá vỡ trạng thái cân bằng. Trong một xã hội đề cao sự ổn định, bất cứ điều gì phá vỡ cân bằng đều đáng ngại. Nhưng nhìn từ tâm lý học, phá vỡ cân bằng cũ là điều kiện để trưởng thành. Không có khủng hoảng, con người ít khi thay đổi.'],
        ['h', 'Kình Dương và Đà La: lực đẩy và lực bám'],
        ['p', 'Kình Dương là năng lượng tiến công trực diện: quyết đoán, cạnh tranh, dám đối đầu. Người có Kình Dương mạnh thường làm tốt ở môi trường đòi hỏi tốc độ và bản lĩnh, như kinh doanh, thể thao, phẫu thuật, pháp lý tranh tụng. Mặt cần quản trị là sự nóng nảy và xu hướng giải quyết bằng va chạm.'],
        ['p', 'Đà La là năng lượng bám đuổi, dai dẳng. Đó là sự kiên trì đến cùng, khả năng nghiền ngẫm một vấn đề trong thời gian dài. Mặt cần quản trị là sự trì trệ, ôm giữ cảm xúc cũ, khó buông.'],
        ['h', 'Hỏa Tinh và Linh Tinh: bùng nổ và âm ỉ'],
        ['p', 'Hỏa Tinh mang tính bùng phát: phản ứng nhanh, nhiệt huyết, truyền lửa cho người khác. Linh Tinh mang tính âm ỉ: nhạy cảm, tích tụ, khi bộc lộ thì sâu và lâu. Một bên giống ngọn lửa rơm, một bên giống than hồng. Cả hai đều là năng lượng cảm xúc mạnh, cần một kênh biểu đạt lành mạnh như vận động, sáng tạo, công việc có cường độ cao.'],
        ['h', 'Địa Không và Địa Kiếp: tư duy phá khung'],
        ['p', 'Địa Không gắn với sự trống rỗng, nhưng trống rỗng cũng là không gian cho ý tưởng mới. Người có Địa Không mạnh thường suy nghĩ khác lối mòn, có thiên hướng triết học, tâm linh, nghệ thuật, công nghệ. Địa Kiếp gắn với sự mất mát, nhưng cũng là khả năng chấp nhận rủi ro, dám đặt cược lớn. Bộ đôi này xuất hiện không ít trong lá số của những người khởi nghiệp và người sáng tạo.'],
        ['p', 'Mặt cần quản trị của Không Kiếp là sự thiếu thực tế và những quyết định tài chính vội vàng. Khi được đặt vào khuôn khổ kỷ luật, đây lại là nguồn đổi mới quý giá.'],
        ['note', 'Sát tinh không lấy đi điều gì của bạn. Sát tinh đòi hỏi bạn trưởng thành nhanh hơn người khác.'],
        ['h', 'Sát tinh trong bức tranh tổng thể'],
        ['p', 'Không bao giờ đọc một sát tinh tách rời. Cùng là Kình Dương, khi đi cùng chính tinh có tính kỷ luật và được cát tinh hội chiếu, nó trở thành bản lĩnh; khi rơi vào cung hãm, thiếu hỗ trợ, nó dễ biểu hiện thành xung đột. Người luận giải cần cân toàn bộ lực của tam phương tứ chính trước khi nói về bất kỳ ngôi sao nào.'],
        ['h', 'Gợi ý tự quan sát'],
        ['ul', ['Lá số của bạn có sát tinh ở cung nào? Đó thường là lĩnh vực bạn cảm thấy áp lực nhất, cũng là nơi bạn học được nhiều nhất.',
                'Bạn đang dùng năng lượng ấy để tấn công người khác, hay để vượt qua giới hạn của chính mình?',
                'Kênh nào giúp bạn xả năng lượng ấy một cách lành mạnh?']]
      ]
    },
    {
      slug: '14-chinh-tinh-14-cach-van-hanh-noi-tam', cat: 'Góc nhìn Tử Vi', min: 9, date: '07/12/2026',
      title: '14 chính tinh: 14 cách con người vận hành nội tâm',
      sapo: 'Mười bốn chính tinh là bộ khung của lá số Tử Vi. Nếu bỏ đi lớp nhãn cát hung, mỗi chính tinh hiện ra như một nguyên mẫu tâm lý: một động cơ cốt lõi chi phối cách con người suy nghĩ, cảm nhận và hành động.',
      body: [
        ['p', 'Mười bốn chính tinh là bộ khung của lá số Tử Vi. Nếu bỏ đi lớp nhãn cát hung, mỗi chính tinh hiện ra như một nguyên mẫu tâm lý: một động cơ cốt lõi chi phối cách con người suy nghĩ, cảm nhận và hành động.'],
        ['h', 'Hai chòm sao, hai nhịp vận hành'],
        ['p', 'Chính tinh chia thành hai nhóm. Nhóm Tử Vi gồm Tử Vi, Thiên Cơ, Thái Dương, Vũ Khúc, Thiên Đồng, Liêm Trinh. Nhóm Thiên Phủ gồm Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân. Có thể hiểu một cách giản lược: nhóm Tử Vi thiên về chủ động định hướng, nhóm Thiên Phủ thiên về tiếp nhận, tích lũy và chuyển hóa.'],
        ['h', 'Nhóm Tử Vi'],
        ['ul', ['Tử Vi – nhu cầu làm trung tâm và định hướng. Thế mạnh: tầm nhìn, khả năng tổ chức. Cần cân bằng: lòng tự tôn, nhu cầu được tôn trọng.',
                'Thiên Cơ – nhu cầu thấu hiểu và hoạch định. Thế mạnh: trí tuệ, mưu lược, linh hoạt. Cần cân bằng: suy nghĩ quá nhiều, thiếu quyết đoán.',
                'Thái Dương – nhu cầu tỏa sáng và cống hiến. Thế mạnh: nhiệt tình, rộng lượng, tinh thần phụng sự. Cần cân bằng: cho đi quá sức, dễ kiệt năng lượng.',
                'Vũ Khúc – nhu cầu kiểm soát nguồn lực. Thế mạnh: thực tế, kỷ luật, năng lực tài chính. Cần cân bằng: cứng nhắc, khô khan trong cảm xúc.',
                'Thiên Đồng – nhu cầu an yên và hài hòa. Thế mạnh: dễ chịu, biết tận hưởng, xoa dịu người khác. Cần cân bằng: ngại thử thách, thiếu động lực.',
                'Liêm Trinh – nhu cầu giữ chuẩn mực và chinh phục. Thế mạnh: nguyên tắc, sức hút, khả năng đàm phán. Cần cân bằng: mâu thuẫn nội tâm giữa lý trí và cảm xúc.']],
        ['h', 'Nhóm Thiên Phủ'],
        ['ul', ['Thiên Phủ – nhu cầu tích lũy và bảo toàn. Thế mạnh: quản trị, ổn định, đáng tin cậy. Cần cân bằng: bảo thủ, ngại rủi ro.',
                'Thái Âm – nhu cầu an toàn cảm xúc. Thế mạnh: tinh tế, chu đáo, giàu trực giác. Cần cân bằng: đa sầu, dễ thu mình.',
                'Tham Lang – nhu cầu trải nghiệm và ham muốn. Thế mạnh: đa tài, giao tiếp, sức sống mạnh. Cần cân bằng: phân tán, khó đủ đầy.',
                'Cự Môn – nhu cầu tìm ra sự thật. Thế mạnh: phân tích, biện luận, nghiên cứu. Cần cân bằng: hoài nghi, va chạm qua lời nói.',
                'Thiên Tướng – nhu cầu công bằng và hỗ trợ. Thế mạnh: phục vụ, hòa giải, giữ thể diện cho tập thể. Cần cân bằng: dễ chịu ảnh hưởng từ người khác.',
                'Thiên Lương – nhu cầu che chở và dẫn dắt. Thế mạnh: đạo đức, từ tâm, năng lực làm thầy. Cần cân bằng: xu hướng giảng giải, ôm việc của người khác.',
                'Thất Sát – nhu cầu tự chủ và chinh phục thử thách. Thế mạnh: dũng cảm, độc lập. Cần cân bằng: bốc đồng, khó chịu khuôn phép.',
                'Phá Quân – nhu cầu phá cũ dựng mới. Thế mạnh: đổi mới, dám làm lại từ đầu. Cần cân bằng: thiếu kiên nhẫn với những gì đang có.']],
        ['note', 'Không có chính tinh nào hơn chính tinh nào. Chỉ có những con đường khác nhau để trở thành chính mình.'],
        ['h', 'Lưu ý khi đọc'],
        ['p', 'Những mô tả trên là nét chung của từng nguyên mẫu. Trong lá số thật, chính tinh luôn đứng trong quan hệ: đồng cung với sao nào, độ sáng ra sao, tam phương tứ chính hỗ trợ hay xung phá, có Tứ Hóa tác động hay không. Vì vậy, đừng dùng bảng này để tự kết luận về bản thân. Hãy dùng nó như điểm khởi đầu của một cuộc đối thoại với chính mình.']
      ]
    },
    {
      slug: 'cung-menh-va-cung-than', cat: 'Góc nhìn Tử Vi', min: 7, date: '07/12/2026',
      title: 'Cung Mệnh và cung Thân: con người bẩm sinh và con người ta trở thành',
      sapo: 'Mỗi lá số có hai điểm tựa: cung Mệnh và cung Thân. Nếu Mệnh là hạt giống, thì Thân là hình dáng cái cây sau những năm tháng lớn lên giữa nắng gió cuộc đời.',
      body: [
        ['p', 'Mỗi lá số có hai điểm tựa: cung Mệnh và cung Thân. Nếu Mệnh là hạt giống, thì Thân là hình dáng cái cây sau những năm tháng lớn lên giữa nắng gió cuộc đời.'],
        ['h', 'Mệnh: bản tính nguyên sơ'],
        ['p', 'Cung Mệnh phản ánh khí chất bẩm sinh: cách bạn phản ứng tự nhiên trước thế giới khi chưa bị định hình nhiều bởi trải nghiệm. Đó là phần tính cách người thân quen nhận ra ở bạn từ khi còn nhỏ.'],
        ['h', 'Thân: con đường trưởng thành'],
        ['p', 'Cung Thân cho biết lĩnh vực nào của đời sống sẽ định hình bạn mạnh mẽ nhất khi bước vào tuổi trưởng thành. Theo kinh nghiệm truyền thống, ảnh hưởng của Thân rõ dần từ khoảng tuổi trung niên. Về mặt tâm lý, đây là nơi con người tìm thấy ý nghĩa và bản sắc trưởng thành của mình.'],
        ['p', 'Cung Thân luôn rơi vào một trong sáu vị trí: đồng cung với Mệnh, hoặc cư tại Phu Thê, Tài Bạch, Thiên Di, Quan Lộc, Phúc Đức.'],
        ['h', 'Sáu con đường trưởng thành'],
        ['ul', ['Mệnh Thân đồng cung: con người nhất quán, trưởng thành bằng việc khẳng định chính mình. Thách thức là sự cố chấp, ít chịu điều chỉnh.',
                'Thân cư Phu Thê: trưởng thành qua quan hệ gắn bó. Người bạn đời và các mối quan hệ thân mật là tấm gương lớn nhất giúp họ hiểu mình.',
                'Thân cư Tài Bạch: trưởng thành qua việc tạo dựng và quản trị nguồn lực. Tiền bạc với họ là thước đo năng lực và sự tự chủ.',
                'Thân cư Thiên Di: trưởng thành qua môi trường bên ngoài, sự dịch chuyển, giao tiếp xã hội. Họ thường bừng nở khi rời vùng an toàn.',
                'Thân cư Quan Lộc: trưởng thành qua sự nghiệp. Công việc là nơi họ định nghĩa giá trị bản thân.',
                'Thân cư Phúc Đức: trưởng thành qua đời sống tinh thần, giá trị gia tộc, sự an lạc nội tâm. Họ tìm ý nghĩa ở chiều sâu hơn là thành tựu bên ngoài.']],
        ['note', 'Mệnh là điểm xuất phát. Thân là nơi bạn chọn để trở thành phiên bản trưởng thành của mình.'],
        ['h', 'Khi Mệnh và Thân khác nhau'],
        ['p', 'Nếu cung Mệnh mang tính thận trọng mà cung Thân mang tính xông pha, người ấy có thể trải qua một bước chuyển rõ rệt: tuổi trẻ dè dặt, trung niên dấn thân. Hiểu được điều này giúp họ không phán xét bản thân ở giai đoạn trước, cũng không hoảng hốt khi chính mình thay đổi.'],
        ['h', 'Ứng dụng'],
        ['p', 'Biết cung Thân của mình, bạn biết nên đầu tư thời gian và tâm sức vào lĩnh vực nào để cảm thấy đời sống có ý nghĩa. Đây không phải là lời tiên tri; đây là một gợi ý định hướng dựa trên cấu trúc tâm lý của chính bạn.']
      ]
    },
    {
      slug: 'tu-hoa-bon-dong-chay-cua-tam', cat: 'Góc nhìn Tử Vi', min: 8, date: '07/12/2026',
      title: 'Tứ Hóa: bốn dòng chảy của tâm',
      sapo: 'Nếu chính tinh là “con người”, thì Tứ Hóa là “dòng chảy” cho biết năng lượng của con người ấy đang đổ về đâu. Đặc biệt, Hóa Kỵ, ngôi sao khiến nhiều người lo lắng nhất, lại là chìa khóa để hiểu bài học lớn của mỗi đời người.',
      body: [
        ['p', 'Nếu chính tinh là “con người”, thì Tứ Hóa là “dòng chảy” cho biết năng lượng của con người ấy đang đổ về đâu. Đặc biệt, Hóa Kỵ, ngôi sao khiến nhiều người lo lắng nhất, lại là chìa khóa để hiểu bài học lớn của mỗi đời người.'],
        ['h', 'Tứ Hóa là gì'],
        ['p', 'Tứ Hóa gồm Hóa Lộc, Hóa Quyền, Hóa Khoa và Hóa Kỵ, được an theo thiên can. Chúng không phải những ngôi sao độc lập mà là trạng thái biến hóa gắn lên một số tinh đẩu, làm thay đổi cách tinh đẩu ấy biểu hiện. Có thể hiểu Tứ Hóa như bốn kiểu chuyển động của tâm trí.'],
        ['h', 'Hóa Lộc: nơi dòng chảy thuận'],
        ['p', 'Hóa Lộc cho biết lĩnh vực mà bạn dễ đón nhận, dễ có cơ hội, làm việc với cảm giác tự nhiên và hứng thú. Đó là nơi “nước chảy”: nguồn lực tìm đến, các mối quan hệ dễ thuận. Điều cần lưu ý là cái gì đến dễ cũng dễ khiến ta chủ quan.'],
        ['h', 'Hóa Quyền: nơi muốn làm chủ'],
        ['p', 'Hóa Quyền cho biết lĩnh vực bạn muốn kiểm soát, muốn có tiếng nói quyết định. Năng lượng này tạo ra năng lực lãnh đạo và tinh thần trách nhiệm. Khi quá mức, nó trở thành áp đặt.'],
        ['h', 'Hóa Khoa: nơi muốn được công nhận'],
        ['p', 'Hóa Khoa gắn với danh tiếng, uy tín, sự hợp lý và chuẩn mực. Đó là lĩnh vực bạn mong được ghi nhận, thường tiếp cận bằng lý trí và sự chỉn chu. Mặt cần cân bằng là việc quá bận tâm đến hình ảnh.'],
        ['h', 'Hóa Kỵ: nơi bạn đặt nhiều tâm nhất'],
        ['p', 'Sách cổ thường coi Hóa Kỵ là trở ngại, thiếu hụt. Nhìn bằng tâm lý học, Hóa Kỵ là nơi bạn chấp trước, nơi bạn đầu tư cảm xúc nhiều nhất, cũng là nơi bạn cảm thấy “chưa đủ” dai dẳng nhất. Chính vì quá quan tâm, ta dễ lo âu, dễ kiểm soát, dễ thất vọng ở lĩnh vực ấy.'],
        ['p', 'Ví dụ, Hóa Kỵ nhập cung Phu Thê không có nghĩa “hôn nhân trắc trở”. Nó cho thấy người ấy đặt kỳ vọng rất lớn vào quan hệ đôi lứa, dễ nhạy cảm trước sự thờ ơ của người bạn đời. Khi nhận ra điều đó, họ có thể chủ động nói ra nhu cầu, thay vì chờ đợi rồi tổn thương.'],
        ['note', 'Hóa Kỵ không phải là nơi bạn mất mát. Hóa Kỵ là nơi bạn thương nhiều nhất, nên cũng đau nhiều nhất.'],
        ['h', 'Đọc Tứ Hóa như một câu chuyện'],
        ['p', 'Bốn hóa tinh trong lá số tạo thành một câu chuyện liền mạch: bạn dễ có điều gì, muốn nắm giữ điều gì, muốn được biết đến vì điều gì, và trăn trở nhất về điều gì. Khi kết hợp với đại vận và lưu niên, Tứ Hóa còn cho thấy trọng tâm cảm xúc thay đổi qua từng giai đoạn đời người. Đây là một trong những công cụ sắc bén nhất để luận giải tâm lý trên lá số.']
      ]
    },
    {
      slug: 'cung-phu-the-khong-phai-ban-an-hon-nhan', cat: 'Góc nhìn Tử Vi', min: 7, date: '07/12/2026',
      title: 'Cung Phu Thê không phải bản án hôn nhân',
      sapo: '“Cung Phu Thê của tôi có sát tinh, có phải tôi sẽ đổ vỡ?”. Đây là nỗi lo khiến không ít người mất ngủ sau một buổi xem Tử Vi. Câu trả lời là không. Cung Phu Thê là tấm gương, không phải bản án.',
      body: [
        ['p', '“Cung Phu Thê của tôi có sát tinh, có phải tôi sẽ đổ vỡ?”. Đây là nỗi lo khiến không ít người mất ngủ sau một buổi xem Tử Vi. Câu trả lời là không. Cung Phu Thê là tấm gương, không phải bản án.'],
        ['h', 'Cung Phu Thê thực sự phản ánh điều gì'],
        ['p', 'Cung Phu Thê mô tả ba điều: kiểu người bạn bị thu hút, nhu cầu cảm xúc của bạn trong quan hệ gắn bó, và cách bạn hiện diện khi ở bên người khác. Nói cách khác, nó phản ánh thế giới tình cảm bên trong của bạn nhiều hơn là chân dung người bạn đời.'],
        ['h', 'Sát tinh ở Phu Thê: cường độ, không phải đổ vỡ'],
        ['p', 'Khi cung Phu Thê có sát tinh hoặc Hóa Kỵ, điều đó thường cho thấy quan hệ gắn bó là lĩnh vực có cường độ cảm xúc cao: yêu mạnh, kỳ vọng nhiều, va chạm rõ. Những cặp đôi như vậy có thể xung đột nhiều hơn, nhưng cũng có thể gắn bó sâu sắc hơn nếu cả hai học được cách giao tiếp.'],
        ['p', 'Quan niệm “khắc phu, khắc thê” xuất phát từ xã hội mà hôn nhân là sự sắp đặt và người phụ nữ ít có tiếng nói. Áp nguyên quan niệm ấy vào đời sống hiện đại vừa thiếu cơ sở, vừa có thể gây tổn thương thực sự cho người nghe.'],
        ['note', 'Lá số không chọn người bạn đời thay bạn. Lá số giúp bạn hiểu mình cần gì để yêu một cách trưởng thành.'],
        ['h', 'Không bao giờ đọc Phu Thê một mình'],
        ['p', 'Theo nguyên tắc tam phương tứ chính, cung Phu Thê tam hợp với Thiên Di và Phúc Đức, xung chiếu với Quan Lộc. Điều này có ý nghĩa tâm lý rõ ràng: quan hệ đôi lứa chịu tác động từ môi trường xã hội (Thiên Di), từ nền tảng tinh thần và giá trị gia đình (Phúc Đức), và luôn ở thế cân bằng với sự nghiệp (Quan Lộc). Nhiều mâu thuẫn hôn nhân thực chất là mâu thuẫn giữa thời gian cho gia đình và thời gian cho công việc.'],
        ['h', 'Câu hỏi nên đặt ra'],
        ['ul', ['Tôi thường bị thu hút bởi kiểu người nào, và điều đó nói gì về nhu cầu của tôi?',
                'Trong quan hệ, tôi cần được an toàn, được tự do, hay được ngưỡng mộ?',
                'Tôi đang cân bằng giữa sự nghiệp và đời sống tình cảm ra sao?']],
        ['h', 'Về xem tuổi, so lá số'],
        ['p', 'Tại Tử Vi Thiên Lương, việc đối chiếu lá số của hai người không nhằm kết luận “hợp” hay “không hợp”. Mục đích là giúp mỗi người hiểu ngôn ngữ cảm xúc của người kia: ai cần không gian, ai cần sự xác nhận, ai phản ứng nhanh, ai cần thời gian. Hiểu nhau là nền tảng của mọi cuộc hôn nhân bền vững.']
      ]
    },
    {
      slug: 'dai-van-tieu-han-mua-cua-doi-nguoi', cat: 'Góc nhìn Tử Vi', min: 7, date: '07/12/2026',
      title: 'Đại vận và tiểu hạn: mùa của đời người',
      sapo: 'Không ai trách mùa đông vì nó lạnh. Ta chỉ chuẩn bị áo ấm. Đại vận và tiểu hạn trong Tử Vi cũng vậy: chúng cho biết mùa nào đang đến, để bạn chuẩn bị, không phải để bạn lo sợ.',
      body: [
        ['p', 'Không ai trách mùa đông vì nó lạnh. Ta chỉ chuẩn bị áo ấm. Đại vận và tiểu hạn trong Tử Vi cũng vậy: chúng cho biết mùa nào đang đến, để bạn chuẩn bị, không phải để bạn lo sợ.'],
        ['h', 'Lá số gốc và lá số chuyển động'],
        ['p', 'Lá số gốc mô tả cấu trúc tâm lý cố định. Nhưng con người không đứng yên. Mỗi giai đoạn đời người kích hoạt những phần khác nhau của cấu trúc ấy. Tử Vi diễn tả sự chuyển động này qua đại vận (mỗi giai đoạn mười năm) và tiểu hạn, lưu niên (từng năm).'],
        ['p', 'Đại vận khởi từ cung Mệnh, tuổi bắt đầu tùy theo Cục số: Thủy nhị cục khởi từ 2 tuổi, Mộc tam cục từ 3 tuổi, Kim tứ cục từ 4 tuổi, Thổ ngũ cục từ 5 tuổi, Hỏa lục cục từ 6 tuổi. Chiều đi thuận hay nghịch tùy theo âm dương của năm sinh và giới tính.'],
        ['h', 'Mỗi đại vận là một chủ đề sống'],
        ['p', 'Khi đại vận đi qua một cung, lĩnh vực của cung ấy trở thành chủ đề nổi bật của mười năm. Đại vận qua Quan Lộc thường là thời kỳ đặt trọng tâm vào sự nghiệp; qua Điền Trạch, câu chuyện nhà cửa, an cư nổi lên; qua Phúc Đức, con người hướng vào nội tâm, giá trị tinh thần. Hiểu chủ đề của từng giai đoạn giúp ta không đi ngược dòng chảy của chính mình.'],
        ['h', 'Vận “xấu” là mùa tái cấu trúc'],
        ['p', 'Những giai đoạn mà sách cổ gọi là vận xấu thường là thời kỳ sát tinh hoặc Hóa Kỵ tác động mạnh: áp lực tăng, cái cũ không còn phù hợp. Đó là mùa đông của đời người, khi cây rụng lá để dồn nhựa vào rễ. Nhiều người nhìn lại sẽ thấy chính những năm khó khăn nhất đã định hình con người vững vàng nhất của họ.'],
        ['note', 'Biết mùa không phải để trốn mùa. Biết mùa là để gieo đúng hạt, gặt đúng lúc.'],
        ['h', 'Dùng vận hạn một cách có trách nhiệm'],
        ['ul', ['Giai đoạn thuận: mở rộng, đầu tư, khởi sự những việc lớn, nhưng tránh chủ quan.',
                'Giai đoạn nhiều áp lực: củng cố nền tảng, rà soát rủi ro, chăm sóc sức khỏe và các mối quan hệ cốt lõi.',
                'Giai đoạn hướng nội: học tập, chiêm nghiệm, chuẩn bị cho chu kỳ tiếp theo.']],
        ['h', 'Lời cảnh tỉnh về “giải hạn”'],
        ['p', 'Không có nghi lễ nào thay đổi được cấu trúc thời gian. Điều thay đổi được là cách con người chuẩn bị và phản ứng. Tử Vi Thiên Lương không cung cấp dịch vụ giải hạn; chúng tôi giúp bạn hiểu giai đoạn mình đang đi qua và lập kế hoạch hành động phù hợp với nó.']
      ]
    },
    {
      slug: 'menh-vo-chinh-dieu-khoang-trong-de-tu-dinh-nghia', cat: 'Góc nhìn Tử Vi', min: 6, date: '07/12/2026',
      title: 'Mệnh vô chính diệu: khoảng trống để tự định nghĩa',
      sapo: 'Khi cung Mệnh không có chính tinh tọa thủ, nhiều người được nói rằng mình “mệnh yếu”, “thiếu chủ kiến”. Thực tế, đây là một trong những cấu trúc thú vị nhất của lá số.',
      body: [
        ['p', 'Khi cung Mệnh không có chính tinh tọa thủ, nhiều người được nói rằng mình “mệnh yếu”, “thiếu chủ kiến”. Thực tế, đây là một trong những cấu trúc thú vị nhất của lá số.'],
        ['h', 'Mệnh vô chính diệu là gì'],
        ['p', 'Mệnh vô chính diệu là trường hợp cung Mệnh không có chính tinh nào trong mười bốn chính tinh. Theo nguyên tắc luận giải, khi ấy ta mượn các chính tinh ở cung xung chiếu để luận, đồng thời xem xét kỹ các phụ tinh tại bản cung và lực hội chiếu từ tam phương.'],
        ['h', 'Không phải trống rỗng, mà là để ngỏ'],
        ['p', 'Về mặt tâm lý, cấu trúc này mô tả một bản sắc mở. Người có Mệnh vô chính diệu thường linh hoạt, dễ thích nghi với nhiều môi trường, có khả năng thấu cảm và đặt mình vào vị trí người khác. Họ có thể thử nhiều vai trò, nhiều lĩnh vực mà không bị một khuôn mẫu cố định trói buộc.'],
        ['p', 'Việc “mượn sao” từ cung đối diện cũng mang ý nghĩa đẹp: con người ấy nhận diện chính mình qua thế giới bên ngoài, qua các mối quan hệ và trải nghiệm. Môi trường có ảnh hưởng lớn đến họ, nên lựa chọn môi trường là lựa chọn quan trọng bậc nhất.'],
        ['note', 'Người khác được trao sẵn một bức chân dung. Người Mệnh vô chính diệu được trao một khung tranh trống và cây cọ.'],
        ['h', 'Thách thức cần nhận diện'],
        ['ul', ['Dễ chịu ảnh hưởng từ người xung quanh, đôi khi sống theo kỳ vọng của người khác.',
                'Có giai đoạn băn khoăn về câu hỏi “mình thực sự là ai”.',
                'Cần chủ động xây dựng hệ giá trị cá nhân làm điểm tựa.']],
        ['h', 'Định hướng phát triển'],
        ['p', 'Với cấu trúc này, điều quan trọng là chọn môi trường, người thầy và cộng đồng nuôi dưỡng mình. Khi có hệ giá trị rõ ràng, tính linh hoạt trở thành lợi thế lớn: họ hòa nhập nhanh, kết nối được nhiều kiểu người, chuyển đổi tốt trước biến động. Trong thời đại thay đổi liên tục, đây là năng lực đáng quý.']
      ]
    },
    {
      slug: 'di-xem-tu-vi-the-nao-cho-dung', cat: 'Góc nhìn Tử Vi', min: 6, date: '07/12/2026',
      title: 'Đi xem Tử Vi thế nào cho đúng: chuẩn bị gì trước buổi luận giải',
      sapo: 'Một buổi luận giải chất lượng phụ thuộc vào hai phía: người luận và người được luận. Chuẩn bị đúng giúp bạn mang về những hiểu biết có giá trị, thay vì những lời phán gây hoang mang.',
      body: [
        ['p', 'Một buổi luận giải chất lượng phụ thuộc vào hai phía: người luận và người được luận. Chuẩn bị đúng giúp bạn mang về những hiểu biết có giá trị, thay vì những lời phán gây hoang mang.'],
        ['h', 'Bước 1: Chuẩn bị thông tin chính xác'],
        ['ul', ['Ngày, tháng, năm sinh (ghi rõ dương lịch hay âm lịch).',
                'Giờ sinh càng chính xác càng tốt. Giờ sinh quyết định vị trí cung Mệnh, sai một canh giờ là thay đổi toàn bộ lá số.',
                'Giới tính và nơi sinh.',
                'Nếu không chắc giờ sinh, hãy nói rõ để người luận giải đối chiếu qua các sự kiện đã xảy ra.']],
        ['h', 'Bước 2: Đặt câu hỏi mở'],
        ['p', 'Câu hỏi đóng như “Năm nay tôi có lấy chồng không?” dẫn đến câu trả lời có hoặc không, và thường không giúp gì cho bạn. Câu hỏi mở như “Tôi cần hiểu gì về bản thân để xây dựng một mối quan hệ bền vững?” mở ra cuộc đối thoại có chiều sâu. Hãy chuẩn bị từ hai đến ba câu hỏi về những vấn đề bạn thực sự đang trăn trở.'],
        ['h', 'Bước 3: Nhận diện người luận giải có trách nhiệm'],
        ['p', 'Một người luận giải nghiêm túc sẽ:'],
        ['ul', ['Giải thích căn cứ cho mỗi nhận định: sao nào, cung nào, quan hệ ra sao.',
                'Nói về khuynh hướng và lựa chọn, không phán định kết cục.',
                'Không dọa dẫm về tai họa, bệnh tật, sinh tử.',
                'Không chào bán bùa chú, lễ giải hạn hay vật phẩm “hóa giải”.',
                'Tôn trọng quyền tự quyết của bạn.']],
        ['note', 'Một buổi luận giải tốt khiến bạn nhẹ lòng hơn và sáng suốt hơn, chứ không khiến bạn sợ hãi hơn.'],
        ['h', 'Bước 4: Ghi chép và kiểm chứng'],
        ['p', 'Hãy ghi lại những điểm chính của buổi luận giải và tự quan sát trong thời gian tiếp theo. Đây cũng là phương pháp làm việc của Tử Vi Thiên Lương: lưu trữ lá số, theo dõi và kiểm chứng lâu dài, để mỗi lời luận giải đều được đặt trên nền thực chứng chứ không trên suy đoán.'],
        ['h', 'Bạn sẽ nhận được gì tại Tử Vi Thiên Lương'],
        ['ul', ['Bức tranh tổng thể về cấu trúc tâm lý: thế mạnh, nhu cầu, điểm cần cân bằng.',
                'Phân tích giai đoạn vận hiện tại và chủ đề trọng tâm.',
                'Gợi ý hành động cụ thể, phù hợp với chính bạn.',
                'Bản luận giải trình bày rõ ràng, có căn cứ, để bạn đọc lại và đối chiếu.']]
      ]
    },

    /* ---- Ba bài đối chiếu trực tiếp với engine an sao của trang ---- */
    {
      slug: 'gio-sinh', cat: 'Trước khi xem lá số', min: 7, date: '18/11/2026',
      title: 'Giờ sinh quyết định cung Mệnh',
      sapo: 'Ngày sinh cho biết sao Tử Vi đứng ở đâu, còn giờ sinh quyết định cung Mệnh nằm ở cung nào. Sai một giờ là lá số nói về một người khác.',
      body: [
        ['p', 'Trong Tử Vi, ngày sinh cho biết sao Tử Vi đứng ở đâu, còn <b>giờ sinh quyết định cung Mệnh nằm ở cung nào</b>. Sai một giờ là cả mười hai cung xoay đi một nấc.'],
        ['h', 'Mười hai giờ âm lịch'],
        ['p', 'Một giờ âm lịch dài hai giờ đồng hồ, và <b>không</b> bắt đầu từ lúc 0 giờ. Giờ Tý vắt qua nửa đêm:'],
        ['hours', [['Tý', '23:00 – 00:59'], ['Sửu', '01:00 – 02:59'], ['Dần', '03:00 – 04:59'], ['Mão', '05:00 – 06:59'],
                   ['Thìn', '07:00 – 08:59'], ['Tỵ', '09:00 – 10:59'], ['Ngọ', '11:00 – 12:59'], ['Mùi', '13:00 – 14:59'],
                   ['Thân', '15:00 – 16:59'], ['Dậu', '17:00 – 18:59'], ['Tuất', '19:00 – 20:59'], ['Hợi', '21:00 – 22:59']]],
        ['p', 'Trang này quy mọi giờ sinh về <b>giờ Việt Nam (GMT+7)</b>.'],
        ['h', 'Cung Mệnh được an thế nào'],
        ['p', 'Quy tắc chỉ có hai bước, bạn có thể tự đếm trên lá số của mình:'],
        ['ol', ['Khởi từ cung <b>Dần</b>, đếm <b>thuận</b> đến tháng sinh âm lịch (tháng Giêng dừng ngay ở Dần, tháng Hai ở Mão…).',
                'Từ cung vừa dừng, đếm <b>nghịch</b> đến giờ sinh (giờ Tý đứng yên, giờ Sửu lùi một cung…). Cung dừng lại chính là <b>cung Mệnh</b>.']],
        ['p', 'Cung <b>Thân</b> an y hệt, chỉ khác bước hai đếm <b>thuận</b> thay vì nghịch. Mười một cung còn lại xếp lần lượt từ cung Mệnh theo chiều thuận của địa bàn: Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách, Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ.'],
        ['h', 'Lệch một giờ thì lá số đổi tới đâu'],
        ['p', 'Cùng một người sinh ngày <b>20/02/1999</b>, nam giới, chỉ đổi giờ sinh:'],
        ['table', [['Giờ sinh', 'Giờ âm', 'Mệnh tại', 'Thân cư', 'Cục'],
                   ['5 giờ sáng', 'Mão', 'Hợi', 'Thiên Di', 'Hỏa Lục Cục'],
                   ['7 giờ sáng', 'Thìn', 'Tuất', 'Tài Bạch', 'Hỏa Lục Cục'],
                   ['9 giờ sáng', 'Tỵ', 'Dậu', 'Phu Thê', 'Kim Tứ Cục']]],
        ['p', 'Cung Mệnh đổi kéo theo <b>tên của cả mười hai cung đổi</b>: chùm sao hôm qua nằm ở Quan Lộc thì hôm nay nằm ở Nô Bộc. Ở ví dụ trên, đổi từ 5 giờ sang 9 giờ còn làm <b>Cục đổi hẳn</b> từ Hỏa Lục sang Kim Tứ — sao Tử Vi đứng chỗ khác và tuổi khởi đại vận cũng khác.'],
        ['h', 'Sinh từ 23 giờ đến nửa đêm'],
        ['p', 'Đây là trường hợp dễ sai nhất. Giờ Tý bắt đầu từ 23:00, nên <b>một người sinh lúc 23 giờ 30 ngày mồng 5 được tính là giờ Tý của ngày mồng 6</b> — ngày âm và can chi ngày đều nhảy sang ngày hôm sau, trong khi giờ vẫn là giờ Tý. Vì sao Tử Vi an theo ngày sinh âm lịch, nhảy một ngày là lá số khác.'],
        ['p', 'Có trường phái không tính sang ngày mới. Trang này <b>mặc định tính sang ngày hôm sau</b>, và bạn có thể tắt trong mục <i>Tùy chọn an sao nâng cao</i> ngay dưới form.'],
        ['h', 'Cách đối chiếu lại giờ sinh'],
        ['ul', ['<b>Giấy chứng sinh của bệnh viện</b> — nguồn đáng tin nhất, thường ghi cả giờ và phút.',
                '<b>Giấy khai sinh bản gốc</b> — nhiều mẫu cũ có ghi giờ; bản trích lục đời sau thường cắt mất.',
                '<b>Sổ hộ sinh, sổ khám thai</b>, hoặc giấy ra viện của mẹ.',
                '<b>Trí nhớ của gia đình</b> — hỏi theo mốc sinh hoạt chứ đừng hỏi "mấy giờ": <i>lúc đó nhà đang ăn cơm trưa hay vừa dọn mâm?</i>, <i>trời đã sáng hẳn chưa?</i>. Người ta nhớ việc chứ ít ai nhớ con số.']],
        ['note', 'Nếu giờ sinh rơi sát ranh giới hai giờ âm — ví dụ 02:55 hay 03:05, 06:58 hay 07:02 — hãy lập cả hai lá số và nói rõ với Thầy khi luận giải.']
      ]
    },
    {
      slug: 'lich-am', cat: 'Trước khi xem lá số', min: 6, date: '18/11/2026',
      title: 'Vì sao lịch âm Việt Nam khác lịch âm Trung Quốc',
      sapo: 'Hai nước dùng cùng một phép tính nhưng khác múi giờ. Chỉ riêng chuyện đó đủ làm mùng 1 lệch một ngày, và có năm Tết lệch trọn một tháng.',
      body: [
        ['h', 'Lịch âm thực ra là lịch âm dương'],
        ['p', 'Lịch ta không đếm ngày suông mà bám vào hai hiện tượng thiên văn có thật:'],
        ['ul', ['<b>Điểm sóc</b> — thời khắc Mặt Trăng nằm giữa Trái Đất và Mặt Trời. Ngày chứa điểm sóc là <b>mùng 1</b>.',
                '<b>Trung khí</b> — 12 mốc trên đường đi biểu kiến của Mặt Trời (Vũ Thủy, Xuân Phân, Cốc Vũ…), dùng để đánh số tháng và tìm tháng nhuận.']],
        ['p', 'Cả hai đều là <b>một thời điểm</b>, không phải một ngày. Muốn biết nó rơi vào ngày nào thì phải quy về giờ địa phương — và ở đây hai nước tách nhau: <b>Việt Nam dùng GMT+7, Trung Quốc dùng GMT+8</b>.'],
        ['h', 'Một giờ đồng hồ đẩy lệch cả tháng'],
        ['p', 'Nếu điểm sóc rơi vào khoảng <b>23:00 – 23:59 giờ Việt Nam</b> thì ở Trung Quốc đồng hồ đã sang ngày hôm sau. Cùng một hiện tượng, hai nước ghi vào hai ngày khác nhau, nên <b>mùng 1 lệch một ngày</b> và cả tháng âm lệch theo.'],
        ['p', 'Chuyện đáng kể hơn nằm ở <b>tháng nhuận</b>. Một năm âm có 13 tháng khi trong năm xuất hiện một tháng <b>không chứa trung khí nào</b> — tháng đó thành tháng nhuận. Vì trung khí cũng là một thời điểm, lệch một giờ có thể đẩy nó từ ngày cuối tháng này sang ngày đầu tháng sau, và tháng nhuận nhảy sang chỗ khác — hoặc biến mất.'],
        ['h', 'Ví dụ: Tết 1985 lệch trọn một tháng'],
        ['p', 'Theo lịch Việt Nam (GMT+7), năm Giáp Tý 1984 <b>không có tháng nhuận</b>. Theo lịch Trung Quốc (GMT+8), năm đó <b>nhuận tháng 10</b> — dôi ra hẳn một tháng. Hệ quả:'],
        ['table', [['', 'Lịch Việt Nam (GMT+7)', 'Lịch Trung Quốc (GMT+8)'],
                   ['Nhuận năm 1984', 'Không có', 'Nhuận tháng 10'],
                   ['Mùng 1 Tết Ất Sửu', '21/01/1985', '20/02/1985']]],
        ['p', 'Một người sinh đầu tháng 2 năm 1985: theo lịch Việt Nam đã là <b>năm Ất Sửu</b>, theo lịch Trung Quốc vẫn còn là <b>năm Giáp Tý</b>. Can chi năm khác nhau thì Tứ Hóa khác, Lộc Tồn khác, đại vận khác — lá số lệch từ gốc chứ không phải lệch vài sao lẻ.'],
        ['h', 'Trang này tính theo lịch nào'],
        ['p', 'Lịch âm ở đây dùng thuật toán của <b>Hồ Ngọc Đức</b>, quy về <b>GMT+7</b>, tức là đúng cuốn lịch treo tường ở Việt Nam. Đó cũng là lịch mà trường phái Tử Vi Việt Nam dùng để an sao.'],
        ['p', 'Nếu bạn chỉ nhớ ngày âm, hãy chọn <i>Âm lịch</i> ngay trong form — trang sẽ đổi ngược ra ngày dương và hiện can chi năm để bạn đối chiếu. Nếu ngày âm đó chép từ một trang Trung Quốc, hãy đối chiếu lại bằng ngày dương: <b>ngày dương không bao giờ sai</b>.']
      ]
    },
    {
      slug: 'doc-la-so', cat: 'Trước khi xem lá số', min: 8, date: '18/11/2026',
      title: 'Đọc lá số: Mệnh, Thân, Cục và tam phương tứ chính',
      sapo: 'Một lá số có hơn một trăm sao, nhìn vào rất dễ rối. Bốn khái niệm dưới đây đủ để bạn biết mình đang nhìn vào đâu.',
      body: [
        ['h', '1. Mười hai cung'],
        ['p', 'Lá số là một địa bàn mười hai cung cố định theo chi (Tý, Sửu, Dần… Hợi). Cái thay đổi theo từng người là <b>tên cung</b> dán lên đó. Kể từ cung Mệnh, đếm thuận:'],
        ['table', [['Cung', 'Nói về', 'Cung', 'Nói về'],
                   ['Mệnh', 'Bản chất, tính cách gốc', 'Thiên Di', 'Ra ngoài, đi xa, người đời nhìn mình'],
                   ['Phụ Mẫu', 'Cha mẹ, bề trên', 'Tật Ách', 'Sức khỏe, tai nạn'],
                   ['Phúc Đức', 'Phúc phần, đời sống tinh thần', 'Tài Bạch', 'Tiền bạc'],
                   ['Điền Trạch', 'Nhà cửa, đất đai', 'Tử Tức', 'Con cái'],
                   ['Quan Lộc', 'Sự nghiệp, công danh', 'Phu Thê', 'Vợ chồng'],
                   ['Nô Bộc', 'Bạn bè, cấp dưới', 'Huynh Đệ', 'Anh chị em']]],
        ['h', '2. Mệnh và Thân'],
        ['p', 'Người ta hay nói <b>Mệnh là cái trời cho, Thân là cái mình làm ra</b>. Mệnh thiên về bẩm sinh và nửa đời trước; Thân là chỗ con người dồn sức, thường nặng dần về nửa đời sau.'],
        ['p', 'Thân không rơi tự do: nó <b>chỉ cư ở một trong sáu cung</b> — Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch, Phu Thê. Thân cư Mệnh là người trước sau như một; Thân cư Thiên Di là người làm nên ở ngoài quê; Thân cư Phu Thê là đời mình gắn chặt với người bạn đời. Trên lá số, cung giữ Thân có gắn nhãn <b>THÂN</b>.'],
        ['h', '3. Cục'],
        ['p', 'Cục lấy từ nạp âm của can–chi <b>cung Mệnh</b>, có năm loại. Nó không phải lời phán hay dở, mà là con số điều khiển hai thứ: sao Tử Vi đứng ở đâu (tính theo ngày sinh âm lịch), và <b>đại vận bắt đầu từ tuổi nào</b>:'],
        ['table', [['Cục', 'Số', 'Đại vận đầu bắt đầu'],
                   ['Thủy Nhị Cục', '2', '2 tuổi'], ['Mộc Tam Cục', '3', '3 tuổi'],
                   ['Kim Tứ Cục', '4', '4 tuổi'], ['Thổ Ngũ Cục', '5', '5 tuổi'],
                   ['Hỏa Lục Cục', '6', '6 tuổi']]],
        ['p', 'Mỗi đại vận kéo dài mười năm. Trên lá số, con số ở góc phải mỗi cung chính là tuổi khởi đại vận của cung đó.'],
        ['h', '4. Tam phương tứ chính'],
        ['p', 'Đây là chỗ dễ đọc sai nhất. <b>Không bao giờ đọc một cung đứng một mình.</b> Mỗi cung luôn được đọc cùng ba cung khác:'],
        ['ul', ['<b>Tam phương</b> — hai cung tam hợp, cách cung đang xem 4 cung và 8 cung.',
                '<b>Tứ chính</b> — thêm cung <b>xung chiếu</b>, nằm đối diện, cách 6 cung.']],
        ['p', 'Với cung Mệnh, tam phương tứ chính luôn là <b>Quan Lộc, Tài Bạch</b> và <b>Thiên Di</b>. Muốn hiểu một người thì phải xem cùng lúc: bản chất, sự nghiệp, tiền bạc và cách người đời nhìn họ.'],
        ['note', 'Trên lá số của trang này, rê chuột (hoặc chạm trên điện thoại) vào một cung là tam phương tứ chính của cung đó sáng lên, kèm tam giác tam hợp và nét đứt xung chiếu.'],
        ['h', 'Vài ký hiệu trên lá số'],
        ['ul', ['<b>14 chính tinh</b> in hoa ở giữa mỗi cung. Cung không có chính tinh nào gọi là <b>vô chính diệu</b> — khi luận, thường mượn chính tinh của cung xung chiếu.',
                '<b>(M) (V) (Đ) (B) (H)</b> là độ sáng của sao: Miếu, Vượng, Đắc, Bình, Hãm.',
                '<b>L.</b> là sao lưu niên của năm đang xem, <b>ĐV.</b> là sao đại vận.',
                '<b>Tuần</b> và <b>Triệt</b> nằm trên cạnh chung của hai cung, làm "nghẽn" sức của các sao trong cặp cung đó.']],
        ['h', 'Trình tự nên đọc'],
        ['ol', ['Cung <b>Mệnh</b> cùng tam phương tứ chính của nó.',
                'Cung giữ <b>Thân</b> — xem đời người dồn về đâu.',
                '<b>Đại vận</b> đang đi (10 năm).',
                '<b>Lưu niên</b> và <b>nguyệt hạn</b> — chuyện của năm và của tháng.']],
        ['note', 'Lá số là tấm bản đồ, không phải bản án. Nó cho biết địa hình, còn đi đường nào là chuyện của người cầm bản đồ.']
      ]
    },

    /* ---- Bốn bài theo bản demo đã chốt với khách ---- */
    {
      slug: 'tam-phuong-tu-chinh', cat: 'Phương pháp luận', min: 6, date: '12/11/2026',
      title: 'Đọc lá số theo tam phương tứ chính: vì sao không xét một cung đơn lẻ',
      sapo: 'Một cung chỉ là một góc nhìn. Bản cung, hai cung tam hợp và cung xung chiếu mới tạo thành bức tranh đủ để luận.',
      body: [
        ['p', 'Người mới học thường dừng ở câu hỏi: cung Mệnh có sao gì. Cách đọc đó bỏ qua phần lớn thông tin của lá số.'],
        ['h', 'Bốn cung, một hệ thống'],
        ['p', 'Tam phương tứ chính gồm bản cung, hai cung tam hợp và cung xung chiếu. Với Mệnh ở Ngọ, tam hợp là Dần và Tuất, xung chiếu là Tý. Sao ở bốn cung này cùng tác động lên bản cung, mức độ khác nhau.'],
        ['h', 'Đọc lực, không đọc nhãn'],
        ['p', 'Một chính tinh miếu địa được tam hợp hỗ trợ khác hẳn cùng chính tinh đó khi xung chiếu có sát tinh. Người luận cần cân lực các bên trước khi kết luận, thay vì đọc từng sao như đọc từ điển.'],
        ['p', 'Đây là nền của mọi buổi luận giải tại Tử Vi Thiên Lương: lập luận có căn cứ, nói rõ vì sao đi đến kết luận.']
      ]
    },
    {
      slug: 'sao-thien-luong', cat: 'Sao & Cung', min: 5, date: '05/11/2026',
      title: 'Thiên Lương: ngôi sao của người che chở',
      sapo: 'Thiên Lương thuộc Nam Đẩu, hóa khí là Ấm. Hiểu đúng sao này giúp hiểu vì sao có người sinh ra để làm thầy, làm chỗ dựa.',
      body: [
        ['p', 'Trong các chính tinh, Thiên Lương mang tính chất của bậc trưởng thượng: bao dung, nguyên tắc, thích bảo vệ người khác.'],
        ['h', 'Hóa khí là Ấm'],
        ['p', 'Ấm là che chở, là phúc ấm. Người có Thiên Lương đắc lực thường được quý nhân nâng đỡ và cũng có xu hướng nâng đỡ người khác. Đó là lý do sao này gắn với nghề thầy, nghề tư vấn, nghề y.'],
        ['h', 'Mặt trái cần biết'],
        ['p', 'Khi gặp sát tinh, tính bao bọc dễ thành áp đặt, thích dạy người. Luận Thiên Lương vì thế phải xét cung đóng và các sao đi cùng, không chỉ đọc mặt tốt.']
      ]
    },
    {
      slug: 'dai-van-10-nam', cat: 'Vận hạn', min: 7, date: '28/10/2026',
      title: 'Đại vận 10 năm: đọc như một chương sách, không phải một lời phán',
      sapo: 'Mỗi đại vận là bối cảnh của một giai đoạn. Biết mình đang ở chương nào giúp chọn việc đúng lúc, thay vì lo lắng vô căn cứ.',
      body: [
        ['p', 'Đại vận chuyển cung mỗi 10 năm. Cung đại vận cho biết chủ đề nổi bật của giai đoạn: tài chính, nhà đất, sự nghiệp hay các mối quan hệ.'],
        ['h', 'Bối cảnh trước, sự kiện sau'],
        ['p', 'Lưu niên và nguyệt hạn chỉ có nghĩa khi đặt trong đại vận. Một năm thuận trong đại vận khó khăn khác với một năm thuận trong đại vận hanh thông.'],
        ['h', 'Dùng đại vận để quyết định'],
        ['p', 'Câu hỏi đúng không phải năm nay tốt hay xấu, mà là giai đoạn này nên tập trung vào việc gì. Đó là cách Thầy hướng dẫn khách hàng đọc vận hạn.']
      ]
    },
    {
      slug: 'tu-vi-dung-nhan', cat: 'Ứng dụng kinh doanh', min: 6, date: '20/10/2026',
      title: 'Tử Vi trong dụng nhân: hiểu tính cách để giao đúng việc',
      sapo: 'Chủ doanh nghiệp không cần đoán người. Lá số là một công cụ tham khảo để hiểu sở trường và cách làm việc của nhân sự chủ chốt.',
      body: [
        ['p', 'Nhiều sai lầm trong quản trị nhân sự đến từ việc giao sai việc cho đúng người. Tử Vi cung cấp thêm một lăng kính để hiểu xu hướng hành xử.'],
        ['h', 'Đọc cung Mệnh và Quan Lộc'],
        ['p', 'Mệnh cho thấy khí chất; Quan Lộc cho thấy cách người đó làm việc và gánh trách nhiệm. Người hợp vai khai phá khác người hợp vai giữ nền.'],
        ['h', 'Tham khảo, không thay thế'],
        ['p', 'Lá số không thay cho phỏng vấn, đánh giá năng lực hay pháp luật lao động. Nó giúp nhà quản lý đặt câu hỏi tốt hơn khi bố trí con người.']
      ]
    }
  ];

  var CATS = ['Tất cả'].concat(POSTS.map(function (p) { return p.cat; })
    .filter(function (c, i, a) { return a.indexOf(c) === i; }));

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /** Tranh đầu bài: vẽ bằng SVG nội tuyến, không phải ảnh -> không thêm request nào */
  function artSvg(cat, i) {
    var pal = ['#3b1d5d', '#4c286e', '#5e3786', '#2a1546'];
    var x = 250 - (i % 4) * 40;
    return '<svg class="art" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="320" height="140" fill="' + pal[i % 4] + '"/>' +
      '<g fill="none" stroke="#c9a56b" stroke-opacity=".55">' +
      '<circle cx="' + x + '" cy="70" r="90"/><circle cx="' + x + '" cy="70" r="62"/>' +
      '<line x1="' + (x - 90) + '" y1="70" x2="' + (x + 90) + '" y2="70"/>' +
      '<line x1="' + x + '" y1="-20" x2="' + x + '" y2="160"/>' +
      '<path d="M' + x + ' 8 L' + (x + 54) + ' 102 L' + (x - 54) + ' 102 Z"/></g>' +
      '<text x="18" y="122" fill="#e8cf9f" font-family="Be Vietnam Pro,sans-serif" font-size="11" letter-spacing="2">' +
      esc(cat.toUpperCase()) + '</text></svg>';
  }

  /** Một khối thân bài -> HTML. Nội dung trong dữ liệu đã là HTML có kiểm soát. */
  function blockHtml(b) {
    var k = b[0], v = b[1];
    if (k === 'h') return '<h3>' + v + '</h3>';
    if (k === 'p') return '<p>' + v + '</p>';
    if (k === 'note') return '<p class="callout">' + v + '</p>';
    if (k === 'ul' || k === 'ol') {
      return '<' + k + '>' + v.map(function (li) { return '<li>' + li + '</li>'; }).join('') + '</' + k + '>';
    }
    if (k === 'hours') {
      return '<ul class="hour-grid">' + v.map(function (r) {
        return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></li>';
      }).join('') + '</ul>';
    }
    if (k === 'table') {
      var head = v[0], rows = v.slice(1);
      return '<div class="table-scroll"><table class="post-table"><thead><tr>' +
        head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + rows.map(function (r) {
          return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    }
    return '';
  }

  function cardHtml(p, i) {
    return '<a class="post" href="#bai-' + p.slug + '">' + artSvg(p.cat, i) +
      '<span class="body"><span class="eyebrow">' + esc(p.cat) + '</span>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<span class="sapo">' + esc(p.sapo) + '</span>' +
      '<span class="meta">' + esc(p.date) + ' · ' + p.min + ' phút đọc</span></span></a>';
  }

  function articleHtml(p, logo) {
    var rel = POSTS.filter(function (x) { return x !== p; }).slice(0, 3);
    return '<a class="back" href="bai-viet.html">← Tất cả bài viết</a>' +
      '<span class="eyebrow">' + esc(p.cat) + '</span>' +
      '<h1>' + esc(p.title) + '</h1>' +
      '<div class="byline"><img src="' + logo + '" alt="" width="40" height="40">' +
      '<span><b style="color:var(--tl-text)">' + esc(TAC_GIA) + '</b><br>' +
      esc(p.date) + ' · ' + p.min + ' phút đọc</span></div>' +
      '<div class="content">' + p.body.map(blockHtml).join('') + '</div>' +
      '<div class="panel endcta"><span class="eyebrow">Luận giải lá số của bạn</span>' +
      '<b style="font-size:17px">Muốn biết lá số của mình nói gì về điều này?</b>' +
      '<p class="muted" style="font-size:14px">Gửi lá số và câu hỏi, Thầy Thiên Lương sẽ luận giải trực tiếp.</p>' +
      '<a class="btn btn-gold" href="dat-lich.html">Đặt lịch luận giải</a></div>' +
      '<div class="rel"><span class="eyebrow">Bài liên quan</span>' +
      rel.map(function (r) { return '<a href="#bai-' + r.slug + '">' + esc(r.title) + '</a>'; }).join('') +
      '</div>';
  }

  root.TVTLPosts = {
    POSTS: POSTS, CATS: CATS,
    cardHtml: cardHtml, articleHtml: articleHtml, blockHtml: blockHtml, esc: esc,
    find: function (slug) {
      return POSTS.filter(function (p) { return p.slug === slug; })[0] || null;
    }
  };
})(this);
