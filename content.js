/* Nội dung ôn thi TOPIK II. Sửa hoặc thêm từ, ngữ pháp, câu hỏi ở file này. */
const VOC={
'Xã hội':[['저출산','tỷ lệ sinh thấp'],['고령화','già hóa (dân số)'],['인구','dân số'],['불평등','bất bình đẳng'],['차별','sự phân biệt đối xử'],['복지','phúc lợi'],['갈등','mâu thuẫn, xung đột'],['여론','dư luận'],['제도','chế độ, hệ thống'],['정책','chính sách'],['시행하다','thi hành, triển khai'],['규제','sự quản lý, hạn chế bằng quy định'],['1인 가구','hộ gia đình một người'],['세대','thế hệ']],
'Kinh tế':[['소비','tiêu dùng'],['소비자','người tiêu dùng'],['물가','vật giá'],['경기 침체','suy thoái kinh tế'],['수입','thu nhập; nhập khẩu'],['수출','xuất khẩu'],['투자','đầu tư'],['매출','doanh thu'],['이익','lợi nhuận, lợi ích'],['손해','thiệt hại, lỗ'],['비용','chi phí'],['절약하다','tiết kiệm'],['공급','cung (cung cấp)'],['수요','cầu (nhu cầu)']],
'Môi trường':[['오염','ô nhiễm'],['기후 변화','biến đổi khí hậu'],['지구 온난화','trái đất nóng lên'],['배출하다','thải ra'],['재활용','tái chế'],['일회용품','đồ dùng một lần'],['멸종','tuyệt chủng'],['자원','tài nguyên'],['보호하다','bảo vệ'],['친환경','thân thiện môi trường']],
'Khoa học':[['개발하다','phát triển, chế tạo'],['발명','phát minh'],['인공지능','trí tuệ nhân tạo'],['연구','nghiên cứu'],['실험','thí nghiệm'],['효과','hiệu quả'],['부작용','tác dụng phụ'],['정보','thông tin'],['활용하다','tận dụng, ứng dụng'],['발달','sự phát triển']],
'Công việc':[['능력','năng lực'],['경쟁','cạnh tranh'],['취업','có được việc làm'],['채용','tuyển dụng'],['지원하다','ứng tuyển; hỗ trợ'],['업무','công việc, nghiệp vụ'],['성과','thành quả'],['승진','thăng chức'],['퇴직','nghỉ việc, nghỉ hưu'],['경력','kinh nghiệm làm việc'],['자격증','chứng chỉ'],['성적','thành tích, điểm số']],
'Sức khỏe':[['증상','triệu chứng'],['질병','bệnh tật'],['예방하다','phòng ngừa'],['치료','điều trị'],['면역력','sức đề kháng'],['스트레스를 해소하다','giải tỏa căng thẳng'],['수면','giấc ngủ'],['섭취하다','hấp thụ, ăn uống vào']],
'Văn hóa':[['전통','truyền thống'],['공연','buổi biểu diễn'],['전시회','triển lãm'],['작품','tác phẩm'],['관객','khán giả'],['문화재','di sản văn hóa'],['유행','sự thịnh hành, mốt']],
'Cảm xúc – thái độ':[['실망하다','thất vọng'],['후회하다','hối hận'],['만족하다','hài lòng'],['당황하다','bối rối, luống cuống'],['부담스럽다','thấy áp lực, ngại'],['감동하다','cảm động'],['아쉽다','tiếc nuối'],['서운하다','chạnh lòng'],['긍정적','tích cực'],['부정적','tiêu cực'],['비판하다','phê phán'],['강조하다','nhấn mạnh'],['주장하다','khẳng định, chủ trương'],['우려하다','lo ngại']],
'Động từ hay gặp':[['증가하다','tăng'],['감소하다','giảm'],['차지하다','chiếm'],['유지하다','duy trì'],['향상되다','được nâng cao'],['해결하다','giải quyết'],['극복하다','vượt qua, khắc phục'],['겪다','trải qua (khó khăn)'],['영향을 미치다','gây ảnh hưởng'],['제시하다','đưa ra (ý kiến, giải pháp)'],['마련하다','chuẩn bị, xây dựng (biện pháp)'],['비롯되다','bắt nguồn từ'],['의존하다','phụ thuộc'],['줄이다','giảm bớt'],['늘리다','tăng thêm']],
'Phó từ':[['점차','dần dần'],['급격히','một cách đột ngột'],['꾸준히','đều đặn, bền bỉ'],['오히려','trái lại'],['반드시','nhất định'],['비록','mặc dù (비록 -지만)'],['결코','tuyệt nhiên không (+ phủ định)'],['차라리','thà'],['마침','vừa đúng lúc'],['게다가','hơn nữa'],['따라서','do đó'],['즉','tức là'],['당분간','tạm thời, trong thời gian tới']]
};

const GR=[
['Nguyên nhân','-는 바람에','Vì (việc bất ngờ) nên…, kết quả thường không mong muốn','버스를 놓치는 바람에 회의에 늦었다.','Vì lỡ xe buýt nên tôi trễ họp.','Vế sau ở quá khứ; không dùng với mệnh lệnh, rủ rê.'],
['Nguyên nhân','-(으)ㄴ/는 탓에','Tại vì… (đổ lỗi, kết quả xấu)','날씨가 추운 탓에 손님이 크게 줄었다.','Tại trời lạnh nên khách giảm hẳn.',''],
['Nguyên nhân','-(으)ㄴ 덕분에','Nhờ… (kết quả tốt)','선배가 도와준 덕분에 일을 일찍 끝냈다.','Nhờ tiền bối giúp nên tôi xong việc sớm.','Đối lập với 탓에.'],
['Nguyên nhân','-느라고','Vì mải làm… nên (không làm được việc khác)','발표 준비를 하느라고 잠을 못 잤다.','Vì mải chuẩn bị thuyết trình nên không ngủ được.','Hai vế cùng chủ ngữ; không gắn -았/었 trước -느라고.'],
['Nguyên nhân','-는 통에','Vì (tình huống ồn ào, lộn xộn) nên…','아이들이 떠드는 통에 집중할 수가 없었다.','Vì bọn trẻ làm ồn nên không thể tập trung.',''],
['Nguyên nhân','-길래','Vì thấy… nên (văn nói)','날씨가 좋길래 공원에 나갔다.','Thấy trời đẹp nên tôi ra công viên.','Vế sau là hành động của người nói.'],
['Nguyên nhân','-(으)ㄴ/는 만큼','Vì… nên (tương xứng); bằng mức','중요한 시험인 만큼 철저히 준비해야 한다.','Vì là kỳ thi quan trọng nên phải chuẩn bị kỹ.',''],
['Nguyên nhân','-(으)로 인해','Do, bởi (văn viết)','기후 변화로 인해 폭우가 잦아지고 있다.','Do biến đổi khí hậu, mưa lớn ngày càng thường xuyên.',''],
['Mục đích – dự định','-기 위해(서)','Để, nhằm','건강을 지키기 위해 매일 달린다.','Để giữ sức khỏe, tôi chạy mỗi ngày.',''],
['Mục đích – dự định','-고자','Nhằm, để (trang trọng)','문제를 해결하고자 회의를 열었다.','Đã mở cuộc họp nhằm giải quyết vấn đề.',''],
['Mục đích – dự định','-도록','Để (cho)…; đến mức','늦지 않도록 일찍 출발하세요.','Hãy xuất phát sớm để không bị trễ.',''],
['Mục đích – dự định','-(으)려던 참이다','Đang định… thì (vừa đúng lúc)','마침 전화하려던 참이었어요.','Tôi cũng vừa định gọi điện đây.',''],
['Mục đích – dự định','-(으)ㄹ까 하다','Đang tính, định (chưa chắc chắn)','주말에 등산이나 갈까 해요.','Cuối tuần tôi tính đi leo núi.',''],
['Điều kiện','-(으)ㄹ 경우(에)','Trong trường hợp','비가 올 경우 행사는 취소됩니다.','Trường hợp trời mưa, sự kiện sẽ bị hủy.',''],
['Điều kiện','-아/어야','Phải… thì mới','꾸준히 연습해야 실력이 는다.','Phải luyện đều đặn thì trình độ mới lên.',''],
['Điều kiện','-거든','Nếu… thì (vế sau là mệnh lệnh, đề nghị, ý định)','도착하거든 연락해 주세요.','Tới nơi thì liên lạc cho tôi nhé.',''],
['Điều kiện','-더라도','Cho dù… thì cũng','아무리 바쁘더라도 아침은 먹어야 한다.','Dù bận đến mấy cũng phải ăn sáng.',''],
['Điều kiện','-다 보면','Cứ (làm mãi)… thì sẽ','매일 듣다 보면 귀가 트일 거예요.','Cứ nghe mỗi ngày thì tai sẽ quen.',''],
['Điều kiện','-다가는','Cứ đà này… thì (kết quả xấu)','이렇게 늦게 자다가는 건강을 해칠 거야.','Cứ ngủ muộn thế này thì sẽ hại sức khỏe.',''],
['Đối lập – nhượng bộ','-(으)ㄴ/는데도','Mặc dù… vẫn','약을 먹었는데도 열이 내리지 않는다.','Đã uống thuốc mà sốt vẫn không hạ.',''],
['Đối lập – nhượng bộ','-는 반면(에)','Trái lại, ngược lại','이 집은 넓은 반면에 교통이 불편하다.','Căn nhà này rộng, ngược lại giao thông bất tiện.',''],
['Đối lập – nhượng bộ','-(으)ㄹ 뿐만 아니라','Không những… mà còn','그 식당은 맛있을 뿐만 아니라 값도 싸다.','Quán đó không những ngon mà còn rẻ.',''],
['Đối lập – nhượng bộ','-기는 하지만','…thì có… nhưng','힘들기는 하지만 보람이 있다.','Vất vả thì có vất vả nhưng đáng công.',''],
['Đối lập – nhượng bộ','-는 대신(에)','Thay vì…; bù lại','오늘 일찍 퇴근하는 대신 내일 일찍 출근할게요.','Hôm nay về sớm, bù lại mai tôi sẽ đi làm sớm.',''],
['Đối lập – nhượng bộ','-(ㄴ/는)다고 해도','Cho dù (có)…','지금 출발한다고 해도 제시간에 도착하기 어렵다.','Dù có xuất phát bây giờ cũng khó tới đúng giờ.',''],
['Phỏng đoán','-나 보다 / -(으)ㄴ가 보다','Có vẻ, chắc là (dựa vào điều nhìn thấy)','불이 꺼져 있는 걸 보니 아무도 없나 보다.','Thấy đèn tắt, chắc là không có ai.','Không dùng cho bản thân người nói.'],
['Phỏng đoán','-는 모양이다','Hình như (dựa vào quan sát)','표정을 보니 시험을 잘 본 모양이다.','Nhìn nét mặt thì hình như thi tốt.',''],
['Phỏng đoán','-(으)ㄹ 텐데','Chắc là… (nên/vậy mà)','많이 피곤할 텐데 좀 쉬세요.','Chắc mệt lắm, nghỉ chút đi.',''],
['Phỏng đoán','-(으)ㄹ지도 모르다','Không chừng, có thể','길이 막힐지도 모르니까 일찍 나가자.','Không chừng tắc đường, đi sớm thôi.',''],
['Phỏng đoán','-는 듯하다','Dường như (văn viết)','경기가 조금씩 회복되는 듯하다.','Kinh tế dường như đang hồi phục dần.',''],
['Phỏng đoán','-(으)ㄹ 리가 없다','Không lý nào','그 사람이 거짓말을 했을 리가 없다.','Không lý nào người đó nói dối.',''],
['Thời điểm – trạng thái','-는 김에','Nhân tiện','시내에 나간 김에 책도 샀다.','Nhân tiện ra phố, tôi mua luôn sách.','Với việc đã xảy ra dùng -(으)ㄴ 김에.'],
['Thời điểm – trạng thái','-는 대로','Ngay khi…; theo như','결과가 나오는 대로 알려 드리겠습니다.','Có kết quả là tôi sẽ báo ngay.',''],
['Thời điểm – trạng thái','-자마자','Ngay sau khi','집에 도착하자마자 잠이 들었다.','Vừa về đến nhà là ngủ thiếp đi.',''],
['Thời điểm – trạng thái','-(으)ㄴ 채(로)','Trong trạng thái giữ nguyên','창문을 연 채로 잠이 들었다.','Ngủ quên trong khi cửa sổ vẫn mở.',''],
['Thời điểm – trạng thái','-아/어 놓다','Làm sẵn (giữ nguyên kết quả)','손님이 오기 전에 음식을 만들어 놓았다.','Đã nấu sẵn đồ ăn trước khi khách tới.',''],
['Thời điểm – trạng thái','-았/었더니','Đã… thì (thấy kết quả)','아침에 운동을 했더니 하루 종일 상쾌했다.','Sáng tập thể dục nên cả ngày thấy sảng khoái.',''],
['Thời điểm – trạng thái','-다가','Đang… thì (chuyển sang việc khác)','책을 읽다가 잠이 들었다.','Đang đọc sách thì ngủ quên.',''],
['Thời điểm – trạng thái','-던','Hồi tưởng; việc đang dở','어제 먹던 빵이 어디 있지?','Cái bánh hôm qua ăn dở đâu rồi nhỉ?',''],
['Mức độ – kết quả','-(으)ㄹ 정도로','Đến mức','눈물이 날 정도로 감동적이었다.','Cảm động đến mức rơi nước mắt.',''],
['Mức độ – kết quả','-(으)ㄹ 만하다','Đáng để','이 책은 한 번쯤 읽어 볼 만하다.','Cuốn sách này đáng đọc thử một lần.',''],
['Mức độ – kết quả','-기 마련이다','Lẽ đương nhiên sẽ','누구나 실수를 하기 마련이다.','Ai cũng mắc lỗi, đó là lẽ thường.','Gần nghĩa: -는 법이다.'],
['Mức độ – kết quả','-(으)ㄹ 수밖에 없다','Đành phải; chắc chắn phải','막차가 끊겨서 택시를 탈 수밖에 없었다.','Hết chuyến cuối nên đành phải đi taxi.','Gần nghĩa: -지 않을 수 없다.'],
['Mức độ – kết quả','-기 십상이다','Dễ (gặp điều xấu)','준비 없이 시작하면 실패하기 십상이다.','Bắt đầu mà không chuẩn bị thì dễ thất bại.','Gần nghĩa: -기 쉽다.'],
['Mức độ – kết quả','-는 셈이다','Coi như là','열 명 중 아홉 명이 찬성했으니 거의 다 찬성한 셈이다.','Chín trên mười người tán thành, coi như gần như tất cả.',''],
['Mức độ – kết quả','-(으)ㄹ 뻔하다','Suýt nữa','늦잠을 자서 비행기를 놓칠 뻔했다.','Ngủ quên nên suýt lỡ máy bay.',''],
['Mức độ – kết quả','-고 말다','Rốt cuộc đã… (ngoài ý muốn)','참으려고 했지만 결국 울고 말았다.','Định kìm nén nhưng rốt cuộc đã khóc.',''],
['Mức độ – kết quả','-게 되다','Trở nên; được/bị (do hoàn cảnh)','회사 일 때문에 서울로 이사하게 되었다.','Vì việc công ty mà tôi chuyển lên Seoul.',''],
['Mức độ – kết quả','-(으)ㄹ 지경이다','Đến nông nỗi','너무 바빠서 밥 먹을 시간도 없을 지경이다.','Bận đến mức không có thời gian ăn.',''],
['Văn viết 53–54','-에 따르면','Theo (nguồn)','조사 결과에 따르면 직장인의 절반이 운동을 하지 않는다.','Theo kết quả khảo sát, một nửa người đi làm không tập thể dục.',''],
['Văn viết 53–54','-에 비해(서)','So với','작년에 비해 매출이 20% 증가했다.','So với năm ngoái, doanh thu tăng 20%.',''],
['Văn viết 53–54','-는 데(에)','Trong việc, cho việc','독서는 사고력을 키우는 데 도움이 된다.','Đọc sách giúp ích cho việc phát triển tư duy.',''],
['Văn viết 53–54','-(으)ㅁ에 따라','Theo (sự thay đổi)','기술이 발달함에 따라 생활이 편리해졌다.','Theo đà phát triển công nghệ, cuộc sống tiện lợi hơn.','']
];

