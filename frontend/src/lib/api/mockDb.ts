import {
  Solution,
  CaseStudy,
  BlogPost,
  TeamMember,
  HomepageContent,
} from "./types";
import type { ContactMethod, AIChatConfig } from "@/src/types/strapi";

export const MOCK_SOLUTIONS: Record<string, Solution[]> = {
  vi: [
    {
      id: 1,
      documentId: "sol-vg-vi",
      name: "VisionGuard AI",
      slug: "visionguard",
      track: "ready-made",
      tagline:
        "Giải pháp AI camera giám sát an toàn lao động HSE thời gian thực",
      description:
        "VisionGuard AI tự động phát hiện vi phạm bảo hộ lao động (PPE), phát hiện xâm nhập vùng nguy hiểm và cảnh báo sự cố tức thời qua hệ thống bản đồ nhiệt.",
      demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      features: [
        {
          id: 1,
          icon: "Users",
          title: "Giám sát công nhân",
          body: "Giám sát mật độ công nhân và lưu lượng di chuyển trên công trường thời gian thực.",
        },
        {
          id: 2,
          icon: "ShieldAlert",
          title: "Tuân thủ bảo hộ (PPE)",
          body: "Tự động phát hiện công nhân không mang mũ bảo hộ hoặc áo phản quang.",
        },
        {
          id: 3,
          icon: "AlertTriangle",
          title: "Xâm nhập vùng nguy hiểm",
          body: "Cảnh báo xâm nhập trái phép vùng nguy hiểm hoặc chân công trình cao tầng.",
        },
      ],
      use_cases: [
        {
          id: 1,
          industry: "Xây dựng dân dụng",
          problem: "Tỉ lệ vi phạm HSE cao do thiếu giám sát liên tục.",
          outcome: "Giảm 94% số vụ vi phạm an toàn lao động sau 1 tháng.",
        },
      ],
    },
    {
      id: 2,
      documentId: "sol-of-vi",
      name: "OmniFlow AI",
      slug: "omniflow",
      track: "ready-made",
      tagline: "Tự động hóa chốt đơn và đối soát vận chuyển livestream",
      description:
        "Giải pháp OmniFlow AI tự động nhận diện bình luận chốt đơn hàng, phân tích cú pháp đặt hàng, tự động tạo hóa đơn và tích hợp đối soát phí vận chuyển.",
      demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      features: [
        {
          id: 1,
          icon: "MessageSquare",
          title: "Bắt bình luận chốt đơn",
          body: "Nhận diện bình luận chốt đơn chính xác theo cú pháp thời gian thực.",
        },
        {
          id: 2,
          icon: "FileText",
          title: "Hóa đơn tự động",
          body: "Tự động tạo hóa đơn nháp và gửi link thanh toán cho khách hàng qua inbox.",
        },
        {
          id: 3,
          icon: "Truck",
          title: "Đồng bộ đối soát",
          body: "Đồng bộ đối soát trạng thái giao nhận và phí vận chuyển tự động.",
        },
      ],
      use_cases: [
        {
          id: 1,
          industry: "Bán lẻ & Thương mại điện tử",
          problem:
            "Bỏ sót đơn hàng livestream và sai lệch đối soát tài chính với nhà vận chuyển.",
          outcome: "Tăng 35% doanh số chốt đơn và giảm 90% thời gian đối soát.",
        },
      ],
    },
    {
      id: 3,
      documentId: "sol-dm-vi",
      name: "DentaMind AI",
      slug: "dentamind",
      track: "ready-made",
      tagline: "Trợ lý ảo AI thông minh cho phòng khám nha khoa",
      description:
        "Hỗ trợ chẩn đoán qua hình ảnh nha khoa sơ bộ, tự động tư vấn dịch vụ 24/7 và đồng bộ dữ liệu khách hàng tiềm năng vào hệ thống CRM.",
      demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      features: [
        {
          id: 1,
          icon: "Image",
          title: "Phân loại hình ảnh",
          body: "Phân tích phim chụp răng tự động để gợi ý các vấn đề nha khoa tiềm ẩn.",
        },
        {
          id: 2,
          icon: "Bot",
          title: "Tư vấn chatbot 24/7",
          body: "Tự động trả lời câu hỏi của bệnh nhân về dịch vụ và bảng giá.",
        },
        {
          id: 3,
          icon: "Database",
          title: "Đồng bộ CRM",
          body: "Đồng bộ thông tin liên hệ và đặt lịch hẹn trực tiếp vào CRM phòng khám.",
        },
      ],
      use_cases: [
        {
          id: 1,
          industry: "Nha khoa & Y tế",
          problem:
            "Bỏ lỡ khách hàng ngoài giờ làm việc và quá tải quy trình chẩn đoán sơ bộ.",
          outcome:
            "Tăng 50% số lượng cuộc hẹn đặt mới và tối ưu 40% thời gian tiếp nhận.",
        },
      ],
    },
    {
      id: 4,
      documentId: "sol-custom-vi",
      name: "Custom Solutions",
      slug: "custom",
      track: "custom",
      tagline:
        "Huấn luyện thuật toán riêng biệt trên dữ liệu độc quyền của doanh nghiệp",
      description:
        "Phát triển toàn diện từ mô hình dự báo, thị giác máy tính đến tích hợp sâu vào hệ thống di sản như ERP, CRM, MES của doanh nghiệp.",
      demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      features: [
        {
          id: 1,
          icon: "Cpu",
          title: "Thuật toán may đo",
          body: "Huấn luyện thuật toán máy học chuyên sâu trên tập dữ liệu riêng biệt.",
        },
        {
          id: 2,
          icon: "Code",
          title: "Phát triển Full-Stack",
          body: "Phát triển giải pháp toàn diện bao gồm Web, Mobile App và hạ tầng IoT.",
        },
        {
          id: 3,
          icon: "Layers",
          title: "Tích hợp hệ thống cũ",
          body: "Tích hợp mượt mà vào hệ thống cốt lõi ERP, CRM, MES hoặc WMS có sẵn.",
        },
      ],
      use_cases: [
        {
          id: 1,
          industry: "Sản xuất & Logistics",
          problem:
            "Hệ thống cũ không tối ưu hóa được chuỗi cung ứng và lỗi kiểm thử chất lượng thủ công.",
          outcome:
            "Tăng 22% hiệu suất vận hành và giảm 80% tỉ lệ lỗi sản phẩm.",
        },
      ],
    },
  ],
  en: [
    {
      id: 1,
      documentId: "sol-vg-en",
      name: "VisionGuard AI",
      slug: "visionguard",
      track: "ready-made",
      tagline: "Real-time AI camera solution for HSE construction site safety",
      description:
        "VisionGuard AI automatically detects PPE non-compliance, danger zone intrusion, and triggers instant alerts via a floor map dashboard.",
      demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      features: [
        {
          id: 1,
          icon: "Users",
          title: "Worker Tracking",
          body: "Monitor worker density and flow on site in real-time.",
        },
        {
          id: 2,
          icon: "ShieldAlert",
          title: "PPE Compliance",
          body: "Automatically detect hard hats and safety vest violations.",
        },
        {
          id: 3,
          icon: "AlertTriangle",
          title: "Danger Zone Intrusion",
          body: "Alert for unauthorized intrusion into danger zones.",
        },
      ],
      use_cases: [
        {
          id: 1,
          industry: "Civil Construction",
          problem:
            "High HSE violation rates due to lack of continuous monitoring.",
          outcome: "94% safety improvement after 1 month of deployment.",
        },
      ],
    },
    {
      id: 2,
      documentId: "sol-of-en",
      name: "OmniFlow AI",
      slug: "omniflow",
      track: "ready-made",
      tagline: "Livestream commerce automation and shipping reconciliation",
      description:
        "OmniFlow AI automates order capture from comments, parses purchase intent, generates invoices, and manages shipping carrier reconciliation.",
      demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      features: [
        {
          id: 1,
          icon: "MessageSquare",
          title: "Comment Capture",
          body: "Accurately capture comments matching purchase intent in real-time.",
        },
        {
          id: 2,
          icon: "FileText",
          title: "Auto Invoicing",
          body: "Generate draft invoices and send payment links to customers.",
        },
        {
          id: 3,
          icon: "Truck",
          title: "Carrier Sync",
          body: "Sync shipping statuses and automate financial reconciliation.",
        },
      ],
      use_cases: [
        {
          id: 1,
          industry: "E-Commerce & Retail",
          problem:
            "Missing orders during live sessions and carrier shipping cost discrepancies.",
          outcome:
            "35% order capture increase and 90% reconciliation time reduction.",
        },
      ],
    },
    {
      id: 3,
      documentId: "sol-dm-en",
      name: "DentaMind AI",
      slug: "dentamind",
      track: "ready-made",
      tagline: "Intelligent AI assistant for dental clinics",
      description:
        "Supports preliminary triage of dental images, handles 24/7 patient inquiries, and syncs leads directly to the clinic's CRM.",
      demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      features: [
        {
          id: 1,
          icon: "Image",
          title: "Image Triage",
          body: "Analyze dental images automatically to suggest potential clinical findings.",
        },
        {
          id: 2,
          icon: "Bot",
          title: "24/7 Chatbot Consultation",
          body: "Automate patient support regarding clinic services and pricing.",
        },
        {
          id: 3,
          icon: "Database",
          title: "CRM Sync",
          body: "Sync contact info and booking inquiries directly into clinic CRM.",
        },
      ],
      use_cases: [
        {
          id: 1,
          industry: "Healthcare & Dental",
          problem:
            "Missed patients after-hours and heavy administrative load on triage.",
          outcome: "50% increase in bookings and 40% faster triage speed.",
        },
      ],
    },
    {
      id: 4,
      documentId: "sol-custom-en",
      name: "Custom Solutions",
      slug: "custom",
      track: "custom",
      tagline: "Custom proprietary algorithm training on corporate data",
      description:
        "End-to-end custom development of predictive models, computer vision systems, and deep integration with legacy ERP, CRM, or MES systems.",
      demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      features: [
        {
          id: 1,
          icon: "Cpu",
          title: "Proprietary Models",
          body: "Train custom machine learning algorithms on corporate datasets.",
        },
        {
          id: 2,
          icon: "Code",
          title: "Full-Stack Dev",
          body: "Full-stack client development (Web/Mobile Apps and IoT backend).",
        },
        {
          id: 3,
          icon: "Layers",
          title: "Legacy Integration",
          body: "Seamless connection to core ERP, CRM, MES, or WMS systems.",
        },
      ],
      use_cases: [
        {
          id: 1,
          industry: "Manufacturing & Logistics",
          problem:
            "Legacy systems unable to optimize supply chains and manual QA error rates.",
          outcome:
            "22% operating efficiency boost and 80% reduction in product defects.",
        },
      ],
    },
  ],
};

