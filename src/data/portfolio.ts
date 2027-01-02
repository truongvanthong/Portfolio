const BASE = import.meta.env.BASE_URL;

export const PROFILE = {
  name: "Trương Văn Thông",
  shortName: "Văn Thông",
  initials: "VT",
  degreeTitle: "Kỹ sư Khoa học Dữ liệu",
  degreeEnglish: "B.Eng. in Data Science",
  degreeProgram: "Hệ Kỹ sư (5 năm) · Đại học Công nghiệp TP.HCM (IUH)",
  gpa: "3.30 / 4.00",
  birthDate: "23/07/2002",
  location: "Gò Vấp, TP. Hồ Chí Minh",
  shortLocation: "TP. Hồ Chí Minh, Việt Nam",
  languages: "Tiếng Việt, Tiếng Anh",
  status: "Sẵn sàng nhận việc",
  email: "truongvantthong@gmail.com",
  phone: "+84 354 257 974",
  phoneRaw: "+84354257974",
  website: "https://truongvanthong.is-a.dev/Portfolio/",
  github: "https://github.com/truongvanthong",
  linkedin: "https://www.linkedin.com/in/truong-van-thong-b42021273/",
  facebook: "https://www.facebook.com/vanthong2307/",
  portraitUrl: `${BASE}assets/img/thong-kute.jpg`,
  cvPdfUrl: `${BASE}assets/CV/Truong-Van-Thong-CV-Data-Engineer.pdf`,
  cvDownloadName: "Truong-Van-Thong-CV-Data-Engineer.pdf",
  web3FormsKey: "d1b087f6-5a73-421e-bb95-08c69204c483",
  roles: [
    "Kỹ sư Dữ liệu (Data Engineer)",
    "Kỹ sư Khoa học Dữ liệu (Data Scientist)",
    "Python & AI / RAG Engineer",
    "Fullstack Data Platform Builder",
  ],
};

export interface HeroMetric {
  label: string;
  value: string;
  numericTarget?: number;
  decimals?: number;
  suffix?: string;
  sub: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    label: "GPA Hệ Kỹ sư",
    value: "3.30 / 4.00",
    numericTarget: 3.3,
    decimals: 2,
    suffix: " / 4.00",
    sub: "Data Science · IUH",
  },
  {
    label: "Công bố học thuật",
    value: "FAIR 2024",
    sub: "Accepted RAG/LLM Paper",
  },
  {
    label: "Kiểm thử tự động",
    value: "145+ Tests",
    numericTarget: 145,
    decimals: 0,
    suffix: "+",
    sub: "75 dbt + 70 pytest CI",
  },
  {
    label: "Dự án thực tế",
    value: "5+ Systems",
    numericTarget: 5,
    decimals: 0,
    suffix: "+",
    sub: "Data · Backend · RAG",
  },
];

export interface SkillProofRef {
  label: string;
  projectId?: string;
}

export interface ProficiencyItem {
  name: string;
  detail: string;
  usedIn: SkillProofRef[];
}

export const PROFICIENCIES: ProficiencyItem[] = [
  {
    name: "Python & Backend",
    detail: "FastAPI · Django · Clean Architecture",
    usedIn: [
      { label: "VN IT Job Market", projectId: "vn-it-jobs" },
      { label: "ChatBot IUH KHDL", projectId: "chatbot-iuh" },
      { label: "Django Smart Shopping", projectId: "django-smart-shopping" },
      { label: "VI NA YOUNG SPACE JSC" },
    ],
  },
  {
    name: "Data Engineering & ETL",
    detail: "dbt-core · Apache Airflow · PostgreSQL Star Schema",
    usedIn: [
      { label: "VN IT Job Market", projectId: "vn-it-jobs" },
      { label: "Data Pipeline with Airflow", projectId: "airflow-pipeline" },
    ],
  },
  {
    name: "AI / RAG & LLM",
    detail: "LangChain · QdrantDB · Google Gemini · OCR",
    usedIn: [
      { label: "VN IT Job Market (RAG CV)", projectId: "vn-it-jobs" },
      { label: "ChatBot IUH KHDL (FAIR 2024)", projectId: "chatbot-iuh" },
      { label: "Data Analyst LLMs", projectId: "data-analyst-llms" },
      { label: "Django Smart Shopping (OCR)", projectId: "django-smart-shopping" },
    ],
  },
  {
    name: "Frontend, Docker & CI/CD",
    detail: "React 18 · TypeScript · Tailwind · GitHub Actions",
    usedIn: [
      { label: "VN IT Job Market (Vercel)", projectId: "vn-it-jobs" },
      { label: "Portfolio v2" },
      { label: "Data Pipeline with Airflow", projectId: "airflow-pipeline" },
    ],
  },
];

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  badge?: string;
  summary?: string;
  bullets?: string[];
}

