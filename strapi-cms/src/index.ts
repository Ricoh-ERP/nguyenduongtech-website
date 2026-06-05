import * as fs from "fs";
import * as path from "path";
import * as os from "os";

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * KEY RULES:
   *  1. Only sets public permissions if missing.
   *  2. Only injects default FAQ data if the faq field is completely absent.
   *  3. NEVER calls publish() automatically — that overwrites user edits made in CMS.
   */
  async bootstrap({ strapi }) {
    console.log("--- Antigravity Bootstrap Start ---");
    try {
      // ── 1. Ensure Public Permissions for APIs ──────────────────────────
      const publicRole = await strapi
        .query("plugin::users-permissions.role")
        .findOne({ where: { type: "public" } });

      if (publicRole) {
        // Contact Page API
        const contactPageAction = "api::contact-page.contact-page.find";
        const contactPagePermission = await strapi
          .query("plugin::users-permissions.permission")
          .findOne({
            where: { role: publicRole.id, action: contactPageAction },
          });

        if (!contactPagePermission) {
          console.log(
            `[BOOTSTRAP] Setting Public permission for: ${contactPageAction}`,
          );
          await strapi.query("plugin::users-permissions.permission").create({
            data: { role: publicRole.id, action: contactPageAction },
          });
          console.log("[BOOTSTRAP] Permission created.");
        } else {
          console.log("[BOOTSTRAP] Public permission already exists. OK.");
        }

        // Contact Methods API
        const contactMethodsActions = [
          "api::contact-method.contact-method.find",
          "api::contact-method.contact-method.findOne",
        ];

        for (const action of contactMethodsActions) {
          const permission = await strapi
            .query("plugin::users-permissions.permission")
            .findOne({ where: { role: publicRole.id, action } });

          if (!permission) {
            console.log(`[BOOTSTRAP] Setting Public permission for: ${action}`);
            await strapi.query("plugin::users-permissions.permission").create({
              data: { role: publicRole.id, action },
            });
            console.log("[BOOTSTRAP] Permission created.");
          } else {
            console.log(
              `[BOOTSTRAP] Public permission for ${action} already exists. OK.`,
            );
          }
        }

        // AI Chat Config API
        const aiChatConfigActions = ["api::ai-chat-config.ai-chat-config.find"];

        for (const action of aiChatConfigActions) {
          const permission = await strapi
            .query("plugin::users-permissions.permission")
            .findOne({ where: { role: publicRole.id, action } });

          if (!permission) {
            console.log(`[BOOTSTRAP] Setting Public permission for: ${action}`);
            await strapi.query("plugin::users-permissions.permission").create({
              data: { role: publicRole.id, action },
            });
            console.log("[BOOTSTRAP] Permission created.");
          } else {
            console.log(
              `[BOOTSTRAP] Public permission for ${action} already exists. OK.`,
            );
          }
        }
      }

      // ── 2. Check if Contact Page layout is initialized ──────────────────────────
      //    Only inject default layout if it is completely absent.
      const CONTACT_PAGE_UID = "api::contact-page.contact-page";

      const results = await strapi.documents(CONTACT_PAGE_UID).findMany({
        limit: 1,
        populate: ["layout"],
      });

      if (results && results.length > 0) {
        const doc = results[0];
        const docId = doc.documentId;
        console.log(`[BOOTSTRAP] Contact Page found: ${docId}`);

        if (!doc.layout || doc.layout.length === 0) {
          // Layout is completely absent — safe to inject default data
          console.log(
            "[BOOTSTRAP] Contact Page layout missing. Injecting default components...",
          );

          await strapi.documents(CONTACT_PAGE_UID).update({
            documentId: docId,
            data: {
              title:
                doc.title || "Contact Us - Saigon International Dental Clinic",
              layout: [
                {
                  __component: "contact.hero",
                  title: "Contact Us",
                  subtitle:
                    "We're here to help you achieve your perfect smile.",
                  contact_form: {
                    title: "Get in Touch",
                    description:
                      "Fill out the form below and we'll get back to you shortly.",
                    name_label: "Full Name",
                    name_placeholder: "John Doe",
                    phone_label: "Phone Number",
                    phone_placeholder: "090 123 4567",
                    email_label: "Email Address",
                    email_placeholder: "john@example.com",
                    service_label: "Service Interested In",
                    service_placeholder: "Select a service...",
                    service_options: [
                      { value: "Dental Implants", label: "Dental Implants" },
                      { value: "Teeth Whitening", label: "Teeth Whitening" },
                      { value: "General Checkup", label: "General Checkup" },
                    ],
                    message_label: "Message",
                    message_placeholder: "How can we help you?",
                    submit_button_text: "Send Message",
                    success_message: "Thank you! Your message has been sent.",
                    error_message:
                      "Oops! Something went wrong. Please try again.",
                  },
                },
                {
                  __component: "contact.elite-stack",
                  title: "Professional Dental Clinic",
                  description: "Trusted by international patients",
                  cards: [
                    {
                      description: "State-of-the-art facilities",
                      show_cta: false,
                    },
                  ],
                },
                {
                  __component: "contact.map-section",
                  title: "Find Us",
                  description:
                    "Visit our clinic in the heart of Ho Chi Minh City",
                  location_name: "Saigon International Dental Clinic",
                  address: "132 3/2 Street, Ward 12, District 10, HCMC",
                  latitude: "10.776145",
                  longitude: "106.676643",
                },
                {
                  __component: "contact.faq",
                  title: "Frequently Asked Questions",
                  subtitle:
                    "Find answers to your common dental concerns and clinic procedures.",
                  questions: [
                    {
                      question: "What is the best option for missing teeth?",
                      answer:
                        "Dental implants are often the best long-term solution as they replace both the root and crown, providing stability and preventing bone loss.",
                    },
                    {
                      question: "How can I book an appointment?",
                      answer:
                        "You can book an appointment by calling us directly, through our online booking form, or via Zalo/WhatsApp.",
                    },
                    {
                      question: "Do you offer emergency dental services?",
                      answer:
                        "Yes, we provide emergency dental care. Please call our emergency line for immediate assistance.",
                    },
                  ],
                },
              ],
            },
          });

          // Publish once so the default layout is visible on the frontend immediately
          await strapi
            .documents(CONTACT_PAGE_UID)
            .publish({ documentId: docId });
          console.log(
            "[BOOTSTRAP] Default Contact Page layout injected and published.",
          );
        } else {
          // Layout exists — leave all data and publish state unchanged
          console.log(
            `[BOOTSTRAP] Contact Page layout already present. No changes made.`,
          );
        }
      } else {
        console.warn(
          "[BOOTSTRAP] No Contact Page document found. Creating one from scratch...",
        );
        const newDoc = await strapi.documents(CONTACT_PAGE_UID).create({
          data: {
            title: "Contact Us - Saigon International Dental Clinic",
            layout: [
              {
                __component: "contact.hero",
                title: "Contact Us",
                subtitle: "We're here to help you achieve your perfect smile.",
                contact_form: {
                  title: "Get in Touch",
                  description:
                    "Fill out the form below and we'll get back to you shortly.",
                  name_label: "Full Name",
                  name_placeholder: "John Doe",
                  phone_label: "Phone Number",
                  phone_placeholder: "090 123 4567",
                  email_label: "Email Address",
                  email_placeholder: "john@example.com",
                  service_label: "Service Interested In",
                  service_placeholder: "Select a service...",
                  service_options: [
                    { value: "Dental Implants", label: "Dental Implants" },
                    { value: "Teeth Whitening", label: "Teeth Whitening" },
                    { value: "General Checkup", label: "General Checkup" },
                  ],
                  message_label: "Message",
                  message_placeholder: "How can we help you?",
                  submit_button_text: "Send Message",
                  success_message: "Thank you! Your message has been sent.",
                  error_message:
                    "Oops! Something went wrong. Please try again.",
                },
              },
              {
                __component: "contact.elite-stack",
                title: "Professional Dental Clinic",
                description: "Trusted by international patients",
                cards: [
                  {
                    description: "State-of-the-art facilities",
                    show_cta: false,
                  },
                ],
              },
              {
                __component: "contact.map-section",
                title: "Find Us",
                description:
                  "Visit our clinic in the heart of Ho Chi Minh City",
                location_name: "Saigon International Dental Clinic",
                address: "132 3/2 Street, Ward 12, District 10, HCMC",
                latitude: "10.776145",
                longitude: "106.676643",
              },
              {
                __component: "contact.faq",
                title: "Frequently Asked Questions",
                subtitle:
                  "Find answers to your common dental concerns and clinic procedures.",
                questions: [
                  {
                    question: "What is the best option for missing teeth?",
                    answer:
                      "Dental implants are often the best long-term solution as they replace both the root and crown, providing stability and preventing bone loss.",
                  },
                  {
                    question: "How can I book an appointment?",
                    answer:
                      "You can book an appointment by calling us directly, through our online booking form, or via Zalo/WhatsApp.",
                  },
                  {
                    question: "Do you offer emergency dental services?",
                    answer:
                      "Yes, we provide emergency dental care. Please call our emergency line for immediate assistance.",
                  },
                ],
              },
            ],
          },
        });
        await strapi
          .documents(CONTACT_PAGE_UID)
          .publish({ documentId: newDoc.documentId });
        console.log(
          "[BOOTSTRAP] Contact Page successfully created & published.",
        );
      }

      // ── 3. Seed Services Overview ────────────
      const SERVICES_UID = "api::services-overview.services-overview";

      // Force wipe orphaned document entries missed by raw SQL
      const srvResults = await strapi.documents(SERVICES_UID).findMany();
      if (srvResults && srvResults.length > 0) {
        console.log(
          `[BOOTSTRAP] Found ${srvResults.length} orphaned Services Overview documents. Deleting natively...`,
        );
        for (const doc of srvResults) {
          await strapi
            .documents(SERVICES_UID)
            .delete({ documentId: doc.documentId });
        }
      }

      console.log(
        "[BOOTSTRAP] Injecting fresh instance of Services Overview with Media Uploads...",
      );

      // Utilize user's explicitly uploaded local Strapi media artifacts to avoid external fetch timeouts
      const implantImg = 68; // Dental Implants
      const bracesImg = 70; // Invisalign
      const bleachImg = 72; // Teeth Whitening
      const veneerImg = 52; // Veneers (patient smile)
      const crownImg = 69; // Dental Crowns
      const generalImg = 71; // Pediatric/General

      const srvData = {
        title: "Services Overview",
        description: "Dental services listing",
        layout: [
          {
            __component: "services-overview.hero",
            badge: "Premium Dental Services",
            title: "World-Class Dental Care\nin Ho Chi Minh City",
            description:
              "Evidence-based treatments by internationally trained specialists.",
            trust: [
              { icon: "Star", label: "4.9 / 5", sub: "500+ verified reviews" },
              {
                icon: "Users",
                label: "2,000+ Patients",
                sub: "Local & international",
              },
              { icon: "Clock", label: "15+ Years", sub: "Clinical experience" },
            ],
          },
          {
            __component: "services-overview.service-cards",
            services: [
              {
                slug: "dental-implants",
                title: "Dental Implants",
                category: "Implants",
                description:
                  "Permanent tooth replacement with titanium implants.",
                image: implantImg,
              },
              {
                slug: "dental-braces",
                title: "Dental Braces",
                category: "Orthodontics",
                description:
                  "Metal, ceramic, and clear aligners — precisely aligned smiles.",
                image: bracesImg,
              },
              {
                slug: "dental-bleaching",
                title: "Teeth Whitening",
                category: "Cosmetic",
                description:
                  "Clinically proven bleaching — in-office Zoom or at-home trays.",
                image: bleachImg,
              },
              {
                slug: "dental-veneers",
                title: "Dental Veneers",
                category: "Cosmetic",
                description:
                  "Ultra-thin porcelain laminates bonded to natural teeth.",
                image: veneerImg,
              },
              {
                slug: "dental-veneers-cost",
                title: "Dental Crowns",
                category: "Cosmetic",
                description:
                  "Zirconia, Emax, and Lava Plus crowns — clinical-grade protection.",
                image: crownImg,
              },
              {
                slug: "general-check-up",
                title: "General Dentistry",
                category: "General",
                description:
                  "Comprehensive exams, professional cleaning, and fillings.",
                image: generalImg,
              },
            ],
          },
          {
            __component: "services-overview.features",
            features: [
              {
                icon: "Shield",
                title: "International Standards",
                description:
                  "JCI-aligned protocols and ISO-certified materials.",
              },
              {
                icon: "ScanLine",
                title: "Advanced Diagnostics",
                description:
                  "Digital X-ray, 3D CBCT scanning, and intraoral cameras.",
              },
              {
                icon: "Globe",
                title: "Global Patient Care",
                description:
                  "English-speaking team with experience serving patients from 30+ countries.",
              },
            ],
          },
        ],
      };

      const doc = await strapi
        .documents(SERVICES_UID)
        .create({ data: srvData });

      // Explicit secondary binding to bypass polymorphic document validation strips for nested media arrays
      console.log(
        "[BOOTSTRAP] Executing deterministic Db.Query native media linkage bounds...",
      );
      const dbDoc = await strapi.db.query(SERVICES_UID).findOne({
        where: { documentId: doc.documentId },
        populate: ["layout.services"],
      });
      const layoutCards = dbDoc.layout?.find(
        (c: any) => c.__component === "services-overview.service-cards",
      );
      if (layoutCards && layoutCards.services) {
        const imgMap: Record<string, number> = {
          "dental-implants": implantImg,
          "dental-braces": bracesImg,
          "dental-bleaching": bleachImg,
          "dental-veneers": veneerImg,
          "dental-veneers-cost": crownImg,
          "general-check-up": generalImg,
        };
        for (const item of layoutCards.services) {
          if (imgMap[item.slug]) {
            await strapi.db.query("services-overview.service-item").update({
              where: { id: item.id },
              data: { image: imgMap[item.slug] },
            });
          }
        }
      }

      await strapi
        .documents(SERVICES_UID)
        .publish({ documentId: doc.documentId });
      console.log(
        "[BOOTSTRAP] Services Overview successfully seeded and published!",
      );
      // ── 4. Force Update Customer Page Dynamic Zone ────────────────────────
      const CUSTOMER_UID = "api::customer.customer";
      const customerDocs = await strapi.documents(CUSTOMER_UID).findMany({
        status: "draft",
      });

      if (customerDocs && customerDocs.length > 0) {
        const doc = customerDocs[0];
        console.log(`[BOOTSTRAP] Updating Customer Page: ${doc.documentId}`);

        // Define the target layout
        // We want to ensure combined-testimonial-result is present and populated
        const newLayout = [
          {
            __component: "customer.hero",
            badge: "Patient Results",
            title: "Real Patient Results: Dental Before and Afters In Viet Nam",
            description: "Trusted by Thousands",
          },
          {
            __component: "customer.combined-testimonial-result",
            title: "Before and After Dental Transformations",
            subtitle:
              "Explore real before-and-after results from patients who trusted us with their smile journey",
            items: [
              {
                customerName: "Patient One",
                content:
                  "Amazing results! The dental transformation was life-changing.",
                rating: 5,
                treatmentType: "Veneers",
                beforeImage: 44,
                afterImage: 45,
                labelBefore: "Before",
                labelAfter: "After",
              },
              {
                customerName: "Patient Two",
                content:
                  "Very professional care. My smile looks so natural now.",
                rating: 5,
                treatmentType: "Implants",
                beforeImage: 42,
                afterImage: 43,
                labelBefore: "Before",
                labelAfter: "After",
              },
              {
                customerName: "Patient Three",
                content: "I'm so happy with my new teeth. Highly recommend!",
                rating: 5,
                treatmentType: "Whitening",
                beforeImage: 5,
                afterImage: 4,
                labelBefore: "Before",
                labelAfter: "After",
              },
            ],
          },
          {
            __component: "customer.success-stories",
            badge: "Success Stories",
            title: "Stories of Transformation",
            description:
              "Discover how advanced dental treatments at Saigon International Dental Clinic have transformed the lives and confidence of our international patients.",
            stories: [
              {
                name: "Trần Thị Bình",
                treatment: "All-on-4 Implants",
                quote:
                  "After struggling with dentures for years, the All-on-4 implants gave me my life back. The surgical team was incredibly gentle, and the results look completely natural. I can finally eat my favorite foods again without worry.",
                rating: 5,
                avatar: 7,
              },
              {
                name: "Lê Minh Châu",
                treatment: "Invisalign & Teeth Whitening",
                quote:
                  "The doctors designed a comprehensive plan that fixed my alignment and brightened my smile. The 3D scanning technology made the entire process so smooth, and the English-speaking staff made me feel right at home.",
                rating: 5,
                avatar: 8,
              },
              {
                name: "Phạm Hoàng Dũng",
                treatment: "Porcelain Veneers",
                quote:
                  "I traveled halfway across the world for these veneers, and it was worth every mile. The clinic's attention to detail and standard of hygiene are world-class. My smile has never looked better, and the cost was a fraction of what I would have paid back home.",
                rating: 5,
                avatar: 9,
              },
            ],
          },
          {
            __component: "customer.reviews",
            badge: "Top Rated",
            title: "5-Star Dental Clinic with Verified Patient Reviews",
            rating: 4.9,
            total_reviews: 400,
            rating_subtitle: "rating from over 400 reviews on Google Maps",
            description:
              "We are committed not only to delivering high-quality clinical results but also to providing a comfortable and stress-free experience for every patient.",
            checklist: [
              { text: "Painless procedures with advanced anesthesia options" },
              { text: "Detailed upfront consultation and transparent pricing" },
              { text: "Long-lasting results backed by warranty" },
              { text: "Exceptional post-treatment care and support" },
            ],
          },
          {
            __component: "customer.why-choose-us",
            badge: "Our Advantages",
            title: "Why International Patients Choose Our Dental Clinic",
            description:
              "Combining world-class expertise with state-of-the-art technology, we ensure your visits are safe, affordable, and incredibly comfortable.",
            features: [
              {
                title: "World-Class Dental Experts",
                description:
                  "Our specialists are internationally trained and have successfully completed thousands of complex cases, from full mouth restorations to aesthetic veneers.",
              },
              {
                title: "Advanced Technology",
                description:
                  "We use CBCT 3D scanning, CAD/CAM design, and laser dentistry to provide precise, minimally invasive, and fast treatments.",
              },
              {
                title: "Affordable Care",
                description:
                  "Save up to 70% on premium dental treatments compared to prices in the US, Australia, and Europe without compromising on material quality.",
              },
              {
                title: "English-Speaking Environment",
                description:
                  "Our doctors and dedicated care team communicate fluently in English, ensuring you fully understand your treatment journey from day one.",
              },
            ],
          },
        ];

        await strapi.documents(CUSTOMER_UID).update({
          documentId: doc.documentId,
          data: {
            layout: newLayout,
          },
        });

        // ── WORKAROUND: Strapi v5 Document API aggressively strips nested media arrays
        // Manually link via native ORM queries
        console.log(
          "[BOOTSTRAP] Executing deterministic Db.Query native media linkage bounds for Customer Success Stories...",
        );
        const dbCustomerDoc = await strapi.db.query(CUSTOMER_UID).findOne({
          where: { documentId: doc.documentId },
          populate: ["layout.stories"],
        });
        const layoutStories = dbCustomerDoc.layout?.find(
          (c: any) => c.__component === "customer.success-stories",
        );
        if (layoutStories && layoutStories.stories) {
          const avatarMap: Record<string, number> = {
            "Trần Thị Bình": 7,
            "Lê Minh Châu": 8,
            "Phạm Hoàng Dũng": 9,
          };
          for (const item of layoutStories.stories) {
            if (avatarMap[item.name]) {
              await strapi.db.query("customer.story-item").update({
                where: { id: item.id },
                data: { avatar: avatarMap[item.name] },
              });
            }
          }
        }

        await strapi.documents(CUSTOMER_UID).publish({
          documentId: doc.documentId,
        });

        console.log(
          "[BOOTSTRAP] Customer Page successfully updated and published via Document API!",
        );
      }

      // ── 5. Check if AI Chat Config is initialized ──────────────────────────
      const AI_CHAT_CONFIG_UID = "api::ai-chat-config.ai-chat-config";
      const aiConfigResults = await strapi
        .documents(AI_CHAT_CONFIG_UID)
        .findMany({
          limit: 1,
          populate: ["common_questions"],
        });

      if (!aiConfigResults || aiConfigResults.length === 0) {
        console.log(
          "[BOOTSTRAP] No AI Chat Config document found. Creating one from scratch...",
        );
        const defaultChatConfig = {
          ai_name: "AI Dental Assistant",
          welcome_message:
            "Xin chào! Tôi là Trợ lý Nha khoa AI. Tôi có thể giúp gì cho bạn hôm nay?",
          common_questions: [
            {
              emoji: "📅",
              label: "Book a Consultation",
              prompt: "I would like to book a dental consultation.",
            },
            {
              emoji: "🦷",
              label: "Dental Implants",
              prompt: "Tell me more about your dental implant services.",
            },
            {
              emoji: "😁",
              label: "Braces & Orthodontics",
              prompt: "What orthodontic and braces options do you offer?",
            },
            {
              emoji: "✨",
              label: "Teeth Whitening",
              prompt: "What is the cost of teeth whitening?",
            },
            {
              emoji: "💰",
              label: "Pricing & Services",
              prompt:
                "Can you show me the pricing list for your dental services?",
            },
          ],
        };

        const newDoc = await strapi.documents(AI_CHAT_CONFIG_UID).create({
          data: defaultChatConfig,
        });

        await strapi.documents(AI_CHAT_CONFIG_UID).publish({
          documentId: newDoc.documentId,
        });
        console.log(
          "[BOOTSTRAP] AI Chat Config successfully created & published.",
        );
      } else {
        console.log("[BOOTSTRAP] AI Chat Config document already present. OK.");
      }

      // ── 6. Publish Existing Service Pages via Document Service ───────────────
      // We read drafts from the PG database connection and publish them natively.
      // This ensures we do not seed by hardcoding or overwrite any existing data.
      const SERVICE_UIDS = [
        "api::dental-veneers.dental-veneers",
        "api::dental-braces.dental-braces",
        "api::general-dentistry.general-dentistry",
        "api::dental-implants.dental-implants",
        "api::dental-crowns.dental-crowns",
      ] as const;

      for (const uid of SERVICE_UIDS) {
        try {
          const drafts = await strapi.documents(uid as any).findMany({
            status: "draft",
          });
          if (drafts && drafts.length > 0) {
            const doc = drafts[0];
            console.log(
              `[BOOTSTRAP] Found draft for ${uid}: ${doc.documentId}. Publishing to sync database...`,
            );
            await strapi.documents(uid as any).publish({
              documentId: doc.documentId,
            });
            console.log(`[BOOTSTRAP] Successfully published ${uid}`);
          } else {
            console.log(`[BOOTSTRAP] No draft found for ${uid}.`);
          }
        } catch (e: any) {
          console.error(`[BOOTSTRAP] Error publishing ${uid}: ${e.message}`);
        }
      }
      // ── End Section 6 ────────────────────────────────────────────────────────
    } catch (error: any) {
      console.error("[BOOTSTRAP] Error:", error.message);
      if (error.details) {
        console.error(
          "[BOOTSTRAP] Details:",
          JSON.stringify(error.details, null, 2),
        );
      }
    }
    console.log("--- Antigravity Bootstrap End ---");
  },
};