const QZ=[
{t:'Chọn ngữ pháp',s:'갑자기 비가 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 우산을 사야 했다.',o:['오는 바람에','오더라도','오고자','오도록'],e:'-는 바람에: vì việc bất ngờ nên kết quả không mong muốn.'},
{t:'Chọn ngữ pháp',s:'시험 준비를 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 친구 생일 파티에 못 갔다.',o:['하느라고','하자마자','하더니','하다가는'],e:'-느라고: vì mải làm việc này nên không làm được việc khác.'},
{t:'Chọn ngữ pháp',s:'선생님께서 자세히 설명해 주신 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 문제를 쉽게 풀 수 있었다.',o:['덕분에','탓에','대신에','채로'],e:'Kết quả tốt → 덕분에. 탓에 dùng cho kết quả xấu.'},
{t:'Chọn ngữ pháp',s:'아무리 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 아침은 꼭 먹는 것이 좋다.',o:['바쁘더라도','바쁜 김에','바쁘길래','바쁜 덕분에'],e:'아무리 … -더라도: dù … đến mấy thì cũng.'},
{t:'Chọn ngữ pháp',s:'창문을 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 잠이 들어서 감기에 걸렸다.',o:['연 채로','열자마자','열고자','열 만큼'],e:'-(으)ㄴ 채로: giữ nguyên trạng thái cửa sổ đang mở.'},
{t:'Chọn ngữ pháp',s:'이 영화는 내용이 좋아서 한 번쯤 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;).',o:['볼 만하다','볼 뻔했다','보기 십상이다','볼 리가 없다'],e:'-(으)ㄹ 만하다: đáng để làm.'},
{t:'Chọn ngữ pháp',s:'매일 꾸준히 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 실력이 늘 거예요.',o:['연습하다 보면','연습하는 탓에','연습하던','연습한 채로'],e:'-다 보면: cứ làm mãi thì sẽ có kết quả.'},
{t:'Chọn ngữ pháp',s:'마트에 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 우유도 좀 사 와.',o:['가는 김에','가느라고','가는 바람에','가더니'],e:'-는 김에: nhân tiện làm việc này thì làm luôn việc kia.'},
{t:'Chọn câu gần nghĩa',s:'누구나 나이가 들면 체력이 <u>약해지기 마련이다</u>.',o:['약해지는 법이다','약해질 뻔했다','약해질 리가 없다','약해지는 척한다'],e:'-기 마련이다 = -는 법이다: lẽ đương nhiên.'},
{t:'Chọn câu gần nghĩa',s:'월급을 다 써 버려서 이번 달은 라면만 <u>먹을 수밖에 없다</u>.',o:['먹지 않을 수 없다','먹기로 했다','먹는 편이다','먹을 만하다'],e:'-(으)ㄹ 수밖에 없다 = -지 않을 수 없다: không còn cách nào khác.'},
{t:'Chọn câu gần nghĩa',s:'회의가 <u>끝나자마자</u> 연락 드리겠습니다.',o:['끝나는 대로','끝나는 대신','끝나는 탓에','끝나는 김에'],e:'-는 대로 (tương lai) = -자마자: ngay khi.'},
{t:'Chọn câu gần nghĩa',s:'이번 달 매출이 두 배로 늘었으니 목표를 <u>달성한 셈이다</u>.',o:['달성한 것과 마찬가지이다','달성할 리가 없다','달성하기 십상이다','달성할 뻔했다'],e:'-는 셈이다: coi như là, gần như bằng.'},
{t:'Chọn câu gần nghĩa',s:'날씨가 <u>좋길래</u> 공원에 산책하러 나갔다.',o:['좋아서','좋은데도','좋더라도','좋도록'],e:'-길래: vì (thấy) … nên = -아/어서.'},
{t:'Chọn câu gần nghĩa',s:'요즘 그 가수가 인기가 <u>많은 모양이다</u>.',o:['많은가 보다','많을 리가 없다','많기 마련이다','많은 척한다'],e:'-는 모양이다 ≈ -(으)ㄴ가 보다: phỏng đoán từ điều quan sát.'},
{t:'Chọn câu gần nghĩa',s:'준비 없이 시작하면 <u>실패하기 십상이다</u>.',o:['실패하기 쉽다','실패할 리 없다','실패할 만하다','실패한 셈이다'],e:'-기 십상이다 = -기 쉽다.'},
{t:'Từ vựng',s:'최근 1인 가구가 크게 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 편의점 도시락 매출도 늘고 있다.',o:['증가하면서','감소하면서','차지하면서','유지하면서'],e:'Doanh thu cũng tăng → hộ một người tăng: 증가하다.'},
{t:'Từ vựng',s:'정부는 미세먼지 문제를 해결하기 위한 대책을 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;).',o:['마련했다','겪었다','비롯했다','의존했다'],e:'대책을 마련하다: xây dựng biện pháp.'},
{t:'Từ vựng',s:'잠들기 전 스마트폰 사용은 수면에 나쁜 영향을 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 수 있다.',o:['미칠','줄일','차지할','극복할'],e:'영향을 미치다: gây ảnh hưởng.'},
{t:'Từ vựng',s:'그는 어려운 환경을 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 결국 꿈을 이루었다.',o:['극복하고','배출하고','섭취하고','시행하고'],e:'어려움을 극복하다: vượt qua khó khăn.'},
{t:'Từ vựng',s:'하루도 빠짐없이 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 운동을 했더니 건강이 좋아졌다.',o:['꾸준히','결코','차라리','비록'],e:'꾸준히: đều đặn, bền bỉ.'},
{t:'Từ vựng',s:'약을 먹었는데 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 증상이 더 심해졌다.',o:['오히려','마침','즉','반드시'],e:'오히려: trái lại (kết quả ngược mong đợi).'},
{t:'Đọc hiểu',p:'최근 점심시간을 이용해 운동을 하는 직장인이 늘고 있다. 퇴근 후에는 피곤하거나 약속이 있어 운동할 시간을 내기 어렵기 때문이다. 짧은 시간이라도 꾸준히 운동하면 업무 집중력도 높아진다고 한다.',s:'Chọn nội dung giống với đoạn văn.',o:['점심시간에 운동하는 직장인이 많아지고 있다.','퇴근 후에 운동하는 직장인이 더 많다.','짧은 운동은 건강에 효과가 없다.','운동을 하면 업무 시간이 줄어든다.'],e:'Câu đầu: 직장인이 늘고 있다 = 많아지고 있다.'},
{t:'Đọc hiểu',p:'카페에서 일회용 컵 대신 개인 컵을 사용하면 할인을 해 주는 곳이 많아졌다. 하지만 아직 이 제도를 모르는 사람이 많아 이용률은 높지 않다. 제도를 알리기 위한 노력이 더 필요하다.',s:'Chọn ý chính (중심 생각) của đoạn văn.',o:['개인 컵 할인 제도를 더 많이 알려야 한다.','카페에서 일회용 컵을 팔면 안 된다.','개인 컵은 가격이 너무 비싸다.','할인 제도를 없애야 한다.'],e:'Ý chính ở câu cuối: -기 위한 노력이 더 필요하다.'},
{t:'Đọc hiểu',p:'번역기의 성능이 좋아지면서 외국어를 배울 필요가 없다고 말하는 사람들이 있다. 그러나 번역기는 문화적 맥락이나 말하는 사람의 감정까지 정확하게 전달하지 못하는 경우가 많다. 따라서 외국어 학습은 여전히 중요하다.',s:'Chọn ý chính (중심 생각) của đoạn văn.',o:['외국어 학습은 여전히 필요하다.','번역기를 사용하지 말아야 한다.','번역기의 성능은 좋아지지 않았다.','외국어는 문화와 관계가 없다.'],e:'Sau 따라서 là kết luận của tác giả.'}
];

