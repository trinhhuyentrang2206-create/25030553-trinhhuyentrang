import type { PortfolioState, ProcessStep, RubricTier } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_STATE: PortfolioState = {
  profile: {
    fullName: 'Nguyễn Minh Anh',
    studentId: 'MSSV: 25120001',
    major: 'Ngành học: Nhập ngành của bạn tại đây',
    className: 'Lớp: CNDS-01',
    email: 'sinhvien@truong.edu.vn',
    hobbies: 'Đọc sách công nghệ, thiết kế trình bày, nhiếp ảnh và khám phá ứng dụng AI trong học tập',
    introSummary:
      'Tôi là sinh viên tham gia học phần “Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo”. Portfolio này là nơi tổng hợp toàn bộ sản phẩm thực hành từ cơ bản đến nâng cao, ghi lại quá trình hình thành tư duy số, kỹ năng khai thác AI hiệu quả và thực hành liêm chính học thuật.',
    learningGoals:
      'Thành thạo các kỹ năng tổ chức dữ liệu số, tìm kiếm thông tin học thuật đáng tin cậy, viết Prompt rõ ràng cho tác vụ học tập và ứng dụng AI tạo sinh một cách sáng tạo, có trách nhiệm trong suốt bậc đại học.',
    careerDirection:
      'Hướng tới việc kết hợp nền tảng chuyên môn với công nghệ số và tự động hóa để nâng cao năng suất làm việc, sẵn sàng thích ứng với môi trường hợp tác trực tuyến và chuyển đổi số trong tương lai.',
    portfolioPurpose: [
      'Thể hiện đầy đủ kiến thức và kỹ năng số đã học từ môn học.',
      'Lưu trữ sản phẩm cá nhân có hệ thống để dễ dàng truy cập, nộp bài và chia sẻ.',
      'Làm hồ sơ năng lực bước đầu cho các môn học chuyên ngành và dự án nhóm.',
    ],
  },
  assignments: [
    {
      id: 1,
      code: 'Bài 1',
      sectionCode: 'Bài tập 1 · Mục 1.4',
      moduleTitle: 'Máy tính và các thiết bị ngoại vi',
      title: 'Thao tác cơ bản với tệp tin và thư mục',
      promptRequirement:
        'Trình bày cấu trúc thư mục tối ưu và quy tắc đặt tên tệp đã thiết lập, kèm ảnh chụp minh họa.',
      checklistHint: [
        'Sơ đồ cấu trúc cây thư mục học tập rõ ràng theo học kỳ và môn học',
        'Quy tắc đặt tên tệp thống nhất (ngày tháng, mã môn, tên bài, phiên bản)',
        'Ảnh chụp màn hình minh họa hoặc đường link tài liệu chi tiết',
      ],
      objective:
        'Xây dựng hệ thống tổ chức tệp tin và thư mục khoa học trên máy tính cá nhân giúp lưu trữ an toàn, tìm kiếm nhanh chóng và tránh trùng lặp hoặc thất lạc tài liệu học tập.',
      processSummary:
        'Phân loại toàn bộ tài liệu môn học theo cấp thư mục Học kỳ → Môn học → Tuần/Chương → Bài tập & Minh chứng. Áp dụng quy tắc đặt tên không dấu kèm tiền tố ngày (YYYYMMDD_MaMon_TenBai_v1) và gắn đường link sản phẩm bên dưới.',
      pdfMeta: null,
      images: [],
      links: [],
    },
    {
      id: 2,
      code: 'Bài 2',
      sectionCode: 'Bài tập 2 · Mục 2.4',
      moduleTitle: 'Khai thác dữ liệu và thông tin',
      title: 'Tìm kiếm và đánh giá thông tin học thuật',
      promptRequirement:
        'Trình bày kết quả tìm kiếm học thuật bằng các toán tử nâng cao và bảng đánh giá nguồn tin đã thực hiện.',
      checklistHint: [
        'Các câu truy vấn sử dụng toán tử tìm kiếm nâng cao (site:, filetype:, "...", AND/OR)',
        'Bảng đánh giá độ tin cậy của nguồn thông tin (tác giả, năm, nguồn xuất bản, mục đích)',
        'Đường link báo cáo kết quả tìm kiếm và nhận xét',
      ],
      objective:
        'Rèn luyện kỹ năng khai thác thông tin học thuật chính xác, lọc nhiễu hiệu quả và thẩm định độ tin cậy của tài liệu trước khi trích dẫn vào bài nghiên cứu.',
      processSummary:
        'Thực hành kết hợp các toán tử tìm kiếm nâng cao trên Google Scholar và công cụ tìm kiếm học thuật để thu thập tài liệu phù hợp với chủ đề. Đối chiếu từng nguồn theo tiêu chí độ tin cậy và chia sẻ qua đường link sản phẩm bên dưới.',
      pdfMeta: null,
      images: [],
      links: [],
    },
    {
      id: 3,
      code: 'Bài 3',
      sectionCode: 'Bài tập 2 · Mục 3.4',
      moduleTitle: 'Tổng quan về trí tuệ nhân tạo',
      title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
      promptRequirement:
        'Trình bày sự so sánh giữa Prompt ban đầu và Prompt cải tiến cùng kết quả đầu ra từ AI.',
      checklistHint: [
        'Prompt ban đầu (ngắn gọn, chưa rõ ngữ cảnh) và kết quả tương ứng',
        'Prompt cải tiến (bổ sung vai trò, bối cảnh, yêu cầu định dạng, ràng buộc)',
        'Phân tích sự khác biệt về chất lượng đầu ra giữa hai phiên bản',
      ],
      objective:
        'Hiểu rõ nguyên lý thiết kế câu lệnh (Prompt Engineering) để khai thác trí tuệ nhân tạo chính xác hơn, giảm thông tin chung chung và tối ưu hiệu suất tự học.',
      processSummary:
        'Thử nghiệm cùng một tác vụ học tập qua hai phiên bản Prompt: ban đầu là câu hỏi mở đơn giản, sau đó cải tiến bằng cấu trúc Vai trò – Nhiệm vụ – Bối cảnh – Định dạng đầu ra. Ghi nhận, so sánh kết quả và chia sẻ đường link sản phẩm bên dưới.',
      pdfMeta: null,
      images: [],
      links: [],
    },
    {
      id: 4,
      code: 'Bài 4',
      sectionCode: 'Bài tập 3 · Mục 4.4',
      moduleTitle: 'Giao tiếp và hợp tác trong môi trường số',
      title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      promptRequirement:
        'Trình bày minh chứng về việc sử dụng công cụ quản lý dự án nhóm và cách thức phối hợp trực tuyến.',
      checklistHint: [
        'Công cụ hợp tác đã sử dụng (Trello, Notion, Google Docs, Google Drive, v.v.)',
        'Phân công nhiệm vụ, mốc thời gian và theo dõi tiến độ thành viên',
        'Minh chứng phối hợp trực tuyến (ảnh chụp bảng công việc, bình luận, lịch sử chỉnh sửa)',
      ],
      objective:
        'Thực hành phối hợp nhóm hiệu quả trên nền tảng số, minh bạch hóa tiến độ công việc và duy trì giao tiếp chuyên nghiệp trong môi trường học tập trực tuyến.',
      processSummary:
        'Thiết lập không gian làm việc chung cho nhóm, chia nhỏ đầu việc kèm hạn hoàn thành và người phụ trách. Tổng hợp minh chứng trao đổi, nhận xét chéo và chia sẻ qua đường link sản phẩm bên dưới.',
      pdfMeta: null,
      images: [],
      links: [],
    },
    {
      id: 5,
      code: 'Bài 5',
      sectionCode: 'Bài tập 2 · Mục 5.4',
      moduleTitle: 'Sáng tạo nội dung số',
      title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
      promptRequirement:
        'Trưng bày sản phẩm nội dung số hoàn thiện (hình ảnh, video hoặc bài viết) được hỗ trợ bởi AI.',
      checklistHint: [
        'Mô tả ý tưởng, đối tượng hướng đến và công cụ AI đã sử dụng',
        'Sản phẩm nội dung số hoàn thiện (đường link Drive, Canva, YouTube hoặc bài viết)',
        'Phần biên tập của bản thân và ghi chú minh bạch việc sử dụng AI',
      ],
      objective:
        'Vận dụng AI tạo sinh như công cụ trợ lực sáng tạo để thiết kế sản phẩm truyền thông/học tập mạch lạc, thẩm mỹ nhưng vẫn giữ dấu ấn biên tập và kiểm chứng của con người.',
      processSummary:
        'Lên ý tưởng nội dung, phác thảo kịch bản/bố cục, sử dụng AI hỗ trợ tạo bản nháp hoặc tư liệu hình ảnh, sau đó trực tiếp chỉnh sửa, kiểm tra tính chính xác và hoàn thiện thành sản phẩm trưng bày.',
      pdfMeta: null,
      images: [],
      links: [],
    },
    {
      id: 6,
      code: 'Bài 6',
      sectionCode: 'Bài tập 4 · Mục 6.4',
      moduleTitle: 'An toàn và liêm chính học thuật trong môi trường số',
      title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      promptRequirement:
        'Trình bày bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm dựa trên các nghiên cứu đã thực hiện.',
      checklistHint: [
        'Bộ nguyên tắc cá nhân rõ ràng (minh bạch, trích dẫn, kiểm chứng, bảo mật dữ liệu)',
        'Liên hệ với quy định về liêm chính học thuật trong trường học',
        'Cam kết thực hành lâu dài kèm đường link sản phẩm trình bày đầy đủ',
      ],
      objective:
        'Xây dựng lập trường và bộ nguyên tắc cá nhân khi làm việc với AI, bảo vệ quyền riêng tư dữ liệu và đảm bảo tuyệt đối tính trung thực trong học tập cũng như nghiên cứu.',
      processSummary:
        'Nghiên cứu các rủi ro thường gặp khi dùng AI (ảo giác thông tin, đạo văn, rò rỉ dữ liệu cá nhân) để tổng hợp thành bộ nguyên tắc hành động thực tế cho bản thân trong mọi học phần sắp tới.',
      pdfMeta: null,
      images: [],
      links: [],
    },
  ],
  reflection: {
    experienceAndFeelings:
      'Quá trình xây dựng Portfolio Kỹ thuật số giúp tôi nhìn lại toàn bộ chặng đường học tập từ những thao tác cơ bản với thư mục máy tính cho đến việc sáng tạo nội dung và thiết lập nguyên tắc đạo đức khi sử dụng AI. Thay vì chỉ nộp từng bài tập rời rạc, việc hệ thống hóa chúng vào một không gian thống nhất giúp tôi cảm thấy tự tin và trân trọng hơn thành quả học tập của mình.',
    keySkillsLearned:
      'Tôi nắm vững 6 nhóm kỹ năng cốt lõi: tổ chức dữ liệu số khoa học; tìm kiếm và đánh giá học thuật bằng toán tử nâng cao; thiết kế Prompt có cấu trúc; hợp tác nhóm hiệu quả trên công cụ trực tuyến; biên tập nội dung số có hỗ trợ AI; và thực hành an toàn, minh bạch, liêm chính học thuật trong môi trường số.',
    highlightsAndChallenges:
      'Điểm tâm đắc nhất là khả năng biến những kiến thức lý thuyết thành các minh chứng thực tế có thể xem trực tiếp và tra cứu lại bất cứ lúc nào. Thách thức lớn nhất gặp phải là chọn lọc thông tin cốt lõi để trình bày gọn gàng, kiểm chứng độ chính xác của kết quả do AI tạo ra và thống nhất định dạng giữa 6 bài tập khác nhau.',
    nextSteps:
      'Trong các học kỳ tiếp theo, tôi sẽ tiếp tục cập nhật Portfolio này với các đồ án chuyên ngành, báo cáo nghiên cứu và dự án nhóm mới để từng bước hoàn thiện hồ sơ năng lực số cá nhân.',
  },
  lastSavedAt: new Date().toISOString(),
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Bước 1: Thiết lập nền tảng Portfolio',
    lead: 'Xây dựng trang Portfolio cá nhân gọn gàng, rõ ràng làm nơi trình bày xuyên suốt học phần.',
    bullets: [
      'Thiết kế trang chủ giới thiệu bản thân (họ tên, ngành học, sở thích, ảnh cá nhân).',
      'Chia sẻ mục tiêu học tập, định hướng phát triển cá nhân và mục tiêu của Portfolio.',
    ],
  },
  {
    stepNumber: 2,
    title: 'Bước 2: Hệ thống hóa và trình bày các bài tập thành phần',
    lead: 'Biên tập và trình bày kết quả từ Bài 1 đến Bài 6, làm nổi bật quy trình thực hiện và sản phẩm cuối cùng.',
    bullets: [
      'Mỗi bài tập nêu rõ mục tiêu, tóm tắt quá trình thực hiện và đính kèm bản PDF xem trực tiếp.',
      'Có thể bổ sung thêm ảnh chụp minh họa hoặc đường link sản phẩm, video liên quan.',
    ],
  },
  {
    stepNumber: 3,
    title: 'Bước 3: Hoàn thiện Portfolio',
    lead: 'Tổng kết hành trình học tập và kiểm tra lại trải nghiệm đọc, điều hướng trước khi nộp.',
    bullets: [
      'Trang tổng kết ghi lại trải nghiệm, cảm nhận cá nhân, điều tâm đắc và thách thức.',
      'Đảm bảo bố cục dễ đọc và có liên kết dẫn thẳng tới cả 6 bài tập đã hoàn thành.',
    ],
  },
];

