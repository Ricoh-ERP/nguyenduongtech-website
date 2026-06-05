import type { Schema, Struct } from '@strapi/strapi';

export interface AboutCommitment extends Struct.ComponentSchema {
  collectionName: 'components_about_commitments';
  info: {
    displayName: 'Commitment Section';
    icon: 'shield-check';
  };
  attributes: {
    badge: Schema.Attribute.String;
    commitments: Schema.Attribute.Component<'about.commitment-item', true>;
    description: Schema.Attribute.Text;
    patient_avatars: Schema.Attribute.Media<'images', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutCommitmentItem extends Struct.ComponentSchema {
  collectionName: 'components_about_commitment_items';
  info: {
    displayName: 'Commitment Item';
    icon: 'shield';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    icon_image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutCoreValues extends Struct.ComponentSchema {
  collectionName: 'components_about_core_values';
  info: {
    displayName: 'Core Values Section';
    icon: 'heart';
  };
  attributes: {
    badge: Schema.Attribute.String;
    center_icon: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    values: Schema.Attribute.Component<'about.feature-item', true>;
  };
}

export interface AboutCta extends Struct.ComponentSchema {
  collectionName: 'components_about_ctas';
  info: {
    description: 'Call-to-action section matching homepage CTA design';
    displayName: 'About CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_label: Schema.Attribute.String & Schema.Attribute.Required;
    button_link: Schema.Attribute.String & Schema.Attribute.Required;
    heading: Schema.Attribute.Text & Schema.Attribute.Required;
    highlight_text: Schema.Attribute.String;
    human_image: Schema.Attribute.Media<'images'>;
  };
}

export interface AboutExcellence extends Struct.ComponentSchema {
  collectionName: 'components_about_excellences';
  info: {
    displayName: 'Excellence Section';
    icon: 'award';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    stats: Schema.Attribute.Component<'about.excellence-stat', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutExcellenceStat extends Struct.ComponentSchema {
  collectionName: 'components_about_excellence_stats';
  info: {
    displayName: 'Excellence Stat';
    icon: 'chart-bar';
  };
  attributes: {
    icon: Schema.Attribute.String;
    icon_image: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_about_feature_items';
  info: {
    displayName: 'Feature Item';
    icon: 'check';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    icon_image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutHero extends Struct.ComponentSchema {
  collectionName: 'components_about_heroes';
  info: {
    displayName: 'About Hero';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.Text;
    hero_images: Schema.Attribute.Media<'images', true>;
    titleLines: Schema.Attribute.Component<'homepage.title-line', true>;
  };
}

export interface AboutPhilosophy extends Struct.ComponentSchema {
  collectionName: 'components_about_philosophies';
  info: {
    displayName: 'Philosophy Section';
    icon: 'leaf';
  };
  attributes: {
    quote: Schema.Attribute.Text;
    tabs: Schema.Attribute.Component<'about.philosophy-tab', true>;
    titleLines: Schema.Attribute.Component<'homepage.title-line', true>;
  };
}

export interface AboutPhilosophyTab extends Struct.ComponentSchema {
  collectionName: 'components_about_philosophy_tabs';
  info: {
    displayName: 'Philosophy Tab';
    icon: 'layer';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    highlight: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    key: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutWhyChooseUs extends Struct.ComponentSchema {
  collectionName: 'components_about_why_choose_us';
  info: {
    displayName: 'Why Choose Us';
    icon: 'question-mark-circle';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'about.feature-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ChatCommonQuestion extends Struct.ComponentSchema {
  collectionName: 'components_chat_common_questions';
  info: {
    description: 'Suggested questions for AI Dental Assistant';
    displayName: 'Common Question';
  };
  attributes: {
    emoji: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    prompt: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactAddressTile extends Struct.ComponentSchema {
  collectionName: 'components_contact_address_tiles';
  info: {
    description: 'Address tracking component';
    displayName: 'Address Tile';
  };
  attributes: {
    address_text: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    location_lat: Schema.Attribute.Decimal;
    location_lng: Schema.Attribute.Decimal;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Heritage Address'>;
  };
}

export interface ContactContactForm extends Struct.ComponentSchema {
  collectionName: 'components_contact_contact_forms';
  info: {
    description: 'Contact/booking form configuration';
    displayName: 'Contact Form';
  };
  attributes: {
    description: Schema.Attribute.Text;
    email_label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Email Address'>;
    email_placeholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'your.email@example.com'>;
    error_message: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Something went wrong. Please try again or call us directly.'>;
    message_label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Message (Optional)'>;
    message_placeholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Tell us about your dental needs...'>;
    name_label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Full Name'>;
    name_placeholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Enter your full name'>;
    phone_label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Phone Number'>;
    phone_placeholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'+84 xxx xxx xxx'>;
    service_label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Service of Interest'>;
    service_options: Schema.Attribute.JSON &
      Schema.Attribute.DefaultTo<
        [
          'Dental Implants',
          'Veneers',
          'Teeth Whitening',
          'Braces',
          'General Dentistry',
          'Other',
        ]
      >;
    service_placeholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Select a service'>;
    submit_button_text: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Request Consultation'>;
    success_message: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"Thank you! We'll contact you within 24 hours.">;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Request Consultation'>;
  };
}

export interface ContactContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_contact_contact_infos';
  info: {
    description: 'High-Conversion Contact Suite with interactive tiles';
    displayName: 'Contact Info Suite';
  };
  attributes: {
    address: Schema.Attribute.Component<'contact.address-tile', false>;
    hotline: Schema.Attribute.Component<'contact.hotline-tile', false>;
    operating_hours: Schema.Attribute.Component<'contact.hours-tile', false>;
    quick_action: Schema.Attribute.Component<
      'contact.quick-action-banner',
      false
    >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    website: Schema.Attribute.Component<'contact.website-tile', false>;
  };
}

export interface ContactCtaStat extends Struct.ComponentSchema {
  collectionName: 'components_contact_cta_stats';
  info: {
    description: 'CTA statistics item';
    displayName: 'CTA Stat';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
      }>;
  };
}

export interface ContactEliteStack extends Struct.ComponentSchema {
  collectionName: 'components_contact_elite_stacks';
  info: {
    description: '50/50 Info Section for Contact Page';
    displayName: 'Elite Stack';
  };
  attributes: {
    cards: Schema.Attribute.Component<'contact.elite-stack-card', true>;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactEliteStackCard extends Struct.ComponentSchema {
  collectionName: 'components_contact_elite_stack_cards';
  info: {
    description: 'Refractive glass cards for the Elite Stack';
    displayName: 'Elite Stack Card';
  };
  attributes: {
    cta_label: Schema.Attribute.String;
    cta_link: Schema.Attribute.String;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon_image: Schema.Attribute.Media<'images'>;
    show_cta: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface ContactFaq extends Struct.ComponentSchema {
  collectionName: 'components_contact_faqs';
  info: {
    description: 'Dedicated FAQ section for contact page';
    displayName: 'Contact FAQ Section';
  };
  attributes: {
    questions: Schema.Attribute.Component<'contact.faq-item', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_contact_faq_items';
  info: {
    description: 'Isolated FAQ item for contact page';
    displayName: 'Contact FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactHero extends Struct.ComponentSchema {
  collectionName: 'components_contact_heroes';
  info: {
    description: 'Contact page hero section with background image and contact form';
    displayName: 'Hero';
  };
  attributes: {
    background_desktop: Schema.Attribute.Media<'images'>;
    background_mobile: Schema.Attribute.Media<'images'>;
    contact_form: Schema.Attribute.Component<'contact.contact-form', false>;
    features: Schema.Attribute.Component<'contact.hero-feature', true>;
    location_badge: Schema.Attribute.String;
    location_detail: Schema.Attribute.Text;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactHeroFeature extends Struct.ComponentSchema {
  collectionName: 'components_contact_hero_features';
  info: {
    description: 'Feature highlight tile in the contact hero left column';
    displayName: 'Hero Feature';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<['message', 'phone']> &
      Schema.Attribute.DefaultTo<'message'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactHotlineTile extends Struct.ComponentSchema {
  collectionName: 'components_contact_hotline_tiles';
  info: {
    description: 'Hotline tracking component';
    displayName: 'Hotline Tile';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'24/7 Hotline'>;
    whatsapp_icon: Schema.Attribute.Media<'images'>;
    whatsapp_number: Schema.Attribute.String & Schema.Attribute.Required;
    zalo_icon: Schema.Attribute.Media<'images'>;
    zalo_number: Schema.Attribute.String;
  };
}

export interface ContactHoursTile extends Struct.ComponentSchema {
  collectionName: 'components_contact_hours_tiles';
  info: {
    description: 'Operating hours tracking component';
    displayName: 'Hours Tile';
  };
  attributes: {
    hours_text: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Operating Hours'>;
  };
}

export interface ContactMapSection extends Struct.ComponentSchema {
  collectionName: 'components_contact_map_sections';
  info: {
    description: 'Google Maps section. Location details are sourced from CLINIC_INFO constants in the frontend.';
    displayName: 'Map Section';
  };
  attributes: {
    title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Find Us & Get in Touch'>;
  };
}

export interface ContactQuickActionBanner extends Struct.ComponentSchema {
  collectionName: 'components_contact_quick_action_banners';
  info: {
    description: 'Strategic Call-to-Action Ribbon';
    displayName: 'Quick-Action Banner';
  };
  attributes: {
    desktop_link: Schema.Attribute.String;
    mobile_link: Schema.Attribute.String;
    text_prefix: Schema.Attribute.String & Schema.Attribute.Required;
    text_suffix: Schema.Attribute.String;
    whatsapp_text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactWebsiteTile extends Struct.ComponentSchema {
  collectionName: 'components_contact_website_tiles';
  info: {
    description: 'Website tracking component';
    displayName: 'Website Tile';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Visit Our Website'>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CustomerBeforeAfterGallery extends Struct.ComponentSchema {
  collectionName: 'components_customer_before_after_galleries';
  info: {
    description: 'Gallery of before and after dental transformation images';
    displayName: 'Before After Gallery';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'customer.gallery-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CustomerBenefitItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_benefit_items';
  info: {
    displayName: 'Benefit Item';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CustomerBenefits extends Struct.ComponentSchema {
  collectionName: 'components_customer_benefits';
  info: {
    displayName: 'Benefits';
  };
  attributes: {
    badge: Schema.Attribute.String;
    benefits: Schema.Attribute.Component<'customer.benefit-item', true>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface CustomerChecklistItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_checklist_items';
  info: {
    description: 'Single checklist item with text';
    displayName: 'Checklist Item';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CustomerCombinedTestimonialResult
  extends Struct.ComponentSchema {
  collectionName: 'components_customer_combined_testimonial_results';
  info: {
    description: 'Unified section displaying customer stories alongside their before/after treatment results';
    displayName: 'Combined Testimonial Result Section';
  };
  attributes: {
    items: Schema.Attribute.Component<
      'customer.combined-testimonial-result-item',
      true
    >;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CustomerCombinedTestimonialResultItem
  extends Struct.ComponentSchema {
  collectionName: 'components_customer_combined_testimonial_result_items';
  info: {
    description: 'A single item containing both a customer testimonial and their before/after images';
    displayName: 'Combined Testimonial Result Item';
  };
  attributes: {
    afterImage: Schema.Attribute.Media<'images'>;
    avatar: Schema.Attribute.Media<'images'>;
    beforeImage: Schema.Attribute.Media<'images'>;
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    country: Schema.Attribute.String;
    customerName: Schema.Attribute.String & Schema.Attribute.Required;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
    treatment_type: Schema.Attribute.String;
  };
}

export interface CustomerContactInfoItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_contact_info_items';
  info: {
    displayName: 'Contact Info Item';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface CustomerCta extends Struct.ComponentSchema {
  collectionName: 'components_customer_cta';
  info: {
    description: 'Call to action section with optional inline form';
    displayName: 'CTA';
  };
  attributes: {
    badge: Schema.Attribute.String;
    contact_info: Schema.Attribute.Component<
      'customer.contact-info-item',
      true
    >;
    description: Schema.Attribute.Text;
    form_instruction: Schema.Attribute.String;
    primary_button_link: Schema.Attribute.String;
    primary_button_text: Schema.Attribute.String;
    secondary_button_link: Schema.Attribute.String;
    secondary_button_text: Schema.Attribute.String;
    show_inline_form: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
  };
}

export interface CustomerFaq extends Struct.ComponentSchema {
  collectionName: 'components_customer_faq';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    questions: Schema.Attribute.Component<'customer.faq-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface CustomerFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.Text;
  };
}

export interface CustomerFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_feature_items';
  info: {
    description: 'Feature card with icon and description';
    displayName: 'Feature Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CustomerGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_gallery_items';
  info: {
    description: 'Before and after dental transformation images';
    displayName: 'Gallery Item';
  };
  attributes: {
    after_image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    before_image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    treatment_type: Schema.Attribute.String;
  };
}

export interface CustomerHero extends Struct.ComponentSchema {
  collectionName: 'components_customer_hero';
  info: {
    description: 'Customer page hero section';
    displayName: 'Hero';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image1: Schema.Attribute.Media<'images'>;
    image2: Schema.Attribute.Media<'images'>;
    image3: Schema.Attribute.Media<'images'>;
    image4: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface CustomerReviewChecklistItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_review_checklist_items';
  info: {
    description: 'Checklist item with icon for reviews section';
    displayName: 'Review Checklist Item';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CustomerReviews extends Struct.ComponentSchema {
  collectionName: 'components_customer_reviews';
  info: {
    description: '5-Star Dental Clinic with Verified Patient Reviews section';
    displayName: 'Reviews';
  };
  attributes: {
    badge: Schema.Attribute.String;
    checklist: Schema.Attribute.Component<
      'customer.review-checklist-item',
      true
    >;
    rating: Schema.Attribute.Decimal & Schema.Attribute.DefaultTo<4.9>;
    rating_subtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'rating from over 400 reviews on Google Maps'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'5-Star Dental Clinic with Verified Patient Reviews'>;
    total_reviews: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<400>;
  };
}

export interface CustomerStatItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_stat_items';
  info: {
    displayName: 'Stat Item';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String;
    number: Schema.Attribute.String;
    suffix: Schema.Attribute.String;
  };
}

export interface CustomerStatistics extends Struct.ComponentSchema {
  collectionName: 'components_customer_statistics';
  info: {
    description: 'Statistics section with rating, description and checklist';
    displayName: 'Statistics';
  };
  attributes: {
    badge: Schema.Attribute.String;
    checklist: Schema.Attribute.Component<'customer.checklist-item', true>;
    description: Schema.Attribute.Text;
    rating: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'customer.stat-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface CustomerStoryItem extends Struct.ComponentSchema {
  collectionName: 'components_customer_story_items';
  info: {
    description: 'Customer testimonial with avatar';
    displayName: 'Story Item';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String;
    quote: Schema.Attribute.Text;
    rating: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<5>;
    treatment: Schema.Attribute.String;
  };
}

export interface CustomerSuccessStories extends Struct.ComponentSchema {
  collectionName: 'components_customer_success_stories';
  info: {
    displayName: 'Success Stories';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    stories: Schema.Attribute.Component<'customer.story-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface CustomerWhyChooseUs extends Struct.ComponentSchema {
  collectionName: 'components_customer_why_choose_us';
  info: {
    description: 'Why International Patients Choose Our Dental Clinic section';
    displayName: 'Why Choose Us';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'customer.feature-item', true>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Why International Patients Choose Our Dental Clinic'>;
  };
}

export interface DentalBleachingBeforeAfterCase extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_before_after_cases';
  info: {
    description: 'A single before and after image comparison pair with a descriptive title';
    displayName: 'Before After Case';
  };
  attributes: {
    after_image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    before_image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface DentalBleachingClinic extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_clinics';
  info: {
    description: 'Clinical Standards You Can Trust \u2014 2-column layout: description + credentials left, patient reviews right';
    displayName: 'Clinic Standards';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Clinical Standards'>;
    badge_chips: Schema.Attribute.JSON;
    clinical_description: Schema.Attribute.Component<
      'dental-bleaching.clinical-desc-item',
      true
    >;
    credentials: Schema.Attribute.Component<
      'dental-bleaching.credential-item',
      true
    >;
    disclaimer: Schema.Attribute.Text;
    doctor_byline_credentials: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'BDS \u00B7 AACD-Affiliated \u00B7 Licensed Dental Practitioners (Vietnam MOH)'>;
    doctor_byline_label: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Written & Reviewed by'>;
    doctor_byline_name: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Our Clinical Dental Team'>;
    image: Schema.Attribute.Media<'images'>;
    reviews: Schema.Attribute.Component<'dental-bleaching.review-item', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Clinical Standards You Can Trust'>;
  };
}

export interface DentalBleachingClinicalDescItem
  extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_clinical_desc_items';
  info: {
    description: 'Individual paragraph in the Clinic Standards clinical description block';
    displayName: 'Clinical Description Paragraph';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface DentalBleachingComparison extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_comparisons';
  info: {
    description: 'Why Choose Professional Bleaching? \u2014 Professional vs OTC table with feature rows';
    displayName: 'Comparison';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Professional vs OTC'>;
    rows: Schema.Attribute.Component<'dental-bleaching.comparison-row', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Why Choose Professional Bleaching?'>;
  };
}

export interface DentalBleachingComparisonRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_comparison_rows';
  info: {
    description: 'Row in the Professional vs OTC comparison table (Feature, Professional advantage, OTC disadvantage)';
    displayName: 'Comparison Row';
  };
  attributes: {
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    otc: Schema.Attribute.Text & Schema.Attribute.Required;
    pro: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface DentalBleachingCredentialItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_credential_items';
  info: {
    description: 'Credential/feature bullet point shown in the Clinic Standards checklist';
    displayName: 'Credential Item';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBleachingCta extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_ctas';
  info: {
    description: 'Call-to-action section for dental bleaching page with headline, button, background image, and user avatars';
    displayName: 'CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_link: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'/contact'>;
    heading: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Ready to Start Your Dental Bleaching Journey?'>;
    highlight_text: Schema.Attribute.String;
    human_image: Schema.Attribute.Media<'images'>;
  };
}

export interface DentalBleachingDiscolorationTypes
  extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_discoloration_types';
  info: {
    description: 'Extrinsic vs Intrinsic stains section \u2014 two expandable cards with causes and treatment descriptions';
    displayName: 'Discoloration Types';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Types of Tooth Discoloration'>;
    callout: Schema.Attribute.Text;
    extrinsic_causes: Schema.Attribute.JSON;
    extrinsic_icon: Schema.Attribute.Media<'images'>;
    extrinsic_title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Extrinsic Stains'>;
    extrinsic_treatment: Schema.Attribute.Text;
    intrinsic_causes: Schema.Attribute.JSON;
    intrinsic_icon: Schema.Attribute.Media<'images'>;
    intrinsic_title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Intrinsic Stains'>;
    intrinsic_treatment: Schema.Attribute.Text;
    limitation: Schema.Attribute.Text;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Understanding Extrinsic vs Intrinsic Stains'>;
  };
}

export interface DentalBleachingFaq extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_faqs';
  info: {
    description: 'Frequently Asked Questions accordion \u2014 clinically verified Q&A pairs';
    displayName: 'FAQ';
  };
  attributes: {
    questions: Schema.Attribute.Component<'dental-bleaching.faq-item', true>;
  };
}

export interface DentalBleachingFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_faq_items';
  info: {
    description: 'Individual FAQ question and answer for dental bleaching FAQ accordion';
    displayName: 'FAQ Item';
  };
  attributes: {
    a: Schema.Attribute.Text & Schema.Attribute.Required;
    q: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBleachingHero extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_heroes';
  info: {
    description: 'Hero section \u2014 page title, subtitle, CTA buttons, hero image, badge chips';
    displayName: 'Hero';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Clinically Verified \u00B7 ADA-Aligned Protocols'>;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
    title_highlight: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Dental Bleaching Professional Teeth Whitening That Lasts'>;
  };
}

export interface DentalBleachingHighlightItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_highlight_items';
  info: {
    description: 'Key stat chip used in What Is Bleaching section (e.g. In-Office Concentration: 25-40%)';
    displayName: 'Highlight Item';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface DentalBleachingPreTreatment extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_pre_treatments';
  info: {
    description: 'No Bleaching Without a Comprehensive Examination \u2014 numbered process steps (01-04)';
    displayName: 'Pre-Treatment';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Pre-Treatment Examination'>;
    steps: Schema.Attribute.Component<'dental-bleaching.process-step', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'No Bleaching Without a Comprehensive Examination'>;
  };
}

export interface DentalBleachingProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_process_steps';
  info: {
    description: 'Numbered step in the Pre-Treatment Examination process (01 Consultation, 02 Assessment, etc.)';
    displayName: 'Process Step';
  };
  attributes: {
    desc: Schema.Attribute.Text & Schema.Attribute.Required;
    num: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBleachingReadMoreItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_read_more_items';
  info: {
    description: 'Additional paragraph revealed in What Is Bleaching section';
    displayName: 'Read More Item';
  };
  attributes: {
    value: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface DentalBleachingResults extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_results';
  info: {
    description: 'Results & Longevity \u2014 before/after slider, outcome cards, shade improvement bars, warning panel';
    displayName: 'Results';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Results & Longevity'>;
    cases: Schema.Attribute.Component<
      'dental-bleaching.before-after-case',
      true
    >;
    disclaimer: Schema.Attribute.Text;
    points: Schema.Attribute.Component<'dental-bleaching.results-point', true>;
    timeline: Schema.Attribute.Component<
      'dental-bleaching.results-timeline-item',
      true
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'What to Expect After Professional Bleaching'>;
  };
}

export interface DentalBleachingResultsPoint extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_results_points';
  info: {
    description: 'Bullet point in the Results & Longevity section key outcomes list';
    displayName: 'Results Point';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface DentalBleachingResultsTimelineItem
  extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_results_timeline_items';
  info: {
    description: 'Bar chart row in Shade Improvement Comparison (OTC Strips, At-Home Trays, In-Office, Combination)';
    displayName: 'Results Timeline Item';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    pct: Schema.Attribute.Integer & Schema.Attribute.Required;
    shade: Schema.Attribute.Integer;
    weeks: Schema.Attribute.String;
  };
}

export interface DentalBleachingReviewItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_review_items';
  info: {
    description: 'Patient Google review card shown in Clinic Standards section';
    displayName: 'Review Item';
  };
  attributes: {
    country: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    stars: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface DentalBleachingSafety extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_safeties';
  info: {
    description: 'Safety, Side Effects & Contraindications \u2014 accordion items with icon, title, and content';
    displayName: 'Safety';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Safety Verified'>;
    items: Schema.Attribute.Component<'dental-bleaching.safety-item', true>;
    reassurance: Schema.Attribute.Text;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Safety, Side Effects & Contraindications'>;
  };
}

export interface DentalBleachingSafetyItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_safety_items';
  info: {
    description: 'Individual accordion item in the Safety section \u2014 title, icon name, content paragraph';
    displayName: 'Safety Item';
  };
  attributes: {
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBleachingTreatmentComparisonRow
  extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_treatment_comparison_rows';
  info: {
    description: 'Row in the Treatment Methods comparison table (Method, Agent, Session Time, Results, Sensitivity)';
    displayName: 'Treatment Comparison Row';
  };
  attributes: {
    agent: Schema.Attribute.String;
    method: Schema.Attribute.String & Schema.Attribute.Required;
    sensitivity: Schema.Attribute.String;
    time: Schema.Attribute.String;
    timeline: Schema.Attribute.String;
  };
}

export interface DentalBleachingTreatmentOption extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_treatment_options';
  info: {
    description: 'Individual treatment protocol card (In-Office, At-Home, Combination, Non-Vital)';
    displayName: 'Treatment Option';
  };
  attributes: {
    accent_color: Schema.Attribute.Enumeration<
      ['sky', 'indigo', 'violet', 'emerald']
    > &
      Schema.Attribute.DefaultTo<'sky'>;
    best_for: Schema.Attribute.Text;
    concentration: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images'>;
    summary: Schema.Attribute.Text;
    summary_detail: Schema.Attribute.Text;
    time: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBleachingTreatmentOptions
  extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_treatment_options_sections';
  info: {
    description: 'Choose the Right Whitening Protocol \u2014 interactive selector cards + comparison table';
    displayName: 'Treatment Options';
  };
  attributes: {
    badge: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Treatment Options'>;
    comparison_table: Schema.Attribute.Component<
      'dental-bleaching.treatment-comparison-row',
      true
    >;
    options: Schema.Attribute.Component<
      'dental-bleaching.treatment-option',
      true
    >;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Choose the Right Whitening Protocol'>;
  };
}

export interface DentalBleachingWhatIsBleaching extends Struct.ComponentSchema {
  collectionName: 'components_dental_bleaching_what_is_bleachings';
  info: {
    description: 'Educational intro section \u2014 definition, body text, read-more accordion, key highlight stats, image';
    displayName: 'What Is Bleaching';
  };
  attributes: {
    body: Schema.Attribute.Text;
    highlights: Schema.Attribute.Component<
      'dental-bleaching.highlight-item',
      true
    >;
    image: Schema.Attribute.Media<'images'>;
    note: Schema.Attribute.Text;
    read_more: Schema.Attribute.Component<
      'dental-bleaching.read-more-item',
      true
    >;
    short_def: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'What Is Dental Bleaching?'>;
  };
}

export interface DentalBracesBraceTypeItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_brace_type_items';
  info: {
    displayName: 'Brace Type';
  };
  attributes: {
    accent_color: Schema.Attribute.Enumeration<
      ['sky', 'indigo', 'violet', 'emerald', 'amber']
    > &
      Schema.Attribute.DefaultTo<'sky'>;
    cons: Schema.Attribute.JSON;
    desc: Schema.Attribute.Text;
    duration: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images'>;
    price_range: Schema.Attribute.String;
    pros: Schema.Attribute.JSON;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBracesBracesTypes extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_braces_types';
  info: {
    displayName: 'Braces Types';
  };
  attributes: {
    badge: Schema.Attribute.String;
    comparison: Schema.Attribute.Component<
      'dental-braces.comparison-row',
      true
    >;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-braces.brace-type-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalBracesCare extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_cares';
  info: {
    displayName: 'Care';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-braces.care-tip-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalBracesCareTipItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_care_tip_items';
  info: {
    displayName: 'Care Tip';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBracesComparisonRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_comparison_rows';
  info: {
    displayName: 'Comparison Row';
  };
  attributes: {
    aligner: Schema.Attribute.String;
    ceramic: Schema.Attribute.String;
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    metal: Schema.Attribute.String;
    selfLig: Schema.Attribute.String;
  };
}

export interface DentalBracesConditionItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_condition_items';
  info: {
    displayName: 'Condition Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBracesConditions extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_conditions';
  info: {
    displayName: 'Conditions';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-braces.condition-item', true>;
    note: Schema.Attribute.Text;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalBracesCta extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_link: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBracesDuration extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_durations';
  info: {
    displayName: 'Duration';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    note: Schema.Attribute.Text;
    rows: Schema.Attribute.Component<'dental-braces.duration-row', true>;
    snippet: Schema.Attribute.Text;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalBracesDurationRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_duration_rows';
  info: {
    displayName: 'Duration Row';
  };
  attributes: {
    duration: Schema.Attribute.String;
    factors: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    type: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBracesFaq extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    questions: Schema.Attribute.Component<'dental-braces.faq-item', true>;
  };
}

export interface DentalBracesFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    a: Schema.Attribute.Text & Schema.Attribute.Required;
    q: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBracesHero extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    h1: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalBracesProcess extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_processes';
  info: {
    displayName: 'Process';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    steps: Schema.Attribute.Component<'dental-braces.process-step', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalBracesProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_process_steps';
  info: {
    displayName: 'Process Step';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    num: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalBracesWhatAreBraces extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_what_are_braces';
  info: {
    displayName: 'What Are Braces';
  };
  attributes: {
    badge: Schema.Attribute.String;
    body: Schema.Attribute.Text;
    h2: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface DentalBracesWhyUs extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_why_us';
  info: {
    displayName: 'Why Us';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    items: Schema.Attribute.Component<'dental-braces.why-us-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalBracesWhyUsItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_braces_why_us_items';
  info: {
    displayName: 'Why Us Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsCare extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_cares';
  info: {
    displayName: 'Care';
  };
  attributes: {
    avoid_image: Schema.Attribute.Media<'images'>;
    badge: Schema.Attribute.String;
    daily_habits: Schema.Attribute.Component<
      'dental-crowns.care-tip-item',
      true
    >;
    h2: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    things_to_avoid: Schema.Attribute.Component<
      'dental-crowns.care-tip-item',
      true
    >;
  };
}

export interface DentalCrownsCareTipItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_care_tip_items';
  info: {
    displayName: 'Care Tip';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsComparisonRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_comparison_rows';
  info: {
    description: '';
    displayName: 'Crown Comparison Row';
  };
  attributes: {
    emax: Schema.Attribute.Text;
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    pfm: Schema.Attribute.Text;
    zirconia: Schema.Attribute.Text;
  };
}

export interface DentalCrownsCrownTypeItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_crown_type_items';
  info: {
    displayName: 'Crown Type';
  };
  attributes: {
    best_for: Schema.Attribute.Text;
    cons: Schema.Attribute.JSON;
    lifespan: Schema.Attribute.String;
    material: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    price_range: Schema.Attribute.String;
    pros: Schema.Attribute.JSON;
    recommended: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface DentalCrownsCrownTypes extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_crown_types';
  info: {
    displayName: 'Crown Types';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-crowns.crown-type-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalCrownsCta extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_link: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsDecisionGuide extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_decision_guides';
  info: {
    displayName: 'Decision Guide';
  };
  attributes: {
    badge: Schema.Attribute.String;
    comparison_footnote: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Prices and outcomes vary based on individual cases. Consult our dental specialists for advice.'>;
    comparison_rows: Schema.Attribute.Component<
      'dental-crowns.comparison-row',
      true
    >;
    comparison_title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Detailed Treatment Comparison'>;
    crown_description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Fully caps a severely damaged, decayed, or root-canal treated tooth to restore functionality and strength.'>;
    crown_title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Dental Crown'>;
    h2: Schema.Attribute.String;
    implant_description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'An artificial tooth root placed in the jawbone to replace a completely missing tooth from root to crown.'>;
    implant_title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Dental Implant'>;
    rows: Schema.Attribute.Component<'dental-crowns.decision-row', true>;
    subtitle: Schema.Attribute.Text;
    veneer_description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'A thin ceramic shell bonded to the front surface of a tooth, ideal for cosmetic chips, gaps, or staining.'>;
    veneer_title: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Porcelain Veneer'>;
  };
}

export interface DentalCrownsDecisionRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_decision_rows';
  info: {
    displayName: 'Decision Row';
  };
  attributes: {
    crown_type: Schema.Attribute.String;
    recommendation: Schema.Attribute.Text;
    situation: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsFaq extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    questions: Schema.Attribute.Component<'dental-crowns.faq-item', true>;
  };
}

export interface DentalCrownsFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    a: Schema.Attribute.Text & Schema.Attribute.Required;
    q: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsHero extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    h1: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalCrownsJourney extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_journeys';
  info: {
    displayName: 'Journey';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    steps: Schema.Attribute.Component<'dental-crowns.journey-step', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalCrownsJourneyStep extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_journey_steps';
  info: {
    displayName: 'Journey Step';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    num: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsLifespan extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_lifespans';
  info: {
    displayName: 'Lifespan';
  };
  attributes: {
    badge: Schema.Attribute.String;
    factors: Schema.Attribute.Component<'dental-crowns.lifespan-factor', true>;
    h2: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalCrownsLifespanFactor extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_lifespan_factors';
  info: {
    displayName: 'Lifespan Factor';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsPaymentMethod extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_payment_methods';
  info: {
    description: '';
    displayName: 'Payment Method';
  };
  attributes: {
    color: Schema.Attribute.String;
    detail: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsPricing extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_pricings';
  info: {
    description: '';
    displayName: 'Pricing';
  };
  attributes: {
    bg_desktop: Schema.Attribute.Media<'images'>;
    bg_mobile: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text;
    payment_methods: Schema.Attribute.Component<
      'dental-crowns.payment-method',
      true
    >;
    payment_subtitle: Schema.Attribute.Text;
    pricing_rows: Schema.Attribute.Component<'dental-crowns.pricing-row', true>;
    title: Schema.Attribute.String;
  };
}

export interface DentalCrownsPricingRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_pricing_rows';
  info: {
    description: '';
    displayName: 'Pricing Row';
  };
  attributes: {
    full: Schema.Attribute.String;
    material: Schema.Attribute.String;
    origin: Schema.Attribute.String;
    single: Schema.Attribute.String;
    warranty: Schema.Attribute.String;
  };
}

export interface DentalCrownsWhenNeedCrown extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_when_need_crowns';
  info: {
    description: 'Clinical indications section for when you need a dental crown';
    displayName: 'Clinical Indications';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<
      'dental-crowns.when-need-crown-item',
      true
    >;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalCrownsWhenNeedCrownItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_when_need_crown_items';
  info: {
    displayName: 'Indication Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalCrownsWhyChoose extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_why_chooses';
  info: {
    displayName: 'Why Choose';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-crowns.why-choose-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalCrownsWhyChooseItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_crowns_why_choose_items';
  info: {
    displayName: 'Why Choose Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsBenefitItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_benefit_items';
  info: {
    displayName: 'Benefit';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsBenefits extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_benefits';
  info: {
    displayName: 'Benefits';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-implants.benefit-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsBrandItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_brand_items';
  info: {
    displayName: 'Brand';
  };
  attributes: {
    country: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsBrands extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_brands_sections';
  info: {
    displayName: 'Brands';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-implants.brand-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsCta extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_link: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsDoctorItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_doctor_items';
  info: {
    displayName: 'Doctor';
  };
  attributes: {
    credentials: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    role: Schema.Attribute.String;
  };
}

export interface DentalImplantsDoctors extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_doctors_sections';
  info: {
    displayName: 'Doctors';
  };
  attributes: {
    badge: Schema.Attribute.String;
    doctors: Schema.Attribute.Component<'dental-implants.doctor-item', true>;
    h2: Schema.Attribute.String;
  };
}

export interface DentalImplantsFaq extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_faqs';
  info: {
    description: 'Frequently asked questions about dental implants';
    displayName: 'FAQ Section';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-implants.faq-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    a: Schema.Attribute.Text & Schema.Attribute.Required;
    q: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsHero extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_heroes';
  info: {
    description: 'Hero section for Dental Implants page';
    displayName: 'Hero';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    badge: Schema.Attribute.String;
    h1: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsImplantTypeItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_implant_type_items';
  info: {
    displayName: 'Implant Type';
  };
  attributes: {
    best_for: Schema.Attribute.String;
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsIndicationItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_indication_items';
  info: {
    displayName: 'Indication';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    suitable: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsIndications extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_indications';
  info: {
    displayName: 'Indications';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-implants.indication-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsPricing extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_pricings';
  info: {
    displayName: 'Pricing';
  };
  attributes: {
    badge: Schema.Attribute.String;
    disclaimer: Schema.Attribute.Text;
    h2: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'dental-implants.pricing-row', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsPricingRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_pricing_rows';
  info: {
    displayName: 'Pricing Row';
  };
  attributes: {
    allon4: Schema.Attribute.String;
    allon6: Schema.Attribute.String;
    brand: Schema.Attribute.String;
    highlight: Schema.Attribute.String;
    origin: Schema.Attribute.String;
    price: Schema.Attribute.String;
    price_16: Schema.Attribute.String;
    price_each: Schema.Attribute.String;
    price_from_2: Schema.Attribute.String;
    recommended: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    table_type: Schema.Attribute.Enumeration<['implant', 'crown']>;
    type: Schema.Attribute.String;
    warranty: Schema.Attribute.String;
  };
}

export interface DentalImplantsProcedure extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_procedures';
  info: {
    displayName: 'Procedure';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    steps: Schema.Attribute.Component<'dental-implants.procedure-step', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsProcedureStep extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_procedure_steps';
  info: {
    displayName: 'Procedure Step';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    duration: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    num: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsStructure extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_structures';
  info: {
    displayName: 'Structure';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    implant_image: Schema.Attribute.Media<'images'>;
    parts: Schema.Attribute.Component<'dental-implants.structure-part', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsStructurePart extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_structure_parts';
  info: {
    displayName: 'Structure Part';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalImplantsTestimonialItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_testimonial_items';
  info: {
    displayName: 'Testimonial';
  };
  attributes: {
    country: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    stars: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<5>;
    text: Schema.Attribute.Text;
  };
}

export interface DentalImplantsTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_testimonials';
  info: {
    displayName: 'Testimonials';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-implants.testimonial-item', true>;
  };
}

export interface DentalImplantsTypes extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_types';
  info: {
    displayName: 'Types';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<
      'dental-implants.implant-type-item',
      true
    >;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsWhatAreImplants extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_what_are_implants';
  info: {
    displayName: 'What Are Implants';
  };
  attributes: {
    badge: Schema.Attribute.String;
    body: Schema.Attribute.Text;
    h2: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface DentalImplantsWhyChooseUs extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_why_choose_us';
  info: {
    displayName: 'Why Choose Us';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    items: Schema.Attribute.Component<'dental-implants.why-us-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalImplantsWhyUsItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_implants_why_us_items';
  info: {
    displayName: 'Why Us Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersCandidateItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_candidate_items';
  info: {
    displayName: 'Candidate Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersCandidates extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_candidates';
  info: {
    displayName: 'Candidates';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    not_suitable: Schema.Attribute.Component<
      'dental-veneers.candidate-item',
      true
    >;
    suitable: Schema.Attribute.Component<'dental-veneers.candidate-item', true>;
  };
}

export interface DentalVeneersCare extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_cares';
  info: {
    displayName: 'Care';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-veneers.care-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalVeneersCareItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_care_items';
  info: {
    displayName: 'Care Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersComparison extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_comparisons';
  info: {
    displayName: 'Comparison';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'dental-veneers.comparison-row', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalVeneersComparisonRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_comparison_rows';
  info: {
    displayName: 'Veneer Comparison Row';
  };
  attributes: {
    crown: Schema.Attribute.Text;
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    veneer: Schema.Attribute.Text;
  };
}

export interface DentalVeneersCostFactorItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_cost_factor_items';
  info: {
    displayName: 'Cost Factor Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersCostFactors extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_cost_factors';
  info: {
    displayName: 'Cost Factors';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-veneers.cost-factor-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalVeneersCta extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_link: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersDoctorItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_doctor_items';
  info: {
    displayName: 'Doctor Item';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    role: Schema.Attribute.String;
    years: Schema.Attribute.String;
  };
}

export interface DentalVeneersFaq extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'dental-veneers.faq-item', true>;
  };
}

export interface DentalVeneersFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    a: Schema.Attribute.Text & Schema.Attribute.Required;
    q: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersHero extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    h1: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalVeneersPillarItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_pillar_items';
  info: {
    displayName: 'Pillar Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersPricing extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_pricings';
  info: {
    displayName: 'Pricing';
  };
  attributes: {
    badge: Schema.Attribute.String;
    context: Schema.Attribute.Text;
    disclaimer: Schema.Attribute.Text;
    h2: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'dental-veneers.pricing-row', true>;
  };
}

export interface DentalVeneersPricingRow extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_pricing_rows';
  info: {
    displayName: 'Pricing Row';
  };
  attributes: {
    origin: Schema.Attribute.String;
    package: Schema.Attribute.String;
    per_tooth: Schema.Attribute.String;
    recommended: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    type: Schema.Attribute.String & Schema.Attribute.Required;
    warranty: Schema.Attribute.String;
  };
}

export interface DentalVeneersProcess extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_processes';
  info: {
    displayName: 'Process';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    steps: Schema.Attribute.Component<'dental-veneers.process-step', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalVeneersProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_process_steps';
  info: {
    displayName: 'Process Step';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    num: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersProsConItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_pros_con_items';
  info: {
    displayName: 'Pros/Cons Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DentalVeneersProsCons extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_pros_cons';
  info: {
    displayName: 'Pros & Cons';
  };
  attributes: {
    badge: Schema.Attribute.String;
    cons: Schema.Attribute.Component<'dental-veneers.pros-con-item', true>;
    h2: Schema.Attribute.String;
    pros: Schema.Attribute.Component<'dental-veneers.pros-con-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface DentalVeneersTestimonialItem extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_testimonial_items';
  info: {
    displayName: 'Testimonial Item';
  };
  attributes: {
    after: Schema.Attribute.Media<'images'>;
    before: Schema.Attribute.Media<'images'>;
    country: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.Text;
    stars: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<5>;
    treatment: Schema.Attribute.String;
  };
}

export interface DentalVeneersTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_testimonials_sections';
  info: {
    displayName: 'Testimonials';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    patients: Schema.Attribute.Component<
      'dental-veneers.testimonial-item',
      true
    >;
  };
}

export interface DentalVeneersWhatAreVeneers extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_what_are_veneers';
  info: {
    displayName: 'What Are Veneers';
  };
  attributes: {
    badge: Schema.Attribute.String;
    body: Schema.Attribute.Text;
    callout: Schema.Attribute.Text;
    h2: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface DentalVeneersWhyVietnam extends Struct.ComponentSchema {
  collectionName: 'components_dental_veneers_why_vietnams';
  info: {
    displayName: 'Why Vietnam';
  };
  attributes: {
    badge: Schema.Attribute.String;
    doctors: Schema.Attribute.Component<'dental-veneers.doctor-item', true>;
    h2: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    pillars: Schema.Attribute.Component<'dental-veneers.pillar-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface FooterContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_footer_contact_infos';
  info: {
    description: 'Contact information for footer';
    displayName: 'Contact Info';
  };
  attributes: {
    address: Schema.Attribute.String;
    address_icon: Schema.Attribute.Media<'images'>;
    email: Schema.Attribute.Email;
    email_icon: Schema.Attribute.Media<'images'>;
    phone: Schema.Attribute.String;
    phone_icon: Schema.Attribute.Media<'images'>;
  };
}

export interface FooterLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_links';
  info: {
    description: 'Link for footer navigation';
    displayName: 'Footer Link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FooterSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_links';
  info: {
    description: 'Social media link for footer';
    displayName: 'Social Link';
  };
  attributes: {
    icon_class: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'fab fa-link'>;
    platform: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GeneralDentistryCta extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_link: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GeneralDentistryFaq extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    questions: Schema.Attribute.Component<'general-dentistry.faq-item', true>;
  };
}

export interface GeneralDentistryFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    a: Schema.Attribute.Text & Schema.Attribute.Required;
    q: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GeneralDentistryHero extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    h1: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface GeneralDentistryImportance extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_importances';
  info: {
    displayName: 'Importance';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    items: Schema.Attribute.Component<
      'general-dentistry.importance-item',
      true
    >;
    subtitle: Schema.Attribute.Text;
  };
}

export interface GeneralDentistryImportanceItem extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_importance_items';
  info: {
    displayName: 'Importance Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GeneralDentistryPricing extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_pricings';
  info: {
    displayName: 'Pricing';
  };
  attributes: {
    badge: Schema.Attribute.String;
    disclaimer: Schema.Attribute.Text;
    h2: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'general-dentistry.pricing-row', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface GeneralDentistryPricingRow extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_pricing_rows';
  info: {
    displayName: 'Pricing Row';
  };
  attributes: {
    note: Schema.Attribute.String;
    price: Schema.Attribute.String;
    service: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GeneralDentistryProcess extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_processes';
  info: {
    displayName: 'Process';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    steps: Schema.Attribute.Component<'general-dentistry.process-step', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface GeneralDentistryProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_process_steps';
  info: {
    displayName: 'Process Step';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    num: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GeneralDentistryServiceItem extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_service_items';
  info: {
    displayName: 'Service Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    frequency: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface GeneralDentistryServices extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_services_sections';
  info: {
    displayName: 'Services';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'general-dentistry.service-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface GeneralDentistryWhyUs extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_why_us';
  info: {
    displayName: 'Why Us';
  };
  attributes: {
    badge: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    items: Schema.Attribute.Component<'general-dentistry.why-us-item', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface GeneralDentistryWhyUsItem extends Struct.ComponentSchema {
  collectionName: 'components_general_dentistry_why_us_items';
  info: {
    displayName: 'Why Us Item';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageAbout extends Struct.ComponentSchema {
  collectionName: 'components_homepage_abouts';
  info: {
    description: 'About section with title, content, and image';
    displayName: 'About';
  };
  attributes: {
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageBlogCollectionSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_blog_collection_sections';
  info: {
    description: 'Blog collection grid section';
    displayName: 'BlogCollectionSection';
  };
  attributes: {
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    posts: Schema.Attribute.Relation<'oneToMany', 'api::blog.blog'>;
    showFeatured: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageCertificateItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_certificate_items';
  info: {
    description: 'Individual certificate for carousel';
    displayName: 'Certificate Item';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    organization: Schema.Attribute.String;
  };
}

export interface HomepageCertification extends Struct.ComponentSchema {
  collectionName: 'components_homepage_certifications';
  info: {
    description: 'Certification section with 3D carousel';
    displayName: 'Certification Section';
  };
  attributes: {
    certificates: Schema.Attribute.Component<
      'homepage.certification-item',
      true
    >;
    subtitle: Schema.Attribute.Text;
    titleLines: Schema.Attribute.Component<'homepage.title-line', true>;
  };
}

export interface HomepageCertificationItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_certification_items';
  info: {
    description: 'Certification or award badge';
    displayName: 'Certification Item';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    organization: Schema.Attribute.String;
  };
}

export interface HomepageCombinedTestimonialResult
  extends Struct.ComponentSchema {
  collectionName: 'components_homepage_combined_testimonial_results';
  info: {
    description: 'Unified section displaying customer stories alongside their before/after treatment results';
    displayName: 'Combined Testimonial Result Section';
  };
  attributes: {
    items: Schema.Attribute.Component<
      'homepage.combined-testimonial-result-item',
      true
    >;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageCombinedTestimonialResultItem
  extends Struct.ComponentSchema {
  collectionName: 'components_homepage_combined_testimonial_result_items';
  info: {
    description: 'A single item containing both a customer testimonial and their before/after images';
    displayName: 'Combined Testimonial Result Item';
  };
  attributes: {
    afterImage: Schema.Attribute.Media<'images'>;
    avatar: Schema.Attribute.Media<'images'>;
    beforeImage: Schema.Attribute.Media<'images'>;
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    country: Schema.Attribute.String;
    customerName: Schema.Attribute.String & Schema.Attribute.Required;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
  };
}

export interface HomepageCta extends Struct.ComponentSchema {
  collectionName: 'components_homepage_ctas';
  info: {
    description: 'Simple call-to-action section with headline and button';
    displayName: 'CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'\u0110\u0103ng k\u00FD ngay'>;
    button_link: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'/contact'>;
    heading: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Ni\u1EC1ng r\u0103ng b\u1EB1ng khay trong su\u1ED1t c\u00F3 ph\u00F9 h\u1EE3p v\u1EDBi t\u00ECnh tr\u1EA1ng r\u0103ng c\u1EE7a b\u1EA1n?'>;
    highlight_text: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'\u0111\u00E1nh gi\u00E1'>;
    human_image: Schema.Attribute.Media<'images'>;
  };
}

export interface HomepageDoctor extends Struct.ComponentSchema {
  collectionName: 'components_homepage_doctors';
  info: {
    description: 'Doctor team showcase';
    displayName: 'Doctor Section';
  };
  attributes: {
    doctors: Schema.Attribute.Component<'homepage.doctor-profile', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageDoctorBadge extends Struct.ComponentSchema {
  collectionName: 'components_homepage_doctor_badges';
  info: {
    description: 'Credential badge for a doctor profile';
    displayName: 'Doctor Badge';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageDoctorProfile extends Struct.ComponentSchema {
  collectionName: 'components_homepage_doctor_profiles';
  info: {
    description: 'Individual doctor profile';
    displayName: 'Doctor Profile';
  };
  attributes: {
    badges: Schema.Attribute.Component<'homepage.doctor-badge', true>;
    bio: Schema.Attribute.Text;
    experience_years: Schema.Attribute.Integer;
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    specialization: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'homepage.doctor-stat', true>;
  };
}

export interface HomepageDoctorStat extends Struct.ComponentSchema {
  collectionName: 'components_homepage_doctor_stats';
  info: {
    description: 'Individual stat item for a doctor profile (e.g. 15+ years)';
    displayName: 'Doctor Stat';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageFaq extends Struct.ComponentSchema {
  collectionName: 'components_homepage_faqs';
  info: {
    description: 'Frequently asked questions';
    displayName: 'FAQ Section';
  };
  attributes: {
    questions: Schema.Attribute.Component<'homepage.faq-item', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageFaqContactItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_faq_contact_items';
  info: {
    description: 'Contact method item for FAQ support card (icon as text, label, sub-label)';
    displayName: 'FAQ Contact Item';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    sub_label: Schema.Attribute.String;
  };
}

export interface HomepageFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_faq_items';
  info: {
    description: 'Individual FAQ question and answer';
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_feature_items';
  info: {
    description: 'Individual feature in pricing plan';
    displayName: 'Feature Item';
  };
  attributes: {
    included: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageHero extends Struct.ComponentSchema {
  collectionName: 'components_homepage_heroes';
  info: {
    description: 'Hero section with heading, subheading, CTA, and image';
    displayName: 'Hero';
  };
  attributes: {
    cta_label: Schema.Attribute.String;
    cta_link: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    subheading: Schema.Attribute.Text;
    user_avatars: Schema.Attribute.Media<'images', true>;
  };
}

export interface HomepagePaperItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_paper_items';
  info: {
    description: 'Individual scientific paper for carousel';
    displayName: 'Paper Item';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    link: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepagePapersSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_papers_sections';
  info: {
    description: 'Papers section with 3D carousel';
    displayName: 'Papers Section';
  };
  attributes: {
    papers: Schema.Attribute.Component<'homepage.paper-item', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Research & Papers'>;
  };
}

export interface HomepageProcess extends Struct.ComponentSchema {
  collectionName: 'components_homepage_processes';
  info: {
    description: 'Step-by-step process';
    displayName: 'Process Section';
  };
  attributes: {
    steps: Schema.Attribute.Component<'homepage.process-step', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_homepage_process_steps';
  info: {
    description: 'Individual step in process';
    displayName: 'Process Step';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageServiceItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_service_items';
  info: {
    description: 'Individual service with title, description, and icon/image';
    displayName: 'Service Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageServices extends Struct.ComponentSchema {
  collectionName: 'components_homepage_services';
  info: {
    description: 'Services section with title and repeatable service items';
    displayName: 'Services';
  };
  attributes: {
    description: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'homepage.service-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageStatItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_stat_items';
  info: {
    description: 'Individual statistic with number and label';
    displayName: 'Stat Item';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    suffix: Schema.Attribute.String;
  };
}

export interface HomepageTitleLine extends Struct.ComponentSchema {
  collectionName: 'components_homepage_title_lines';
  info: {
    description: 'Individual line of text for multi-line titles';
    displayName: 'Title Line';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageTrust extends Struct.ComponentSchema {
  collectionName: 'components_homepage_trusts';
  info: {
    description: 'Trust indicators with stats and certifications';
    displayName: 'Trust Section';
  };
  attributes: {
    certifications: Schema.Attribute.Component<
      'homepage.certification-item',
      true
    >;
    stats: Schema.Attribute.Component<'homepage.stat-item', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageVideoHero extends Struct.ComponentSchema {
  collectionName: 'components_homepage_video_heroes';
  info: {
    description: 'Premium video hero section with background video - 2026 design';
    displayName: 'Video Hero Section';
  };
  attributes: {
    ctaText: Schema.Attribute.String & Schema.Attribute.Required;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    mobileBackgroundImage: Schema.Attribute.Media<'images'>;
    posterImage: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text & Schema.Attribute.Required;
    titleLines: Schema.Attribute.Component<'homepage.title-line', true>;
    videoMedia: Schema.Attribute.Media<'videos'>;
  };
}

export interface MenuLink extends Struct.ComponentSchema {
  collectionName: 'components_menu_links';
  info: {
    displayName: 'Link';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.String;
  };
}

export interface MenuNavChild extends Struct.ComponentSchema {
  collectionName: 'components_menu_nav_children';
  info: {
    description: 'Child navigation item for dropdown menus';
    displayName: 'NavChild';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MenuNavItem extends Struct.ComponentSchema {
  collectionName: 'components_menu_nav_items';
  info: {
    description: 'Navigation item with support for nested children (dropdown)';
    displayName: 'NavItem';
  };
  attributes: {
    children: Schema.Attribute.Component<'menu.nav-child', true>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServicesOverviewCta extends Struct.ComponentSchema {
  collectionName: 'components_services_overview_ctas';
  info: {
    description: 'Call-to-action section for services page';
    displayName: 'Services CTA';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_label: Schema.Attribute.String & Schema.Attribute.Required;
    button_link: Schema.Attribute.String & Schema.Attribute.Required;
    heading: Schema.Attribute.Text & Schema.Attribute.Required;
    highlight_text: Schema.Attribute.String;
    human_image: Schema.Attribute.Media<'images'>;
  };
}

export interface ServicesOverviewFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_services_overview_feature_items';
  info: {
    description: 'Individual feature';
    displayName: 'Feature Item';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ServicesOverviewFeatures extends Struct.ComponentSchema {
  collectionName: 'components_services_overview_features';
  info: {
    description: 'Container for features';
    displayName: 'Features';
  };
  attributes: {
    features: Schema.Attribute.Component<
      'services-overview.feature-item',
      true
    >;
  };
}

export interface ServicesOverviewHero extends Struct.ComponentSchema {
  collectionName: 'components_services_overview_hero';
  info: {
    description: 'Services overview hero section';
    displayName: 'Hero';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    trust: Schema.Attribute.Component<'services-overview.trust-item', true>;
  };
}

export interface ServicesOverviewTrustItem extends Struct.ComponentSchema {
  collectionName: 'components_services_overview_trust_items';
  info: {
    description: 'Trust metrics displayed in the hero section';
    displayName: 'Trust Item';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    sub: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.commitment': AboutCommitment;
      'about.commitment-item': AboutCommitmentItem;
      'about.core-values': AboutCoreValues;
      'about.cta': AboutCta;
      'about.excellence': AboutExcellence;
      'about.excellence-stat': AboutExcellenceStat;
      'about.feature-item': AboutFeatureItem;
      'about.hero': AboutHero;
      'about.philosophy': AboutPhilosophy;
      'about.philosophy-tab': AboutPhilosophyTab;
      'about.why-choose-us': AboutWhyChooseUs;
      'chat.common-question': ChatCommonQuestion;
      'contact.address-tile': ContactAddressTile;
      'contact.contact-form': ContactContactForm;
      'contact.contact-info': ContactContactInfo;
      'contact.cta-stat': ContactCtaStat;
      'contact.elite-stack': ContactEliteStack;
      'contact.elite-stack-card': ContactEliteStackCard;
      'contact.faq': ContactFaq;
      'contact.faq-item': ContactFaqItem;
      'contact.hero': ContactHero;
      'contact.hero-feature': ContactHeroFeature;
      'contact.hotline-tile': ContactHotlineTile;
      'contact.hours-tile': ContactHoursTile;
      'contact.map-section': ContactMapSection;
      'contact.quick-action-banner': ContactQuickActionBanner;
      'contact.website-tile': ContactWebsiteTile;
      'customer.before-after-gallery': CustomerBeforeAfterGallery;
      'customer.benefit-item': CustomerBenefitItem;
      'customer.benefits': CustomerBenefits;
      'customer.checklist-item': CustomerChecklistItem;
      'customer.combined-testimonial-result': CustomerCombinedTestimonialResult;
      'customer.combined-testimonial-result-item': CustomerCombinedTestimonialResultItem;
      'customer.contact-info-item': CustomerContactInfoItem;
      'customer.cta': CustomerCta;
      'customer.faq': CustomerFaq;
      'customer.faq-item': CustomerFaqItem;
      'customer.feature-item': CustomerFeatureItem;
      'customer.gallery-item': CustomerGalleryItem;
      'customer.hero': CustomerHero;
      'customer.review-checklist-item': CustomerReviewChecklistItem;
      'customer.reviews': CustomerReviews;
      'customer.stat-item': CustomerStatItem;
      'customer.statistics': CustomerStatistics;
      'customer.story-item': CustomerStoryItem;
      'customer.success-stories': CustomerSuccessStories;
      'customer.why-choose-us': CustomerWhyChooseUs;
      'dental-bleaching.before-after-case': DentalBleachingBeforeAfterCase;
      'dental-bleaching.clinic': DentalBleachingClinic;
      'dental-bleaching.clinical-desc-item': DentalBleachingClinicalDescItem;
      'dental-bleaching.comparison': DentalBleachingComparison;
      'dental-bleaching.comparison-row': DentalBleachingComparisonRow;
      'dental-bleaching.credential-item': DentalBleachingCredentialItem;
      'dental-bleaching.cta': DentalBleachingCta;
      'dental-bleaching.discoloration-types': DentalBleachingDiscolorationTypes;
      'dental-bleaching.faq': DentalBleachingFaq;
      'dental-bleaching.faq-item': DentalBleachingFaqItem;
      'dental-bleaching.hero': DentalBleachingHero;
      'dental-bleaching.highlight-item': DentalBleachingHighlightItem;
      'dental-bleaching.pre-treatment': DentalBleachingPreTreatment;
      'dental-bleaching.process-step': DentalBleachingProcessStep;
      'dental-bleaching.read-more-item': DentalBleachingReadMoreItem;
      'dental-bleaching.results': DentalBleachingResults;
      'dental-bleaching.results-point': DentalBleachingResultsPoint;
      'dental-bleaching.results-timeline-item': DentalBleachingResultsTimelineItem;
      'dental-bleaching.review-item': DentalBleachingReviewItem;
      'dental-bleaching.safety': DentalBleachingSafety;
      'dental-bleaching.safety-item': DentalBleachingSafetyItem;
      'dental-bleaching.treatment-comparison-row': DentalBleachingTreatmentComparisonRow;
      'dental-bleaching.treatment-option': DentalBleachingTreatmentOption;
      'dental-bleaching.treatment-options': DentalBleachingTreatmentOptions;
      'dental-bleaching.what-is-bleaching': DentalBleachingWhatIsBleaching;
      'dental-braces.brace-type-item': DentalBracesBraceTypeItem;
      'dental-braces.braces-types': DentalBracesBracesTypes;
      'dental-braces.care': DentalBracesCare;
      'dental-braces.care-tip-item': DentalBracesCareTipItem;
      'dental-braces.comparison-row': DentalBracesComparisonRow;
      'dental-braces.condition-item': DentalBracesConditionItem;
      'dental-braces.conditions': DentalBracesConditions;
      'dental-braces.cta': DentalBracesCta;
      'dental-braces.duration': DentalBracesDuration;
      'dental-braces.duration-row': DentalBracesDurationRow;
      'dental-braces.faq': DentalBracesFaq;
      'dental-braces.faq-item': DentalBracesFaqItem;
      'dental-braces.hero': DentalBracesHero;
      'dental-braces.process': DentalBracesProcess;
      'dental-braces.process-step': DentalBracesProcessStep;
      'dental-braces.what-are-braces': DentalBracesWhatAreBraces;
      'dental-braces.why-us': DentalBracesWhyUs;
      'dental-braces.why-us-item': DentalBracesWhyUsItem;
      'dental-crowns.care': DentalCrownsCare;
      'dental-crowns.care-tip-item': DentalCrownsCareTipItem;
      'dental-crowns.comparison-row': DentalCrownsComparisonRow;
      'dental-crowns.crown-type-item': DentalCrownsCrownTypeItem;
      'dental-crowns.crown-types': DentalCrownsCrownTypes;
      'dental-crowns.cta': DentalCrownsCta;
      'dental-crowns.decision-guide': DentalCrownsDecisionGuide;
      'dental-crowns.decision-row': DentalCrownsDecisionRow;
      'dental-crowns.faq': DentalCrownsFaq;
      'dental-crowns.faq-item': DentalCrownsFaqItem;
      'dental-crowns.hero': DentalCrownsHero;
      'dental-crowns.journey': DentalCrownsJourney;
      'dental-crowns.journey-step': DentalCrownsJourneyStep;
      'dental-crowns.lifespan': DentalCrownsLifespan;
      'dental-crowns.lifespan-factor': DentalCrownsLifespanFactor;
      'dental-crowns.payment-method': DentalCrownsPaymentMethod;
      'dental-crowns.pricing': DentalCrownsPricing;
      'dental-crowns.pricing-row': DentalCrownsPricingRow;
      'dental-crowns.when-need-crown': DentalCrownsWhenNeedCrown;
      'dental-crowns.when-need-crown-item': DentalCrownsWhenNeedCrownItem;
      'dental-crowns.why-choose': DentalCrownsWhyChoose;
      'dental-crowns.why-choose-item': DentalCrownsWhyChooseItem;
      'dental-implants.benefit-item': DentalImplantsBenefitItem;
      'dental-implants.benefits': DentalImplantsBenefits;
      'dental-implants.brand-item': DentalImplantsBrandItem;
      'dental-implants.brands': DentalImplantsBrands;
      'dental-implants.cta': DentalImplantsCta;
      'dental-implants.doctor-item': DentalImplantsDoctorItem;
      'dental-implants.doctors': DentalImplantsDoctors;
      'dental-implants.faq': DentalImplantsFaq;
      'dental-implants.faq-item': DentalImplantsFaqItem;
      'dental-implants.hero': DentalImplantsHero;
      'dental-implants.implant-type-item': DentalImplantsImplantTypeItem;
      'dental-implants.indication-item': DentalImplantsIndicationItem;
      'dental-implants.indications': DentalImplantsIndications;
      'dental-implants.pricing': DentalImplantsPricing;
      'dental-implants.pricing-row': DentalImplantsPricingRow;
      'dental-implants.procedure': DentalImplantsProcedure;
      'dental-implants.procedure-step': DentalImplantsProcedureStep;
      'dental-implants.structure': DentalImplantsStructure;
      'dental-implants.structure-part': DentalImplantsStructurePart;
      'dental-implants.testimonial-item': DentalImplantsTestimonialItem;
      'dental-implants.testimonials': DentalImplantsTestimonials;
      'dental-implants.types': DentalImplantsTypes;
      'dental-implants.what-are-implants': DentalImplantsWhatAreImplants;
      'dental-implants.why-choose-us': DentalImplantsWhyChooseUs;
      'dental-implants.why-us-item': DentalImplantsWhyUsItem;
      'dental-veneers.candidate-item': DentalVeneersCandidateItem;
      'dental-veneers.candidates': DentalVeneersCandidates;
      'dental-veneers.care': DentalVeneersCare;
      'dental-veneers.care-item': DentalVeneersCareItem;
      'dental-veneers.comparison': DentalVeneersComparison;
      'dental-veneers.comparison-row': DentalVeneersComparisonRow;
      'dental-veneers.cost-factor-item': DentalVeneersCostFactorItem;
      'dental-veneers.cost-factors': DentalVeneersCostFactors;
      'dental-veneers.cta': DentalVeneersCta;
      'dental-veneers.doctor-item': DentalVeneersDoctorItem;
      'dental-veneers.faq': DentalVeneersFaq;
      'dental-veneers.faq-item': DentalVeneersFaqItem;
      'dental-veneers.hero': DentalVeneersHero;
      'dental-veneers.pillar-item': DentalVeneersPillarItem;
      'dental-veneers.pricing': DentalVeneersPricing;
      'dental-veneers.pricing-row': DentalVeneersPricingRow;
      'dental-veneers.process': DentalVeneersProcess;
      'dental-veneers.process-step': DentalVeneersProcessStep;
      'dental-veneers.pros-con-item': DentalVeneersProsConItem;
      'dental-veneers.pros-cons': DentalVeneersProsCons;
      'dental-veneers.testimonial-item': DentalVeneersTestimonialItem;
      'dental-veneers.testimonials': DentalVeneersTestimonials;
      'dental-veneers.what-are-veneers': DentalVeneersWhatAreVeneers;
      'dental-veneers.why-vietnam': DentalVeneersWhyVietnam;
      'footer.contact-info': FooterContactInfo;
      'footer.link': FooterLink;
      'footer.social-link': FooterSocialLink;
      'general-dentistry.cta': GeneralDentistryCta;
      'general-dentistry.faq': GeneralDentistryFaq;
      'general-dentistry.faq-item': GeneralDentistryFaqItem;
      'general-dentistry.hero': GeneralDentistryHero;
      'general-dentistry.importance': GeneralDentistryImportance;
      'general-dentistry.importance-item': GeneralDentistryImportanceItem;
      'general-dentistry.pricing': GeneralDentistryPricing;
      'general-dentistry.pricing-row': GeneralDentistryPricingRow;
      'general-dentistry.process': GeneralDentistryProcess;
      'general-dentistry.process-step': GeneralDentistryProcessStep;
      'general-dentistry.service-item': GeneralDentistryServiceItem;
      'general-dentistry.services': GeneralDentistryServices;
      'general-dentistry.why-us': GeneralDentistryWhyUs;
      'general-dentistry.why-us-item': GeneralDentistryWhyUsItem;
      'homepage.about': HomepageAbout;
      'homepage.blog-collection-section': HomepageBlogCollectionSection;
      'homepage.certificate-item': HomepageCertificateItem;
      'homepage.certification': HomepageCertification;
      'homepage.certification-item': HomepageCertificationItem;
      'homepage.combined-testimonial-result': HomepageCombinedTestimonialResult;
      'homepage.combined-testimonial-result-item': HomepageCombinedTestimonialResultItem;
      'homepage.cta': HomepageCta;
      'homepage.doctor': HomepageDoctor;
      'homepage.doctor-badge': HomepageDoctorBadge;
      'homepage.doctor-profile': HomepageDoctorProfile;
      'homepage.doctor-stat': HomepageDoctorStat;
      'homepage.faq': HomepageFaq;
      'homepage.faq-contact-item': HomepageFaqContactItem;
      'homepage.faq-item': HomepageFaqItem;
      'homepage.feature-item': HomepageFeatureItem;
      'homepage.hero': HomepageHero;
      'homepage.paper-item': HomepagePaperItem;
      'homepage.papers-section': HomepagePapersSection;
      'homepage.process': HomepageProcess;
      'homepage.process-step': HomepageProcessStep;
      'homepage.service-item': HomepageServiceItem;
      'homepage.services': HomepageServices;
      'homepage.stat-item': HomepageStatItem;
      'homepage.title-line': HomepageTitleLine;
      'homepage.trust': HomepageTrust;
      'homepage.video-hero': HomepageVideoHero;
      'menu.link': MenuLink;
      'menu.nav-child': MenuNavChild;
      'menu.nav-item': MenuNavItem;
      'services-overview.cta': ServicesOverviewCta;
      'services-overview.feature-item': ServicesOverviewFeatureItem;
      'services-overview.features': ServicesOverviewFeatures;
      'services-overview.hero': ServicesOverviewHero;
      'services-overview.trust-item': ServicesOverviewTrustItem;
    }
  }
}