const DIC=[
['회의 자료는 내일 오전까지 보내 드릴게요.','Tài liệu họp tôi sẽ gửi trước sáng mai.',['회의 자료는 내일 오후까지 보내 드릴게요.','회의 자료는 오늘 오전까지 보내 드릴게요.','회의 자료를 내일 오전까지 보내 주세요.']],
['주말에 비가 온다고 해서 등산 계획을 취소했어요.','Nghe nói cuối tuần mưa nên tôi hủy kế hoạch leo núi.',['주말에 비가 온다고 해서 등산 계획을 연기했어요.','주말에 눈이 온다고 해서 등산 계획을 취소했어요.','주말에 비가 와서 등산 계획을 취소했어요.']],
['신청서를 작성하신 후에 이쪽 창구에 제출해 주세요.','Sau khi điền đơn, xin nộp ở quầy bên này.',['신청서를 작성하시기 전에 이쪽 창구에 제출해 주세요.','신청서를 작성하신 후에 저쪽 창구에 제출해 주세요.','신청서를 작성하신 후에 이메일로 제출해 주세요.']],
['요즘 혼자 사는 사람들이 늘면서 소포장 상품이 인기를 끌고 있습니다.','Người sống một mình tăng nên hàng đóng gói nhỏ đang được ưa chuộng.',['요즘 혼자 사는 사람들이 줄면서 소포장 상품이 인기를 잃고 있습니다.','요즘 혼자 사는 사람들이 늘면서 대용량 상품이 인기를 끌고 있습니다.','요즘 가족과 사는 사람들이 늘면서 소포장 상품이 인기를 끌고 있습니다.']],
['환불을 받으시려면 영수증을 꼭 가지고 오셔야 합니다.','Muốn hoàn tiền thì nhất định phải mang hóa đơn.',['교환을 받으시려면 영수증을 꼭 가지고 오셔야 합니다.','환불을 받으시려면 카드를 꼭 가지고 오셔야 합니다.','환불을 받으시려면 영수증이 없어도 됩니다.']],
['지난번에 말씀드린 일정이 변경되어 다시 연락드렸습니다.','Lịch trình lần trước đã thay đổi nên tôi liên lạc lại.',['지난번에 말씀드린 일정이 취소되어 다시 연락드렸습니다.','다음번에 말씀드릴 일정이 변경되어 다시 연락드렸습니다.','지난번에 말씀드린 장소가 변경되어 다시 연락드렸습니다.']],
['전문가들은 충분한 수면이 면역력을 높이는 데 도움이 된다고 말합니다.','Chuyên gia nói ngủ đủ giúp tăng sức đề kháng.',['전문가들은 충분한 운동이 면역력을 높이는 데 도움이 된다고 말합니다.','전문가들은 충분한 수면이 집중력을 높이는 데 도움이 된다고 말합니다.','전문가들은 부족한 수면이 면역력을 낮춘다고 말합니다.']],
['도서관 이용 시간이 다음 달부터 밤 열 시까지로 연장됩니다.','Từ tháng sau giờ mở thư viện kéo dài đến 10 giờ tối.',['도서관 이용 시간이 이번 달부터 밤 열 시까지로 연장됩니다.','도서관 이용 시간이 다음 달부터 밤 아홉 시까지로 연장됩니다.','도서관 이용 시간이 다음 달부터 밤 열 시까지로 단축됩니다.']],
['처음에는 어색했는데 지금은 동료들과 많이 친해졌어요.','Lúc đầu ngượng ngùng nhưng giờ đã thân với đồng nghiệp.',['처음에는 편했는데 지금은 동료들과 많이 어색해졌어요.','처음에는 어색했는데 지금은 친구들과 많이 친해졌어요.','처음부터 동료들과 많이 친했어요.']],
['기후 변화로 인해 여름철 폭우가 점점 잦아지고 있습니다.','Do biến đổi khí hậu, mưa lớn mùa hè ngày càng thường xuyên.',['기후 변화로 인해 겨울철 폭설이 점점 잦아지고 있습니다.','기후 변화로 인해 여름철 폭우가 점점 줄어들고 있습니다.','기후 변화로 인해 여름철 가뭄이 점점 잦아지고 있습니다.']],
['이번 행사는 지역 주민이라면 누구나 무료로 참여할 수 있습니다.','Cư dân địa phương ai cũng có thể tham gia miễn phí.',['이번 행사는 지역 주민만 유료로 참여할 수 있습니다.','이번 행사는 학생이라면 누구나 무료로 참여할 수 있습니다.','이번 행사는 지역 주민이라면 누구나 할인을 받을 수 있습니다.']],
['택배가 아직 안 와서 배송 조회를 해 봤는데요.','Bưu kiện chưa tới nên tôi đã thử tra cứu vận chuyển.',['택배가 벌써 와서 배송 조회를 해 봤는데요.','택배가 아직 안 와서 고객 센터에 전화해 봤는데요.','택배를 아직 안 보내서 배송 조회를 해 봤는데요.']],
['회사 근처로 이사를 하니까 출퇴근 시간이 많이 줄었어요.','Chuyển nhà gần công ty nên thời gian đi lại giảm nhiều.',['회사 근처로 이사를 하니까 출퇴근 시간이 많이 늘었어요.','학교 근처로 이사를 하니까 등하교 시간이 많이 줄었어요.','회사 근처로 이사를 하니까 생활비가 많이 줄었어요.']],
['이 제품은 친환경 소재로 만들어져서 환경 오염을 줄일 수 있습니다.','Sản phẩm làm từ vật liệu thân thiện nên giảm ô nhiễm.',['이 제품은 친환경 소재로 만들어져서 가격이 저렴합니다.','이 제품은 재활용 소재로 만들어져서 환경 오염을 줄일 수 있습니다.','이 제품은 플라스틱으로 만들어져서 환경 오염을 일으킬 수 있습니다.']],
['발표 준비를 하느라고 어젯밤에 거의 못 잤어요.','Vì mải chuẩn bị thuyết trình nên đêm qua gần như không ngủ.',['발표 준비를 하느라고 오늘 아침에 거의 못 먹었어요.','발표 준비를 다 해서 어젯밤에 푹 잤어요.','시험 준비를 하느라고 어젯밤에 거의 못 잤어요.']],
['마라톤 대회에 참가하려면 이번 주까지 신청해야 한대요.','Nghe nói muốn tham gia giải marathon phải đăng ký trong tuần này.',['마라톤 대회에 참가하려면 다음 주까지 신청해야 한대요.','마라톤 대회를 구경하려면 이번 주까지 신청해야 한대요.','마라톤 대회에 참가하려면 이번 주까지 연습해야 한대요.']],
['고객님, 죄송하지만 그 상품은 현재 품절입니다.','Thưa quý khách, xin lỗi, sản phẩm đó hiện đã hết hàng.',['고객님, 죄송하지만 그 상품은 현재 할인 중이 아닙니다.','고객님, 그 상품은 현재 재고가 많이 남아 있습니다.','고객님, 죄송하지만 그 상품은 내일 입고될 예정입니다.']],
['면접을 볼 때는 자신의 경험을 구체적으로 말하는 것이 좋습니다.','Khi phỏng vấn nên nói cụ thể về kinh nghiệm của mình.',['면접을 볼 때는 자신의 경험을 간단하게 말하는 것이 좋습니다.','면접을 볼 때는 자신의 장점을 구체적으로 말하는 것이 좋습니다.','면접을 준비할 때는 다른 사람의 경험을 참고하는 것이 좋습니다.']]
];

const WP=[
{n:'53 · Người đi làm chạy bộ',k:53,p:'다음은 ‘20~30대 직장인의 달리기 참여율’에 대한 자료이다. 이 내용을 200~300자의 글로 쓰시오.',d:['참여율: 2016년 12% → 2021년 21% → 2026년 34%','이유: 스트레스 해소 45%, 건강 관리 38%, 새로운 사람과의 만남 17%','전망: 2030년 40% 이상 예상'],f:'Số liệu là ví dụ do trang tự đặt để luyện viết.'},
{n:'53 · Mua sắm trực tuyến',k:53,p:'다음은 ‘온라인 쇼핑 이용 금액 변화’에 대한 자료이다. 이 내용을 200~300자의 글로 쓰시오.',d:['이용 금액: 2015년 50조 원 → 2025년 200조 원','증가 원인: 스마트폰 보급, 빠른 배송 서비스','문제점: 포장 쓰레기 증가'],f:'Số liệu là ví dụ do trang tự đặt để luyện viết.'},
{n:'54 · Học ngoại ngữ thời AI',k:54,p:'인공지능 번역기가 발달하면서 외국어를 배울 필요가 없다는 의견이 있다. 아래의 내용을 중심으로 자신의 생각을 600~700자로 쓰시오.',d:['외국어 학습이 여전히 필요한 이유는 무엇인가?','인공지능 번역기의 한계는 무엇인가?','앞으로 외국어 학습은 어떻게 해야 하는가?']},
{n:'54 · Hộ gia đình một người',k:54,p:'최근 1인 가구가 빠르게 증가하고 있다. 아래의 내용을 중심으로 자신의 생각을 600~700자로 쓰시오.',d:['1인 가구가 증가하는 원인은 무엇인가?','1인 가구 증가로 생기는 문제는 무엇인가?','이를 해결하기 위한 방안은 무엇인가?']},
{n:'54 · Sức mạnh của lời khen',k:54,p:'칭찬은 사람을 변화시키는 힘이 있다. 아래의 내용을 중심으로 자신의 생각을 600~700자로 쓰시오.',d:['칭찬의 긍정적인 효과는 무엇인가?','잘못된 칭찬은 어떤 문제를 일으키는가?','올바른 칭찬 방법은 무엇인가?']},
{n:'54 · Cạnh tranh và phát triển',k:54,p:'현대 사회에서 경쟁은 피할 수 없다. 아래의 내용을 중심으로 자신의 생각을 600~700자로 쓰시오.',d:['경쟁의 긍정적인 면은 무엇인가?','지나친 경쟁의 문제점은 무엇인가?','바람직한 경쟁을 위해 필요한 것은 무엇인가?']},
{n:'54 · Mạng xã hội',k:54,p:'SNS 사용이 일상생활의 일부가 되었다. 아래의 내용을 중심으로 자신의 생각을 600~700자로 쓰시오.',d:['SNS의 장점은 무엇인가?','SNS 사용으로 생기는 문제는 무엇인가?','SNS를 바람직하게 사용하는 방법은 무엇인가?']}
];