export const EDUCATION: TimelineEntry[] = [
  {
    period: "2020 – 2025",
    title: "Kỹ sư Khoa học Dữ liệu (B.Eng. in Data Science)",
    org: "Đại học Công nghiệp TP.HCM (IUH) · Hệ Kỹ sư (5 năm)",
    badge: "Hệ Kỹ sư · GPA 3.30 / 4.00",
    summary:
      "Chương trình đào tạo Kỹ sư chuyên sâu về xử lý dữ liệu lớn, kiến trúc kho dữ liệu (Star Schema), học máy, đường ống ETL và ứng dụng mô hình ngôn ngữ lớn (LLM / RAG) trong các hệ thống thực tế.",
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    period: "07/2024 – 12/2024",
    title: "Python Developer",
    org: "VI NA YOUNG SPACE JSC",
    bullets: [
      "Phát triển pipeline xử lý dữ liệu và công cụ quản lý dữ liệu nội bộ bằng Python để tự động hóa quy trình vận hành.",
      "Tối ưu truy vấn cơ sở dữ liệu, cải thiện tốc độ thực thi, tính nhất quán và độ tin cậy của hệ thống.",
      "Biên soạn tài liệu kỹ thuật và hỗ trợ triển khai các sáng kiến tự động hóa, bao gồm hệ thống ChatAI doanh nghiệp.",
    ],
  },
  {
    period: "08/2024 – 05/2025",
    title: "Robotics & Scratch Instructor",
    org: "MindX Technology School",
    bullets: [
      "Giảng dạy lập trình Robotics (VEXcode GO) và thiết kế game (Scratch), hướng dẫn học viên tư duy thuật toán và giải quyết vấn đề có cấu trúc.",
    ],
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: "code" | "database" | "workflow" | "brain" | "layers" | "users";
  tags: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "backend",
    title: "Lập trình & Backend",
    description: "Thiết kế REST API hiệu năng cao, chuẩn OpenAPI, xử lý bất đồng bộ và tích hợp dịch vụ AI.",
    icon: "code",
    tags: ["Python 3.12", "SQL", "TypeScript", "FastAPI", "Django"],
  },
  {
    id: "data-eng",
    title: "Data Engineering & ETL",
    description: "Xây dựng kho dữ liệu Star Schema, pipeline idempotent, lọc PII và kiểm thử chất lượng dữ liệu tự động.",
    icon: "workflow",
    tags: ["dbt-core", "Apache Airflow", "Star Schema", "Data Quality", "PII Scrubbing"],
  },
  {
    id: "database",
    title: "Cơ sở dữ liệu & Vector DB",
    description: "Thiết kế lược đồ, đánh index, tối ưu truy vấn trên RDBMS, NoSQL và Vector Store bền vững.",
    icon: "database",
    tags: ["PostgreSQL 16", "Neon Cloud", "MySQL", "MongoDB", "QdrantDB"],
  },
  {
    id: "ai-rag",
    title: "Hệ thống AI & RAG / LLM",
    description: "Xây dựng kiến trúc RAG trích dẫn nguồn thật, embedding 768 chiều và bóc tách tài liệu PDF/DOCX/OCR.",
    icon: "brain",
    tags: ["RAG", "LangChain", "Google Gemini", "HF Transformers", "Tesseract OCR"],
  },
  {
    id: "frontend-devops",
    title: "Frontend, DevOps & Testing",
    description: "Phát triển giao diện dashboard chuẩn SaaS, đóng gói Docker, CI/CD tự động và kiểm thử end-to-end.",
    icon: "layers",
    tags: ["React 18", "Tailwind CSS", "Docker Compose", "GitHub Actions", "pytest & ruff", "Vercel / Render"],
  },
  {
    id: "soft-skills",
    title: "Kỹ năng mềm & Cộng tác",
    description: "Dẫn dắt nhóm kỹ thuật, giảng dạy, viết tài liệu kiến trúc rõ ràng và chủ động giải quyết sự cố.",
    icon: "users",
    tags: ["Team Leadership", "Technical Docs", "Mentoring", "Problem-Solving", "Git / Trello"],
  },
];