export const MOCK_CASE_STUDIES: Record<string, CaseStudy[]> = {
  vi: [
    {
      id: 1,
      documentId: "cs-vg-vi",
      client_name: "Dự án Vinhomes Grand Park",
      industry: "Xây dựng bất động sản",
      challenge:
        "Giám sát an toàn lao động thủ công trên diện tích 271 ha gặp nhiều khó khăn, thiếu cảnh báo tức thời.",
      approach:
        "Triển khai VisionGuard AI kết nối trực tiếp với 45 camera IP hiện hữu tại dự án, tự động phát hiện vi phạm và gửi tin nhắn cảnh báo qua Zalo cho đội giám sát.",
      coverImage:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800",
      descriptionImages: [
        "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=600",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600",
      ],
      results: [
        { id: 1, metric: "HSE Compliance", value: "94", unit: "%" },
        {
          id: 2,
          metric: "Incident Alerts Status",
          value: "Realtime",
          unit: "",
        },
        { id: 3, metric: "Safety Score", value: "+45", unit: "%" },
      ],
      solution_used: MOCK_SOLUTIONS.vi[0],
    },
    {
      id: 2,
      documentId: "cs-of-vi",
      client_name: "Coolmate Stream Hub",
      industry: "Thương mại điện tử & Thời trang",
      challenge:
        "Coolmate xử lý trung bình 5.000 bình luận mỗi buổi livestream bán hàng, dẫn đến bỏ sót đơn và sai sót thủ công cao.",
      approach:
        "Tích hợp OmniFlow AI tự động bắt cú pháp bình luận chốt đơn, đối soát phí giao nhận và tạo vận đơn vận chuyển tự động.",
      coverImage:
        "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800",
      descriptionImages: [
        "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=600",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600",
      ],
      results: [
        { id: 1, metric: "Tăng trưởng đơn hàng", value: "+35", unit: "%" },
        { id: 2, metric: "Tỉ lệ lỗi giảm", value: "95", unit: "%" },
        { id: 3, metric: "Giảm tải thủ công", value: "85", unit: "%" },
      ],
      solution_used: MOCK_SOLUTIONS.vi[1],
    },
    {
      id: 3,
      documentId: "cs-dm-vi",
      client_name: "Nha khoa Quốc tế Elite Dental",
      industry: "Y tế & Nha khoa",
      challenge:
        "Bỏ lỡ hơn 30% lượt tư vấn khách hàng đặt lịch hẹn ngoài giờ hành chính và quy trình nhập liệu CRM thủ công có độ trễ cao.",
      approach:
        "Tích hợp trợ lý DentaMind AI hỗ trợ tư vấn bảng giá 24/7 và đồng bộ lịch khám trực tiếp vào hệ thống phòng khám thời gian thực.",
      coverImage:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800",
      descriptionImages: [
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600",
        "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=600",
      ],
      results: [
        { id: 1, metric: "Tăng lịch hẹn mới", value: "+50", unit: "%" },
        { id: 2, metric: "Tốc độ phản hồi", value: "< 1s", unit: "" },
        { id: 3, metric: "Giảm tải hành chính", value: "40", unit: "%" },
      ],
      solution_used: MOCK_SOLUTIONS.vi[2],
    },
    {
      id: 4,
      documentId: "cs-tm-vi",
      client_name: "Tập đoàn Sữa TH True Milk",
      industry: "Nông nghiệp & Chuỗi cung ứng",
      challenge:
        "Theo dõi lịch vận hành của các xe bồn lạnh chở sữa và kiểm thử chất lượng sữa đầu vào thủ công gây thắt nút cổ chai tại cổng nhà máy chế biến.",
      approach:
        "May đo giải pháp Custom AI tích hợp cảm biến IoT giám sát nhiệt độ bồn chứa xe tải, kết hợp thị giác máy kiểm tra chất lượng sữa tươi nguyên liệu tự động.",
      coverImage:
        "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=800",
      descriptionImages: [
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600",
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600",
      ],
      results: [
        { id: 1, metric: "Hiệu suất vận tải", value: "+22", unit: "%" },
        { id: 2, metric: "Hao hụt hàng hóa", value: "-80", unit: "%" },
        { id: 3, metric: "Thời gian kiểm thử", value: "-15m", unit: "/xe" },
      ],
      solution_used: MOCK_SOLUTIONS.vi[3],
    },
  ],
  en: [
    {
      id: 1,
      documentId: "cs-vg-en",
      client_name: "Vinhomes Grand Park Project",
      industry: "Real Estate Construction",
      challenge:
        "Manually monitoring safety across a 271-hectare site was error-prone and lacked instant warning mechanisms.",
      approach:
        "Deployed VisionGuard AI, connecting it directly to 45 existing site cameras to automate HSE violations and trigger Zalo team alerts.",
      coverImage:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800",
      descriptionImages: [
        "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=600",
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600",
      ],
      results: [
        { id: 1, metric: "HSE Compliance", value: "94", unit: "%" },
        {
          id: 2,
          metric: "Incident Alerts Status",
          value: "Realtime",
          unit: "",
        },
        { id: 3, metric: "Safety Score", value: "+45", unit: "%" },
      ],
      solution_used: MOCK_SOLUTIONS.en[0],
    },
    {
      id: 2,
      documentId: "cs-of-en",
      client_name: "Coolmate Stream Hub",
      industry: "E-Commerce & Fashion",
      challenge:
        "Coolmate averages 5,000 comments per live stream, creating a bottleneck and leading to missing order sheets.",
      approach:
        "Deployed OmniFlow AI to auto-capture purchase intent, sync orders, and reconcile shipping fees in real-time.",
      coverImage:
        "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800",
      descriptionImages: [
        "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=600",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600",
      ],
      results: [
        { id: 1, metric: "Order Growth Status", value: "+35", unit: "%" },
        { id: 2, metric: "Error Rate Reduction", value: "95", unit: "%" },
        { id: 3, metric: "Manual Workload Saved", value: "85", unit: "%" },
      ],
      solution_used: MOCK_SOLUTIONS.en[1],
    },
    {
      id: 3,
      documentId: "cs-dm-en",
      client_name: "Elite Dental International Clinic",
      industry: "Healthcare & Dentistry",
      challenge:
        "Over 30% of patient consultation opportunities after business hours were lost, and manual CRM entry experienced heavy delays.",
      approach:
        "Integrated DentaMind AI to support 24/7 pricing support and automatically sync appointment bookings directly into the clinic CRM.",
      coverImage:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800",
      descriptionImages: [
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600",
        "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=600",
      ],
      results: [
        { id: 1, metric: "New Appointment Bookings", value: "+50", unit: "%" },
        { id: 2, metric: "Instant Reply Speed", value: "< 1s", unit: "" },
        { id: 3, metric: "Admin Load Reduced", value: "40", unit: "%" },
      ],
      solution_used: MOCK_SOLUTIONS.en[2],
    },
    {
      id: 4,
      documentId: "cs-tm-en",
      client_name: "TH True Milk Group",
      industry: "Agriculture & Supply Chain",
      challenge:
        "Monitoring cold logistics operations of milk tankers and manual raw milk input testing caused heavy gate delays at processing plants.",
      approach:
        "Tailored a Custom AI solution combining IoT container temperature tracking and real-time computer vision quality verification.",
      coverImage:
        "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=800",
      descriptionImages: [
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600",
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600",
      ],
      results: [
        { id: 1, metric: "Logistics Efficiency", value: "+22", unit: "%" },
        { id: 2, metric: "Product Waste Reduction", value: "-80", unit: "%" },
        { id: 3, metric: "Testing Time Saved", value: "-15m", unit: "/truck" },
      ],
      solution_used: MOCK_SOLUTIONS.en[3],
    },
  ],
};