const P53=['○○에서 20~30대 성인 1,000명을 대상으로 ‘…’에 대해 조사하였다.','조사 결과, …은/는 2016년 12%에서 2026년 34%로 크게 증가한 것으로 나타났다.','10년 사이에 약 세 배 가까이 증가하였다.','이유로는 ‘…’이/가 45%로 가장 높았고, 이어서 ‘…’이/가 38%로 뒤를 이었다.','반면 ‘…’은/는 17%에 그쳤다.','이러한 변화의 원인으로는 첫째 …, 둘째 …을/를 들 수 있다.','이러한 추세가 계속된다면 2030년에는 …에 이를 것으로 전망된다.'];
const P54=['[Mở bài] 최근 …에 대한 관심이 높아지고 있다.','[Mở bài] …은/는 우리 사회의 중요한 문제로 떠오르고 있다.','[Mở bài] 그렇다면 …은/는 왜 필요하며, 어떻게 해야 할까?','[Thân bài] 먼저 …이/가 필요한 이유는 다음과 같다.','[Thân bài] 첫째, … 둘째, … 마지막으로 …','[Thân bài] 물론 …(으)ㄴ/는 측면도 있다. 그러나 …','[Thân bài] 예를 들어 …(으)ㄴ/는 경우를 생각해 볼 수 있다.','[Thân bài] 이를 위해서는 무엇보다 …이/가 중요하다.','[Kết bài] 지금까지 …에 대해 살펴보았다.','[Kết bài] 따라서 개인과 사회가 함께 노력해야 할 것이다.'];
const CONV=[['합니다 / 해요','한다'],['먹어요 / 먹습니다','먹는다'],['좋아요 / 좋습니다','좋다'],['학생이에요','학생이다'],['했어요','했다'],['할 거예요','할 것이다'],['해야 돼요','해야 한다'],['안 돼요','안 된다'],['하는 거예요','하는 것이다'],['그렇지 않아요?','그렇지 않은가?'],['저는 / 제 생각에는','나는 / 필자는 (hoặc lược bỏ chủ ngữ)']];


/* ===== Bổ sung nội dung ===== */
const VOC2={
'Xã hội':[['사회 현상','hiện tượng xã hội'],['출산율','tỷ lệ sinh'],['평균 수명','tuổi thọ trung bình'],['노인','người cao tuổi'],['청년','thanh niên'],['실업률','tỷ lệ thất nghiệp'],['이민','di cư, nhập cư'],['다문화 가정','gia đình đa văn hóa'],['공동체','cộng đồng'],['이웃','hàng xóm'],['봉사 활동','hoạt động tình nguyện'],['기부','quyên góp'],['시민','công dân'],['권리','quyền lợi'],['의무','nghĩa vụ'],['법','luật'],['범죄','tội phạm'],['안전','an toàn'],['사고','tai nạn'],['재난','thảm họa'],['대책','đối sách, biện pháp'],['해결책','giải pháp'],['개선하다','cải thiện'],['도입하다','đưa vào áp dụng'],['실시하다','thực hiện, tiến hành'],['발생하다','phát sinh, xảy ra'],['확산되다','lan rộng'],['인식','nhận thức'],['편견','định kiến'],['가치관','giá trị quan'],['개인주의','chủ nghĩa cá nhân'],['소통','sự giao tiếp, thấu hiểu'],['배려','sự quan tâm, chu đáo'],['양보하다','nhường'],['협력','hợp tác'],['대중교통','phương tiện công cộng'],['교통 체증','tắc đường'],['주거','nhà ở, cư trú'],['집값','giá nhà'],['도시화','đô thị hóa'],['농촌','nông thôn']],
'Kinh tế':[['가격','giá cả'],['상승하다','tăng lên'],['하락하다','giảm xuống'],['인상','sự tăng (giá, lương)'],['인하','sự giảm (giá)'],['시장','thị trường; chợ'],['기업','doanh nghiệp'],['중소기업','doanh nghiệp vừa và nhỏ'],['창업','khởi nghiệp'],['경영','kinh doanh, quản lý'],['고객','khách hàng'],['상품','hàng hóa'],['제품','sản phẩm'],['광고','quảng cáo'],['홍보','quảng bá'],['판매','bán hàng'],['구매','mua'],['할인','giảm giá'],['계약','hợp đồng'],['세금','thuế'],['예산','ngân sách'],['저축','tiết kiệm (tiền)'],['대출','khoản vay'],['이자','tiền lãi'],['월급','lương tháng'],['소득','thu nhập'],['부담','gánh nặng'],['혜택','ưu đãi, lợi ích'],['무역','thương mại'],['성장','tăng trưởng'],['위기','khủng hoảng'],['전망','triển vọng, dự báo']],
'Môi trường':[['미세먼지','bụi mịn'],['대기','không khí, khí quyển'],['온실가스','khí nhà kính'],['탄소','carbon'],['에너지','năng lượng'],['신재생 에너지','năng lượng tái tạo'],['태양광','quang năng (điện mặt trời)'],['쓰레기','rác'],['분리수거','phân loại rác'],['플라스틱','nhựa'],['생태계','hệ sinh thái'],['야생 동물','động vật hoang dã'],['해수면','mực nước biển'],['가뭄','hạn hán'],['홍수','lũ lụt'],['폭염','nắng nóng gay gắt'],['자연재해','thiên tai'],['훼손하다','phá hoại, làm hư hại'],['보존하다','bảo tồn'],['낭비','sự lãng phí'],['절감하다','cắt giảm (chi phí, năng lượng)']],
'Khoa học':[['기술','kỹ thuật, công nghệ'],['과학자','nhà khoa học'],['자동화','tự động hóa'],['데이터','dữ liệu'],['개인 정보','thông tin cá nhân'],['유출','sự rò rỉ'],['보안','bảo mật'],['플랫폼','nền tảng'],['디지털 기기','thiết bị số'],['편리하다','tiện lợi'],['혁신','đổi mới, cách tân'],['우주','vũ trụ'],['탐사','thám hiểm, khảo sát'],['유전자','gen'],['분석하다','phân tích'],['증명하다','chứng minh'],['원리','nguyên lý'],['결과','kết quả'],['원인','nguyên nhân'],['현상','hiện tượng'],['측정하다','đo lường']],
'Giáo dục':[['교육','giáo dục'],['학습','học tập'],['수업','giờ học'],['과제','bài tập, nhiệm vụ'],['입시','kỳ thi tuyển sinh'],['사교육','giáo dục tư (học thêm)'],['학원','trung tâm học thêm'],['장학금','học bổng'],['전공','chuyên ngành'],['학위','học vị'],['졸업','tốt nghiệp'],['입학','nhập học'],['교사','giáo viên'],['강의','bài giảng'],['토론','thảo luận, tranh luận'],['발표','thuyết trình; công bố'],['독서','đọc sách'],['사고력','khả năng tư duy'],['창의력','khả năng sáng tạo'],['자기 계발','phát triển bản thân'],['평생 교육','giáo dục suốt đời'],['조기 교육','giáo dục sớm'],['외국어','ngoại ngữ'],['습득하다','tiếp thu, lĩnh hội']],
'Công việc':[['직장','nơi làm việc'],['직장인','người đi làm'],['동료','đồng nghiệp'],['상사','cấp trên'],['부서','phòng ban'],['회의','cuộc họp'],['출장','đi công tác'],['야근','làm thêm buổi tối'],['근무','làm việc'],['재택근무','làm việc tại nhà'],['연봉','lương năm'],['휴가','kỳ nghỉ phép'],['면접','phỏng vấn'],['이력서','sơ yếu lý lịch'],['구직','tìm việc'],['직업','nghề nghiệp'],['적성','năng khiếu, sự phù hợp'],['책임감','tinh thần trách nhiệm'],['효율적','có hiệu quả'],['생산성','năng suất'],['이직','chuyển việc'],['은퇴','nghỉ hưu']],
'Sức khỏe':[['건강 검진','khám sức khỏe'],['영양','dinh dưỡng'],['식습관','thói quen ăn uống'],['비만','béo phì'],['규칙적','đều đặn, có quy tắc'],['피로','sự mệt mỏi'],['두통','đau đầu'],['진료','khám chữa bệnh'],['처방','kê đơn'],['회복하다','hồi phục'],['정신 건강','sức khỏe tinh thần'],['우울증','chứng trầm cảm'],['불면증','chứng mất ngủ'],['흡연','hút thuốc'],['음주','uống rượu'],['금연','cai thuốc, cấm hút thuốc'],['체중','cân nặng'],['혈압','huyết áp'],['의학','y học']],
'Văn hóa':[['예술','nghệ thuật'],['예술가','nghệ sĩ'],['축제','lễ hội'],['명절','ngày lễ truyền thống'],['풍습','phong tục'],['관광객','khách du lịch'],['여행지','điểm du lịch'],['박물관','bảo tàng'],['미술관','bảo tàng mỹ thuật'],['감상하다','thưởng thức (tác phẩm)'],['출연하다','tham gia biểu diễn, xuất hiện'],['연출','đạo diễn, dàn dựng'],['대중문화','văn hóa đại chúng'],['한류','làn sóng Hàn Quốc'],['취미','sở thích'],['여가','thời gian rảnh, giải trí'],['독자','độc giả'],['소설','tiểu thuyết'],['작가','tác giả, nhà văn'],['언어','ngôn ngữ'],['방언','phương ngữ']],
'Truyền thông':[['언론','báo chí, ngôn luận'],['방송','phát sóng'],['기사','bài báo'],['기자','phóng viên'],['보도하다','đưa tin'],['인터뷰','phỏng vấn'],['신문','báo giấy'],['잡지','tạp chí'],['가짜 뉴스','tin giả'],['댓글','bình luận'],['구독','đăng ký theo dõi'],['조회수','lượt xem'],['영향력','sức ảnh hưởng'],['여론 조사','thăm dò dư luận'],['설문 조사','khảo sát'],['응답자','người trả lời'],['대상','đối tượng'],['비율','tỷ lệ']],
'Sinh hoạt':[['이사','chuyển nhà'],['집안일','việc nhà'],['장을 보다','đi chợ'],['외식','ăn ngoài'],['배달','giao hàng'],['택배','bưu kiện, chuyển phát'],['예약','đặt trước'],['취소','hủy'],['연기하다','hoãn lại'],['변경','thay đổi'],['신청하다','đăng ký'],['접수','tiếp nhận (hồ sơ)'],['제출하다','nộp'],['분실하다','đánh mất'],['고장','hỏng hóc'],['수리','sửa chữa'],['이용하다','sử dụng'],['안내','hướng dẫn, thông báo'],['문의','hỏi, thắc mắc'],['주의','chú ý'],['금지','cấm'],['무료','miễn phí'],['유료','có phí'],['기간','thời hạn'],['마감','hạn chót'],['참가','tham gia (sự kiện)'],['행사','sự kiện'],['모집','tuyển (người)']],
'Cảm xúc – thái độ':[['기대하다','mong đợi'],['설레다','háo hức, xao xuyến'],['긴장하다','căng thẳng, hồi hộp'],['불안하다','bất an'],['답답하다','bức bối, ngột ngạt'],['억울하다','oan ức'],['섭섭하다','hụt hẫng, chạnh lòng'],['자랑스럽다','tự hào'],['부럽다','ghen tị, ngưỡng mộ'],['창피하다','xấu hổ'],['짜증이 나다','bực mình'],['귀찮다','phiền phức, lười'],['신기하다','lạ lùng, thú vị'],['공감하다','đồng cảm'],['반대하다','phản đối'],['찬성하다','tán thành'],['동의하다','đồng ý'],['의심하다','nghi ngờ'],['존중하다','tôn trọng'],['인정하다','công nhận'],['칭찬하다','khen'],['비난하다','chỉ trích'],['격려하다','động viên'],['위로하다','an ủi'],['조언하다','khuyên bảo'],['제안하다','đề nghị'],['요구하다','yêu cầu']],
'Động từ hay gặp':[['발전하다','phát triển'],['변화하다','thay đổi'],['확대하다','mở rộng'],['축소하다','thu nhỏ'],['개선되다','được cải thiện'],['악화되다','trở nên xấu đi'],['지속되다','được duy trì, kéo dài'],['반복하다','lặp lại'],['선택하다','lựa chọn'],['결정하다','quyết định'],['판단하다','phán đoán'],['비교하다','so sánh'],['구별하다','phân biệt'],['파악하다','nắm bắt'],['고려하다','cân nhắc'],['예측하다','dự đoán'],['대비하다','chuẩn bị đối phó'],['대처하다','ứng phó'],['적응하다','thích nghi'],['참여하다','tham gia'],['기여하다','đóng góp'],['제공하다','cung cấp'],['전달하다','truyền đạt'],['표현하다','biểu đạt'],['추천하다','giới thiệu, đề xuất'],['포기하다','từ bỏ'],['달성하다','đạt được (mục tiêu)'],['실현하다','hiện thực hóa'],['이루다','đạt được, thực hiện'],['미루다','trì hoãn'],['줄어들다','giảm đi'],['늘어나다','tăng lên'],['떨어지다','rơi, giảm; trượt'],['오르다','tăng lên; leo lên'],['차이가 나다','có sự khác biệt'],['관심을 가지다','quan tâm']],
'Phó từ':[['전혀','hoàn toàn (không)'],['거의','hầu như'],['상당히','khá là, tương đối'],['훨씬','hơn hẳn'],['점점','dần dần'],['갑자기','đột nhiên'],['미리','trước (sẵn)'],['여전히','vẫn như cũ'],['이미','đã rồi'],['드디어','cuối cùng thì'],['결국','rốt cuộc'],['특히','đặc biệt là'],['주로','chủ yếu'],['대부분','phần lớn'],['서로','lẫn nhau'],['직접','trực tiếp'],['저절로','tự nhiên, tự động'],['일부러','cố ý'],['우연히','tình cờ'],['마치','như thể'],['아무리','dù… đến mấy'],['만약','nếu như'],['그러므로','vì vậy'],['한편','mặt khác'],['우선','trước hết'],['마지막으로','cuối cùng']]
};
for(const[t,a]of Object.entries(VOC2)){VOC[t]=(VOC[t]||[]).concat(a)}

