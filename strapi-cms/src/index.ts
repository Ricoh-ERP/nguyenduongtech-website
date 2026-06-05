import { factories } from "@strapi/strapi";

export default {
  register() {},

  async bootstrap({ strapi }) {
    console.log("--- OMNISYNC AI Bootstrap Start ---");
    try {
      // 1. Ensure Public Permissions for APIs
      const publicRole = await strapi
        .query("plugin::users-permissions.role")
        .findOne({ where: { type: "public" } });

      if (publicRole) {
        const permissionsToSet = [
          // Solutions API
          "api::solution.solution.find",
          "api::solution.solution.findOne",
          // Case Studies API
          "api::case-study.case-study.find",
          "api::case-study.case-study.findOne",
          // Blog Posts API
          "api::blog-post.blog-post.find",
          "api::blog-post.blog-post.findOne",
          // Team Members API
          "api::team-member.team-member.find",
          "api::team-member.team-member.findOne",
          // Contact Inquiry API (Write access for form submission)
          "api::contact-inquiry.contact-inquiry.create",
          // Homepage Single Type
          "api::homepage.homepage.find",
        ];

        for (const action of permissionsToSet) {
          const existingPermission = await strapi
            .query("plugin::users-permissions.permission")
            .findOne({
              where: { role: publicRole.id, action },
            });

          if (!existingPermission) {
            console.log(`[BOOTSTRAP] Setting Public permission for: ${action}`);
            await strapi.query("plugin::users-permissions.permission").create({
              data: { role: publicRole.id, action },
            });
          }
        }
      }

      // 2. Seed Solutions if empty
      const existingSolutions = await strapi.documents("api::solution.solution").findMany({
        limit: 1,
      });

      if (!existingSolutions || existingSolutions.length === 0) {
        console.log("[BOOTSTRAP] No solutions found. Seeding initial solutions...");

        // VisionGuard AI
        const vgDoc = await strapi.documents("api::solution.solution").create({
          locale: "vi",
          data: {
            name: "VisionGuard AI",
            track: "ready-made",
            tagline: "Giải pháp AI camera giám sát an toàn lao động HSE thời gian thực",
            description: "VisionGuard AI tự động phát hiện vi phạm bảo hộ lao động (PPE), phát hiện xâm nhập vùng nguy hiểm và cảnh báo sự cố tức thời qua hệ thống bản đồ nhiệt.",
            demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            features: [
              { icon: "Users", title: "Worker Tracking", body: "Giám sát mật độ công nhân và lưu lượng di chuyển trên công trường thời gian thực." },
              { icon: "ShieldAlert", title: "PPE Compliance", body: "Tự động phát hiện công nhân không mang mũ bảo hộ hoặc áo phản quang." },
              { icon: "AlertTriangle", title: "Danger Zone Intrusion", body: "Cảnh báo xâm nhập trái phép vùng nguy hiểm hoặc chân công trình cao tầng." }
            ],
            use_cases: [
              { industry: "Xây dựng dân dụng", problem: "Tỉ lệ vi phạm HSE cao do thiếu giám sát liên tục.", outcome: "Giảm 94% số vụ vi phạm an toàn lao động sau 1 tháng." }
            ]
          }
        });
        await strapi.documents("api::solution.solution").publish({ documentId: vgDoc.documentId, locale: "vi" });

        await strapi.documents("api::solution.solution").create({
          documentId: vgDoc.documentId,
          locale: "en",
          data: {
            name: "VisionGuard AI",
            track: "ready-made",
            tagline: "Real-time AI camera solution for HSE construction site safety",
            description: "VisionGuard AI automatically detects PPE non-compliance, danger zone intrusion, and triggers instant alerts via a floor map dashboard.",
            demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            features: [
              { icon: "Users", title: "Worker Tracking", body: "Monitor worker density and flow on site in real-time." },
              { icon: "ShieldAlert", title: "PPE Compliance", body: "Automatically detect hard hats and safety vest violations." },
              { icon: "AlertTriangle", title: "Danger Zone Intrusion", body: "Alert for unauthorized intrusion into danger zones." }
            ],
            use_cases: [
              { industry: "Civil Construction", problem: "High HSE violation rates due to lack of continuous monitoring.", outcome: "94% safety improvement after 1 month of deployment." }
            ]
          }
        });
        await strapi.documents("api::solution.solution").publish({ documentId: vgDoc.documentId, locale: "en" });

        // OmniFlow AI
        const ofDoc = await strapi.documents("api::solution.solution").create({
          locale: "vi",
          data: {
            name: "OmniFlow AI",
            track: "ready-made",
            tagline: "Tự động hóa chốt đơn và đối soát vận chuyển livestream",
            description: "Giải pháp OmniFlow AI tự động nhận diện bình luận chốt đơn hàng, phân tích cú pháp đặt hàng, tự động tạo hóa đơn và tích hợp đối soát phí vận chuyển.",
            demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            features: [
              { icon: "MessageSquare", title: "Comment Capture", body: "Nhận diện bình luận chốt đơn chính xác theo cú pháp thời gian thực." },
              { icon: "FileText", title: "Auto Invoicing", body: "Tự động tạo hóa đơn nháp và gửi link thanh toán cho khách hàng qua inbox." },
              { icon: "Truck", title: "Carrier Sync", body: "Đồng bộ đối soát trạng thái giao nhận và phí vận chuyển tự động." }
            ],
            use_cases: [
              { industry: "Bán lẻ & Thương mại điện tử", problem: "Bỏ sót đơn hàng livestream và sai lệch đối soát tài chính với nhà vận chuyển.", outcome: "Tăng 35% doanh số chốt đơn và giảm 90% thời gian đối soát." }
            ]
          }
        });
        await strapi.documents("api::solution.solution").publish({ documentId: ofDoc.documentId, locale: "vi" });

        await strapi.documents("api::solution.solution").create({
          documentId: ofDoc.documentId,
          locale: "en",
          data: {
            name: "OmniFlow AI",
            track: "ready-made",
            tagline: "Livestream commerce automation and shipping reconciliation",
            description: "OmniFlow AI automates order capture from comments, parses purchase intent, generates invoices, and manages shipping carrier reconciliation.",
            demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            features: [
              { icon: "MessageSquare", title: "Comment Capture", body: "Accurately capture comments matching purchase intent in real-time." },
              { icon: "FileText", title: "Auto Invoicing", body: "Generate draft invoices and send payment links to customers." },
              { icon: "Truck", title: "Carrier Sync", body: "Sync shipping statuses and automate financial reconciliation." }
            ],
            use_cases: [
              { industry: "E-Commerce & Retail", problem: "Missing orders during live sessions and carrier shipping cost discrepancies.", outcome: "35% order capture increase and 90% reconciliation time reduction." }
            ]
          }
        });
        await strapi.documents("api::solution.solution").publish({ documentId: ofDoc.documentId, locale: "en" });

        // DentaMind AI
        const dmDoc = await strapi.documents("api::solution.solution").create({
          locale: "vi",
          data: {
            name: "DentaMind AI",
            track: "ready-made",
            tagline: "Trợ lý ảo AI thông minh cho phòng khám nha khoa",
            description: "Hỗ trợ chẩn đoán qua hình ảnh nha khoa sơ bộ, tự động tư vấn dịch vụ 24/7 và đồng bộ dữ liệu khách hàng tiềm năng vào hệ thống CRM.",
            demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            features: [
              { icon: "Image", title: "Image Triage", body: "Phân tích phim chụp răng tự động để gợi ý các vấn đề nha khoa tiềm ẩn." },
              { icon: "Bot", title: "24/7 Chatbot Consultation", body: "Tự động trả lời câu hỏi của bệnh nhân về dịch vụ và bảng giá." },
              { icon: "Database", title: "CRM Sync", body: "Đồng bộ thông tin liên hệ và đặt lịch hẹn trực tiếp vào CRM phòng khám." }
            ],
            use_cases: [
              { industry: "Nha khoa & Y tế", problem: "Bỏ lỡ khách hàng ngoài giờ làm việc và quá tải quy trình chẩn đoán sơ bộ.", outcome: "Tăng 50% số lượng cuộc hẹn đặt mới và tối ưu 40% thời gian tiếp nhận." }
            ]
          }
        });
        await strapi.documents("api::solution.solution").publish({ documentId: dmDoc.documentId, locale: "vi" });

        await strapi.documents("api::solution.solution").create({
          documentId: dmDoc.documentId,
          locale: "en",
          data: {
            name: "DentaMind AI",
            track: "ready-made",
            tagline: "Intelligent AI assistant for dental clinics",
            description: "Supports preliminary triage of dental images, handles 24/7 patient inquiries, and syncs leads directly to the clinic's CRM.",
            demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            features: [
              { icon: "Image", title: "Image Triage", body: "Analyze dental images automatically to suggest potential clinical findings." },
              { icon: "Bot", title: "24/7 Chatbot Consultation", body: "Automate patient support regarding clinic services and pricing." },
              { icon: "Database", title: "CRM Sync", body: "Sync contact info and booking inquiries directly into clinic CRM." }
            ],
            use_cases: [
              { industry: "Healthcare & Dental", problem: "Missed patients after-hours and heavy administrative load on triage.", outcome: "50% increase in bookings and 40% faster triage speed." }
            ]
          }
        });
        await strapi.documents("api::solution.solution").publish({ documentId: dmDoc.documentId, locale: "en" });

        // Custom AI solutions
        const customDoc = await strapi.documents("api::solution.solution").create({
          locale: "vi",
          data: {
            name: "Custom Solutions",
            track: "custom",
            tagline: "Huấn luyện thuật toán riêng biệt trên dữ liệu độc quyền của doanh nghiệp",
            description: "Phát triển toàn diện từ mô hình dự báo, thị giác máy tính đến tích hợp sâu vào hệ thống di sản như ERP, CRM, MES của doanh nghiệp.",
            demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            features: [
              { icon: "Cpu", title: "Proprietary Models", body: "Huấn luyện thuật toán máy học chuyên sâu trên tập dữ liệu riêng biệt." },
              { icon: "Code", title: "Full-Stack Dev", body: "Phát triển giải pháp toàn diện bao gồm Web, Mobile App và hạ tầng IoT." },
              { icon: "Layers", title: "Legacy Integration", body: "Tích hợp mượt mà vào hệ thống cốt lõi ERP, CRM, MES hoặc WMS có sẵn." }
            ],
            use_cases: [
              { industry: "Sản xuất & Logistics", problem: "Hệ thống cũ không tối ưu hóa được chuỗi cung ứng và lỗi kiểm thử chất lượng thủ công.", outcome: "Tăng 22% hiệu suất vận hành và giảm 80% tỉ lệ lỗi sản phẩm." }
            ]
          }
        });
        await strapi.documents("api::solution.solution").publish({ documentId: customDoc.documentId, locale: "vi" });

        await strapi.documents("api::solution.solution").create({
          documentId: customDoc.documentId,
          locale: "en",
          data: {
            name: "Custom Solutions",
            track: "custom",
            tagline: "Custom proprietary algorithm training on corporate data",
            description: "End-to-end custom development of predictive models, computer vision systems, and deep integration with legacy ERP, CRM, or MES systems.",
            demo_video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            features: [
              { icon: "Cpu", title: "Proprietary Models", body: "Train custom machine learning algorithms on corporate datasets." },
              { icon: "Code", title: "Full-Stack Dev", body: "Full-stack client development (Web/Mobile Apps and IoT backend)." },
              { icon: "Layers", title: "Legacy Integration", body: "Seamless connection to core ERP, CRM, MES, or WMS systems." }
            ],
            use_cases: [
              { industry: "Manufacturing & Logistics", problem: "Legacy systems unable to optimize supply chains and manual QA error rates.", outcome: "22% operating efficiency boost and 80% reduction in product defects." }
            ]
          }
        });
        await strapi.documents("api::solution.solution").publish({ documentId: customDoc.documentId, locale: "en" });

        console.log("[BOOTSTRAP] Solutions seeded successfully.");
      }

      // 3. Seed Case Studies if empty
      const existingCaseStudies = await strapi.documents("api::case-study.case-study").findMany({
        limit: 1,
      });

      if (!existingCaseStudies || existingCaseStudies.length === 0) {
        console.log("[BOOTSTRAP] No case studies found. Seeding initial case studies...");

        // Fetch seeded solutions
        const solutions = await strapi.documents("api::solution.solution").findMany({
          locale: "vi",
        });

        const vgSolution = solutions.find((s) => s.name === "VisionGuard AI");
        const ofSolution = solutions.find((s) => s.name === "OmniFlow AI");

        if (vgSolution) {
          const cs1 = await strapi.documents("api::case-study.case-study").create({
            locale: "vi",
            data: {
              client_name: "Vinhomes Grand Park Project",
              industry: "Xây dựng bất động sản",
              solution_used: vgSolution.id,
              challenge: "Giám sát an toàn lao động thủ công trên diện tích 271 ha gặp nhiều khó khăn, thiếu cảnh báo tức thời.",
              approach: "Triển khai VisionGuard AI kết nối trực tiếp với 45 camera IP hiện hữu tại dự án, tự động phát hiện vi phạm và gửi tin nhắn cảnh báo qua Zalo cho đội giám sát.",
              results: [
                { metric: "HSE Compliance", value: "94", unit: "%" },
                { metric: "Incident Alerts Status", value: "Realtime", unit: "" },
                { metric: "Safety Score", value: "+45", unit: "%" }
              ]
            }
          });
          await strapi.documents("api::case-study.case-study").publish({ documentId: cs1.documentId, locale: "vi" });

          await strapi.documents("api::case-study.case-study").create({
            documentId: cs1.documentId,
            locale: "en",
            data: {
              client_name: "Vinhomes Grand Park Project",
              industry: "Real Estate Construction",
              solution_used: vgSolution.id,
              challenge: "Manually monitoring safety across a 271-hectare site was error-prone and lacked instant warning mechanisms.",
              approach: "Deployed VisionGuard AI, connecting it directly to 45 existing site cameras to automate HSE violations and trigger Zalo team alerts.",
              results: [
                { metric: "HSE Compliance", value: "94", unit: "%" },
                { metric: "Incident Alerts Status", value: "Realtime", unit: "" },
                { metric: "Safety Score", value: "+45", unit: "%" }
              ]
            }
          });
          await strapi.documents("api::case-study.case-study").publish({ documentId: cs1.documentId, locale: "en" });
        }

        if (ofSolution) {
          const cs2 = await strapi.documents("api::case-study.case-study").create({
            locale: "vi",
            data: {
              client_name: "Coolmate Stream Hub",
              industry: "Thương mại điện tử & Thời trang",
              solution_used: ofSolution.id,
              challenge: "Coolmate xử lý trung bình 5.000 bình luận mỗi buổi livestream bán hàng, dẫn đến bỏ sót đơn và sai sót thủ công cao.",
              approach: "Tích hợp OmniFlow AI tự động bắt cú pháp bình luận chốt đơn, đối soát phí giao nhận và tạo vận đơn vận chuyển tự động.",
              results: [
                { metric: "Order Growth Status", value: "+35", unit: "%" },
                { metric: "Error Rate Reduction", value: "95", unit: "%" },
                { metric: "Manual Workload Saved", value: "85", unit: "%" }
              ]
            }
          });
          await strapi.documents("api::case-study.case-study").publish({ documentId: cs2.documentId, locale: "vi" });

          await strapi.documents("api::case-study.case-study").create({
            documentId: cs2.documentId,
            locale: "en",
            data: {
              client_name: "Coolmate Stream Hub",
              industry: "E-Commerce & Fashion",
              solution_used: ofSolution.id,
              challenge: "Coolmate averages 5,000 comments per live stream, creating a bottleneck and leading to missing order sheets.",
              approach: "Deployed OmniFlow AI to auto-capture purchase intent, sync orders, and reconcile shipping fees in real-time.",
              results: [
                { metric: "Order Growth Status", value: "+35", unit: "%" },
                { metric: "Error Rate Reduction", value: "95", unit: "%" },
                { metric: "Manual Workload Saved", value: "85", unit: "%" }
              ]
            }
          });
          await strapi.documents("api::case-study.case-study").publish({ documentId: cs2.documentId, locale: "en" });
        }

        console.log("[BOOTSTRAP] Case studies seeded successfully.");
      }

      // 4. Seed Blog Posts if empty
      const existingBlogPosts = await strapi.documents("api::blog-post.blog-post").findMany({
        limit: 1,
      });

      if (!existingBlogPosts || existingBlogPosts.length === 0) {
        console.log("[BOOTSTRAP] No blog posts found. Seeding initial posts...");

        const bp1 = await strapi.documents("api::blog-post.blog-post").create({
          locale: "vi",
          data: {
            title: "Tương lai của Thị giác máy tính trong An toàn lao động xây dựng",
            author: "Nguyễn Dương",
            category: "computer-vision",
            body: "Công nghệ Computer Vision đóng vai trò cốt lõi trong giám sát an toàn. Thay vì phụ thuộc vào con người, các camera thông minh có thể nhận diện vi phạm PPE 24/7...",
            seo_description: "Phân tích xu hướng ứng dụng Thị giác máy tính (Computer Vision) bảo vệ công nhân xây dựng thời gian thực."
          }
        });
        await strapi.documents("api::blog-post.blog-post").publish({ documentId: bp1.documentId, locale: "vi" });

        await strapi.documents("api::blog-post.blog-post").create({
          documentId: bp1.documentId,
          locale: "en",
          data: {
            title: "The Future of Computer Vision in Construction Site HSE Safety",
            author: "Nguyen Duong",
            category: "computer-vision",
            body: "Computer Vision is revolutionizing safety compliance. Instead of manual site walks, smart cameras monitor and log PPE compliance continuously...",
            seo_description: "An analysis of Computer Vision trends protecting construction site safety in real-time."
          }
        });
        await strapi.documents("api::blog-post.blog-post").publish({ documentId: bp1.documentId, locale: "en" });

        console.log("[BOOTSTRAP] Blog posts seeded successfully.");
      }

      // 5. Seed Team Members if empty
      const existingTeam = await strapi.documents("api::team-member.team-member").findMany({
        limit: 1,
      });

      if (!existingTeam || existingTeam.length === 0) {
        console.log("[BOOTSTRAP] No team members found. Seeding initial team...");

        const tm1 = await strapi.documents("api::team-member.team-member").create({
          locale: "vi",
          data: {
            name: "Nguyễn Dương",
            role: "Founder & Lead Architect",
            bio: "Hơn 10 năm kinh nghiệm nghiên cứu và phát triển giải pháp AI và tự động hóa doanh nghiệp.",
            linkedin_url: "https://linkedin.com",
            order: 1
          }
        });
        await strapi.documents("api::team-member.team-member").publish({ documentId: tm1.documentId, locale: "vi" });

        await strapi.documents("api::team-member.team-member").create({
          documentId: tm1.documentId,
          locale: "en",
          data: {
            name: "Nguyen Duong",
            role: "Founder & Lead Architect",
            bio: "Over 10 years of experience designing enterprise automation and proprietary AI solutions.",
            linkedin_url: "https://linkedin.com",
            order: 1
          }
        });
        await strapi.documents("api::team-member.team-member").publish({ documentId: tm1.documentId, locale: "en" });

        console.log("[BOOTSTRAP] Team members seeded successfully.");
      }

      // 6. Seed Homepage if empty
      const existingHomepage = await strapi.documents("api::homepage.homepage").findFirst({
        locale: "vi",
      });

      if (!existingHomepage) {
        console.log("[BOOTSTRAP] No homepage found. Seeding initial homepage...");

        const hpDoc = await strapi.documents("api::homepage.homepage").create({
          locale: "vi",
          data: {
            hero_tagline: "Nguyễn Dương solutions",
            hero_title: "Hệ Điều Hành AI Doanh Nghiệp Thế Hệ Mới",
            hero_subtitle: "OMNISYNC AI đồng hành cùng doanh nghiệp Việt tối ưu hóa vận hành, quản trị thông minh và tăng trưởng vượt trội thông qua 4 lớp giải pháp AI tích hợp sâu.",
            hero_cta_primary: "Khám phá giải pháp",
            hero_cta_secondary: "Yêu cầu tư vấn",
            philosophy_badge: "Triết lý phát triển",
            philosophy_title: "Kiến trúc AI 4 Lớp Tiêu Chuển Doanh Nghiệp",
            philosophy_description: "Chúng tôi không chỉ cung cấp các mô hình AI riêng lẻ. OMNISYNC AI mang đến một kiến trúc toàn diện từ quản trị, luồng công việc, thuật toán đến tối ưu hóa dữ liệu.",
            solutions_badge: "Danh mục giải pháp",
            solutions_title: "Sản Phẩm AI Đóng Gói & May Đo Thuật Toán",
            solutions_subtitle: "Lựa chọn các giải pháp sẵn sàng triển khai (Track 01) hoặc hợp tác phát triển thuật toán riêng biệt (Track 02).",
            cta_title: "Sẵn sàng tối ưu hóa doanh nghiệp với AI?",
            cta_subtitle: "Đăng ký tư vấn giải pháp AI phù hợp với mô hình kinh doanh và hạ tầng công nghệ hiện tại của bạn.",
            cta_button_text: "Đăng ký ngay"
          }
        });

        await strapi.documents("api::homepage.homepage").publish({
          documentId: hpDoc.documentId,
          locale: "vi"
        });

        await strapi.documents("api::homepage.homepage").create({
          documentId: hpDoc.documentId,
          locale: "en",
          data: {
            hero_tagline: "Nguyen Duong solutions",
            hero_title: "Next-Gen Enterprise AI Operating System",
            hero_subtitle: "OMNISYNC AI empowers Vietnamese enterprises to optimize operations, govern intelligently, and scale exponentially via 4 integrated AI solution layers.",
            hero_cta_primary: "Explore Solutions",
            hero_cta_secondary: "Request Advisory",
            philosophy_badge: "Core Philosophy",
            philosophy_title: "Enterprise 4-Layer AI Architecture",
            philosophy_description: "We do not just supply disconnected AI models. OMNISYNC AI delivers a cohesive blueprint across governance, workflow integration, core models, and data pipelines.",
            solutions_badge: "Solution Stack",
            solutions_title: "Packaged AI & Proprietary Algorithm Dev",
            solutions_subtitle: "Choose off-the-shelf deployment packages (Track 01) or partner for custom proprietary algorithms (Track 02).",
            cta_title: "Ready to Optimize Your Business with AI?",
            cta_subtitle: "Book a strategic consultation aligned to your business model and current digital stack.",
            cta_button_text: "Book Demo"
          }
        });

        await strapi.documents("api::homepage.homepage").publish({
          documentId: hpDoc.documentId,
          locale: "en"
        });

        console.log("[BOOTSTRAP] Homepage seeded successfully.");
      }


    } catch (error: any) {
      console.error("[BOOTSTRAP] Error in OMNISYNC AI seed:", error.message);
    }
    console.log("--- OMNISYNC AI Bootstrap End ---");
  },
};