export const MOCK_BLOG_POSTS: Record<string, BlogPost[]> = {
  vi: [
    {
      id: 1,
      documentId: "bp-1-vi",
      title:
        "Ứng dụng Thị giác máy tính trong giám sát an toàn HSE tại công trường",
      slug: "future-of-computer-vision-in-hse",
      author: "Nguyễn Dương",
      category: "computer-vision",
      coverImage:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800",
      body: "Công nghệ Thị giác Máy tính (Computer Vision) đang tái định hình cách thức quản lý an toàn lao động (HSE) tại các công trường xây dựng lớn. Thay vì dựa vào việc tuần tra thủ công vốn dễ bỏ sót lỗi, các camera AI có khả năng hoạt động liên tục 24/7 không biết mệt mỏi.\n\nHệ thống tự động phân tích luồng phát trực tiếp để phát hiện công nhân thiếu mũ bảo hộ, áo phản quang, hoặc dây đai an toàn. Khi phát hiện vi phạm, hệ thống sẽ lập tức gửi thông báo đẩy kèm hình ảnh bằng chứng đến điện thoại của cán bộ an toàn phụ trách khu vực.\n\nHơn thế nữa, bằng cách lập bản đồ nhiệt (Heatmap) về các vùng nguy hiểm—như khu vực dưới chân cẩu tháp hoặc mép sàn chưa lắp lan can—AI giúp ban quản lý dự án nhận diện các điểm nóng nguy cơ cao để chủ động bố trí rào chắn và biển cảnh báo trước khi tai nạn xảy ra.",
      seo_description:
        "Phân tích xu hướng ứng dụng Thị giác máy tính (Computer Vision) bảo vệ công nhân xây dựng thời gian thực.",
      publishedAt: "2026-06-05T08:00:00Z",
    },
    {
      id: 2,
      documentId: "bp-2-vi",
      title:
        "Tự động hóa luồng chốt đơn và đối soát thanh toán cho Livestream quy mô lớn",
      slug: "workflow-automation-for-livestream-commerce",
      author: "Nguyễn Dương",
      category: "workflow",
      coverImage:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800",
      body: "Bán hàng qua livestream đã trở thành một kênh doanh thu chủ đạo của nhiều thương hiệu bán lẻ. Tuy nhiên, việc xử lý hàng ngàn bình luận chốt đơn dồn dập trong thời gian ngắn thường dẫn đến tình trạng bỏ sót đơn hàng và quá tải vận hành.\n\nHệ thống AI tích hợp khả năng xử lý ngôn ngữ tự nhiên (NLP) để phân tích ý định mua hàng từ bình luận thời gian thực. Ngay khi phát hiện cú pháp đặt hàng hợp lệ, hệ thống tự động khóa đơn, tạo hóa đơn nháp và gửi link thanh toán bảo mật trực tiếp vào hộp thư tin nhắn của khách hàng.\n\nSau khi khách hàng hoàn tất thanh toán, hệ thống tự động kết nối với API của nhà vận chuyển để tạo nhãn dán giao hàng và cập nhật tiến độ đối soát tài chính. Quy trình khép kín này giúp giảm thiểu 85% nhân lực trực ca và loại bỏ hoàn toàn các sai sót nhập liệu thủ công.",
      seo_description:
        "Giải pháp tự động hóa luồng chốt đơn livestream và đối soát vận chuyển tức thì bằng AI.",
      publishedAt: "2026-05-28T09:30:00Z",
    },
    {
      id: 3,
      documentId: "bp-3-vi",
      title:
        "Cơ chế kiểm soát con người trong vòng lặp (Human-in-the-Loop) trong AI doanh nghiệp",
      slug: "human-in-the-loop-governance-in-ai",
      author: "Nguyễn Dương",
      category: "governance",
      coverImage:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800",
      body: "Trong môi trường doanh nghiệp B2B, việc tự động hóa bằng AI luôn đi kèm với yêu cầu kiểm soát rủi ro nghiêm ngặt. Phân tích tự động có thể nhanh chóng, nhưng các quyết định liên quan đến pháp lý hoặc tài chính hàng tỷ đồng vẫn cần sự giám sát của con người.\n\nKiến trúc Human-in-the-Loop (HITL) thiết lập một quy trình phối hợp thông minh: AI đảm nhận việc quét dữ liệu hàng loạt và chấm điểm tin cậy (Confidence Score). Những giao dịch hoặc tài liệu có điểm số tin cậy cao sẽ được tự động phê duyệt để tăng tốc độ vận hành.\n\nNgược lại, các trường hợp có điểm số tin cậy dưới ngưỡng an toàn sẽ được gắn cờ và chuyển về màn hình quản trị của chuyên viên phê duyệt. Điều này giúp doanh nghiệp tận dụng tối đa tốc độ của AI mà vẫn giữ được chốt chặn an toàn tuyệt đối trước các lỗi mô hình.",
      seo_description:
        "Thiết lập cơ chế kiểm soát con người trong vòng lặp (HITL) để quản trị rủi ro vận hành hệ thống AI doanh nghiệp.",
      publishedAt: "2026-05-15T14:00:00Z",
    },
    {
      id: 4,
      documentId: "bp-4-vi",
      title:
        "Phương pháp tích hợp mô hình AI vào hệ thống ERP, CRM và MES hiện hữu",
      slug: "integrating-ai-with-erp-crm-mes",
      author: "Nguyễn Dương",
      category: "industry-insight",
      coverImage:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800",
      body: "Giá trị thực sự của AI chỉ được giải phóng khi nó kết nối trực tiếp với dòng chảy thông tin cốt lõi của doanh nghiệp—các hệ thống di sản như ERP, CRM, hay MES. Nếu không được tích hợp, AI chỉ dừng lại ở một công cụ phân tích rời rạc.\n\nQuy trình tích hợp thường sử dụng các cầu nối API hiệu năng cao (gRPC/REST) kết hợp với kiến trúc hướng sự kiện (Event-Driven Architecture). Khi có biến động số lượng tồn kho trên ERP hoặc trạng thái đơn hàng trên CRM, một sự kiện sẽ được gửi qua Message Broker đến mô hình AI để lập tức tính toán lại dự báo nhu cầu.\n\nKết quả dự báo sau đó được trả trực tiếp về hệ thống lập kế hoạch sản xuất để điều chỉnh tiến độ nhà máy mà không cần con người can thiệp. Cách tiếp cận này loại bỏ hoàn toàn độ trễ thông tin giữa các phòng ban.",
      seo_description:
        "Hướng dẫn kỹ thuật tích hợp hệ thống AI vào phần mềm cốt lõi doanh nghiệp như ERP, CRM, và MES.",
      publishedAt: "2026-05-02T10:15:00Z",
    },
    {
      id: 5,
      documentId: "bp-5-vi",
      title:
        "Xây dựng trợ lý LLM Agent khai thác kho tri thức nội bộ doanh nghiệp",
      slug: "llm-agents-for-internal-knowledge-retrieval",
      author: "Nguyễn Dương",
      category: "nlp-llm",
      coverImage:
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800",
      body: "Tìm kiếm thông tin trong hàng ngàn trang tài liệu kỹ thuật, quy trình vận hành tiêu chuẩn (SOP) và hợp đồng thương mại luôn là nỗi ác mộng của nhân viên văn phòng. LLM Agent kết hợp với kỹ thuật RAG là giải pháp triệt để cho bài toán này.\n\nTài liệu nội bộ được số hóa, cắt nhỏ và chuyển đổi thành các Vector nhúng lưu trữ trong cơ sở dữ liệu Vector chuyên dụng. Khi nhân viên đặt câu hỏi, mô hình ngôn ngữ lớn (LLM) sẽ truy xuất các đoạn văn bản có liên quan nhất để tổng hợp câu trả lời chính xác trong vài giây.\n\nĐể đảm bảo an toàn thông tin, hệ thống tích hợp sâu với Active Directory của doanh nghiệp để phân quyền truy cập. Nhân viên chỉ có thể nhận được câu trả lời từ những tài liệu mà họ được phép đọc theo sơ đồ tổ chức.",
      seo_description:
        "Ứng dụng LLM Agent và RAG tối ưu hóa truy xuất và quản trị tri thức nội bộ doanh nghiệp B2B.",
      publishedAt: "2026-04-20T08:00:00Z",
    },
    {
      id: 6,
      documentId: "bp-6-vi",
      title:
        "Thiết kế hạ tầng truyền dẫn video thời gian thực cho hàng trăm camera IoT",
      slug: "data-infrastructure-for-real-time-camera-iot",
      author: "Nguyễn Dương",
      category: "computer-vision",
      coverImage:
        "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=800",
      body: "Truyền tải và xử lý video thời gian thực từ hàng trăm camera giám sát chất lượng sản phẩm đặt ra gánh nặng cực lớn lên băng thông mạng nội bộ và chi phí lưu trữ đám mây. Thiết kế hạ tầng luồng thông minh là chìa khóa giải quyết bài toán này.\n\nBằng cách triển khai công nghệ tính toán biên (Edge Computing) ngay tại nhà xưởng, các bộ giải mã phần cứng GPU cục bộ sẽ trực tiếp phân tích khung hình video. Chỉ các sự kiện bất thường hoặc lỗi sản phẩm mới được cắt clip ngắn và nén gửi về máy chủ Cloud.\n\nCách tiếp cận lai (Hybrid) này giúp giảm tới 80% lưu lượng băng thông truyền dẫn và tối ưu hóa hàng ngàn USD chi phí hạ tầng Cloud hàng tháng, đồng thời bảo vệ dữ liệu camera nhạy cảm khỏi rủi ro rò rỉ trên internet công cộng.",
      seo_description:
        "Giải pháp xây dựng đường truyền video thời gian thực tối ưu băng thông cho hệ thống camera giám sát công nghiệp.",
      publishedAt: "2026-04-10T11:00:00Z",
    },
    {
      id: 7,
      documentId: "bp-7-vi",
      title:
        "Phân tích bài toán ROI: Nên tự xây dựng AI may đo hay mua SaaS có sẵn?",
      slug: "roi-of-custom-ai-vs-saas-solutions",
      author: "Nguyễn Dương",
      category: "industry-insight",
      coverImage:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800",
      body: "Trước làn sóng cách mạng AI, các Giám đốc Công nghệ (CTO) thường phải đối mặt với quyết định khó khăn: nên chi tiền mua các sản phẩm SaaS AI ăn liền hay tự đầu tư xây dựng hệ thống AI may đo riêng biệt cho doanh nghiệp.\n\nSaaS AI đem lại lợi thế triển khai nhanh chóng nhưng bị giới hạn về khả năng tùy biến theo quy trình đặc thù và tiềm ẩn rủi ro lớn về an toàn dữ liệu nội bộ. Khi dữ liệu của bạn chạy trên đám mây của bên thứ ba, bạn hoàn toàn mất kiểm soát đối với nó.\n\nNgược lại, giải pháp AI may đo tuy yêu cầu chi phí đầu tư ban đầu cao hơn nhưng mang lại quyền sở hữu trọn đời mô hình thuật toán và bảo vệ tuyệt đối bí mật kinh doanh. Trong dài hạn, AI may đo giúp tối ưu hóa sâu sắc chuỗi cung ứng và tạo ra lợi thế cạnh tranh độc quyền.",
      seo_description:
        "Phân tích tài chính và vận hành giữa lựa chọn mua phần mềm AI SaaS sẵn có và tự xây dựng AI may đo.",
      publishedAt: "2026-03-25T09:00:00Z",
    },
    {
      id: 8,
      documentId: "bp-8-vi",
      title:
        "Nhật ký kiểm toán (Audit Logs) và phân quyền bảo mật trong hệ thống AI",
      slug: "audit-logging-and-permission-control-in-ai",
      author: "Nguyễn Dương",
      category: "governance",
      coverImage:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800",
      body: "Đối với các ngành nhạy cảm như tài chính, ngân hàng và y tế, an toàn thông tin là điều kiện kiên quyết để đưa AI vào vận hành thực tế. Hệ thống AI cần có một cơ chế kiểm toán minh bạch và phân quyền chi tiết.\n\nNhật ký kiểm toán (Audit Logs) ghi nhận toàn bộ lịch sử tương tác: từ câu lệnh truy vấn của người dùng, phản hồi của mô hình đến thời gian phản hồi và lượng token tiêu thụ. Dữ liệu này được mã hóa và lưu trữ độc lập để phục vụ công tác thanh tra bảo mật.\n\nKết hợp với cơ chế phân quyền RBAC (Role-Based Access Control), hệ thống đảm bảo nhân viên chỉ có thể kích hoạt các API mô hình trong phạm vi công việc được giao, ngăn chặn việc lạm dụng tài nguyên và rò rỉ dữ liệu ngoài ý muốn.",
      seo_description:
        "Tầm quan trọng và phương pháp triển khai nhật ký kiểm toán cùng phân quyền truy cập hệ thống AI doanh nghiệp.",
      publishedAt: "2026-03-12T15:30:00Z",
    },
    {
      id: 9,
      documentId: "bp-9-vi",
      title:
        "Kiến trúc triển khai AI thực tế tại các doanh nghiệp sản xuất Việt Nam",
      slug: "real-world-ai-deployment-in-vietnam",
      author: "Nguyễn Dương",
      category: "industry-insight",
      coverImage:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800",
      body: "Nhà máy sản xuất là một trong những môi trường thách thức nhất để triển khai công nghệ cao. Đường truyền mạng chập chờn, khói bụi, nhiệt độ cao và nhiễu sóng từ các động cơ công suất lớn là những rào cản vật lý thực tế.\n\nKiến trúc Hybrid-Cloud là giải pháp tối ưu cho thách thức này. Các Edge Gateway cục bộ được thiết kế chống rung lắc và tản nhiệt thụ động sẽ chạy các mô hình AI rút gọn tại thực địa để đảm bảo thời gian phản hồi dưới 50ms cho dây chuyền sản xuất.\n\nKhi có kết nối internet ổn định, dữ liệu phân tích sẽ được đồng bộ lên máy chủ đám mây Cloud để cập nhật báo cáo tổng quan cho ban giám đốc. Thiết kế này giúp dây chuyền kiểm thử chất lượng sản phẩm hoạt động liên tục ngay cả khi đứt cáp quang ngoại vi.",
      seo_description:
        "Nghiên cứu kiến trúc triển khai AI Hybrid-Cloud thực tế tối ưu độ trễ và tính liên tục cho nhà máy Việt Nam.",
      publishedAt: "2026-02-28T08:00:00Z",
    },
    {
      id: 10,
      documentId: "bp-10-vi",
      title: "Tương lai của Hệ điều hành AI trong tự động hóa vận hành nhà máy",
      slug: "future-of-ai-operating-systems-in-operations",
      author: "Nguyễn Dương",
      category: "industry-insight",
      coverImage:
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800",
      body: "Kỷ nguyên tự động hóa tiếp theo không chỉ dừng lại ở các cánh tay robot đơn lẻ mà hướng tới sự điều hợp thông minh của toàn bộ hệ sinh thái nhà máy. Đây chính là viễn cảnh của Hệ điều hành AI (AI OS) doanh nghiệp.\n\nAI OS đóng vai trò là hệ thần kinh trung ương kết nối tất cả các thiết bị: camera kiểm lỗi QA, cảm biến nhiệt độ thiết bị MES, phần mềm quản lý kho WMS và xe tự hành AGV vận chuyển nguyên vật liệu.\n\nThay vì vận hành độc lập, các hệ thống này phối hợp nhịp nhàng dưới sự điều phối của AI OS. Khi phát hiện một máy sản xuất bị lỗi, AI OS tự động điều hướng xe AGV chuyển hàng sang dây chuyền dự phòng và lập tức báo cáo kế hoạch bảo trì thiết bị lên hệ thống ERP.",
      seo_description:
        "Định hình tương lai nhà máy thông minh thông qua việc tích hợp sâu Hệ điều hành AI trung tâm.",
      publishedAt: "2026-02-14T10:00:00Z",
    },
  ],
  en: [
    {
      id: 1,
      documentId: "bp-1-en",
      title:
        "Leveraging Computer Vision for HSE Safety Compliance in Construction Sites",
      slug: "future-of-computer-vision-in-hse",
      author: "Nguyen Duong",
      category: "computer-vision",
      coverImage:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800",
      body: "Computer Vision is redefining safety compliance and hazard prevention across large-scale construction sites. Traditional safety walks are periodic and error-prone, whereas AI-powered vision models monitor work zones 24/7 without interruption.\n\nThe system analyzes live streams to identify workers missing hard hats, safety vests, or safety harnesses. Once a violation is flagged, real-time push notifications containing visual evidence are instantly routed to the site safety inspector's mobile device.\n\nFurthermore, by mapping danger zones—such as spaces beneath active cranes or slab edges without guardrails—the platform helps site managers spot high-risk zones early and deploy preventative barriers before incidents occur.",
      seo_description:
        "An analysis of Computer Vision trends protecting construction site safety in real-time.",
      publishedAt: "2026-06-05T08:00:00Z",
    },
    {
      id: 2,
      documentId: "bp-2-en",
      title:
        "Automating Live Commerce Order Flow and Payment Reconciliation at Scale",
      slug: "workflow-automation-for-livestream-commerce",
      author: "Nguyen Duong",
      category: "workflow",
      coverImage:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800",
      body: "Livestream shopping has transitioned into a major revenue channel for modern retail brands. However, processing thousands of transaction comments in real-time often leads to dropped sales and operational bottlenecks.\n\nOur system employs custom NLP models to parse comments and extract purchasing intent in real-time. The moment a valid ordering format is detected, the workflow engine reserves inventory, creates a draft invoice, and sends a secure checkout link directly to the customer's inbox.\n\nOnce the payment goes through, the system communicates with shipping carrier APIs to generate shipping labels and automate reconciliation logs. This closed-loop process reduces manual shifts by 85% and eliminates human typing errors.",
      seo_description:
        "AI-driven solutions for livestream checkout automation and shipping carrier reconciliation.",
      publishedAt: "2026-05-28T09:30:00Z",
    },
    {
      id: 3,
      documentId: "bp-3-en",
      title: "Designing Human-in-the-Loop Governance for Enterprise AI Systems",
      slug: "human-in-the-loop-governance-in-ai",
      author: "Nguyen Duong",
      category: "governance",
      coverImage:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800",
      body: "In enterprise B2B environments, automated AI systems must be paired with strict risk management frameworks. While machine inference is fast, decisions involving regulatory compliance or high-value contracts still demand human oversight.\n\nA Human-in-the-Loop (HITL) architecture designs an optimal division of labor: AI processes large data volumes and computes a confidence score for each prediction. High-confidence transactions are approved automatically to accelerate operations.\n\nMeanwhile, cases falling below a safe confidence threshold are flagged and routed to a reviewer dashboard for manual sign-off. This allows organizations to leverage AI speed while maintaining absolute control over model anomalies.",
      seo_description:
        "Establishing Human-in-the-Loop (HITL) structures for corporate compliance and AI risk management.",
      publishedAt: "2026-05-15T14:00:00Z",
    },
    {
      id: 4,
      documentId: "bp-4-en",
      title: "How to Integrate AI Models into Legacy ERP, CRM, and MES Systems",
      slug: "integrating-ai-with-erp-crm-mes",
      author: "Nguyen Duong",
      category: "industry-insight",
      coverImage:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800",
      body: "The true value of artificial intelligence is unlocked when it integrates directly with core enterprise systems—legacy software like ERP, CRM, or MES. Without integration, AI remains an isolated analytical tool.\n\nThe integration lifecycle typically uses high-performance API bridges (gRPC/REST) combined with an Event-Driven Architecture. Whenever inventory shifts in the ERP or lead statuses update in the CRM, events trigger message brokers to push updates to the AI forecasting model.\n\nThe updated predictions are piped back to production planning software to balance manufacturing schedules. This real-time loop removes communication delays between departments.",
      seo_description:
        "Technical integration guide for linking AI models to core corporate systems like ERP, CRM, and MES.",
      publishedAt: "2026-05-02T10:15:00Z",
    },
    {
      id: 5,
      documentId: "bp-5-en",
      title: "Building LLM Agents for Internal Enterprise Knowledge Retrieval",
      slug: "llm-agents-for-internal-knowledge-retrieval",
      author: "Nguyen Duong",
      category: "nlp-llm",
      coverImage:
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800",
      body: "Searching through thousands of pages of technical specs, Standard Operating Procedures (SOPs), and commercial contracts is a persistent bottleneck. LLM Agents powered by RAG technology offer a comprehensive fix.\n\nCorporate documents are parsed, chunked, and converted into vector embeddings stored in a vector database. When a user asks a question, the LLM retrieves the most relevant document segments to synthesize a response in seconds.\n\nTo ensure data safety, the query pipeline connects directly with enterprise identity management (Active Directory) to enforce document permissions. Employees only receive answers sourced from files they are authorized to access.",
      seo_description:
        "Utilizing LLM Agents and RAG for secure, low-latency internal enterprise document search.",
      publishedAt: "2026-04-20T08:00:00Z",
    },
    {
      id: 6,
      documentId: "bp-6-en",
      title:
        "Designing Real-Time Video Streaming Pipelines for Thousands of IoT Cameras",
      slug: "data-infrastructure-for-real-time-camera-iot",
      author: "Nguyen Duong",
      category: "computer-vision",
      coverImage:
        "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=800",
      body: "Streaming and processing real-time feeds from hundreds of quality-assurance cameras places a heavy load on local network bandwidth and cloud storage budgets. Smart pipeline design is crucial to resolve this scalability barrier.\n\nBy deploying edge computing hardware directly on the factory floor, local GPU decoders analyze video frames near the source. Only anomalous events or defective products trigger clip uploads to the central cloud server.\n\nThis hybrid edge-cloud pipeline slashes uplink bandwidth usage by 80% and saves thousands of dollars in cloud computing costs monthly, while securing sensitive camera feeds inside the local network perimeter.",
      seo_description:
        "Low-latency video streaming pipelines optimized for high-density industrial computer vision.",
      publishedAt: "2026-04-10T11:00:00Z",
    },
    {
      id: 7,
      documentId: "bp-7-en",
      title:
        "The ROI Dilemma: Custom Enterprise AI Development vs. Off-the-Shelf SaaS",
      slug: "roi-of-custom-ai-vs-saas-solutions",
      author: "Nguyen Duong",
      category: "industry-insight",
      coverImage:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800",
      body: "CIOs face a vital decision: subscribe to ready-made SaaS AI applications or invest in building custom, proprietary AI pipelines.\n\nSaaS AI offers rapid deployment and low upfront friction, but limits customization options and poses data leakage risks. When proprietary data traverses third-party servers, data sovereignty is weakened.\n\nIn contrast, custom AI development demands a higher initial commitment but delivers absolute model ownership and protects trade secrets. In the long run, tailored models adapt deeply to actual workflows, securing a sustainable competitive advantage.",
      seo_description:
        "Financial and operational comparison between buying SaaS AI software and building custom models.",
      publishedAt: "2026-03-25T09:00:00Z",
    },
    {
      id: 8,
      documentId: "bp-8-en",
      title:
        "Audit Logging and Role-Based Access Control in Enterprise AI Architectures",
      slug: "audit-logging-and-permission-control-in-ai",
      author: "Nguyen Duong",
      category: "governance",
      body: "Data security is non-negotiable when deploying AI models inside financial institutions or major enterprises. Establishing structured audit logs that capture user prompts, model responses, and system weight changes is required for security compliance. Layering this with Role-Based Access Control (RBAC) insulates sensitive customer records from unauthorized internal views.",
      seo_description:
        "Deploying secure audit logs and Role-Based Access Control (RBAC) within enterprise AI applications.",
      publishedAt: "2026-03-12T15:30:00Z",
    },
    {
      id: 9,
      documentId: "bp-9-en",
      title:
        "Real-World AI Deployment Architectures inside Vietnamese Factories",
      slug: "real-world-ai-deployment-in-vietnam",
      author: "Nguyen Duong",
      category: "industry-insight",
      body: "Deploying AI in industrial facilities across Vietnam demands solving environment challenges: unstable internet connections, high electromagnetic interference, and heterogeneous hardware. A hybrid-cloud architecture featuring local edge nodes for real-time model inferences and cloud synchronization for analytics keeps quality assurance checks running 24/7 without external network dependency.",
      seo_description:
        "Exploring hybrid edge-cloud deployment architectures optimized for factory environments in Vietnam.",
      publishedAt: "2026-02-28T08:00:00Z",
    },
    {
      id: 10,
      documentId: "bp-10-en",
      title:
        "The Future of AI Operating Systems in Industrial Plant Operations",
      slug: "future-of-ai-operating-systems-in-operations",
      author: "Nguyen Duong",
      category: "industry-insight",
      body: "AI Operating Systems (AI OS) represent the next evolution in industrial automation. Moving beyond isolated software packages, an AI OS coordinates manufacturing vision checks, equipment vibration sensors, and logistics AGV movements from a single central intelligence hub. This centralized management yields self-healing supply chains and optimized factory throughput.",
      seo_description:
        "Shaping smart manufacturing operations via unified AI Operating Systems.",
      publishedAt: "2026-02-14T10:00:00Z",
    },
  ],
};