export const MARQUEE_ROW_1 = [
  "Python 3.12",
  "PostgreSQL 16",
  "dbt-core",
  "Apache Airflow",
  "Star Schema",
  "FastAPI",
  "Qdrant Vector DB",
  "Google Gemini API",
  "LangChain",
  "SQL Optimization",
];

export const MARQUEE_ROW_2 = [
  "React 18",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Docker Compose",
  "GitHub Actions CI/CD",
  "Django",
  "pytest & ruff",
  "Vercel",
  "Render Cloud",
  "MongoDB",
  "Tesseract OCR",
];

export interface ProjectItem {
  id: string;
  featured?: boolean;
  category: string;
  period?: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: string[];
  tech: string[];
  liveUrl?: string;
  liveLabel?: string;
  apiUrl?: string;
  githubUrl: string;
  icon: "database" | "gears" | "bot" | "cart" | "chart";
}

export const PIPELINE_STAGES = [
  {
    step: "01",
    title: "3 Official APIs",
    detail: "SmartRecruiters · Jobicy · Greenhouse",
    accent: "from-indigo-500 to-violet-500",
  },
  {
    step: "02",
    title: "Airflow & Actions",
    detail: "PII Scrub · Idempotent Load · Daily CI",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    step: "03",
    title: "PostgreSQL + dbt",
    detail: "Star Schema (raw → staging → marts) · 75 tests",
    accent: "from-fuchsia-500 to-cyan-500",
  },
  {
    step: "04",
    title: "FastAPI + Qdrant RAG",
    detail: "70 pytest · PDF/DOCX CV Skill Gap + Gemini",
    accent: "from-cyan-500 to-emerald-500",
  },
  {
    step: "05",
    title: "React / TS SaaS",
    detail: "Dark ↔ Light Analytics on Vercel ($0/mo)",
    accent: "from-emerald-500 to-indigo-500",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vn-it-jobs",
    featured: true,
    category: "Data Platform · Fullstack · RAG",
    period: "2026 – Hiện tại",
    title: "VN IT Job Market Data Platform",
    subtitle: "End-to-End Data Warehouse, SaaS Analytics & RAG CV Advisor",
    shortDesc:
      "Nền tảng dữ liệu tự động thu thập tin tuyển dụng IT tại Việt Nam hằng ngày từ 3 Official Public APIs (SmartRecruiters, Jobicy, Greenhouse — Axon, WorldQuant, NAVER), chuẩn hóa kho Star Schema bằng PostgreSQL 16 + dbt-core, phục vụ qua FastAPI + React/TypeScript/Tailwind (Vercel) và tích hợp AI CV Advisor (RAG) hỗ trợ upload file CV (PDF/DOCX).",
    problem:
      "Dữ liệu tuyển dụng IT Việt Nam ngoài thực tế cực kỳ nhiễu (21 cách viết địa điểm, nhiều loại tiền tệ/lương, tin trùng chéo nguồn) trong khi đa số sàn nội địa cấm scraping theo ToS/robots.txt.",
    architecture:
      "Thiết kế adapter chuẩn cho 3 Official Public APIs hợp lệ, ẩn PII trước khi nạp `raw` (idempotent `ON CONFLICT DO NOTHING`), biến đổi qua `dbt-core` thành Star Schema (`fact_job_posting`, `dim_company`, `dim_location`, `dim_skill`, `dim_date`, `bridge_job_skill`), lưu vector 768 chiều trên Neon Postgres hydrate sang Qdrant (`$0/tháng` không cần thẻ) và phục vụ qua FastAPI + React 18/TypeScript trên Vercel.",
    highlights: [
      "Tự động chạy hằng ngày qua Apache Airflow (local) và GitHub Actions (02:00 GMT+7) kèm phát hiện bất thường ở bảng `ops.pipeline_runs`.",
      "Đạt 75/75 dbt tests + 70/70 pytest offline + `ruff` + `tsc --noEmit` + `vite build` xanh 100% trên CI.",
      "RAG CV Advisor đọc trực tiếp file PDF/DOCX/TXT/MD trong bộ nhớ, tự ẩn Email/SĐT và gợi ý kỹ năng còn thiếu kèm trích dẫn [1]..[N] từ tin thật.",
      "Chuyển đổi hoàn toàn từ Streamlit lên React 18 + TypeScript + Tailwind + Recharts (Dark Analytics ↔ Clean Light SaaS), phát hành MIT License.",
    ],
    metrics: [
      "75/75 dbt tests & 70/70 pytest",
      "3 Official APIs + Star Schema",
      "React/TS SaaS + RAG Upload CV",
      "Live Deploy ($0/tháng · MIT)",
    ],
    tech: [
      "Python 3.12",
      "PostgreSQL 16",
      "dbt-core",
      "Apache Airflow",
      "FastAPI",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Qdrant",
      "Gemini API",
      "Docker",
      "GitHub Actions",
      "Vercel",
    ],
    liveUrl: "https://vn-it-jobs.vercel.app/",
    liveLabel: "Live Web App (Vercel)",
    apiUrl: "https://vn-it-jobs-api.onrender.com/docs",
    githubUrl: "https://github.com/truongvanthong/vn-it-jobs",
    icon: "database",
  },
  {
    id: "chatbot-iuh",
    category: "RAG & LLM · FAIR 2024",
    period: "07/2024 – 12/2024",
    title: "ChatBot IUH KHDL",
    subtitle: "Team Leader & Fullstack Developer",
    shortDesc:
      "Chatbot tư vấn học thuật ứng dụng kiến trúc RAG kết hợp LLM giải đáp học phí, học bổng, lộ trình môn học và cơ hội nghề nghiệp ngành Khoa học Dữ liệu tại IUH — nền tảng kỹ thuật cho bài báo được chấp nhận tại hội nghị quốc gia FAIR 2024.",
    problem:
      "Sinh viên và tân sinh viên gặp khó khăn khi tra cứu thông tin rải rác trong nhiều văn bản quy chế, chương trình đào tạo và chính sách học bổng.",
    architecture:
      "Xây dựng pipeline chunking & embedding tài liệu học thuật bằng LangChain + Hugging Face Transformers, kết hợp truy xuất ngữ nghĩa và sinh câu trả lời chính xác bằng Google Gemini API qua backend FastAPI.",
    highlights: [
      "Dẫn dắt nhóm triển khai trọn vẹn từ tiền xử lý tài liệu, pipeline truy hồi ngữ nghĩa đến API backend.",
      "Giảm mạnh hiện tượng ảo giác (hallucination) nhờ ngữ cảnh truy xuất bám sát tài liệu chính thức của khoa.",
      "Kết quả nghiên cứu được chấp nhận công bố và trình bày tại hội nghị FAIR 2024 (Hà Nội).",
    ],
    metrics: ["FAIR 2024 Accepted Paper", "RAG + FastAPI Backend", "Team Leader"],
    tech: ["Python", "RAG", "LangChain", "HF Transformers", "Gemini API", "FastAPI"],
    githubUrl: "https://github.com/truongvanthong/ChatBot_IUH_KHDL",
    icon: "bot",
  },
  {
    id: "django-smart-shopping",
    category: "Fullstack Web & OCR",
    period: "03/2024 – 06/2024",
    title: "Django Smart Shopping",
    subtitle: "Team Leader & Fullstack Developer",
    shortDesc:
      "Ứng dụng web tối ưu chi tiêu mua sắm thông minh tích hợp so sánh giá đa nguồn, quét hóa đơn tự động bằng Tesseract OCR và hệ thống gợi ý khuyến mãi giúp người dùng tiết kiệm tới 15% chi phí hằng tháng.",
    problem:
      "Người tiêu dùng tốn nhiều thời gian theo dõi giá sản phẩm và ghi chép hóa đơn thủ công, dễ bỏ lỡ các mã giảm giá phù hợp.",
    architecture:
      "Xây dựng hệ thống web trên Django + PostgreSQL, tích hợp module Tesseract OCR để bóc tách mặt hàng/giá từ ảnh chụp hóa đơn và kết hợp engine gợi ý voucher theo hành vi mua sắm.",
    highlights: [
      "Quản lý nhóm 3 thành viên bằng Git & Trello, phân rã backlog rõ ràng theo sprint.",
      "Tích hợp nhận diện hóa đơn ảnh chụp (Tesseract OCR) giúp tự động hóa nhập liệu chi tiêu.",
      "Giúp người dùng tối ưu giỏ hàng và tiết kiệm đến 15% chi phí mua sắm hằng tháng.",
    ],
    metrics: ["Tiết kiệm tới 15%/tháng", "Tesseract OCR Receipt Scan", "3-Member Team Lead"],
    tech: ["Python", "Django", "PostgreSQL", "Tesseract OCR", "Recommender", "Git"],
    githubUrl: "https://github.com/truongvanthong/Django_Smart_Shopping",
    icon: "cart",
  },
  {
    id: "airflow-pipeline",
    category: "Data Pipeline · Docker",
    period: "2024",
    title: "Data Pipeline with Airflow",
    subtitle: "Containerized ETL & Vector Ingestion",
    shortDesc:
      "Xây dựng đường ống dữ liệu đóng gói hoàn chỉnh với Python, Apache Airflow, Docker, MongoDB và QdrantDB nhằm tự động hóa quy trình thu thập, làm sạch, biến đổi và lưu trữ dữ liệu có cấu trúc lẫn vector.",
    problem:
      "Các tác vụ thu thập và đồng bộ dữ liệu sang cơ sở dữ liệu NoSQL và Vector DB nếu chạy thủ công rất khó giám sát, dễ lỗi môi trường.",
    architecture:
      "Đóng gói toàn bộ dịch vụ bằng Docker Compose, điều phối DAG theo lịch bằng Apache Airflow, tách rõ tầng lưu trữ tài liệu (MongoDB) và tầng tìm kiếm ngữ nghĩa (QdrantDB).",
    highlights: [
      "Tự động hóa lập lịch, retry và theo dõi trạng thái từng bước ETL trên giao diện Airflow.",
      "Tái lập môi trường 1-lệnh bằng Docker Compose, sẵn sàng mở rộng thêm nguồn mới.",
    ],
    metrics: ["Containerized ETL", "MongoDB + QdrantDB", "Airflow DAG Orchestration"],
    tech: ["Python", "Apache Airflow", "Docker", "QdrantDB", "MongoDB"],
    githubUrl: "https://github.com/truongvanthong/Data-pipeline-with-airflow",
    icon: "gears",
  },
  {
    id: "data-analyst-llms",
    category: "AI Analytics · Streamlit",
    period: "2024",
    title: "Data Analyst LLMs",
    subtitle: "Natural-Language Data Exploration",
    shortDesc:
      "Ứng dụng phân tích dữ liệu tương tác cho phép người dùng tải file dữ liệu lên, đặt câu hỏi bằng ngôn ngữ tự nhiên, khám phá biểu đồ trực quan và nhận insight tự động từ mô hình ngôn ngữ lớn.",
    problem:
      "Người dùng không chuyên SQL/Python thường khó tự khám phá nhanh các bảng dữ liệu CSV/Excel và rút ra nhận định chính.",
    architecture:
      "Kết hợp giao diện tương tác Streamlit với LLM để chuyển đổi câu hỏi ngôn ngữ tự nhiên thành phân tích thống kê, trực quan hóa dữ liệu và bản tóm tắt insight tức thì.",
    highlights: [
      "Hỗ trợ tải dữ liệu linh hoạt và khám phá trực quan theo thời gian thực.",
      "Tự động sinh nhận định (insights) dễ hiểu cho người dùng nghiệp vụ.",
    ],
    metrics: ["Natural-Language Q&A", "Automated Insights", "Interactive Charts"],
    tech: ["Python", "Streamlit", "LLMs", "Pandas", "Data Analysis"],
    githubUrl: "https://github.com/truongvanthong/Data_Analyst_LLMs",
    icon: "chart",
  },
];