const GR2=[
['Nguyên nhân','-(으)므로','Vì… nên (văn viết)','이 지역은 비가 적게 오므로 물이 부족하다.','Khu vực này ít mưa nên thiếu nước.',''],
['Nguyên nhân','-는 이상','Một khi đã… thì','약속을 한 이상 반드시 지켜야 한다.','Một khi đã hứa thì nhất định phải giữ lời.',''],
['Nguyên nhân','-아/어서 그런지','Có lẽ vì… nên','어제 늦게 자서 그런지 머리가 아프다.','Có lẽ vì hôm qua ngủ muộn nên đau đầu.',''],
['Nguyên nhân','-(으)ㄹ 테니까','Vì (tôi) sẽ… nên (bạn hãy)','제가 청소할 테니까 요리 좀 해 주세요.','Tôi sẽ dọn dẹp, bạn nấu ăn giúp nhé.',''],
['Mục đích – dự định','-게','Để cho…','아이들도 먹을 수 있게 맵지 않게 만들었다.','Làm không cay để bọn trẻ cũng ăn được.',''],
['Mục đích – dự định','-(으)ㄹ 겸','Kiêm, nhân tiện để…','운동도 할 겸 걸어서 출근한다.','Tôi đi bộ đi làm, kiêm luôn tập thể dục.',''],
['Mục đích – dự định','-기로 하다','Quyết định (làm gì)','내년에 유학을 가기로 했다.','Tôi đã quyết định năm sau đi du học.',''],
['Mục đích – dự định','-(으)ㄹ 생각이다','Định, có ý định','이번 휴가에는 집에서 쉴 생각이다.','Kỳ nghỉ này tôi định ở nhà nghỉ ngơi.',''],
['Điều kiện','-(ㄴ/는)다면','Nếu như (giả định)','시간이 있다면 같이 여행을 가고 싶다.','Nếu có thời gian tôi muốn đi du lịch cùng.',''],
['Điều kiện','-았/었더라면','Giá mà đã…','조금 일찍 출발했더라면 늦지 않았을 것이다.','Giá mà xuất phát sớm hơn chút thì đã không trễ.','Vế sau thường là -았/었을 것이다.'],
['Điều kiện','-는 한','Chừng nào còn…','포기하지 않는 한 기회는 있다.','Chừng nào chưa bỏ cuộc thì vẫn còn cơ hội.',''],
['Điều kiện','-(으)려면','Nếu muốn… thì','장학금을 받으려면 성적이 좋아야 한다.','Muốn nhận học bổng thì điểm phải tốt.',''],
['Đối lập – nhượng bộ','-아/어도','Dù… cũng','아무리 바빠도 연락은 해야지.','Dù bận đến mấy cũng phải liên lạc chứ.',''],
['Đối lập – nhượng bộ','-(으)면서도','Vừa… mà vẫn, dù… vẫn','그는 알면서도 모르는 척했다.','Anh ấy biết mà vẫn giả vờ không biết.',''],
['Đối lập – nhượng bộ','-기는커녕','Đừng nói là… (ngay cả… cũng không)','돈을 모으기는커녕 빚만 늘었다.','Đừng nói là để dành tiền, nợ còn tăng thêm.',''],
['Đối lập – nhượng bộ','-아/어 봤자','Dù có… cũng vô ích','지금 후회해 봤자 소용없다.','Giờ có hối hận cũng vô ích.',''],
['Phỏng đoán','-(으)ㄹ걸요','Chắc là… (văn nói)','지금쯤이면 벌써 도착했을걸요.','Giờ này chắc là đã tới nơi rồi.',''],
['Phỏng đoán','-(으)ㄹ 게 뻔하다','Rõ ràng là sẽ…','지금 가 봤자 문이 닫혔을 게 뻔하다.','Giờ có đến thì rõ là cửa đã đóng rồi.',''],
['Thời điểm – trạng thái','-(으)ㄴ 지','Đã… được (bao lâu)','한국에 온 지 3년이 되었다.','Tôi đến Hàn Quốc được 3 năm rồi.',''],
['Thời điểm – trạng thái','-는 동안','Trong khi, trong lúc','내가 요리하는 동안 동생은 청소를 했다.','Trong lúc tôi nấu ăn, em tôi dọn dẹp.',''],
['Thời điểm – trạng thái','-는 도중에','Đang giữa chừng thì','회의하는 도중에 전화가 왔다.','Đang giữa cuộc họp thì có điện thoại.',''],
['Thời điểm – trạng thái','-(으)ㄹ 무렵','Vào khoảng lúc','해가 질 무렵 산에서 내려왔다.','Khoảng lúc mặt trời lặn thì xuống núi.',''],
['Thời điểm – trạng thái','-아/어 오다','Đã (làm) suốt đến nay','10년 동안 이 일을 해 왔다.','Tôi đã làm công việc này suốt 10 năm.',''],
['Thời điểm – trạng thái','-곤 하다','Thường hay (thói quen)','어릴 때 할머니 댁에 가곤 했다.','Hồi nhỏ tôi thường hay đến nhà bà.',''],
['Thời điểm – trạng thái','-아/어 버리다','Làm mất, làm xong hẳn (tiếc/nhẹ nhõm)','화가 나서 편지를 찢어 버렸다.','Tức quá nên xé luôn lá thư.',''],
['Thời điểm – trạng thái','-아/어 있다','Đang ở trạng thái (kết quả)','문이 열려 있다.','Cửa đang mở.',''],
['Mức độ – kết quả','-(으)ㄹ수록','Càng… càng','한국어는 공부하면 할수록 재미있다.','Tiếng Hàn càng học càng thú vị.',''],
['Mức độ – kết quả','-기만 하면','Hễ cứ… là','그는 술을 마시기만 하면 노래를 부른다.','Hễ cứ uống rượu là anh ấy hát.',''],
['Mức độ – kết quả','-다시피 하다','Gần như là','시험 기간에는 도서관에서 살다시피 했다.','Mùa thi tôi gần như sống ở thư viện.',''],
['Mức độ – kết quả','-는 법이다','Lẽ thường là','노력하면 좋은 결과가 있는 법이다.','Nỗ lực thì có kết quả tốt, đó là lẽ thường.','Gần nghĩa: -기 마련이다.'],
['Mức độ – kết quả','-(으)ㄹ 게 아니라','Đừng chỉ… mà hãy','걱정만 할 게 아니라 방법을 찾아보자.','Đừng chỉ lo lắng mà hãy tìm cách.',''],
['Liệt kê – nhấn mạnh','-(으)ㄴ/는 데다가','Đã… lại còn','비가 오는 데다가 바람까지 불었다.','Trời đã mưa lại còn có gió.',''],
['Liệt kê – nhấn mạnh','-는가 하면','Có… thì cũng có…','아침에 운동하는 사람이 있는가 하면 밤에 운동하는 사람도 있다.','Có người tập buổi sáng thì cũng có người tập buổi tối.',''],
['Liệt kê – nhấn mạnh','(이)야말로','Chính là (nhấn mạnh)','건강이야말로 가장 큰 재산이다.','Sức khỏe chính là tài sản lớn nhất.',''],
['Liệt kê – nhấn mạnh','조차','Ngay cả (tình huống xấu)','너무 바빠서 물 마실 시간조차 없다.','Bận đến mức ngay cả thời gian uống nước cũng không có.',''],
['Liệt kê – nhấn mạnh','마저','Đến cả (cái cuối cùng còn lại)','비가 오는데 우산마저 잃어버렸다.','Trời mưa mà đến cả ô cũng mất.',''],
['Liệt kê – nhấn mạnh','(이)나마','Dù chỉ là','적은 돈이나마 도움이 되었으면 좋겠다.','Dù chỉ là chút tiền ít ỏi, mong là giúp được.',''],
['Trích dẫn – thái độ','-(ㄴ/는)다고 하다','Nói rằng, nghe nói (gián tiếp)','내일은 비가 온다고 한다.','Nghe nói ngày mai trời mưa.',''],
['Trích dẫn – thái độ','-(ㄴ/는)대요','Nghe nói (văn nói, rút gọn)','그 식당이 정말 맛있대요.','Nghe nói quán đó ngon lắm.',''],
['Trích dẫn – thái độ','-(으)ㄴ/는 척하다','Giả vờ','피곤해서 자는 척했다.','Mệt nên tôi giả vờ ngủ.',''],
['Trích dẫn – thái độ','-(으)ㄹ 걸 그랬다','Lẽ ra nên… (hối tiếc)','미리 예약할 걸 그랬다.','Lẽ ra nên đặt trước.',''],
['Trích dẫn – thái độ','-는 게 좋겠다','Nên… thì hơn','오늘은 일찍 쉬는 게 좋겠어요.','Hôm nay nên nghỉ sớm thì hơn.',''],
['Trích dẫn – thái độ','-아/어야겠다','Phải… mới được (quyết tâm)','내일부터는 일찍 일어나야겠다.','Từ mai phải dậy sớm mới được.',''],
['Trích dẫn – thái độ','-(으)ㄹ 뿐이다','Chỉ là… thôi','저는 제 일을 했을 뿐이에요.','Tôi chỉ làm việc của mình thôi.',''],
['Văn viết 53–54','-에 의하면','Theo (nguồn)','보고서에 의하면 이용자가 크게 늘었다.','Theo báo cáo, số người dùng đã tăng mạnh.',''],
['Văn viết 53–54','-(으)ㅁ으로써','Bằng việc, nhờ việc','꾸준히 운동함으로써 건강을 지킬 수 있다.','Bằng việc tập đều đặn có thể giữ sức khỏe.',''],
['Văn viết 53–54','-(으)ㄴ/는 데 반해','Trái với, ngược lại với','도시 인구는 늘어난 데 반해 농촌 인구는 줄었다.','Dân số đô thị tăng, trái lại dân số nông thôn giảm.',''],
['Văn viết 53–54','-기 위해서는 -아/어야 한다','Để… thì phải','문제를 해결하기 위해서는 정부의 지원이 있어야 한다.','Để giải quyết vấn đề thì phải có sự hỗ trợ của chính phủ.',''],
['Văn viết 53–54','-는 것으로 나타났다','Kết quả cho thấy là…','조사 결과 20대의 이용률이 가장 높은 것으로 나타났다.','Khảo sát cho thấy tỷ lệ sử dụng của người 20 tuổi cao nhất.','Câu không thể thiếu ở câu 53.'],
['Văn viết 53–54','-(으)ㄹ 것으로 전망된다','Được dự báo là sẽ…','이러한 추세는 앞으로도 계속될 것으로 전망된다.','Xu hướng này được dự báo sẽ còn tiếp tục.',''],
['Văn viết 53–54','-에 그치다','Chỉ dừng ở mức','‘매우 만족’이라는 응답은 10%에 그쳤다.','Câu trả lời “rất hài lòng” chỉ dừng ở 10%.',''],
['Văn viết 53–54','-다는 점에서','Ở điểm là…','이 정책은 모두에게 혜택을 준다는 점에서 의미가 있다.','Chính sách này có ý nghĩa ở chỗ đem lại lợi ích cho mọi người.','']
];
GR.push(...GR2);
const GORDER=['Nguyên nhân','Mục đích – dự định','Điều kiện','Đối lập – nhượng bộ','Phỏng đoán','Thời điểm – trạng thái','Mức độ – kết quả','Liệt kê – nhấn mạnh','Trích dẫn – thái độ','Văn viết 53–54'];
GR.sort((a,b)=>GORDER.indexOf(a[0])-GORDER.indexOf(b[0]));