export const MOCK_TEAM_MEMBERS: Record<string, TeamMember[]> = {
  vi: [
    {
      id: 1,
      documentId: "tm-nd-vi",
      name: "Nguyễn Dương",
      role: "Founder & Lead Architect",
      bio: "Hơn 10 năm kinh nghiệm nghiên cứu và phát triển giải pháp AI và tự động hóa doanh nghiệp.",
      linkedin_url: "https://linkedin.com",
      order: 1,
    },
  ],
  en: [
    {
      id: 1,
      documentId: "tm-nd-en",
      name: "Nguyen Duong",
      role: "Founder & Lead Architect",
      bio: "Over 10 years of experience designing enterprise automation and proprietary AI solutions.",
      linkedin_url: "https://linkedin.com",
      order: 1,
    },
  ],
};

export const MOCK_HOMEPAGE: Record<string, HomepageContent> = {
  vi: {
    hero_tagline: "Nguyễn Dương solutions",
    hero_title: "Hệ Điều Hành AI Doanh Nghiệp Thế Hệ Mới",
    hero_subtitle:
      "OMNISYNC AI đồng hành cùng doanh nghiệp Việt tối ưu hóa vận hành, quản trị thông minh và tăng trưởng vượt trội thông qua 4 lớp giải pháp AI tích hợp sâu.",
    hero_cta_primary: "Khám phá giải pháp",
    hero_cta_secondary: "Yêu cầu tư vấn",
    philosophy_badge: "Triết lý phát triển",
    philosophy_title: "Kiến trúc AI 4 Lớp Tiêu Chuẩn Doanh Nghiệp",
    philosophy_description:
      "Chúng tôi không chỉ cung cấp các mô hình AI riêng lẻ. OMNISYNC AI mang đến một kiến trúc toàn diện từ quản trị, luồng công việc, thuật toán đến tối ưu hóa dữ liệu.",
    solutions_badge: "Danh mục giải pháp",
    solutions_title: "Sản Phẩm AI Đóng Gói & May Đo Thuật Toán",
    solutions_subtitle:
      "Lựa chọn các giải pháp sẵn sàng triển khai (Track 01) hoặc hợp tác phát triển thuật toán riêng biệt (Track 02).",
    cta_title: "Sẵn sàng tối ưu hóa doanh nghiệp với AI?",
    cta_subtitle:
      "Đăng ký tư vấn giải pháp AI phù hợp với mô hình kinh doanh và hạ tầng công nghệ hiện tại của bạn.",
    cta_button_text: "Đăng ký ngay",
  },
  en: {
    hero_tagline: "Nguyen Duong solutions",
    hero_title: "Next-Gen Enterprise AI Operating System",
    hero_subtitle:
      "OMNISYNC AI empowers Vietnamese enterprises to optimize operations, govern intelligently, and scale exponentially via 4 integrated AI solution layers.",
    hero_cta_primary: "Explore Solutions",
    hero_cta_secondary: "Request Advisory",
    philosophy_badge: "Core Philosophy",
    philosophy_title: "Enterprise 4-Layer AI Architecture",
    philosophy_description:
      "We do not just supply disconnected AI models. OMNISYNC AI delivers a cohesive blueprint across governance, workflow integration, core models, and data pipelines.",
    solutions_badge: "Solution Stack",
    solutions_title: "Packaged AI & Proprietary Algorithm Dev",
    solutions_subtitle:
      "Choose off-the-shelf deployment packages (Track 01) or partner for custom proprietary algorithms (Track 02).",
    cta_title: "Ready to Optimize Your Business with AI?",
    cta_subtitle:
      "Book a strategic consultation aligned to your business model and current digital stack.",
    cta_button_text: "Book Demo",
  },
};