export interface AchievementItem {
  id: string;
  badge: string;
  location: string;
  date: string;
  title: string;
  description: string;
  icon: "book" | "users";
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "fair-2024",
    badge: "FAIR 2024 · Accepted Paper",
    location: "Hà Nội",
    date: "08/2024",
    title:
      "“Student Learning Support System Using Retrieval-Augmented Generation Combined with Large Language Model”",
    description:
      "Bài báo nghiên cứu khoa học được chấp nhận trình bày tại Hội nghị Khoa học Quốc gia lần thứ XVII — Nghiên cứu cơ bản và ứng dụng Công nghệ thông tin (FAIR 2024), tập trung vào hệ thống hỗ trợ học tập cho sinh viên ứng dụng kiến trúc RAG kết hợp mô hình ngôn ngữ lớn.",
    icon: "book",
  },
  {
    id: "ai-club-iuh",
    badge: "Mentor · AI Club IUH",
    location: "Đại học Công nghiệp TP.HCM",
    date: "2023 – 2025",
    title: "Cố vấn chuyên môn & Tổ chức Workshop Khoa học Dữ liệu",
    description:
      "Tổ chức các buổi chia sẻ kiến thức về Data Science và điều phối chương trình đào tạo nội bộ về lập trình Python, Học máy (Machine Learning) và Thống kê tính toán cho thành viên CLB AI tại IUH.",
    icon: "users",
  },
];
