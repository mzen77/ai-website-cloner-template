import https from "https";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const assets = [
  // About page
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a6c86bff2e906d21d_author-image-2.webp", dest: "images/author-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324acaa6687a942366c2_about-large-image.webp", dest: "images/about-large-image.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a0a4fe4e0242fe61e_about-card-image-1.webp", dest: "images/about-card-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a0b26d67afd7ddc1d_about-card-image-2.webp", dest: "images/about-card-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a49171afc86a7bcd8_about-card-image-3.webp", dest: "images/about-card-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503250a4ab46eba0d8a1ae_milestones-image.webp", dest: "images/milestones-image.webp" },
  // About testimonial authors
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a6f83b4ca14fdbb75_author-image-6.webp", dest: "images/author-image-6.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a632bc78bcb5fbd28_author-image-4.webp", dest: "images/author-image-4.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950324a610c370b296cb2ff_author-image-5.webp", dest: "images/author-image-5.webp" },
  // Customer icons
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032643da17800baa61640_customers-icon-1.svg", dest: "images/customers-icon-1.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032643da17800baa61641_customers-icon-2.svg", dest: "images/customers-icon-2.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032643da17800baa61642_customers-icon-3.svg", dest: "images/customers-icon-3.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032643da17800baa61643_customers-icon-4.svg", dest: "images/customers-icon-4.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032643da17800baa61644_customers-icon-5.svg", dest: "images/customers-icon-5.svg" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032643da17800baa61645_customers-icon-6.svg", dest: "images/customers-icon-6.svg" },
  // Team images
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503255b80b137790fbff73_team-image.webp", dest: "images/team-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032556cdd54566bef50c5_team-image-2.webp", dest: "images/team-image-2.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503255fc696014021f04e2_team-image-3.webp", dest: "images/team-image-3.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/6950325666aa1705731b702b_team-image-4.webp", dest: "images/team-image-4.webp" },
  // Blog detail images
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6953eeec7de4841a1d9147f0_author-image-7.webp", dest: "images/author-image-7.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6953ce28a4bb7ff57a9a7095_blog-details-image-1.webp", dest: "images/blog-details-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6953cc3a0f7de6e41d9cd1fb_blog-common-image.webp", dest: "images/blog-common-image.webp" },
  // Service detail images
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69540d29f0c2c19a3726784a_services-details-image.webp", dest: "images/services-details-image.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69540c3eb62cf2c1e430e025_services-common-image.webp", dest: "images/services-common-image.webp" },
  // Additional blog images for the blog listing page
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6984343f3fe8543f018e4397_blog-home-image-1.webp", dest: "images/blog-image-4.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/69843450ae3924907919206f_blog-home-image-2.webp", dest: "images/blog-image-5.webp" },
  { url: "https://cdn.prod.website-files.com/69514e7edf16e44e29a7309b/6984345a5a6c66c236f31da3_blog-home-image-3.webp", dest: "images/blog-image-6.webp" },
  // Success stories images (services/pricing pages)
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/695032561f07ca7587e30957_values-image-1.webp", dest: "images/success-image-1.webp" },
  { url: "https://cdn.prod.website-files.com/694eb2b6d671fe91fd2522e8/69503256c106b34fd4a4729e_values-image-2.webp", dest: "images/success-image-2.webp" },
];

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    const fullDest = path.join(publicDir, destPath);
    fs.mkdirSync(path.dirname(fullDest), { recursive: true });
    if (fs.existsSync(fullDest)) { resolve(destPath + " (exists)"); return; }
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        download(res.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) { reject(new Error(`HTTP ${res.statusCode}`)); return; }
      const ws = fs.createWriteStream(fullDest);
      res.pipe(ws);
      ws.on("finish", () => { ws.close(); resolve(destPath); });
    }).on("error", reject);
  });
}

async function main() {
  console.log(`Downloading ${assets.length} inner page assets...`);
  const batch = 6;
  let ok = 0, fail = 0;
  for (let i = 0; i < assets.length; i += batch) {
    const b = assets.slice(i, i + batch);
    const r = await Promise.allSettled(b.map(a => download(a.url, a.dest)));
    r.forEach((res, idx) => {
      if (res.status === "fulfilled") { ok++; console.log(`  ✓ ${b[idx].dest}`); }
      else { fail++; console.log(`  ✗ ${b[idx].dest}: ${res.reason.message}`); }
    });
  }
  console.log(`Done: ${ok} ok, ${fail} failed`);
}
main();
