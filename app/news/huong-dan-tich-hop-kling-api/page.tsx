"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { Section } from "@/components/ui/section";

const content = {
  vi: {
    back: "Quay lại tin tức",
    category: "Kling API · Hướng dẫn",
    title: "Hướng dẫn tích hợp Kling API vào sản phẩm",
    intro: "Bạn muốn thêm tính năng tạo ảnh hoặc video AI vào website, ứng dụng hay công cụ của mình? Bài viết này giúp bạn hình dung các bước cần chuẩn bị và làm việc với đội ngũ phát triển, ngay cả khi bạn không chuyên về kỹ thuật.",
    apiTitle: "API hoạt động như thế nào?",
    apiText: "Bạn có thể hình dung API là cầu nối giữa sản phẩm của bạn và dịch vụ AI. Khi người dùng nhập yêu cầu và nhấn tạo, ứng dụng gửi thông tin qua hệ thống của bạn đến API. Sau khi xử lý, kết quả được trả về để hiển thị cho người dùng.",
    flow: "Người dùng → Ứng dụng → Backend của bạn → Kling API → Kết quả",
    termsTitle: "Một vài thuật ngữ cần biết",
    terms: [
      ["API key", "Chìa khóa xác thực để hệ thống của bạn sử dụng API. Cần giữ bí mật như mật khẩu."],
      ["Endpoint", "Địa chỉ mà backend gửi yêu cầu đến; mỗi tính năng hoặc nhà cung cấp có thể dùng địa chỉ khác nhau."],
      ["Prompt", "Mô tả nội dung mà người dùng muốn AI tạo ra."],
      ["Task ID", "Mã của yêu cầu đang xử lý, dùng để kiểm tra trạng thái và tìm kết quả."],
      ["Backend", "Phần hệ thống chạy trên máy chủ hoặc môi trường đáng tin cậy, không phải mã chạy trong trình duyệt của khách."],
    ],
    preparationTitle: "Trước khi bắt đầu",
    preparation: "Xác nhận với nhà cung cấp API về tài khoản, API key, địa chỉ API, tài liệu, model được phép dùng, hạn mức và cách tính phí. Tài khoản dùng trên website Kling không nhất thiết đã có quyền hoặc credits dùng API. Nếu mua qua bên trung gian, key và cách kết nối có thể khác API chính thức; không tự giả định chúng dùng chung.",
    stepsTitle: "5 bước tích hợp cơ bản",
    steps: [
      ["1. Xác định tính năng và chuẩn bị quyền truy cập", "Chọn trải nghiệm bạn muốn tạo: ví dụ tạo ảnh từ mô tả, hoặc tạo video từ mô tả hay ảnh đầu vào. Trao đổi với nhà cung cấp về model phù hợp, quyền truy cập, giới hạn và chi phí trước khi triển khai."],
      ["2. Bảo vệ API key", "Developer lưu key ở backend bằng biến môi trường hoặc hệ thống quản lý bí mật, dùng HTTPS và kiểm soát quyền truy cập. Không đặt key trong giao diện website, ứng dụng di động, repository, ảnh chụp màn hình hay log. Nếu key bị lộ, hãy thu hồi hoặc thay key và kiểm tra lịch sử sử dụng."],
      ["3. Tạo giao diện cho người dùng", "Chuẩn bị ô nhập prompt, các lựa chọn phù hợp như model, tỷ lệ ảnh hoặc thời lượng video, nút tạo, trạng thái đang xử lý, thông báo lỗi và khu vực hiển thị kết quả. Hãy cho người dùng biết nếu lượt tạo có thể mất phí."],
      ["4. Gửi yêu cầu và theo dõi tiến trình", "Backend kiểm tra người dùng và dữ liệu, sau đó gửi yêu cầu đến API theo tài liệu của nhà cung cấp. Một số API trả kết quả ngay; những API xử lý bất đồng bộ trả về task ID để kiểm tra định kỳ hoặc nhận callback nếu được hỗ trợ. Cần giới hạn tần suất kiểm tra và xác thực callback theo tài liệu."],
      ["5. Hiển thị và lưu kết quả", "Khi tác vụ hoàn tất, ứng dụng hiển thị ảnh hoặc video và cho phép tải xuống. URL kết quả có thể hết hạn: nếu cần lưu lâu dài, hãy kiểm tra chính sách nhà cung cấp và lưu an toàn vào hệ thống của bạn. Chỉ tải file từ nguồn đáng tin cậy và kiểm tra định dạng, kích thước."],
    ],
    noteTitle: "Lưu ý khi tác vụ mất nhiều thời gian",
    note: "Hết thời gian chờ không có nghĩa là tác vụ đã bị hủy. Hãy kiểm tra task ID cũ trước khi gửi lại để tránh tạo thêm yêu cầu và phát sinh phí. Nếu chưa nhận được task ID do kết nối gián đoạn, hãy kiểm tra theo hướng dẫn của nhà cung cấp trước khi thử lại.",
    videoTitle: "Tạo video có gì khác?",
    video: "Luồng tổng thể vẫn tương tự, nhưng endpoint, model, thời lượng, độ phân giải, âm thanh hoặc ảnh đầu vào có thể khác. Thời gian xử lý, quyền truy cập và chi phí cũng có thể khác tạo ảnh. Developer cần đọc tài liệu riêng của model video, không tự dùng lại tham số của model ảnh.",
    checklistTitle: "Checklist trước khi ra mắt",
    checklist: [
      "Key được giữ bí mật ở backend; người dùng chỉ xem được tác vụ và kết quả của chính mình.",
      "Có giới hạn lượt dùng, ngân sách và xử lý giới hạn tốc độ để tránh chi phí ngoài ý muốn.",
      "Kiểm tra dữ liệu đầu vào, xử lý lỗi, trạng thái chờ và tác vụ cũ trước khi thử lại.",
      "Kiểm tra cách lưu file, quyền sử dụng dữ liệu, chính sách riêng tư và điều khoản thương mại.",
      "Thử một yêu cầu nhỏ và kiểm tra kết quả cùng chi phí trước khi mở rộng.",
    ],
    helpTitle: "Cần nhờ developer hoặc AI hỗ trợ?",
    help: "Bạn có thể dùng mẫu dưới đây để trao đổi với developer hoặc công cụ AI. Chỉ chia sẻ tài liệu công khai; không gửi API key thật vào chat.",
    prompt: "Hãy giúp tôi tích hợp API tạo ảnh/video vào ứng dụng của tôi. Tôi dùng [công nghệ frontend] và [công nghệ backend]. Hãy tạo luồng gửi yêu cầu, theo dõi tác vụ và hiển thị kết quả; giữ API key ở backend, xử lý lỗi và giới hạn chi phí. Hướng dẫn tôi cấu hình key bằng biến môi trường, nhưng đừng yêu cầu tôi gửi key thật vào chat.",
    sourcesTitle: "Tài liệu dành cho developer",
    sourcesIntro: "Các tài liệu sau dành cho API chính thức của Kling. Thông số và giá có thể thay đổi; nếu dùng bên trung gian, hãy đối chiếu tài liệu do họ cung cấp.",
    sources: ["Xác thực và địa chỉ API", "Kling Image 4.0: tạo ảnh", "Kling Video 3.0: tạo video từ mô tả", "Giao thức callback"],
    ctaTitle: "Bạn đang tìm hiểu Kling API?",
    ctaText: "Chia sẻ nhu cầu và sản phẩm của bạn để đội ngũ Kling AI Việt Nam tư vấn hướng đi phù hợp.",
    cta: "Liên hệ tư vấn",
  },
  en: {
    back: "Back to news",
    category: "Kling API · Guide",
    title: "How to integrate Kling API into your product",
    intro: "Want to add AI image or video generation to your website, app, or creative tool? This guide explains what to prepare and how to work with your development team, even if you don't have a technical background.",
    apiTitle: "How does an API work?",
    apiText: "Think of an API as a bridge between your product and an AI service. When a user enters a request and clicks generate, your app sends the information through your system to the API. Once processed, the result comes back for your app to display.",
    flow: "User → Your app → Your backend → Kling API → Result",
    termsTitle: "A few terms to know",
    terms: [
      ["API key", "A credential your system uses to access the API. Keep it secret like a password."],
      ["Endpoint", "The address your backend sends requests to; it can differ by feature and provider."],
      ["Prompt", "A description of what the user wants the AI to create."],
      ["Task ID", "The identifier for a request being processed, used to check its status and find the result."],
      ["Backend", "The part of your system that runs on a server or in a trusted environment, not code running in a user's browser."],
    ],
    preparationTitle: "Before you start",
    preparation: "Confirm your account, API key, API address, documentation, permitted models, usage limits and pricing with your API provider. An account for the Kling website does not necessarily include API access or credits. If you buy through an intermediary, their key and connection details may differ from the official API; do not assume they are interchangeable.",
    stepsTitle: "5 basic integration steps",
    steps: [
      ["1. Define your feature and prepare access", "Choose the experience you want to offer, such as generating an image from a description or a video from a description or input image. Discuss the appropriate model, access, limits and costs with your provider before implementation."],
      ["2. Protect your API key", "Your developer should store the key in the backend using environment variables or a secrets manager, use HTTPS and control access. Never put it in website frontend code, mobile apps, repositories, screenshots or logs. If a key is exposed, revoke or replace it and review usage."],
      ["3. Build the user interface", "Provide a prompt field, relevant options such as model, aspect ratio or video duration, a generate button, a processing status, error messages and a place to display results. Let users know if generation may incur charges."],
      ["4. Send the request and track progress", "The backend validates the user and input, then sends a request to the API according to the provider's documentation. Some APIs return results immediately; asynchronous APIs return a task ID for periodic checks or a callback where supported. Limit polling frequency and verify callbacks according to the documentation."],
      ["5. Display and save the result", "When the task finishes, show the image or video and let the user download it. Result URLs may expire: if you need long-term access, check the provider's policy and store the file securely in your own system. Download only from trusted sources and check file type and size."],
    ],
    noteTitle: "When a task takes longer than expected",
    note: "A timeout does not mean the task was cancelled. Check the existing task ID before trying again to avoid creating another request and incurring extra charges. If a connection interruption prevented you from receiving a task ID, follow your provider's guidance before retrying.",
    videoTitle: "What changes for video?",
    video: "The overall flow is similar, but the endpoint, model, duration, resolution, audio or input image may differ. Processing time, access and cost can also differ from image generation. Developers should consult the video model's own documentation rather than reuse image model parameters.",
    checklistTitle: "Pre-launch checklist",
    checklist: [
      "Keep keys secret in the backend; users should only see their own tasks and results.",
      "Set usage and budget limits and handle rate limits to prevent unexpected costs.",
      "Validate input, handle errors and waiting states, and check existing tasks before retrying.",
      "Review file storage, data usage rights, privacy policies and commercial terms.",
      "Test one small request and check the result and cost before scaling up.",
    ],
    helpTitle: "Need help from a developer or AI?",
    help: "Use the template below when talking to a developer or AI tool. Share public documentation only; never send a real API key in chat.",
    prompt: "Help me integrate an image/video generation API into my application. I use [frontend technology] and [backend technology]. Create the request, task tracking and result display flow; keep the API key in the backend, handle errors and limit costs. Show me how to configure the key using environment variables, but do not ask me to send the real key in chat.",
    sourcesTitle: "Documentation for developers",
    sourcesIntro: "The following links cover the official Kling API. Parameters and pricing can change; if you use an intermediary, consult their documentation instead.",
    sources: ["Authentication and API address", "Kling Image 4.0: image generation", "Kling Video 3.0: text-to-video", "Callback protocol"],
    ctaTitle: "Exploring Kling API?",
    ctaText: "Tell the Kling AI Vietnam team about your product and goals so we can help you find a suitable approach.",
    cta: "Contact our team",
  },
};

