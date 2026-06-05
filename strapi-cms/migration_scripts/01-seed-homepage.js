/**
 * Production Migration Script: 01-seed-homepage.js
 * 
 * Programmatically boots the Strapi application context and injects the
 * default OMNISYNC AI localizable Homepage singleType data if it doesn't exist.
 */

const strapi = require("@strapi/strapi");

async function run() {
  // Boot Strapi instance programmatically
  const app = await strapi().load();
  
  console.log("[MIGRATION] Starting production homepage migration...");
  
  try {
    // Check if the homepage single-type already has records
    const existingHomepage = await app.documents("api::homepage.homepage").findFirst({
      locale: "vi",
    });
    
    if (!existingHomepage) {
      console.log("[MIGRATION] Homepage empty. Injecting OMNISYNC AI homepage data...");
      
      // 1. Create Vietnamese locale content
      const hpDoc = await app.documents("api::homepage.homepage").create({
        locale: "vi",
        data: {
          hero_tagline: "Nguyễn Dương solutions",
          hero_title: "Hệ Điều Hành AI Doanh Nghiệp Thế Hệ Mới",
          hero_subtitle: "OMNISYNC AI đồng hành cùng doanh nghiệp Việt tối ưu hóa vận hành, quản trị thông minh và tăng trưởng vượt trội thông qua 4 lớp giải pháp AI tích hợp sâu.",
          hero_cta_primary: "Khám phá giải pháp",
          hero_cta_secondary: "Yêu cầu tư vấn",
          philosophy_badge: "Triết lý phát triển",
          philosophy_title: "Kiến trúc AI 4 Lớp Tiêu Chuẩn Doanh Nghiệp",
          philosophy_description: "Chúng tôi không chỉ cung cấp các mô hình AI riêng lẻ. OMNISYNC AI mang đến một kiến trúc toàn diện từ quản trị, luồng công việc, thuật toán đến tối ưu hóa dữ liệu.",
          solutions_badge: "Danh mục giải pháp",
          solutions_title: "Sản Phẩm AI Đóng Gói & May Đo Thuật Toán",
          solutions_subtitle: "Lựa chọn các giải pháp sẵn sàng triển khai (Track 01) hoặc hợp tác phát triển thuật toán riêng biệt (Track 02).",
          cta_title: "Sẵn sàng tối ưu hóa doanh nghiệp với AI?",
          cta_subtitle: "Đăng ký tư vấn giải pháp AI phù hợp với mô hình kinh doanh và hạ tầng công nghệ hiện tại của bạn.",
          cta_button_text: "Đăng ký ngay"
        }
      });

      // Publish Vietnamese version
      await app.documents("api::homepage.homepage").publish({
        documentId: hpDoc.documentId,
        locale: "vi"
      });

      // 2. Create and connect English locale content
      await app.documents("api::homepage.homepage").create({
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

      // Publish English version
      await app.documents("api::homepage.homepage").publish({
        documentId: hpDoc.documentId,
        locale: "en"
      });
      
      console.log("[MIGRATION] Production homepage migration completed successfully!");
    } else {
      console.log("[MIGRATION] Homepage data already exists. Skipping injection.");
    }
  } catch (error) {
    console.error("[MIGRATION] Error running migration:", error);
    process.exit(1);
  } finally {
    // Gracefully shut down Strapi
    await app.destroy();
  }
}

run().catch((err) => {
  console.error("[MIGRATION] Fatal migration error:", err);
  process.exit(1);
});