export const MOCK_CONTACT_METHODS: Record<string, ContactMethod[]> = {
  vi: [
    {
      id: 1,
      type: "phone",
      label: "Gọi điện tư vấn",
      href: "tel:+84901234567",
      color: "blue",
      order: 1,
      isActive: true,
    },
    {
      id: 2,
      type: "zalo",
      label: "Chat Zalo",
      href: "https://zalo.me",
      color: "green",
      order: 2,
      isActive: true,
    },
    {
      id: 3,
      type: "email",
      label: "Gửi Email",
      href: "mailto:contact@nguyenduong.ai",
      color: "gradient",
      order: 3,
      isActive: true,
    },
  ],
  en: [
    {
      id: 1,
      type: "phone",
      label: "Call Support",
      href: "tel:+84901234567",
      color: "blue",
      order: 1,
      isActive: true,
    },
    {
      id: 2,
      type: "zalo",
      label: "Zalo Chat",
      href: "https://zalo.me",
      color: "green",
      order: 2,
      isActive: true,
    },
    {
      id: 3,
      type: "email",
      label: "Email Us",
      href: "mailto:contact@nguyenduong.ai",
      color: "gradient",
      order: 3,
      isActive: true,
    },
  ],
};

export const MOCK_AI_CHAT_CONFIG: Record<string, AIChatConfig> = {
  vi: {
    aiName: "Trợ lý OMNISYNC AI",
    welcomeMessage: "Xin chào! 👋\nTôi là Trợ lý OMNISYNC Enterprise AI.\nTôi có thể giúp gì cho bạn hôm nay?",
    commonQuestions: [
      {
        id: 1,
        emoji: "🛡️",
        label: "Hệ thống VisionGuard hoạt động thế nào?",
        prompt: "Hệ thống VisionGuard HSE hoạt động thế nào?",
      },
      {
        id: 2,
        emoji: "📦",
        label: "OmniFlow AI tối ưu hóa livestream ra sao?",
        prompt: "OmniFlow AI tối ưu hóa livestream ra sao?",
      },
      {
        id: 3,
        emoji: "⚙️",
        label: "Lộ trình Track 02 May đo R&D?",
        prompt: "Lộ trình Track 02 May đo R&D gồm những bước nào?",
      },
    ],
  },
  en: {
    aiName: "OMNISYNC AI Assistant",
    welcomeMessage: "Hello! 👋\nI'm the OMNISYNC Enterprise AI Assistant.\nHow can I help you today?",
    commonQuestions: [
      {
        id: 1,
        emoji: "🛡️",
        label: "How does VisionGuard work?",
        prompt: "How does VisionGuard HSE check work?",
      },
      {
        id: 2,
        emoji: "📦",
        label: "Tell me about OmniFlow AI livestream optimization.",
        prompt: "How does OmniFlow AI automate livestream checkout?",
      },
      {
        id: 3,
        emoji: "⚙️",
        label: "Custom R&D Track 02 details?",
        prompt: "What is the custom R&D Track 02 pricing and delivery model?",
      },
    ],
  },
};

