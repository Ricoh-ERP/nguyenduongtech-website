const strapi = require('@strapi/strapi');
const path = require('path');

async function run() {
  console.log('Booting Strapi context...');
  const app = strapi({ distDir: path.join(__dirname, '../strapi-cms/dist'), dir: path.join(__dirname, '../strapi-cms') });
  await app.load();
  await app.start();

  try {
    console.log('Fetching contact page...');
    const page = await app.documents('api::contact-page.contact-page').findFirst({ populate: '*' });
    console.log('Found page documentId:', page.documentId);

    // Update to touch it, triggering component sync
    await app.documents('api::contact-page.contact-page').update({
      documentId: page.documentId,
      data: {
        contact_info: {
          title: "Contact Our Dental Clinic in Ho Chi Minh City",
          subtitle: "Sai Gon International Dental Clinic – Leading Reputable Excellence.",
          tiles: [
            {
              __component: 'contact.contact-info-tile',
              type: 'website',
              title: "Visit Our Website",
              value: "nhakhoaquoctesg.vn",
              cta_link: "https://nhakhoaquoctesg.vn"
            },
            {
              __component: 'contact.contact-info-tile',
              type: 'phone',
              title: "24/7 Hotline",
              value: "0903 123 456",
              value_secondary: "0909 456 789"
            },
            {
              __component: 'contact.contact-info-tile',
              type: 'address',
              title: "Heritage Address",
              value: "132 3/2 Street, Hoa Hung Ward, District 10, Ho Chi Minh City",
              cta_label: "Open in Google Maps",
              cta_link: "https://maps.google.com/maps?q=132+3%2F2+Street%2C+Hoa+Hung+Ward%2C+District+10%2C+Ho+Chi+Minh+City"
            },
            {
              __component: 'contact.contact-info-tile',
              type: 'hours',
              title: "Operating Hours",
              value: "Mon – Sat: 8:00 AM – 7:00 PM\nSunday: 8:00 AM – 5:00 PM"
            }
          ]
        }
      },
      status: 'published'
    });
    
    console.log('Successfully updated contact page via Strapi Document API!');
  } catch (err) {
    console.error(err);
  } finally {
    process.exit(0);
  }
}
run();