const ORD='Chọn thứ tự đúng của các câu.';
QZ.push(
{t:'Chọn ngữ pháp',s:'한국어는 공부하면 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 더 재미있어진다.',o:['할수록','하더니','하느라고','한 채로'],e:'-(으)면 -(으)ㄹ수록: càng… càng.'},
{t:'Chọn ngữ pháp',s:'이미 끝난 일인데 지금 후회해 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 소용없다.',o:['봤자','보니까','보고자','보도록'],e:'-아/어 봤자: dù có làm cũng vô ích.'},
{t:'Chọn ngữ pháp',s:'표가 매진되어서 공연을 못 봤다. 미리 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;).',o:['예매할 걸 그랬다','예매할 리가 없다','예매하는 셈이다','예매할 지경이다'],e:'-(으)ㄹ 걸 그랬다: hối tiếc vì đã không làm.'},
{t:'Chọn ngữ pháp',s:'너무 바빠서 점심 먹을 시간(&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 없었다.',o:['조차','이야말로','이나마','부터'],e:'조차: ngay cả (điều tối thiểu) cũng không.'},
{t:'Chọn câu gần nghĩa',s:'시험 기간에는 도서관에서 <u>살다시피 했다</u>.',o:['거의 살았다고 할 만큼 오래 있었다','살 수밖에 없었다','살 뻔했다','살기로 했다'],e:'-다시피 하다: gần như là.'},
{t:'Sắp xếp câu',p:'(가) 그래서 요즘은 출근 전에 30분씩 달리기를 한다.<br>(나) 처음에는 힘들었지만 지금은 몸이 훨씬 가벼워졌다.<br>(다) 나는 작년 건강 검진에서 운동이 부족하다는 말을 들었다.<br>(라) 앞으로도 꾸준히 운동을 계속할 생각이다.',s:ORD,o:['(다)-(가)-(나)-(라)','(가)-(다)-(나)-(라)','(다)-(나)-(가)-(라)','(나)-(다)-(가)-(라)'],e:'Câu mở đầu nêu bối cảnh (다); 그래서 (가) nối kết quả; (나) thay đổi; (라) kết thúc bằng dự định.'},
{t:'Sắp xếp câu',p:'(가) 하지만 최근에는 직접 요리를 하는 사람이 늘고 있다.<br>(나) 혼자 사는 사람들은 보통 배달 음식을 자주 먹는다.<br>(다) 건강을 생각해서 간단한 음식이라도 만들어 먹으려는 것이다.<br>(라) 이에 따라 1인분 요리 재료를 파는 가게도 많아졌다.',s:ORD,o:['(나)-(가)-(다)-(라)','(가)-(나)-(다)-(라)','(나)-(다)-(가)-(라)','(다)-(나)-(가)-(라)'],e:'Câu bắt đầu bằng 하지만 không thể đứng đầu. (나) → 하지만 (가) → lý do (다) → 이에 따라 (라).'},
{t:'Sắp xếp câu',p:'(가) 이 때문에 많은 사람들이 거리의 쓰레기를 보고 불편함을 느낀다.<br>(나) 한 도시에서 길거리 쓰레기통의 수를 크게 줄였다.<br>(다) 쓰레기통을 없애면 사람들이 쓰레기를 집에 가져갈 것이라고 생각했기 때문이다.<br>(라) 그러나 실제로는 길에 쓰레기를 버리는 사람이 오히려 늘었다.',s:ORD,o:['(나)-(다)-(라)-(가)','(나)-(라)-(다)-(가)','(다)-(나)-(가)-(라)','(라)-(나)-(다)-(가)'],e:'Sự việc (나) → lý do (다) → 그러나 kết quả ngược (라) → 이 때문에 (가).'},
{t:'Sắp xếp câu',p:'(가) 그 결과 매출이 이전보다 두 배 가까이 늘었다.<br>(나) 한 작은 빵집이 SNS에 빵 만드는 과정을 영상으로 올리기 시작했다.<br>(다) 영상을 본 사람들이 가게를 직접 찾아오기 시작한 것이다.<br>(라) 정성스럽게 빵을 만드는 모습이 많은 사람들의 관심을 끌었다.',s:ORD,o:['(나)-(라)-(다)-(가)','(나)-(다)-(라)-(가)','(라)-(나)-(가)-(다)','(나)-(가)-(라)-(다)'],e:'Hành động (나) → phản ứng (라) → hệ quả (다) → 그 결과 (가).'},
{t:'Thông báo – quảng cáo',p:'한 번 충전으로 하루 종일!<br>가볍고 선명한 화면으로 어디서나 영화와 책을 즐기세요.',s:'Đây là quảng cáo về cái gì?',o:['태블릿 PC','냉장고','운동화','안경'],e:'충전 (sạc), 화면 (màn hình), xem phim và đọc sách → máy tính bảng.'},
{t:'Thông báo – quảng cáo',p:'물은 아껴 쓰고, 빈방의 전등은 꺼 주세요.<br>작은 습관이 지구를 지킵니다.',s:'Đây là nội dung về cái gì?',o:['에너지 절약','건강 관리','교통 안전','화재 예방'],e:'아껴 쓰다, 전등을 끄다 → tiết kiệm năng lượng.'},
{t:'Thông báo – quảng cáo',p:'매월 둘째 주 토요일, 사용하지 않는 물건을 가지고 오세요.<br>필요한 물건과 바꿔 갈 수 있습니다. (동네 주민 누구나)',s:'Đây là thông báo về cái gì?',o:['물건 교환 행사','이사 안내','분실물 안내','봉사자 모집'],e:'가지고 오다 + 바꿔 가다 → sự kiện đổi đồ.'},
{t:'Thông báo – quảng cáo',p:'본 시설은 매주 월요일 휴관합니다.<br>관람 시간: 오전 9시~오후 6시 (입장 마감 오후 5시)',s:'Đây là thông báo về cái gì?',o:['박물관 이용 안내','병원 진료 안내','식당 영업 안내','은행 이용 안내'],e:'휴관 (đóng cửa nghỉ) + 관람 (tham quan) → bảo tàng.'},
{t:'Thông báo – quảng cáo',p:'[수영장 이용 안내]<br>이용 시간: 평일 06:00~21:00 / 주말 08:00~18:00<br>수영모를 반드시 착용해야 합니다.<br>어린이(12세 이하)는 보호자와 함께 입장해야 합니다.',s:'Chọn nội dung giống với thông báo.',o:['주말에는 평일보다 늦게 문을 연다.','수영모는 쓰지 않아도 된다.','어린이는 혼자 입장할 수 있다.','평일에는 오후 6시에 문을 닫는다.'],e:'Cuối tuần mở 08:00, ngày thường 06:00 → mở muộn hơn.'},
{t:'Điền vào đoạn văn',p:'사람들은 보통 실수를 하면 숨기려고 한다. 하지만 실수를 솔직하게 인정하면 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;). 오히려 다른 사람들에게 믿음을 줄 수 있기 때문이다.',s:'Chọn nội dung phù hợp điền vào ( ).',o:['신뢰를 잃지 않는다','더 큰 실수를 하게 된다','다른 사람의 탓이 된다','실수를 숨길 수 있다'],e:'Câu sau giải thích: thừa nhận lỗi còn tạo được niềm tin → không mất lòng tin.'},
{t:'Điền vào đoạn văn',p:'식물도 음악을 들으면 더 잘 자란다는 연구 결과가 있다. 연구팀은 같은 조건에서 두 그룹의 식물을 키우면서 한쪽에만 음악을 들려주었다. 그 결과 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 식물이 더 빨리 자란 것으로 나타났다.',s:'Chọn nội dung phù hợp điền vào ( ).',o:['음악을 들은','물을 적게 준','햇빛을 받지 못한','음악을 듣지 않은'],e:'Câu đầu: nghe nhạc thì cây lớn tốt hơn.'},
{t:'Điền vào đoạn văn',p:'여행을 갈 때 짐을 많이 챙기는 사람이 있다. 그러나 짐이 많으면 이동할 때 불편하고 쉽게 피곤해진다. 그래서 여행 전문가들은 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 짐을 싸라고 조언한다.',s:'Chọn nội dung phù hợp điền vào ( ).',o:['꼭 필요한 것만 골라서','최대한 많은 물건을 넣어서','친구의 짐까지 함께','여행지에서 산 물건으로'],e:'Hành lý nhiều thì bất tiện → chỉ mang thứ cần thiết.'},
{t:'Điền vào đoạn văn',p:'최근 많은 회사들이 재택근무를 도입하고 있다. 재택근무는 출퇴근 시간을 줄여 준다는 장점이 있다. (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) 동료와 직접 만나 이야기할 기회가 줄어든다는 단점도 있다.',s:'Chọn từ nối phù hợp điền vào ( ).',o:['반면에','그래서','예를 들어','따라서'],e:'Ưu điểm ↔ nhược điểm → 반면에.'},
{t:'Đọc hiểu',p:'아이에게 스마트폰을 무조건 금지하는 것은 좋은 방법이 아니다. 아이들은 금지된 것에 더 큰 호기심을 느끼기 때문이다. 사용 시간을 아이와 함께 정하고 스스로 지키도록 하는 것이 더 효과적이다.',s:'Chọn ý chính (중심 생각) của đoạn văn.',o:['스마트폰 사용 규칙은 아이와 함께 정하는 것이 좋다.','아이에게 스마트폰을 사 주면 안 된다.','아이들은 새로운 것에 호기심이 적다.','부모가 스마트폰을 더 많이 사용해야 한다.'],e:'Câu cuối có -는 것이 더 효과적이다 → ý chính.'},
{t:'Đọc hiểu',p:'요즘 ‘느린 여행’을 즐기는 사람들이 늘고 있다. 느린 여행이란 여러 곳을 바쁘게 돌아다니는 대신 한 지역에 오래 머물며 그곳의 생활을 경험하는 여행이다. 현지 시장에서 장을 보거나 동네 사람들과 이야기를 나누는 것도 느린 여행의 즐거움이다.',s:'Chọn nội dung giống với đoạn văn.',o:['느린 여행은 한곳에 오래 머무는 여행이다.','느린 여행을 하는 사람이 줄고 있다.','느린 여행은 여러 도시를 빠르게 방문한다.','느린 여행에서는 현지 사람을 만나지 않는다.'],e:'한 지역에 오래 머물며 = ở lâu một chỗ.'},
{t:'Đọc hiểu',p:'어떤 일을 시작할 때 완벽하게 준비가 될 때까지 기다리는 사람이 많다. 하지만 완벽한 때는 쉽게 오지 않는다. 일단 작게라도 시작해 보고 부족한 점은 하면서 고쳐 나가는 것이 낫다.',s:'Chọn ý chính (중심 생각) của đoạn văn.',o:['완벽한 준비보다 일단 시작하는 것이 중요하다.','준비가 끝날 때까지 기다려야 한다.','작은 일은 시작할 필요가 없다.','부족한 점이 있으면 포기해야 한다.'],e:'Sau 하지만 và câu cuối -는 것이 낫다 là ý tác giả.'}
);

