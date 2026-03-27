import https from "https";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const assets = [
  // Hero background
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324e4707d4d901e3e0a7_hero-bg.webp", dest: "images/hero-bg.webp" },
  // Nav logo
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503265edfae48bfb5aa128_Nav%20logo.svg", dest: "images/nav-logo.svg" },
  // Footer icon
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503264101e4960798ff814_footer-icon.svg", dest: "images/footer-icon.svg" },
  // Footer logo large
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6985f17f958d43bcd1e8318c_Footer%20Logo%20Large.svg", dest: "images/footer-logo-large.svg" },
  // Button arrow
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69504063d80f62b9204fe66f_button-arrow.svg", dest: "images/button-arrow.svg" },
  // Chevron down nav
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695003d3806ca8dd0b8711db_chevron-down-nav.svg", dest: "images/chevron-down-nav.svg" },
  // Star icon
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503269dfe460db8050e081_star-icon.svg", dest: "images/star-icon.svg" },
  // Author image
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324ae121bba83b36f730_author-image.webp", dest: "images/author-image.webp" },
  // About card image
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a27aa97ef7775c475_about-card-image.webp", dest: "images/about-card-image.webp" },
  // Plus icon
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032659beba64ab0e00fbc_plus-icon.svg", dest: "images/plus-icon.svg" },
  // About card arrow
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032644707d4d901e3e2ef_about-card-arrow.svg", dest: "images/about-card-arrow.svg" },
  // Values images
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032561f07ca7587e30957_values-image-1.webp", dest: "images/values-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503256c106b34fd4a4729e_values-image-2.webp", dest: "images/values-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950325675e4aa045932bf0e_values-image-3.webp", dest: "images/values-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032561246eaa70248ab54_values-image-4.webp", dest: "images/values-image-4.webp" },
  // Value arrow
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950326977a96780904ccdb2_value-arrow.svg", dest: "images/value-arrow.svg" },
  // Service icons
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843b3f0a62a4cad7dab733_service-icon-1.svg", dest: "images/service-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6985edbcc25ccf670a1d9b99_service-hover-1.svg", dest: "images/service-hover-1.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843b9ac46825de35726f31_service-icon-2.svg", dest: "images/service-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6985eded759219253b72b9d0_service-hover-3.svg", dest: "images/service-hover-3.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843bb2bd4639a7309180d8_service-icon-3.svg", dest: "images/service-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6985ef681f41d93677e5c262_service-hover-2.svg", dest: "images/service-hover-2.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843bcc6277b7b09eacd473_service-icon-4.svg", dest: "images/service-icon-4.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6985ee2096f17c264d1128e8_service-hover-4.svg", dest: "images/service-hover-4.svg" },
  // Service arrow
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843cd664c5e0de248fefd3_service-arrow.svg", dest: "images/service-arrow.svg" },
  // Project images
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/695153d5277733cc29f77f56_project-image-1.webp", dest: "images/project-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/695153a58bb7a4fa5fc60ac7_portfolio-image-2.webp", dest: "images/portfolio-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6951537c87fa3866eeb07c71_project-image-3.webp", dest: "images/project-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6951532f8ad7f3fc371903e1_portfolio-image-4.webp", dest: "images/portfolio-image-4.webp" },
  // Plan feature checks
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6983886cbbfcf6f7f46cd208_Plan%20Feature%20Check.svg", dest: "images/plan-feature-check.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/698387b3ffd98100c384ddf7_White%20Plan%20Feature%20Check.svg", dest: "images/plan-feature-check-white.svg" },
  // Testimonial images
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503256c050ca8a2319eb24_testimonials-image.webp", dest: "images/testimonials-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032569e7c4fc62f195404_testimonials-image-2.webp", dest: "images/testimonials-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032564707d4d901e3e13e_testimonials-image-3.webp", dest: "images/testimonials-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032566a465ec82c8f0331_testimonials-image-4.webp", dest: "images/testimonials-image-4.webp" },
  // Testimonial icons
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69569247ca32af66b90e32b2_testimonials-icon-1.svg", dest: "images/testimonials-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695692476a2531a1b840f3b3_testimonials-icon-2.svg", dest: "images/testimonials-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69569247cabb30f841716aaa_testimonials-icon.svg", dest: "images/testimonials-icon.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69568e8052cf5684a5f09fd0_arrow.svg", dest: "images/arrow.svg" },
  // Blog images
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6984343f3fe8543f018e4397_blog-home-image-1.webp", dest: "images/blog-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843450ae3924907919206f_blog-home-image-2.webp", dest: "images/blog-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6984345a5a6c66c236f31da3_blog-home-image-3.webp", dest: "images/blog-image-3.webp" },
  // CTA background
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324e6cdd54566bef5047_cta-bg.webp", dest: "images/cta-bg.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324eccff7a53ec00ce73_cta-bg-2.webp", dest: "images/cta-bg-2.webp" },
  // Footer background
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324e0b26d67afd7ddc56_footer-bg.webp", dest: "images/footer-bg.webp" },
  // Price background
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695949fbe8b520588f42021a_Price%20Bg.jpg", dest: "images/price-bg.jpg" },
  // Status icons
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695934234882cd139646839c_Status%20Icon-1.svg", dest: "images/status-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6959342336d683b198382cd4_Status%20Icon.svg", dest: "images/status-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695934238f491d7959eedb98_Status%20Icon-3.svg", dest: "images/status-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69593423d9909bf471c2582c_Status%20Icon-4.svg", dest: "images/status-icon-4.svg" },
  // Buy icon
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695ce8bfb5fc734776858d7e_Buy.svg", dest: "images/buy-icon.svg" },
  // Favicon
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69879543d171609a4d528508_Fav.svg", dest: "seo/favicon.svg" },
  // Apple touch icon
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69879548d765a441d700d0a3_Web%20clip.svg", dest: "seo/apple-touch-icon.svg" },
  // OG image
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6987968f15246b812539677f_Social%20Share.webp", dest: "seo/og-image.webp" },
  // Hamburger menu icons
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6959ed3cfc71a1c3ef3d1839_manu-icon.webp", dest: "images/menu-icon.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6959ed3c543a290c5856e819_manu-icon-1.webp", dest: "images/menu-icon-close.webp" },
  // Chevron nav down (alternate)
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695ce89bca36b3952814601e_chevron-nav-down.svg", dest: "images/chevron-nav-down.svg" },
];

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    const fullDest = path.join(publicDir, destPath);
    const dir = path.dirname(fullDest);
    fs.mkdirSync(dir, { recursive: true });

    const client = url.startsWith("https") ? https : http;
    client
      .get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          download(res.headers.location, destPath).then(resolve).catch(reject);
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode} for ${url}`));
          return;
        }
        const ws = fs.createWriteStream(fullDest);
        res.pipe(ws);
        ws.on("finish", () => {
          ws.close();
          resolve(destPath);
        });
      })
      .on("error", reject);
  });
}

async function main() {
  console.log(`Downloading ${assets.length} assets...`);
  const batchSize = 4;
  let downloaded = 0;
  let failed = 0;

  for (let i = 0; i < assets.length; i += batchSize) {
    const batch = assets.slice(i, i + batchSize);
    const results = await Promise.allSettled(
      batch.map((a) => download(a.url, a.dest))
    );
    results.forEach((r, idx) => {
      if (r.status === "fulfilled") {
        downloaded++;
        console.log(`  ✓ ${batch[idx].dest}`);
      } else {
        failed++;
        console.log(`  ✗ ${batch[idx].dest}: ${r.reason.message}`);
      }
    });
  }

  console.log(`\nDone: ${downloaded} downloaded, ${failed} failed`);
}

main();
