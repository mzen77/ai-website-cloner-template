import { mkdir, writeFile } from "fs/promises";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");

const assets = [
  // Hero background
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324e4707d4d901e3e0a7_hero-bg.webp", path: "images/hero-bg.webp" },
  // CTA backgrounds
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324e6cdd54566bef5047_cta-bg.webp", path: "images/cta-bg.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324eccff7a53ec00ce73_cta-bg-2.webp", path: "images/cta-bg-2.webp" },
  // Footer background
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324e0b26d67afd7ddc56_footer-bg.webp", path: "images/footer-bg.webp" },
  // Pricing background
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695949fbe8b520588f42021a_Price%20Bg.jpg", path: "images/price-bg.jpg" },
  // Nav logo
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503265edfae48bfb5aa128_Nav%20logo.svg", path: "images/nav-logo.svg" },
  // Footer logo
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6985f17f958d43bcd1e8318c_Footer%20Logo%20Large.svg", path: "images/footer-logo.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503264101e4960798ff814_footer-icon.svg", path: "images/footer-icon.svg" },
  // Button arrow
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69504063d80f62b9204fe66f_button-arrow.svg", path: "images/button-arrow.svg" },
  // Chevrons
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695003d3806ca8dd0b8711db_chevron-down-nav.svg", path: "images/chevron-down-nav.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695ce89bca36b3952814601e_chevron-nav-down.svg", path: "images/chevron-nav-down.svg" },
  // Star icon
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503269dfe460db8050e081_star-icon.svg", path: "images/star-icon.svg" },
  // About card
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324ae121bba83b36f730_author-image.webp", path: "images/author-image.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032659beba64ab0e00fbc_plus-icon.svg", path: "images/plus-icon.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a27aa97ef7775c475_about-card-image.webp", path: "images/about-card-image.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032644707d4d901e3e2ef_about-card-arrow.svg", path: "images/about-card-arrow.svg" },
  // Values images
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032561f07ca7587e30957_values-image-1.webp", path: "images/values-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503256c106b34fd4a4729e_values-image-2.webp", path: "images/values-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950325675e4aa045932bf0e_values-image-3.webp", path: "images/values-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032561246eaa70248ab54_values-image-4.webp", path: "images/values-image-4.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950326977a96780904ccdb2_value-arrow.svg", path: "images/value-arrow.svg" },
  // Service icons
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843b3f0a62a4cad7dab733_service-icon-1.svg", path: "images/service-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6985edbcc25ccf670a1d9b99_service-hover-1.svg", path: "images/service-hover-1.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843cd664c5e0de248fefd3_service-arrow.svg", path: "images/service-arrow.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843b9ac46825de35726f31_service-icon-2.svg", path: "images/service-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6985eded759219253b72b9d0_service-hover-3.svg", path: "images/service-hover-3.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843bb2bd4639a7309180d8_service-icon-3.svg", path: "images/service-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6985ef681f41d93677e5c262_service-hover-2.svg", path: "images/service-hover-2.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843bcc6277b7b09eacd473_service-icon-4.svg", path: "images/service-icon-4.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6985ee2096f17c264d1128e8_service-hover-4.svg", path: "images/service-hover-4.svg" },
  // Portfolio images
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/695153d5277733cc29f77f56_project-image-1.webp", path: "images/project-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/695153a58bb7a4fa5fc60ac7_portfolio-image-2.webp", path: "images/portfolio-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6951537c87fa3866eeb07c71_project-image-3.webp", path: "images/project-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6951532f8ad7f3fc371903e1_portfolio-image-4.webp", path: "images/portfolio-image-4.webp" },
  // Pricing check icons
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6983886cbbfcf6f7f46cd208_Plan%20Feature%20Check.svg", path: "images/plan-feature-check.svg" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/698387b3ffd98100c384ddf7_White%20Plan%20Feature%20Check.svg", path: "images/white-plan-feature-check.svg" },
  // Status icons (background images)
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695934234882cd139646839c_Status%20Icon-1.svg", path: "images/status-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6959342336d683b198382cd4_Status%20Icon.svg", path: "images/status-icon.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695934238f491d7959eedb98_Status%20Icon-3.svg", path: "images/status-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69593423d9909bf471c2582c_Status%20Icon-4.svg", path: "images/status-icon-4.svg" },
  // Testimonials
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69569247ca32af66b90e32b2_testimonials-icon-1.svg", path: "images/testimonials-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695692476a2531a1b840f3b3_testimonials-icon-2.svg", path: "images/testimonials-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69568e8052cf5684a5f09fd0_arrow.svg", path: "images/arrow.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503256c050ca8a2319eb24_testimonials-image.webp", path: "images/testimonials-image.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69569247cabb30f841716aaa_testimonials-icon.svg", path: "images/testimonials-icon.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032569e7c4fc62f195404_testimonials-image-2.webp", path: "images/testimonials-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032564707d4d901e3e13e_testimonials-image-3.webp", path: "images/testimonials-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032566a465ec82c8f0331_testimonials-image-4.webp", path: "images/testimonials-image-4.webp" },
  // Blog images
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6984343f3fe8543f018e4397_blog-home-image-1.webp", path: "images/blog-home-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843450ae3924907919206f_blog-home-image-2.webp", path: "images/blog-home-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6984345a5a6c66c236f31da3_blog-home-image-3.webp", path: "images/blog-home-image-3.webp" },
  // Hamburger icons
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6959ed3cfc71a1c3ef3d1839_manu-icon.webp", path: "images/menu-icon.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6959ed3c543a290c5856e819_manu-icon-1.webp", path: "images/menu-icon-close.webp" },
  // Cart icon
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695ce8bfb5fc734776858d7e_Buy.svg", path: "images/buy-icon.svg" },
  // Favicons
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69879543d171609a4d528508_Fav.svg", path: "seo/favicon.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69879548d765a441d700d0a3_Web%20clip.svg", path: "seo/webclip.svg" },
];

async function downloadBatch(items, batchSize = 4) {
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    await Promise.all(batch.map(async ({ url, path: filePath }) => {
      try {
        const fullPath = join(publicDir, filePath);
        await mkdir(dirname(fullPath), { recursive: true });
        const res = await fetch(url);
        if (!res.ok) { console.error(`FAIL ${res.status}: ${filePath}`); return; }
        const buf = Buffer.from(await res.arrayBuffer());
        await writeFile(fullPath, buf);
        console.log(`OK: ${filePath} (${buf.length} bytes)`);
      } catch (e) {
        console.error(`ERR: ${filePath} - ${e.message}`);
      }
    }));
  }
}

console.log(`Downloading ${assets.length} assets...`);
await downloadBatch(assets);
console.log("Done!");