const Q1='여자가 이어서 할 행동으로 알맞은 것을 고르십시오.',Q2='들은 내용과 같은 것을 고르십시오.',Q3='남자의 중심 생각을 고르십시오.',Q4='여자의 중심 생각을 고르십시오.';
const DLG=[
{l:[['w','이 책을 빌리고 싶은데요.'],['m','회원 카드가 있으세요?'],['w','아니요, 오늘 처음 왔어요.'],['m','그럼 먼저 저쪽에서 회원 가입 신청서를 작성해 주세요.']],q:Q1,o:['신청서를 작성한다.','책을 반납한다.','회원 카드를 보여 준다.','책을 산다.'],v:'Nữ muốn mượn sách nhưng chưa có thẻ; nam bảo điền đơn đăng ký trước.'},
{l:[['m','다음 주 회의 자료는 다 준비됐어요?'],['w','거의 다 했는데 그래프가 아직이에요.'],['m','그럼 그래프는 제가 만들 테니까 수미 씨는 발표 연습을 하세요.'],['w','네, 감사합니다.']],q:Q1,o:['발표 연습을 한다.','그래프를 만든다.','회의 자료를 인쇄한다.','회의실을 예약한다.'],v:'Nam làm biểu đồ, nữ đi luyện thuyết trình.'},
{l:[['w','요즘 잠을 잘 못 자서 너무 피곤해요.'],['m','자기 전에 휴대폰을 오래 보지 않아요?'],['w','네, 침대에서 동영상을 자주 봐요.'],['m','그게 원인일 수도 있어요. 자기 한 시간 전부터는 휴대폰을 보지 않는 게 좋아요.']],q:Q3,o:['자기 전에는 휴대폰을 보지 않는 것이 좋다.','동영상을 보면 잠이 잘 온다.','피곤하면 병원에 가야 한다.','잠을 적게 자도 괜찮다.'],v:'Nam khuyên không xem điện thoại 1 tiếng trước khi ngủ.'},
{l:[['m','마라톤 대회 신청했어요?'],['w','아직요. 신청 기간이 언제까지예요?'],['m','이번 주 금요일까지래요. 벌써 자리가 얼마 안 남았대요.'],['w','그래요? 그럼 지금 바로 해야겠네요.']],q:Q2,o:['신청 기간은 이번 주 금요일까지이다.','여자는 이미 대회를 신청했다.','신청 자리가 아직 많이 남았다.','남자는 대회에 나가지 않는다.'],v:'Hạn đăng ký đến thứ Sáu tuần này, chỗ sắp hết.'},
{l:[['w','손님, 어떤 걸 찾으세요?'],['m','어머니 생신 선물로 목도리를 사려고요.'],['w','이 회색 목도리는 어떠세요? 가볍고 따뜻해서 인기가 많아요.'],['m','좋네요. 그런데 다른 색도 있어요?'],['w','네, 빨간색도 있어요. 보여 드릴게요.']],q:Q1,o:['빨간색 목도리를 보여 준다.','목도리를 포장한다.','계산을 한다.','회색 목도리를 산다.'],v:'Khách hỏi màu khác, nhân viên (nữ) sẽ cho xem khăn màu đỏ.'},
{l:[['m','이번 주말에 같이 등산 갈래요?'],['w','가고 싶은데 토요일에는 친구 결혼식이 있어요.'],['m','그럼 일요일은 어때요?'],['w','일요일은 괜찮아요. 아침 일찍 출발해요.']],q:Q2,o:['두 사람은 일요일에 등산을 갈 것이다.','여자는 일요일에 결혼식에 간다.','두 사람은 토요일에 만난다.','여자는 등산을 좋아하지 않는다.'],v:'Thứ Bảy nữ đi đám cưới, hai người leo núi Chủ nhật.'},
{l:[['w','요즘 어릴 때부터 아이한테 영어를 가르치는 부모가 많더라고요.'],['m','저는 너무 일찍 시작하는 건 반대예요. 모국어를 먼저 제대로 배우는 게 더 중요하다고 생각해요. 외국어는 그 후에 배워도 늦지 않아요.']],q:Q3,o:['모국어를 먼저 제대로 배워야 한다.','영어는 어릴 때 배워야 한다.','외국어는 배울 필요가 없다.','부모가 영어를 가르쳐야 한다.'],v:'Nam cho rằng nên học tiếng mẹ đẻ trước.'},
{l:[['m','여보세요, 오늘 저녁 7시에 네 명 예약하고 싶은데요.'],['w','죄송합니다. 7시는 예약이 다 찼습니다. 8시는 가능한데 괜찮으세요?'],['m','네, 그럼 8시로 해 주세요.']],q:Q2,o:['남자는 8시로 식당을 예약했다.','남자는 7시에 식당에 간다.','식당은 8시에 문을 닫는다.','남자는 두 명을 예약했다.'],v:'7 giờ hết chỗ, nam đặt 8 giờ cho 4 người.'},
{l:[['w','안내 말씀 드립니다. 오늘 오후 2시부터 4시까지 엘리베이터 점검이 있을 예정입니다. 점검 시간에는 엘리베이터를 이용하실 수 없으니 계단을 이용해 주시기 바랍니다. 불편을 드려 죄송합니다.']],q:Q2,o:['점검 시간에는 계단을 이용해야 한다.','엘리베이터 점검은 오전에 한다.','점검은 하루 종일 한다.','점검 시간에도 엘리베이터를 쓸 수 있다.'],v:'Bảo trì thang máy 2–4 giờ chiều, hãy dùng cầu thang.'},
{l:[['w','작가님, 이번 소설은 어떻게 쓰게 되셨나요?'],['m','몇 년 전에 시골 마을에서 한 달 동안 지낸 적이 있어요. 그때 만난 할머니들의 이야기가 너무 재미있어서 언젠가 꼭 소설로 쓰고 싶었어요.']],q:Q2,o:['남자는 시골에서 들은 이야기로 소설을 썼다.','남자는 시골에서 태어났다.','남자는 할머니와 함께 산다.','남자는 이번에 처음 소설을 썼다.'],v:'Nhà văn viết tiểu thuyết từ chuyện của các bà ở làng quê.'},
{l:[['m','이 컴퓨터가 또 고장 났어요. 벌써 세 번째예요.'],['w','수리 센터에 연락해 봤어요?'],['m','네, 그런데 수리하는 데 2주나 걸린대요.'],['w','그럼 이번 기회에 새로 사는 게 낫지 않아요?']],q:Q4,o:['컴퓨터를 새로 사는 것이 낫다.','컴퓨터를 빨리 수리해야 한다.','수리 센터에 연락해야 한다.','컴퓨터를 쓰지 않는 것이 좋다.'],v:'Nữ cho rằng mua máy mới thì hơn.'},
{l:[['w','이번 달부터 회사에서 재택근무를 시작했다면서요?'],['m','네, 일주일에 이틀은 집에서 일해요. 출퇴근 시간이 없어서 아침에 운동할 시간이 생겼어요.']],q:Q2,o:['남자는 일주일에 이틀 집에서 일한다.','남자는 매일 회사에 간다.','남자는 재택근무 때문에 운동을 못 한다.','재택근무는 작년부터 시작했다.'],v:'Nam làm ở nhà 2 ngày/tuần, có thời gian tập thể dục.'}
];