const sourceUrls = [
  "https://kling.ai/document-api/api/get-started/authentication",
  "https://kling.ai/document-api/api/image/4-0/image-generation",
  "https://kling.ai/document-api/api/video/3-0-omni/text-to-video",
  "https://kling.ai/document-api/api/get-started/callbacks",
];

export default function KlingApiGuidePage() {
  const { language } = useLanguage();
  const text = content[language];

  return (
    <Section className="pt-12 sm:pt-16">
      <article className="mx-auto max-w-3xl">
        <Link href="/news" className="text-sm font-semibold text-foreground/70 hover:text-foreground">
          ← {text.back}
        </Link>
        <header className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/55">{text.category}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{text.title}</h1>
          <p className="mt-5 text-base leading-7 text-foreground/75 sm:text-lg">{text.intro}</p>
        </header>

        <div className="mt-12 space-y-10 text-base leading-7 text-foreground/80">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{text.apiTitle}</h2>
            <p className="mt-4">{text.apiText}</p>
            <p className="mt-5 rounded-xl border border-border bg-surface-muted p-5 font-semibold text-foreground">{text.flow}</p>
            <h3 className="mt-7 text-lg font-semibold text-foreground">{text.termsTitle}</h3>
            <dl className="mt-4 space-y-3">
              {text.terms.map(([term, definition]) => (
                <div key={term}><dt className="inline font-semibold text-foreground">{term}: </dt><dd className="inline">{definition}</dd></div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{text.preparationTitle}</h2>
            <p className="mt-4">{text.preparation}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{text.stepsTitle}</h2>
            <div className="mt-5 space-y-6">
              {text.steps.map(([title, description]) => (
                <section key={title}>
                  <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2">{description}</p>
                </section>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-border bg-surface p-5">
              <h3 className="font-semibold text-foreground">{text.noteTitle}</h3>
              <p className="mt-2">{text.note}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{text.videoTitle}</h2>
            <p className="mt-4">{text.video}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{text.checklistTitle}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {text.checklist.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{text.helpTitle}</h2>
            <p className="mt-4">{text.help}</p>
            <blockquote className="mt-4 rounded-xl border border-border bg-surface-muted p-5">{text.prompt}</blockquote>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{text.sourcesTitle}</h2>
            <p className="mt-4">{text.sourcesIntro}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              {text.sources.map((label, index) => (
                <li key={label}>
                  <a href={sourceUrls[index]} target="_blank" rel="noreferrer" className="font-semibold text-foreground underline underline-offset-4 hover:opacity-70">{label} ↗</a>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[var(--radius-box)] border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{text.ctaTitle}</h2>
            <p className="mt-3">{text.ctaText}</p>
            <Link href="/contact" className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground hover:opacity-90">
              {text.cta}
            </Link>
          </section>
        </div>
      </article>
    </Section>
  );
}