export const RUBRIC_TIERS: RubricTier[] = [
  {
    id: 'excellent',
    label: 'Xuất sắc',
    scoreRange: '8.1–10 điểm',
    description:
      'Portfolio được xây dựng chuyên nghiệp và sáng tạo, vượt trên mong đợi. Hoàn thành tất cả các bài tập với kết quả vượt trội, thể hiện tư duy và khả năng ứng dụng cao. Báo cáo chi tiết, sâu sắc và tuân thủ tuyệt đối các quy tắc về liêm chính học thuật.',
  },
  {
    id: 'good',
    label: 'Tốt',
    scoreRange: '6.1–8 điểm',
    description:
      'Portfolio có cấu trúc rõ ràng, đầy đủ các mục chính theo yêu cầu. Hoàn thành từ 5–6 bài tập với chất lượng tốt, đáp ứng được các tiêu chuẩn cơ bản. Báo cáo tổng hợp được quá trình thực hiện và không có vi phạm lớn về liêm chính học thuật.',
  },
  {
    id: 'average',
    label: 'Trung bình',
    scoreRange: '4.1–6 điểm',
    description:
      'Portfolio còn thiếu sót về cấu trúc hoặc nội dung, chưa thể hiện được sự đầu tư. Số lượng bài tập được hoàn thành chưa đầy đủ hoặc chất lượng sản phẩm còn sơ sài. Báo cáo thiếu phân tích và có thể có một vài lỗi nhỏ về trích dẫn nguồn.',
  },
  {
    id: 'weak',
    label: 'Yếu',
    scoreRange: 'Dưới 4 điểm',
    description:
      'Sinh viên không xây dựng hoặc nộp Portfolio không đáp ứng các yêu cầu tối thiểu của dự án. Số bài tập hoàn thành rất ít hoặc không liên quan đến yêu cầu. Có vi phạm nghiêm trọng về liêm chính học thuật như đạo văn hoặc gian lận.',
  },
];