const ANS={
'53 · Người đi làm chạy bộ':`한 연구소에서 20~30대 직장인을 대상으로 달리기 참여율을 조사하였다. 조사 결과, 달리기 참여율은 2016년 12%에서 2021년 21%, 2026년 34%로 10년 사이에 약 세 배 가까이 증가한 것으로 나타났다. 달리기를 하는 이유로는 ‘스트레스 해소’가 45%로 가장 높았고, 이어서 ‘건강 관리’가 38%, ‘새로운 사람과의 만남’이 17%로 뒤를 이었다. 이러한 추세가 계속된다면 2030년에는 참여율이 40% 이상에 이를 것으로 전망된다.`,
'53 · Mua sắm trực tuyến':`한 조사 기관에서 최근 10년 동안의 온라인 쇼핑 이용 금액 변화를 조사하였다. 조사 결과, 온라인 쇼핑 이용 금액은 2015년 50조 원에서 2025년 200조 원으로 10년 사이에 네 배 증가하였다. 이처럼 이용 금액이 증가한 원인으로는 첫째, 스마트폰이 널리 보급되었다는 점, 둘째, 빠른 배송 서비스가 확대되었다는 점을 들 수 있다. 그러나 온라인 쇼핑이 늘어나면서 포장 쓰레기가 증가하는 문제도 함께 나타나고 있다.`,
'54 · Học ngoại ngữ thời AI':`최근 인공지능 번역기의 성능이 크게 향상되면서 외국어를 배울 필요가 없다는 의견이 늘고 있다. 그러나 나는 인공지능 시대에도 외국어 학습은 여전히 필요하다고 생각한다.
먼저 외국어 학습이 필요한 이유는 언어가 단순한 의사소통의 도구가 아니기 때문이다. 외국어를 배우는 과정에서 그 나라의 문화와 사고방식을 함께 이해할 수 있고, 이는 다른 문화를 존중하는 태도로 이어진다. 예를 들어 한국어를 배우면 높임말을 통해 상대방을 존중하는 한국 문화를 자연스럽게 알게 된다.
또한 인공지능 번역기에는 분명한 한계가 있다. 번역기는 문장을 빠르게 바꿀 수 있지만 말하는 사람의 감정이나 상황에 따른 미묘한 의미까지 정확하게 전달하기는 어렵다. 특히 협상이나 깊은 대화에서는 작은 표현의 차이가 큰 오해를 낳을 수 있다.
그렇다면 앞으로 외국어 학습은 어떻게 해야 할까? 단어와 문법을 외우는 데에서 벗어나 실제 의사소통 능력과 문화 이해를 키우는 데 집중해야 한다. 그리고 번역기는 모르는 표현을 확인하는 보조 도구로 현명하게 활용하는 것이 바람직하다.
인공지능이 아무리 발달하더라도 결국 사람과 사람을 진정으로 연결하는 것은 언어를 이해하는 사람의 능력이다. 따라서 외국어 학습은 앞으로도 중요한 역할을 할 것이다.`,
'54 · Hộ gia đình một người':`최근 우리 사회에서 1인 가구가 빠르게 증가하고 있다. 이러한 변화의 원인과 문제점, 그리고 해결 방안에 대해 살펴보고자 한다.
1인 가구가 증가하는 원인은 여러 가지가 있다. 우선 결혼에 대한 가치관이 변하면서 결혼을 늦추거나 하지 않는 사람이 늘었다. 또한 고령화로 인해 혼자 사는 노인이 많아지고 있으며, 직장이나 학업 때문에 가족과 떨어져 사는 젊은이도 증가하고 있다. 그리고 혼자만의 시간과 자유를 중요하게 여기는 문화가 확산된 것도 원인 중 하나이다.
그러나 1인 가구의 증가는 몇 가지 문제를 낳는다. 혼자 사는 사람들은 외로움을 느끼기 쉽고, 아프거나 위급한 상황에서 도움을 받기 어렵다. 특히 혼자 사는 노인의 경우 고독사와 같은 심각한 문제로 이어질 수 있다. 또한 소형 주택에 대한 수요가 늘어나면서 주거비 부담이 커지기도 한다.
이를 해결하기 위해서는 개인과 사회가 함께 노력해야 한다. 정부는 1인 가구를 위한 소형 임대 주택을 늘리고, 혼자 사는 노인을 정기적으로 확인하는 돌봄 서비스를 확대해야 한다. 지역 사회에서는 이웃과 교류할 수 있는 모임을 만들어 고립을 막을 수 있다.
1인 가구는 앞으로도 계속 늘어날 것이다. 따라서 이를 하나의 생활 방식으로 인정하고 함께 살아갈 수 있는 제도를 마련하는 것이 중요하다.`,
'54 · Sức mạnh của lời khen':`‘칭찬은 고래도 춤추게 한다’는 말이 있다. 이처럼 칭찬은 사람을 변화시키는 큰 힘을 가지고 있다.
칭찬의 가장 큰 효과는 자신감을 높여 준다는 것이다. 칭찬을 받은 사람은 자신의 능력을 믿게 되고 더 어려운 일에도 도전하려는 의욕을 갖게 된다. 예를 들어 선생님께 칭찬을 받은 학생이 그 과목을 더 열심히 공부하게 되는 경우가 많다. 또한 칭찬은 사람 사이의 관계를 부드럽게 만들어 협력하는 분위기를 만든다.
그러나 잘못된 칭찬은 오히려 문제를 일으킬 수 있다. 결과만을 칭찬하면 사람들은 실패를 두려워하게 되어 쉬운 일만 선택하려고 한다. 그리고 진심이 담기지 않은 지나친 칭찬은 상대방에게 부담을 주거나 칭찬 자체를 믿지 못하게 만든다.
그렇다면 올바른 칭찬 방법은 무엇일까? 첫째, 결과보다 과정과 노력을 칭찬해야 한다. ‘똑똑하다’보다는 ‘끝까지 노력하는 모습이 멋지다’와 같이 말하는 것이 좋다. 둘째, 무엇을 잘했는지 구체적으로 말해 주어야 한다. 그래야 상대방이 자신의 장점을 분명히 알 수 있다. 셋째, 진심을 담아 적절한 때에 칭찬해야 한다.
칭찬은 누구나 쉽게 할 수 있지만 올바르게 하기는 쉽지 않다. 상대방의 노력을 진심으로 인정하는 칭찬이야말로 사람을 성장시키는 힘이 될 것이다.`,
'54 · Cạnh tranh và phát triển':`현대 사회에서 경쟁은 피할 수 없는 현실이다. 학교에서는 성적으로, 회사에서는 성과로 끊임없이 다른 사람과 비교된다. 그렇다면 경쟁은 우리에게 어떤 영향을 미칠까?
먼저 경쟁의 긍정적인 면은 개인과 사회의 발전을 이끈다는 것이다. 경쟁이 있으면 사람들은 더 좋은 결과를 얻기 위해 노력하게 되고, 이 과정에서 능력이 향상된다. 또한 경쟁은 자신의 부족한 점을 발견하고 새로운 목표를 세우는 계기가 되기도 한다. 기업 간의 경쟁 역시 더 좋은 제품과 서비스를 만들어 소비자에게 혜택을 준다.
하지만 지나친 경쟁은 여러 문제를 낳는다. 결과만을 중요하게 여기다 보면 과도한 스트레스로 건강을 해칠 수 있다. 또한 다른 사람을 함께 성장하는 동료가 아니라 이겨야 할 상대로만 보게 되어 인간관계가 나빠지기도 한다. 심한 경우에는 이기기 위해 부정한 방법을 사용하는 일도 생긴다.
따라서 바람직한 경쟁을 위해서는 몇 가지가 필요하다. 우선 누구에게나 공정한 규칙과 기회가 주어져야 한다. 그리고 결과뿐만 아니라 노력하는 과정도 인정하는 문화가 만들어져야 한다. 무엇보다 다른 사람이 아닌 어제의 나와 경쟁하려는 태도가 중요하다.
경쟁은 잘 활용하면 발전의 원동력이 되지만 지나치면 독이 될 수 있다. 서로 존중하며 함께 성장하는 건강한 경쟁 문화를 만들어 가야 할 것이다.`,
'54 · Mạng xã hội':`오늘날 SNS는 많은 사람들의 일상생활에서 빼놓을 수 없는 부분이 되었다. 그러나 편리한 만큼 문제점도 있기 때문에 바람직한 사용 방법을 생각해 볼 필요가 있다.
SNS의 가장 큰 장점은 시간과 장소에 관계없이 다른 사람과 쉽게 소통할 수 있다는 것이다. 멀리 사는 가족이나 친구와 소식을 나눌 수 있고, 관심사가 같은 사람들과 새로운 관계를 맺을 수도 있다. 또한 다양한 정보를 빠르게 얻을 수 있으며, 개인이나 작은 가게가 적은 비용으로 자신을 알릴 수도 있다.
그러나 SNS 사용으로 인한 문제도 적지 않다. 확인되지 않은 가짜 뉴스가 빠르게 퍼질 수 있고, 개인 정보가 유출될 위험도 있다. 그리고 다른 사람의 화려한 모습과 자신을 비교하면서 우울감을 느끼는 사람도 많다. 게다가 SNS를 지나치게 사용하면 실제 생활에 집중하기 어려워진다.
따라서 SNS를 바람직하게 사용하기 위해서는 다음과 같은 노력이 필요하다. 첫째, 정보를 공유하기 전에 사실인지 확인하는 습관을 가져야 한다. 둘째, 개인 정보는 꼭 필요한 범위에서만 공개해야 한다. 셋째, 하루 사용 시간을 정해 두고 실제 생활에도 충분히 시간을 써야 한다.
SNS는 어떻게 사용하느냐에 따라 약이 될 수도 있고 독이 될 수도 있다. 스스로 절제하며 현명하게 사용하는 태도가 필요하다.`
};
WP.forEach(w=>{w.a=ANS[w.n]||''});

/* gộp và bỏ trùng từ vựng */
{const seen=new Set();for(const t of Object.keys(VOC)){VOC[t]=VOC[t].filter(([k])=>{if(seen.has(k))return false;seen.add(k);return true})}}
const VALL=[];Object.entries(VOC).forEach(([t,a])=>a.forEach(([k,v])=>VALL.push({t,k,v})));
