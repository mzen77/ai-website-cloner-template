import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public", "images");

const assets = [
  // About page assets
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69575dd57cb9123c2cf531c8_text-icon-1.svg", name: "text-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69575dd5b13a737bbfcafad2_text-icon-3.svg", name: "text-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69575dd568fa7d3e263e1e90_text-icon-2.svg", name: "text-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69575dd5c329e420ce048103_text-icon-4.svg", name: "text-icon-4.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324acaa6687a942366c2_about-large-image.webp", name: "about-large-image.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a0a4fe4e0242fe61e_about-card-image-1.webp", name: "about-card-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a0b26d67afd7ddc1d_about-card-image-2.webp", name: "about-card-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a49171afc86a7bcd8_about-card-image-3.webp", name: "about-card-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69576db14c8aef3cde5cb3a3_Slider%20Arrow%202.svg", name: "slider-arrow-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69576db14c8aef3cde5cb3a4_Slider%20Image%20hover%202.svg", name: "slider-arrow-hover-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69576db14c8aef3cde5cb3a5_Slider%20Image%20hover.svg", name: "slider-arrow-hover.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503250a4ab46eba0d8a1ae_milestones-image.webp", name: "milestones-image.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503264fec367e2721315d3_milestones-icon-1.svg", name: "milestones-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950326544b74b830ea73124_milestones-icon-2.svg", name: "milestones-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032650a4fe4e0242fe7cf_milestones-icon-3.svg", name: "milestones-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503265e2af5e9ebd0dde09_milestones-icon-4.svg", name: "milestones-icon-4.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032651d724ac3794db62d_milestones-icon-5.svg", name: "milestones-icon-5.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a6c86bff2e906d21d_author-image-2.webp", name: "author-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a6f83b4ca14fdbb75_author-image-6.webp", name: "author-image-6.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a632bc78bcb5fbd28_author-image-4.webp", name: "author-image-4.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a610c370b296cb2ff_author-image-5.webp", name: "author-image-5.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032643da17800baa61640_customers-icon-1.svg", name: "customers-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032641c716fd126702da5_customers-icon-2.svg", name: "customers-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950326401ce2244c1ccf84e_customers-icon-3.svg", name: "customers-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503264ea7482c23ab12419_customers-icon-4.svg", name: "customers-icon-4.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950326487fa3866ee99d8ef_customers-icon-5.svg", name: "customers-icon-5.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503264d6b94872f93d1fe1_customers-icon-6.svg", name: "customers-icon-6.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503255b80b137790fbff73_team-image.webp", name: "team-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032556cdd54566bef50c5_team-image-2.webp", name: "team-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503255fc696014021f04e2_team-image-3.webp", name: "team-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950325666aa1705731b702b_team-image-4.webp", name: "team-image-4.webp" },

  // Services page assets
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950411d823de81c486e4a95_button-image.svg", name: "button-image.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032543da9be7cee8daee1_services-hero-image-1.webp", name: "services-hero-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032541c24c0c5c134eef9_services-hero-image-2.webp", name: "services-hero-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503254314b11e3dd7c8ca4_success-image-1.webp", name: "success-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503254c69bf3f95aae2e22_success-image-2.webp", name: "success-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503269ab726ade91e23193_success-icon-2.svg", name: "success-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503269e8e6301f08cd0104_success-icon-1.svg", name: "success-icon-1.svg" },
  // Service page CMS icons
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843b3f0a62a4cad7dab733_service-icon-1.svg", name: "services-page-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843b46cdea7a988330dcd0_service-icon-hover-1.svg", name: "services-page-icon-hover-1.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843cd664c5e0de248fefd3_service-arrow.svg", name: "services-page-arrow.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843b9ac46825de35726f31_service-icon-2.svg", name: "services-page-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843b9e9f7156a8c88c33f8_service-icon-hover-2.svg", name: "services-page-icon-hover-2.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843bb2bd4639a7309180d8_service-icon-3.svg", name: "services-page-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843bb5c3286aa90329eca7_service-icon-hover-3.svg", name: "services-page-icon-hover-3.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843bcc6277b7b09eacd473_service-icon-4.svg", name: "services-page-icon-4.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843bd09aca8790b98b6c05_service-icon-hover-4.svg", name: "services-page-icon-hover-4.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6984401e2894ab706f09d73d_service-icon-4.svg", name: "services-page-icon-5.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69844023862d99b0456d4b0b_service-icon-hover-5.svg", name: "services-page-icon-hover-5.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/698440821b6f527304ff7037_service-icon-6.svg", name: "services-page-icon-6.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6984403ff76726ed8e622940_service-icon-6.svg", name: "services-page-icon-hover-6.svg" },

  // Contact page assets
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032694f503be5a7b6953d_socal-icon-5.svg", name: "social-icon-5.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032699157da12e09fe911_socal-icon-6.svg", name: "social-icon-6.svg" },

  // Blog post assets
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6953eeec7de4841a1d9147f0_author-image-7.webp", name: "author-image-7.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6953ce28a4bb7ff57a9a7095_blog-details-image-1.webp", name: "blog-details-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6953cc3a0f7de6e41d9cd1fb_blog-common-image.webp", name: "blog-common-image.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032683919421d0f4df26d_socal-icon-1.svg", name: "social-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032697cd787f4f7062361_socal-icon-hover-1.svg", name: "social-icon-hover-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032681f07ca7587e30a48_socal-icon-2.svg", name: "social-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950326936021d02a4ab8298_socal-icon-hover-2.svg", name: "social-icon-hover-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032685c863681b76a09da_socal-icon-3.svg", name: "social-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503269dbf2df3f91698582_socal-icon-hover-3.svg", name: "social-icon-hover-3.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503268dbf2df3f9169855d_socal-icon-4.svg", name: "social-icon-4.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503269e2020de7ebbebb79_socal-icon-hover-4.svg", name: "social-icon-hover-4.svg" },

  // Service post assets
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69540d29f0c2c19a3726784a_services-details-image.webp", name: "services-details-image.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69540c3eb62cf2c1e430e025_services-common-image.webp", name: "services-common-image.webp" },
];

async function download(url, filepath) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(filepath, buffer);
    console.log(`✓ ${filepath.split("/").pop()}`);
  } catch (e) {
    console.error(`✗ ${filepath.split("/").pop()}: ${e.message}`);
  }
}

async function main() {
  if (!existsSync(publicDir)) await mkdir(publicDir, { recursive: true });

  // Download in batches of 6
  for (let i = 0; i < assets.length; i += 6) {
    const batch = assets.slice(i, i + 6);
    await Promise.all(
      batch.map((a) => download(a.url, join(publicDir, a.name)))
    );
  }
  console.log(`\nDone! Downloaded ${assets.length} assets.`);
}

main();
