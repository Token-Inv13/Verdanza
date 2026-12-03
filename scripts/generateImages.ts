import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import sharp from "sharp";
import { blogArticles } from "../src/data/blogArticles";
import { products } from "../src/data/products";
import { productCardMediaBySlug } from "../src/lib/productCardMedia";

type Variant = {
  name: string;
  width: number;
  quality: number;
  effort?: number;
};

type ImageCrop = { left: number; top: number; width: number; height: number };

// The whole Golden Static resin is already framed horizontally. Removing only
// excess white above and below makes it readable inside the 4:3 card viewport.
const goldenStaticCardCrop: ImageCrop = { left: 0, top: 67, width: 713, height: 615 };

// Home art direction: full useful width when stacked, 55% of the capped
// 1280px container from 900px. These declarations describe the actual img box.
const homeHeroDesktopSizes = "(min-width: 1280px) 704px, (min-width: 900px) 55vw, calc(100vw - 48px)";
const homeHeroTabletSizes = "calc(100vw - 48px)";
const homeHeroMobileSizes = "(min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)";

type GeneratedVariant = {
  src: string;
  width: number;
  height: number;
  bytes: number;
};

type ProductReport = {
  productId: string;
  productName: string;
  sourceUrl: string;
  sourceFile: string;
  sourceBytes: number;
  sourceWidth: number;
  sourceHeight: number;
  format?: string;
  hasAlpha?: boolean;
  card: GeneratedVariant[];
  detail: GeneratedVariant[];
  dedicatedCard?: {
    sourceUrl: string;
    sourceBytes: number;
    sourceWidth: number;
    sourceHeight: number;
    crop?: ImageCrop;
    variants: GeneratedVariant[];
  };
};

const publicDir = resolve("public");
const productOutputDir = resolve(publicDir, "images/products");
const brandOutputDir = resolve(publicDir, "images/brand");
const blogOutputDir = resolve(publicDir, "images/blog");
const reportPath = resolve("reports/performance/images-latest.json");
const manifestPath = resolve("src/lib/generatedImageVariants.ts");
const allowLegacyBlogArtwork = process.env.VERDANZA_ALLOW_LEGACY_BLOG_ARTWORK === "1";
const productCardVariants: Variant[] = [
  { name: "card-320", width: 320, quality: 78 },
  { name: "card-640", width: 640, quality: 80 },
];
const productDetailVariants: Variant[] = [{ name: "detail", width: 713, quality: 82 }];
const staticTargets: {
  key: string; sourceUrl: string; outputBase: string; variants: Variant[];
  sizes: string; crop?: ImageCrop;
}[] = [
  {
    key: "/images/verdanza-hero-premium.webp",
    sourceUrl: "/images/verdanza-hero-premium.webp",
    outputBase: "/images/verdanza-hero-premium",
    variants: [
      { name: "768", width: 768, quality: 78 },
      { name: "1280", width: 1280, quality: 80 },
      { name: "1672", width: 1672, quality: 82 },
    ],
    sizes: "100vw",
  },
  {
    key: "/images/hero-editorial-desktop.webp",
    sourceUrl: "/images/hero-editorial-desktop.webp",
    outputBase: "/images/hero-editorial-desktop",
    // Remove only negative space on the left, preserving every product contour.
    crop: { left: 740, top: 0, width: 1034, height: 438 },
    variants: [
      { name: "560", width: 560, quality: 76, effort: 6 },
      { name: "704", width: 704, quality: 70, effort: 6 },
      { name: "1034", width: 1034, quality: 78, effort: 6 },
    ],
    sizes: homeHeroDesktopSizes,
  },
  {
    key: "home-hero-editorial-tablet",
    sourceUrl: "/images/hero-editorial-desktop.webp",
    outputBase: "/images/hero-editorial-tablet",
    variants: [
      { name: "768", width: 768, quality: 76 },
      { name: "1024", width: 1024, quality: 74, effort: 6 },
      { name: "1280", width: 1280, quality: 66, effort: 6 },
    ],
    sizes: homeHeroTabletSizes,
  },
  {
    key: "/images/hero-editorial-mobile.webp",
    sourceUrl: "/images/hero-editorial-mobile.webp",
    outputBase: "/images/hero-editorial-mobile",
    variants: [
      { name: "400", width: 400, quality: 76 },
      { name: "800", width: 800, quality: 78 },
      { name: "1280", width: 1280, quality: 80 },
      { name: "1774", width: 1774, quality: 80 },
    ],
    sizes: homeHeroMobileSizes,
  },
];
const blogImageSources: Record<
  string,
  { label: string; sources?: string[]; kind?: "collage" | "analysis" | "aroma" | "driving" | "packaging" }
> = {
  "cbd-cbda-cbd-total-rapport-analyse": {
    label: "CBD, CBDA et valeur totale d'analyse",
  },
  "analyse-cbd-contaminants-perimetre-recherche": {
    label: "Périmètre des analyses de contaminants",
  },
  "graines-fleurs-cbd-pollinisation-observation": {
    label: "Graines et observation des fleurs de chanvre",
  },
  "trier-emballages-commande-cbd": {
    label: "Tri des emballages d'une commande CBD",
  },
  "fleurs-cbd-volume-masse-structure": {
    label: "Volume, masse et structure des fleurs CBD",
  },
  "accreditation-laboratoire-portee-analyse-cbd": {
    label: "Portée d'accréditation et analyse CBD",
  },
  "chromatogramme-analyse-cbd-pics": {
    label: "Chromatogramme et pics d'analyse CBD",
  },
  "poids-net-brut-tare-commande-cbd": {
    label: "Poids net, poids brut et tare d'une commande CBD",
  },
  "bractees-stigmates-fleurs-cbd": {
    label: "Bractées et stigmates des fleurs CBD",
  },
  "humidite-activite-eau-fleurs-cbd": {
    label: "Teneur en eau et activité de l'eau",
  },
  "semis-bouture-clone-chanvre": {
    label: "Semis, bouture et clone du chanvre",
  },
  "novel-food-cbd-procedure-terminee": {
    label: "Novel Food et CBD : procédure terminée",
  },
  "chanvre-graines-fibres-feuilles-fleurs": {
    label: "Chanvre : graines, fibres, feuilles et fleurs",
  },
  "resines-cbd-tamisage-pressage-extraction": {
    label: "Résines CBD : tamisage, pressage et extraction",
    sources: [
      "/images/products/black-afghan-source.webp",
      "/images/products/ice-o-lator-source.webp",
      "/images/products/mousseux-skywalker-source.webp",
    ],
  },
  "sechage-affinage-fleurs-cbd-reperes": {
    label: "Séchage et affinage des fleurs CBD",
    sources: [
      "/Fiche produit/Cookie Kush (int%C3%A9rieur)/cookie-zoom.webp",
      "/Fiche produit/Amnesia/amnesia_hydro_zoom.webp",
      "/Fiche produit/Mandarine/mandarine_zoom.webp",
    ],
  },
  "analyse-cbd-laboratoire-echantillon-rapport": {
    label: "Analyse CBD : laboratoire, échantillon et rapport",
    kind: "analysis",
  },
  "trichomes-fleurs-cbd-observation": {
    label: "Trichomes des fleurs CBD",
    sources: [
      "/Fiche produit/Cookie Kush (int%C3%A9rieur)/cookie-zoom.webp",
      "/Fiche produit/Amnesia/amnesia_hydro_zoom.webp",
      "/Fiche produit/Blue%20Dream/BlueDream.webp",
    ],
  },
  "incertitude-mesure-arrondis-analyse-cbd": {
    label: "Analyse CBD : incertitude et arrondis",
    kind: "analysis",
  },
  "emballage-cbd-contenant-fermeture": {
    label: "Emballage CBD : contenant et fermeture",
    kind: "packaging",
  },
  "analyse-cbd-nd-lod-loq": {
    label: "Analyse CBD : ND, LOD et LOQ",
    kind: "analysis",
  },
  "isolat-spectre-large-complet-cbd": {
    label: "Isolat et spectres CBD",
    kind: "analysis",
  },
  "reception-commande-cbd-verifications": {
    label: "Réception d'une commande CBD",
    sources: [
      "/Fiche produit/Cookie Kush (int%C3%A9rieur)/cookie-zoom.webp",
      "/Fiche produit/Golden static/goldenstatic.webp",
      "/Fiche produit/Mango%20Haze/MangoHaze.webp",
    ],
  },
  "pourcentage-mg-g-ppm-analyse-cbd": {
    label: "Unités d'analyse CBD",
    kind: "analysis",
  },
  "manucure-fleurs-cbd-feuilles-tiges": {
    label: "Manucure des fleurs CBD",
    sources: [
      "/Fiche produit/Mango%20Haze/MangoHaze.webp",
      "/Fiche produit/Mandarine/mandarine_zoom.webp",
      "/Fiche produit/Plutonium/zoom.webp",
    ],
  },
  "photos-fleurs-cbd-lumiere-echelle": {
    label: "Photos de fleurs CBD",
    sources: [
      "/Fiche produit/Amnesia/amnesia_hydro_zoom.webp",
      "/Fiche produit/Blue%20Dream/BlueDream.webp",
      "/Fiche produit/Petite tetes OG Kush ( sous serre)/PTOGKush_pile.webp",
    ],
  },
  "calibre-fleurs-cbd-taille-tetes": {
    label: "Calibre des fleurs CBD",
    sources: [
      "/Fiche produit/Petite tetes OG Kush ( sous serre)/PTOGKush_pile.webp",
      "/Fiche produit/Harlequin (sous-serre)/harlequin_zoom.webp",
      "/Fiche produit/Mandarine/mandarine_zoom.webp",
    ],
  },
  "origine-variete-lot-cbd-differences": {
    label: "Origine, variété et lot CBD",
    kind: "analysis",
  },
  "signes-alteration-fleurs-resines-cbd": {
    label: "Signes d'altération CBD",
    sources: [
      "/Fiche produit/Mandarine/mandarine_zoom.webp",
      "/Fiche produit/Golden static/goldenstatic.webp",
      "/Fiche produit/Creamy%20Piatella/piatella.webp",
    ],
  },
  "infusions-feuilles-chanvre-reglement-ue-2027": {
    label: "Infusions de chanvre : cadre UE",
    kind: "analysis",
  },
  "etiquette-numero-lot-cbd-tracabilite": {
    label: "Étiquette et numéro de lot CBD",
    kind: "analysis",
  },
  "aspect-resine-cbd-texture-couleur": {
    label: "Aspect d'une résine CBD",
    sources: [
      "/Fiche produit/Golden static/goldenstatic.webp",
      "/Fiche produit/La%20mousse/mousse1.webp",
      "/Fiche produit/Creamy%20Piatella/piatella.webp",
    ],
  },
  "aspect-fleur-cbd-couleur-structure": {
    label: "Aspect d'une fleur CBD",
    sources: [
      "/Fiche produit/Cookie Kush (int%C3%A9rieur)/cookie-zoom.webp",
      "/Fiche produit/Harlequin (sous-serre)/harlequin_zoom.webp",
      "/Fiche produit/Mandarine/mandarine_zoom.webp",
    ],
  },
  "terpenes-profils-aromatiques-cbd": {
    label: "Terpènes et arômes CBD",
    kind: "aroma",
  },
  "cbd-conduite-france": {
    label: "CBD et conduite",
    kind: "driving",
  },
  "denominations-cbd-cbn-cbg": {
    label: "Lecture d'analyse CBD",
    kind: "analysis",
  },
  "conserver-fleurs-resines-cbd": {
    label: "Conservation fleurs et résines CBD",
    sources: [
      "/Fiche produit/Cookie Kush (int%C3%A9rieur)/cookie-zoom.webp",
      "/Fiche produit/Golden static/goldenstatic.webp",
      "/Fiche produit/La%20mousse/mousse1.webp",
    ],
  },
  "comment-lire-analyse-cbd": {
    label: "Lecture d'analyse CBD",
    kind: "analysis",
  },
  "choisir-fleur-cbd-profil-aromatique": {
    label: "Profil aromatique",
    kind: "aroma",
  },
  "fleur-cbd-ou-resine-cbd-differences": {
    label: "Fleur et résine CBD",
    sources: [
      "/Fiche produit/Cookie Kush (int%C3%A9rieur)/cookie-zoom.webp",
      "/Fiche produit/Golden static/goldenstatic.webp",
      "/Fiche produit/La%20mousse/mousse1.webp",
    ],
  },
  "indoor-greenhouse-hydroponique-differences": {
    label: "Méthodes de culture",
    sources: [
      "/Fiche produit/Cookie Kush (int%C3%A9rieur)/cookie-zoom.webp",
      "/Fiche produit/Harlequin (sous-serre)/harlequin_zoom.webp",
      "/Fiche produit/Mango%20Haze/MangoHaze.webp",
    ],
  },
};
const blogRatios = [
  { key: "square", suffix: "1x1", width: 800, height: 800, sizes: "(min-width: 1024px) 420px, 92vw" },
  { key: "landscape", suffix: "4x3", width: 1040, height: 780, sizes: "(min-width: 1024px) 520px, 92vw" },
  { key: "wide", suffix: "16x9", width: 1600, height: 900, sizes: "100vw" },
] as const;

mkdirSync(productOutputDir, { recursive: true });
mkdirSync(brandOutputDir, { recursive: true });
mkdirSync(blogOutputDir, { recursive: true });
mkdirSync(dirname(reportPath), { recursive: true });

const productReports: ProductReport[] = [];
const productManifestEntries: string[] = [];
const productCardManifestEntries: string[] = [];

for (const product of products) {
  const sourceFile = publicPath(product.image);
  if (!existsSync(sourceFile)) throw new Error(`Missing product image for ${product.slug}: ${product.image}`);

  const sourceBuffer = readFileSync(sourceFile);
  const sourceMetadata = await sharp(sourceBuffer).metadata();
  const sourceWidth = sourceMetadata.width || 0;
  const sourceHeight = sourceMetadata.height || 0;
  const sourceBytes = sourceBuffer.length;
  const card = await generateProductVariants(product.slug, sourceBuffer, sourceWidth, sourceHeight, productCardVariants);
  const detail = await generateProductVariants(product.slug, sourceBuffer, sourceWidth, sourceHeight, productDetailVariants);
  const cardMedia = productCardMediaBySlug[product.slug];
  let dedicatedCard: ProductReport["dedicatedCard"];
  if (cardMedia && cardMedia.src !== product.image) {
    const cardSourceFile = publicPath(cardMedia.src);
    if (!existsSync(cardSourceFile)) throw new Error(`Missing card image for ${product.slug}: ${cardMedia.src}`);
    const cardSourceBuffer = readFileSync(cardSourceFile);
    const cardSourceMetadata = await sharp(cardSourceBuffer).metadata();
    const cardSourceWidth = cardSourceMetadata.width || 0;
    const cardSourceHeight = cardSourceMetadata.height || 0;
    const crop = product.slug === "golden-static" ? goldenStaticCardCrop : undefined;
    if (crop && (cardSourceWidth !== 713 || cardSourceHeight !== 713)) {
      throw new Error(`Golden Static card source dimensions changed: ${cardSourceWidth}x${cardSourceHeight}`);
    }
    const variants = await generateProductVariants(
      `${product.slug}-editorial`,
      cardSourceBuffer,
      cardSourceWidth,
      cardSourceHeight,
      productCardVariants,
      crop,
    );
    dedicatedCard = {
      sourceUrl: cardMedia.src,
      sourceBytes: cardSourceBuffer.length,
      sourceWidth: cardSourceWidth,
      sourceHeight: cardSourceHeight,
      crop,
      variants,
    };
    const largest = variants[variants.length - 1];
    productCardManifestEntries.push(`  ${JSON.stringify(cardMedia.src)}: {
    src: ${JSON.stringify(largest.src)},
    srcSet: ${JSON.stringify(srcSet(variants))},
    sizes: "(min-width: 1280px) 280px, (min-width: 640px) 45vw, 92vw",
    width: ${largest.width},
    height: ${largest.height},
  }`);
  }

  productReports.push({
    productId: product.id,
    productName: product.name,
    sourceUrl: product.image,
    sourceFile: normalize(sourceFile),
    sourceBytes,
    sourceWidth,
    sourceHeight,
    format: sourceMetadata.format,
    hasAlpha: Boolean(sourceMetadata.hasAlpha),
    card,
    detail,
    dedicatedCard,
  });

  const cardLargest = card[card.length - 1];
  const detailLargest = detail[detail.length - 1];
  productManifestEntries.push(`  ${JSON.stringify(product.image)}: {
    card: {
      src: ${JSON.stringify(cardLargest.src)},
      srcSet: ${JSON.stringify(srcSet(card))},
      sizes: "(min-width: 1280px) 280px, (min-width: 640px) 45vw, 92vw",
      width: ${cardLargest.width},
      height: ${cardLargest.height},
    },
    detail: {
      src: ${JSON.stringify(detailLargest.src)},
      srcSet: ${JSON.stringify(srcSet(detail))},
      sizes: "(min-width: 1024px) 45vw, 92vw",
      width: ${detailLargest.width},
      height: ${detailLargest.height},
    },
  }`);
}

const staticReport = [];
const staticManifestEntries = new Map<string, string>();
for (const target of staticTargets) {
  const sourceFile = publicPath(target.sourceUrl);
  if (!existsSync(sourceFile)) throw new Error(`Missing static image: ${target.sourceUrl}`);
  const sourceBuffer = readFileSync(sourceFile);
  const sourceMetadata = await sharp(sourceBuffer).metadata();
  const generated = await Promise.all(
    target.variants.map((variant) =>
      generateVariant(
        sourceBuffer,
        sourceMetadata.width || variant.width,
        sourceMetadata.height || variant.width,
        `${target.outputBase}-${variant.name}.webp`,
        variant,
        target.crop,
      ),
    ),
  );
  const largest = generated[generated.length - 1];
  staticReport.push({
    sourceUrl: target.sourceUrl,
    sourceFile: normalize(sourceFile),
    sourceBytes: sourceBuffer.length,
    sourceWidth: sourceMetadata.width || 0,
    sourceHeight: sourceMetadata.height || 0,
    format: sourceMetadata.format,
    hasAlpha: Boolean(sourceMetadata.hasAlpha),
    crop: target.crop,
    variants: generated,
  });
  staticManifestEntries.set(target.key, `  ${JSON.stringify(target.key)}: {
    src: ${JSON.stringify(largest.src)},
    srcSet: ${JSON.stringify(srcSet(generated))},
    sizes: ${JSON.stringify(target.sizes)},
    width: ${largest.width},
    height: ${largest.height},
  }`);
}

const blogReport = [];
for (const article of blogArticles) {
  if (article.status !== "published") continue;
  const sourceSet = blogImageSources[article.slug];
  if (!sourceSet) throw new Error(`Missing blog image source definition for ${article.slug}`);

  const generated = [];
  for (const ratio of blogRatios) {
    const outputUrl = article.images[ratio.key];
    const outputFile = publicPath(outputUrl);
    const output = existsSync(outputFile)
      ? await registerEditorialBlogImage({
          outputUrl,
          expectedWidth: ratio.width,
          expectedHeight: ratio.height,
        })
      : !allowLegacyBlogArtwork
        ? throwMissingEditorialBlogImage(article.slug, outputUrl)
        : sourceSet.kind === "analysis"
        ? await generateAnalysisBlogImage({
            outputUrl,
            label: sourceSet.label,
            width: ratio.width,
            height: ratio.height,
          })
        : sourceSet.kind === "packaging"
          ? await generatePackagingBlogImage({
              outputUrl,
              label: sourceSet.label,
              width: ratio.width,
              height: ratio.height,
            })
        : sourceSet.kind === "driving"
          ? await generateDrivingBlogImage({
              outputUrl,
              label: sourceSet.label,
              width: ratio.width,
              height: ratio.height,
            })
        : sourceSet.kind === "aroma"
          ? await generateAromaBlogImage({
              outputUrl,
              label: sourceSet.label,
              width: ratio.width,
              height: ratio.height,
            })
        : await generateBlogImage({
            outputUrl,
            label: sourceSet.label,
            sourceUrls: sourceSet.sources || [],
            width: ratio.width,
            height: ratio.height,
          });
    generated.push(output);
    staticManifestEntries.set(output.src, `  ${JSON.stringify(output.src)}: {
    src: ${JSON.stringify(output.src)},
    srcSet: ${JSON.stringify(`${output.src} ${output.width}w`)},
    sizes: ${JSON.stringify(ratio.sizes)},
    width: ${output.width},
    height: ${output.height},
  }`);
  }
  blogReport.push({
    articleSlug: article.slug,
    articleTitle: article.title,
    artDirection: "verdanza-editorial",
    sources: sourceSet.sources,
    variants: generated,
  });
}

const report = {
  generatedAt: new Date().toISOString(),
  productImages: productReports,
  staticImages: staticReport,
  blogImages: blogReport,
  totals: {
    productSourceBytes: sum(productReports.map((item) => item.sourceBytes)),
    productCardLargestBytes: sum(productReports.map((item) => item.card.at(-1)?.bytes || 0)),
    productCardSelectedLargestBytes: sum(productReports.map((item) => item.dedicatedCard?.variants.at(-1)?.bytes || item.card.at(-1)?.bytes || 0)),
    productDetailBytes: sum(productReports.map((item) => item.detail.at(-1)?.bytes || 0)),
    staticSourceBytes: sum(staticReport.map((item) => item.sourceBytes)),
    staticLargestBytes: sum(staticReport.map((item) => item.variants.at(-1)?.bytes || 0)),
    blogImageBytes: sum(blogReport.flatMap((item) => item.variants.map((variant) => variant.bytes))),
  },
};

writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
writeFileSync(
  manifestPath,
  `export type ResponsiveImageVariant = {
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
};

export type ProductImageVariantSet = {
  card: ResponsiveImageVariant;
  detail: ResponsiveImageVariant;
};

export const productImageVariants: Record<string, ProductImageVariantSet> = {
${productManifestEntries.join(",\n")}
};

export const productCardImageVariants: Record<string, ResponsiveImageVariant> = {
${productCardManifestEntries.join(",\n")}
};

export const staticImageVariants: Record<string, ResponsiveImageVariant> = {
${[...staticManifestEntries.values()].join(",\n")}
};

export const homeHeroImageVariant: ResponsiveImageVariant = {
  ...staticImageVariants["/images/hero-editorial-desktop.webp"],
};

export const homeHeroTabletImageVariant: ResponsiveImageVariant = {
  ...staticImageVariants["home-hero-editorial-tablet"],
};

export const homeHeroMobileImageVariant: ResponsiveImageVariant = {
  ...staticImageVariants["/images/hero-editorial-mobile.webp"],
};
`,
);

console.log(`Image report written to ${relative(process.cwd(), reportPath)}`);
console.table(
  productReports.map((item) => ({
    product: item.productName,
    sourceKB: kb(item.sourceBytes),
    card640KB: kb(item.card.at(-1)?.bytes || 0),
    selectedCard640KB: kb(item.dedicatedCard?.variants.at(-1)?.bytes || item.card.at(-1)?.bytes || 0),
    detailKB: kb(item.detail.at(-1)?.bytes || 0),
    reductionCard: percent(item.sourceBytes, item.card.at(-1)?.bytes || 0),
    reductionDetail: percent(item.sourceBytes, item.detail.at(-1)?.bytes || 0),
  })),
);
console.table(
  staticReport.map((item) => ({
    source: item.sourceUrl,
    sourceKB: kb(item.sourceBytes),
    largestKB: kb(item.variants.at(-1)?.bytes || 0),
    reduction: percent(item.sourceBytes, item.variants.at(-1)?.bytes || 0),
  })),
);
console.table(
  blogReport.flatMap((item) =>
    item.variants.map((variant) => ({
      article: item.articleSlug,
      image: variant.src,
      KB: kb(variant.bytes),
    })),
  ),
);

async function generateProductVariants(
  slug: string,
  sourceBuffer: Buffer,
  sourceWidth: number,
  sourceHeight: number,
  variants: Variant[],
  crop?: ImageCrop,
) {
  return Promise.all(
    variants.map((variant) =>
      generateVariant(
        sourceBuffer,
        sourceWidth,
        sourceHeight,
        `/images/products/${slug}-${variant.name}.webp`,
        variant,
        crop,
      ),
    ),
  );
}

async function registerEditorialBlogImage({
  outputUrl,
  expectedWidth,
  expectedHeight,
}: {
  outputUrl: string;
  expectedWidth: number;
  expectedHeight: number;
}): Promise<GeneratedVariant> {
  const outputFile = publicPath(outputUrl);
  const metadata = await sharp(outputFile).metadata();
  const width = metadata.width || 0;
  const height = metadata.height || 0;
  if (metadata.format !== "webp") {
    throw new Error(`Editorial blog image must be WebP: ${outputUrl}`);
  }
  if (width !== expectedWidth || height !== expectedHeight) {
    throw new Error(
      `Editorial blog image dimensions changed for ${outputUrl}: ${width}x${height}, expected ${expectedWidth}x${expectedHeight}`,
    );
  }
  const bytes = readFileSync(outputFile).length;
  if (bytes > 240 * 1024) {
    throw new Error(`Editorial blog image exceeds 240 KB: ${outputUrl} (${kb(bytes)} KB)`);
  }
  return { src: outputUrl, width, height, bytes };
}

function throwMissingEditorialBlogImage(articleSlug: string, outputUrl: string): never {
  throw new Error(
    `Missing editorial artwork for ${articleSlug}: ${outputUrl}. Import a master with npm run images:blog-editorial.`,
  );
}

async function generateVariant(
  sourceBuffer: Buffer,
  sourceWidth: number,
  sourceHeight: number,
  outputUrl: string,
  variant: Variant,
  crop?: ImageCrop,
): Promise<GeneratedVariant> {
  const effectiveWidth = crop?.width || sourceWidth;
  const effectiveHeight = crop?.height || sourceHeight;
  const width = Math.min(variant.width, effectiveWidth);
  const height = Math.round((effectiveHeight / effectiveWidth) * width);
  const outputFile = publicPath(outputUrl);
  mkdirSync(dirname(outputFile), { recursive: true });
  const image = sharp(sourceBuffer);
  const output = await (crop ? image.extract(crop) : image)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: variant.quality, effort: variant.effort || 5 })
    .toBuffer();
  writeIfChanged(outputFile, output);
  return {
    src: outputUrl,
    width,
    height,
    bytes: output.length,
  };
}

async function generateBlogImage({
  outputUrl,
  label,
  sourceUrls,
  width,
  height,
}: {
  outputUrl: string;
  label: string;
  sourceUrls: string[];
  width: number;
  height: number;
}): Promise<GeneratedVariant> {
  const outputFile = publicPath(outputUrl);
  mkdirSync(dirname(outputFile), { recursive: true });

  const tileWidth = Math.round(width * 0.34);
  const tileHeight = Math.round(height * 0.62);
  const gap = Math.round(width * 0.025);
  const startX = Math.round(width * 0.08);
  const top = Math.round(height * 0.19);
  const composites = await Promise.all(
    sourceUrls.slice(0, 3).map(async (sourceUrl, index) => {
      const sourceFile = publicPath(sourceUrl);
      if (!existsSync(sourceFile)) throw new Error(`Missing blog source image: ${sourceUrl}`);
      const image = await sharp(readFileSync(sourceFile))
        .resize({ width: tileWidth, height: tileHeight, fit: "cover" })
        .webp({ quality: 82, effort: 5 })
        .toBuffer();
      return {
        input: image,
        left: startX + index * Math.round(tileWidth * 0.7 + gap),
        top: top + (index % 2) * Math.round(height * 0.05),
      };
    }),
  );

  const overlay = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#faf8f2"/>
  <rect x="0" y="0" width="${Math.round(width * 0.28)}" height="${height}" fill="#0d3b2e"/>
  <rect x="${Math.round(width * 0.28)}" y="0" width="${width}" height="${height}" fill="#f5f0e6"/>
  <circle cx="${Math.round(width * 0.18)}" cy="${Math.round(height * 0.18)}" r="${Math.round(height * 0.18)}" fill="#c9a45c" opacity="0.2"/>
  <text x="${Math.round(width * 0.34)}" y="${Math.round(height * 0.12)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.04)}" font-weight="700">${escapeSvg(label)}</text>
</svg>`);

  const output = await sharp({
    create: {
      width,
      height,
      channels: 3,
      background: "#faf8f2",
    },
  })
    .composite([{ input: overlay, left: 0, top: 0 }, ...composites])
    .webp({ quality: 82, effort: 6 })
    .toBuffer();
  writeIfChanged(outputFile, output);

  return {
    src: outputUrl,
    width,
    height,
    bytes: output.length,
  };
}

async function generateAnalysisBlogImage({
  outputUrl,
  label,
  width,
  height,
}: {
  outputUrl: string;
  label: string;
  width: number;
  height: number;
}): Promise<GeneratedVariant> {
  const outputFile = publicPath(outputUrl);
  mkdirSync(dirname(outputFile), { recursive: true });

  const svg = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7f1e6"/>
      <stop offset="100%" stop-color="#efe6d8"/>
    </linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#12392f"/>
      <stop offset="100%" stop-color="#0d3b2e"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#0d3b2e" flood-opacity="0.16"/>
    </filter>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <circle cx="${Math.round(width * 0.18)}" cy="${Math.round(height * 0.18)}" r="${Math.round(Math.min(width, height) * 0.18)}" fill="#c9a45c" opacity="0.16"/>
  <rect x="0" y="0" width="${Math.round(width * 0.28)}" height="${height}" fill="url(#panel)"/>
  <rect x="${Math.round(width * 0.31)}" y="${Math.round(height * 0.12)}" width="${Math.round(width * 0.42)}" height="${Math.round(height * 0.72)}" rx="${Math.round(Math.min(width, height) * 0.03)}" fill="#fffaf1" filter="url(#shadow)"/>
  <rect x="${Math.round(width * 0.37)}" y="${Math.round(height * 0.19)}" width="${Math.round(width * 0.19)}" height="${Math.round(height * 0.045)}" rx="${Math.round(height * 0.02)}" fill="#0d3b2e" opacity="0.92"/>
  <rect x="${Math.round(width * 0.37)}" y="${Math.round(height * 0.28)}" width="${Math.round(width * 0.24)}" height="${Math.round(height * 0.014)}" rx="${Math.round(height * 0.007)}" fill="#d8c9ad"/>
  <rect x="${Math.round(width * 0.37)}" y="${Math.round(height * 0.32)}" width="${Math.round(width * 0.20)}" height="${Math.round(height * 0.014)}" rx="${Math.round(height * 0.007)}" fill="#d8c9ad"/>
  <rect x="${Math.round(width * 0.37)}" y="${Math.round(height * 0.36)}" width="${Math.round(width * 0.26)}" height="${Math.round(height * 0.014)}" rx="${Math.round(height * 0.007)}" fill="#d8c9ad"/>
  <rect x="${Math.round(width * 0.37)}" y="${Math.round(height * 0.43)}" width="${Math.round(width * 0.06)}" height="${Math.round(height * 0.20)}" rx="12" fill="#0d3b2e"/>
  <rect x="${Math.round(width * 0.45)}" y="${Math.round(height * 0.48)}" width="${Math.round(width * 0.06)}" height="${Math.round(height * 0.15)}" rx="12" fill="#c9a45c"/>
  <rect x="${Math.round(width * 0.53)}" y="${Math.round(height * 0.40)}" width="${Math.round(width * 0.06)}" height="${Math.round(height * 0.23)}" rx="12" fill="#0d3b2e" opacity="0.78"/>
  <rect x="${Math.round(width * 0.61)}" y="${Math.round(height * 0.52)}" width="${Math.round(width * 0.06)}" height="${Math.round(height * 0.11)}" rx="12" fill="#c9a45c" opacity="0.82"/>
  <line x1="${Math.round(width * 0.37)}" y1="${Math.round(height * 0.70)}" x2="${Math.round(width * 0.67)}" y2="${Math.round(height * 0.70)}" stroke="#d8c9ad" stroke-width="4" stroke-linecap="round"/>
  <line x1="${Math.round(width * 0.37)}" y1="${Math.round(height * 0.75)}" x2="${Math.round(width * 0.63)}" y2="${Math.round(height * 0.75)}" stroke="#d8c9ad" stroke-width="4" stroke-linecap="round"/>
  <line x1="${Math.round(width * 0.37)}" y1="${Math.round(height * 0.80)}" x2="${Math.round(width * 0.59)}" y2="${Math.round(height * 0.80)}" stroke="#d8c9ad" stroke-width="4" stroke-linecap="round"/>
  <circle cx="${Math.round(width * 0.72)}" cy="${Math.round(height * 0.46)}" r="${Math.round(Math.min(width, height) * 0.10)}" fill="none" stroke="#0d3b2e" stroke-width="${Math.max(8, Math.round(width * 0.008))}"/>
  <line x1="${Math.round(width * 0.79)}" y1="${Math.round(height * 0.53)}" x2="${Math.round(width * 0.86)}" y2="${Math.round(height * 0.60)}" stroke="#0d3b2e" stroke-width="${Math.max(10, Math.round(width * 0.01))}" stroke-linecap="round"/>
  <circle cx="${Math.round(width * 0.74)}" cy="${Math.round(height * 0.16)}" r="${Math.round(Math.min(width, height) * 0.045)}" fill="#c9a45c" opacity="0.22"/>
  <circle cx="${Math.round(width * 0.80)}" cy="${Math.round(height * 0.24)}" r="${Math.round(Math.min(width, height) * 0.028)}" fill="#0d3b2e" opacity="0.12"/>
  <text x="${Math.round(width * 0.36)}" y="${Math.round(height * 0.11)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.04)}" font-weight="700">${escapeSvg(label)}</text>
  <text x="${Math.round(width * 0.36)}" y="${Math.round(height * 0.92)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.026)}" font-weight="600" opacity="0.72">Lecture méthodique du document et des mesures</text>
</svg>`);

  const output = await sharp(svg).webp({ quality: 82, effort: 6 }).toBuffer();
  writeIfChanged(outputFile, output);

  return {
    src: outputUrl,
    width,
    height,
    bytes: output.length,
  };
}

async function generatePackagingBlogImage({
  outputUrl,
  label,
  width,
  height,
}: {
  outputUrl: string;
  label: string;
  width: number;
  height: number;
}): Promise<GeneratedVariant> {
  const outputFile = publicPath(outputUrl);
  mkdirSync(dirname(outputFile), { recursive: true });

  const jarX = Math.round(width * 0.47);
  const jarY = Math.round(height * 0.30);
  const jarWidth = Math.round(width * 0.22);
  const jarHeight = Math.round(height * 0.43);
  const svg = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg-packaging" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8f3e9"/>
      <stop offset="100%" stop-color="#ece2d3"/>
    </linearGradient>
    <linearGradient id="glass-packaging" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#42685b" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#0d3b2e" stop-opacity="0.96"/>
    </linearGradient>
    <filter id="shadow-packaging" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="${Math.round(height * 0.02)}" stdDeviation="${Math.round(height * 0.018)}" flood-color="#0d3b2e" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg-packaging)"/>
  <rect width="${Math.round(width * 0.27)}" height="${height}" fill="#0d3b2e"/>
  <circle cx="${Math.round(width * 0.18)}" cy="${Math.round(height * 0.18)}" r="${Math.round(Math.min(width, height) * 0.16)}" fill="#c9a45c" opacity="0.18"/>
  <text x="${Math.round(width * 0.33)}" y="${Math.round(height * 0.11)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.04)}" font-weight="700">${escapeSvg(label)}</text>
  <rect x="${jarX}" y="${jarY}" width="${jarWidth}" height="${jarHeight}" rx="${Math.round(width * 0.025)}" fill="url(#glass-packaging)" filter="url(#shadow-packaging)"/>
  <rect x="${jarX - Math.round(width * 0.012)}" y="${jarY - Math.round(height * 0.07)}" width="${jarWidth + Math.round(width * 0.024)}" height="${Math.round(height * 0.10)}" rx="${Math.round(height * 0.025)}" fill="#c9a45c"/>
  <line x1="${jarX}" y1="${jarY - Math.round(height * 0.035)}" x2="${jarX + jarWidth}" y2="${jarY - Math.round(height * 0.035)}" stroke="#fffaf1" stroke-width="${Math.max(4, Math.round(width * 0.004))}" stroke-dasharray="${Math.round(width * 0.012)} ${Math.round(width * 0.008)}" opacity="0.9"/>
  <rect x="${jarX + Math.round(jarWidth * 0.16)}" y="${jarY + Math.round(jarHeight * 0.28)}" width="${Math.round(jarWidth * 0.68)}" height="${Math.round(jarHeight * 0.36)}" rx="${Math.round(width * 0.012)}" fill="#fffaf1"/>
  <rect x="${jarX + Math.round(jarWidth * 0.26)}" y="${jarY + Math.round(jarHeight * 0.38)}" width="${Math.round(jarWidth * 0.48)}" height="${Math.round(height * 0.018)}" rx="8" fill="#0d3b2e"/>
  <rect x="${jarX + Math.round(jarWidth * 0.32)}" y="${jarY + Math.round(jarHeight * 0.48)}" width="${Math.round(jarWidth * 0.36)}" height="${Math.round(height * 0.012)}" rx="8" fill="#c9a45c"/>
  <path d="M ${Math.round(width * 0.72)} ${Math.round(height * 0.31)} L ${Math.round(width * 0.87)} ${Math.round(height * 0.31)} L ${Math.round(width * 0.90)} ${Math.round(height * 0.73)} L ${Math.round(width * 0.69)} ${Math.round(height * 0.73)} Z" fill="#fffaf1" stroke="#0d3b2e" stroke-width="${Math.max(5, Math.round(width * 0.005))}" filter="url(#shadow-packaging)"/>
  <line x1="${Math.round(width * 0.715)}" y1="${Math.round(height * 0.37)}" x2="${Math.round(width * 0.875)}" y2="${Math.round(height * 0.37)}" stroke="#c9a45c" stroke-width="${Math.max(7, Math.round(width * 0.007))}" stroke-linecap="round"/>
  <path d="M ${Math.round(width * 0.76)} ${Math.round(height * 0.52)} C ${Math.round(width * 0.77)} ${Math.round(height * 0.43)}, ${Math.round(width * 0.84)} ${Math.round(height * 0.43)}, ${Math.round(width * 0.85)} ${Math.round(height * 0.52)} C ${Math.round(width * 0.85)} ${Math.round(height * 0.61)}, ${Math.round(width * 0.80)} ${Math.round(height * 0.64)}, ${Math.round(width * 0.80)} ${Math.round(height * 0.64)} C ${Math.round(width * 0.80)} ${Math.round(height * 0.64)}, ${Math.round(width * 0.75)} ${Math.round(height * 0.61)}, ${Math.round(width * 0.76)} ${Math.round(height * 0.52)} Z" fill="#73906f"/>
  <circle cx="${Math.round(width * 0.38)}" cy="${Math.round(height * 0.34)}" r="${Math.round(Math.min(width, height) * 0.045)}" fill="#c9a45c"/>
  <circle cx="${Math.round(width * 0.36)}" cy="${Math.round(height * 0.55)}" r="${Math.round(Math.min(width, height) * 0.045)}" fill="#fffaf1" stroke="#0d3b2e" stroke-width="${Math.max(4, Math.round(width * 0.004))}"/>
  <circle cx="${Math.round(width * 0.40)}" cy="${Math.round(height * 0.74)}" r="${Math.round(Math.min(width, height) * 0.045)}" fill="#73906f"/>
  <line x1="${Math.round(width * 0.41)}" y1="${Math.round(height * 0.34)}" x2="${Math.round(width * 0.47)}" y2="${Math.round(height * 0.39)}" stroke="#0d3b2e" stroke-width="${Math.max(4, Math.round(width * 0.004))}" stroke-linecap="round"/>
  <line x1="${Math.round(width * 0.39)}" y1="${Math.round(height * 0.55)}" x2="${Math.round(width * 0.47)}" y2="${Math.round(height * 0.55)}" stroke="#0d3b2e" stroke-width="${Math.max(4, Math.round(width * 0.004))}" stroke-linecap="round"/>
  <line x1="${Math.round(width * 0.43)}" y1="${Math.round(height * 0.74)}" x2="${Math.round(width * 0.49)}" y2="${Math.round(height * 0.68)}" stroke="#0d3b2e" stroke-width="${Math.max(4, Math.round(width * 0.004))}" stroke-linecap="round"/>
  <text x="${Math.round(width * 0.33)}" y="${Math.round(height * 0.93)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.026)}" font-weight="600" opacity="0.72">Contenant, fermeture et protection du produit</text>
</svg>`);

  const output = await sharp(svg).webp({ quality: 82, effort: 6 }).toBuffer();
  writeIfChanged(outputFile, output);
  return { src: outputUrl, width, height, bytes: output.length };
}

async function generateDrivingBlogImage({
  outputUrl,
  label,
  width,
  height,
}: {
  outputUrl: string;
  label: string;
  width: number;
  height: number;
}): Promise<GeneratedVariant> {
  const outputFile = publicPath(outputUrl);
  mkdirSync(dirname(outputFile), { recursive: true });

  const roadCenter = Math.round(width * 0.61);
  const roadTop = Math.round(height * 0.17);
  const roadBottom = Math.round(height * 0.86);
  const roadHalfTop = Math.round(width * 0.07);
  const roadHalfBottom = Math.round(width * 0.23);
  const shieldX = Math.round(width * 0.75);
  const shieldY = Math.round(height * 0.29);
  const shieldSize = Math.round(Math.min(width, height) * 0.14);

  const svg = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg-driving" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8f3e9"/>
      <stop offset="100%" stop-color="#eadfcf"/>
    </linearGradient>
    <linearGradient id="panel-driving" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#123f32"/>
      <stop offset="100%" stop-color="#0d3b2e"/>
    </linearGradient>
    <filter id="shadow-driving" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="${Math.round(height * 0.018)}" stdDeviation="${Math.round(height * 0.018)}" flood-color="#0d3b2e" flood-opacity="0.17"/>
    </filter>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg-driving)"/>
  <rect width="${Math.round(width * 0.27)}" height="${height}" fill="url(#panel-driving)"/>
  <circle cx="${Math.round(width * 0.18)}" cy="${Math.round(height * 0.18)}" r="${Math.round(Math.min(width, height) * 0.15)}" fill="#c9a45c" opacity="0.18"/>
  <path d="M ${roadCenter - roadHalfTop} ${roadTop} L ${roadCenter + roadHalfTop} ${roadTop} L ${roadCenter + roadHalfBottom} ${roadBottom} L ${roadCenter - roadHalfBottom} ${roadBottom} Z" fill="#0d3b2e" opacity="0.92" filter="url(#shadow-driving)"/>
  <path d="M ${roadCenter} ${Math.round(height * 0.24)} L ${roadCenter} ${Math.round(height * 0.34)} M ${roadCenter} ${Math.round(height * 0.42)} L ${roadCenter} ${Math.round(height * 0.56)} M ${roadCenter} ${Math.round(height * 0.66)} L ${roadCenter} ${Math.round(height * 0.80)}" fill="none" stroke="#faf8f2" stroke-width="${Math.max(8, Math.round(width * 0.012))}" stroke-linecap="round"/>
  <circle cx="${shieldX}" cy="${shieldY}" r="${Math.round(shieldSize * 0.82)}" fill="#fffaf1" stroke="#c9a45c" stroke-width="${Math.max(8, Math.round(width * 0.008))}" filter="url(#shadow-driving)"/>
  <path d="M ${shieldX} ${shieldY - Math.round(shieldSize * 0.48)} L ${shieldX + Math.round(shieldSize * 0.40)} ${shieldY - Math.round(shieldSize * 0.28)} L ${shieldX + Math.round(shieldSize * 0.34)} ${shieldY + Math.round(shieldSize * 0.22)} C ${shieldX + Math.round(shieldSize * 0.24)} ${shieldY + Math.round(shieldSize * 0.48)}, ${shieldX} ${shieldY + Math.round(shieldSize * 0.62)}, ${shieldX} ${shieldY + Math.round(shieldSize * 0.62)} C ${shieldX} ${shieldY + Math.round(shieldSize * 0.62)}, ${shieldX - Math.round(shieldSize * 0.24)} ${shieldY + Math.round(shieldSize * 0.48)}, ${shieldX - Math.round(shieldSize * 0.34)} ${shieldY + Math.round(shieldSize * 0.22)} L ${shieldX - Math.round(shieldSize * 0.40)} ${shieldY - Math.round(shieldSize * 0.28)} Z" fill="#0d3b2e"/>
  <path d="M ${shieldX - Math.round(shieldSize * 0.18)} ${shieldY + Math.round(shieldSize * 0.02)} L ${shieldX - Math.round(shieldSize * 0.04)} ${shieldY + Math.round(shieldSize * 0.18)} L ${shieldX + Math.round(shieldSize * 0.22)} ${shieldY - Math.round(shieldSize * 0.16)}" fill="none" stroke="#fffaf1" stroke-width="${Math.max(8, Math.round(width * 0.009))}" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="${Math.round(width * 0.85)}" cy="${Math.round(height * 0.72)}" r="${Math.round(Math.min(width, height) * 0.10)}" fill="#c9a45c" opacity="0.16"/>
  <text x="${Math.round(width * 0.33)}" y="${Math.round(height * 0.11)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.04)}" font-weight="700">${escapeSvg(label)}</text>
  <text x="${Math.round(width * 0.33)}" y="${Math.round(height * 0.93)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.026)}" font-weight="600" opacity="0.72">Réglementation, THC et prudence au volant</text>
</svg>`);

  const output = await sharp(svg).webp({ quality: 82, effort: 6 }).toBuffer();
  writeIfChanged(outputFile, output);

  return {
    src: outputUrl,
    width,
    height,
    bytes: output.length,
  };
}

async function generateAromaBlogImage({
  outputUrl,
  label,
  width,
  height,
}: {
  outputUrl: string;
  label: string;
  width: number;
  height: number;
}): Promise<GeneratedVariant> {
  const outputFile = publicPath(outputUrl);
  mkdirSync(dirname(outputFile), { recursive: true });

  const svg = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7f1e7"/>
      <stop offset="100%" stop-color="#efe4d2"/>
    </linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#103e31"/>
      <stop offset="100%" stop-color="#0d3b2e"/>
    </linearGradient>
    <linearGradient id="flare" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#c9a45c" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#ddb77a" stop-opacity="0.55"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#0d3b2e" flood-opacity="0.14"/>
    </filter>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect x="0" y="0" width="${Math.round(width * 0.26)}" height="${height}" fill="url(#panel)"/>
  <circle cx="${Math.round(width * 0.2)}" cy="${Math.round(height * 0.18)}" r="${Math.round(Math.min(width, height) * 0.16)}" fill="#c9a45c" opacity="0.16"/>
  <circle cx="${Math.round(width * 0.67)}" cy="${Math.round(height * 0.24)}" r="${Math.round(Math.min(width, height) * 0.07)}" fill="#c9a45c" opacity="0.22"/>
  <circle cx="${Math.round(width * 0.76)}" cy="${Math.round(height * 0.61)}" r="${Math.round(Math.min(width, height) * 0.11)}" fill="#0d3b2e" opacity="0.08"/>
  <rect x="${Math.round(width * 0.30)}" y="${Math.round(height * 0.13)}" width="${Math.round(width * 0.48)}" height="${Math.round(height * 0.74)}" rx="${Math.round(Math.min(width, height) * 0.03)}" fill="#fffaf1" filter="url(#shadow)"/>
  <path d="M ${Math.round(width * 0.36)} ${Math.round(height * 0.32)} C ${Math.round(width * 0.43)} ${Math.round(height * 0.20)}, ${Math.round(width * 0.54)} ${Math.round(height * 0.20)}, ${Math.round(width * 0.60)} ${Math.round(height * 0.32)} C ${Math.round(width * 0.65)} ${Math.round(height * 0.42)}, ${Math.round(width * 0.61)} ${Math.round(height * 0.56)}, ${Math.round(width * 0.52)} ${Math.round(height * 0.64)} C ${Math.round(width * 0.44)} ${Math.round(height * 0.71)}, ${Math.round(width * 0.35)} ${Math.round(height * 0.64)}, ${Math.round(width * 0.34)} ${Math.round(height * 0.51)} C ${Math.round(width * 0.33)} ${Math.round(height * 0.42)}, ${Math.round(width * 0.34)} ${Math.round(height * 0.35)}, ${Math.round(width * 0.36)} ${Math.round(height * 0.32)} Z" fill="#e7d3b0" opacity="0.9"/>
  <path d="M ${Math.round(width * 0.44)} ${Math.round(height * 0.32)} C ${Math.round(width * 0.48)} ${Math.round(height * 0.25)}, ${Math.round(width * 0.55)} ${Math.round(height * 0.24)}, ${Math.round(width * 0.58)} ${Math.round(height * 0.31)} C ${Math.round(width * 0.61)} ${Math.round(height * 0.39)}, ${Math.round(width * 0.58)} ${Math.round(height * 0.48)}, ${Math.round(width * 0.51)} ${Math.round(height * 0.54)} C ${Math.round(width * 0.45)} ${Math.round(height * 0.49)}, ${Math.round(width * 0.42)} ${Math.round(height * 0.40)}, ${Math.round(width * 0.44)} ${Math.round(height * 0.32)} Z" fill="#0d3b2e" opacity="0.78"/>
  <path d="M ${Math.round(width * 0.55)} ${Math.round(height * 0.37)} C ${Math.round(width * 0.63)} ${Math.round(height * 0.30)}, ${Math.round(width * 0.71)} ${Math.round(height * 0.33)}, ${Math.round(width * 0.73)} ${Math.round(height * 0.42)} C ${Math.round(width * 0.74)} ${Math.round(height * 0.51)}, ${Math.round(width * 0.68)} ${Math.round(height * 0.60)}, ${Math.round(width * 0.59)} ${Math.round(height * 0.62)} C ${Math.round(width * 0.53)} ${Math.round(height * 0.56)}, ${Math.round(width * 0.51)} ${Math.round(height * 0.44)}, ${Math.round(width * 0.55)} ${Math.round(height * 0.37)} Z" fill="url(#flare)"/>
  <path d="M ${Math.round(width * 0.39)} ${Math.round(height * 0.67)} C ${Math.round(width * 0.47)} ${Math.round(height * 0.59)}, ${Math.round(width * 0.57)} ${Math.round(height * 0.58)}, ${Math.round(width * 0.65)} ${Math.round(height * 0.67)}" fill="none" stroke="#0d3b2e" stroke-width="${Math.max(8, Math.round(width * 0.008))}" stroke-linecap="round" opacity="0.82"/>
  <path d="M ${Math.round(width * 0.36)} ${Math.round(height * 0.74)} C ${Math.round(width * 0.45)} ${Math.round(height * 0.69)}, ${Math.round(width * 0.57)} ${Math.round(height * 0.70)}, ${Math.round(width * 0.68)} ${Math.round(height * 0.76)}" fill="none" stroke="#c9a45c" stroke-width="${Math.max(6, Math.round(width * 0.006))}" stroke-linecap="round" opacity="0.72"/>
  <circle cx="${Math.round(width * 0.69)}" cy="${Math.round(height * 0.42)}" r="${Math.round(Math.min(width, height) * 0.06)}" fill="#0d3b2e" opacity="0.14"/>
  <circle cx="${Math.round(width * 0.73)}" cy="${Math.round(height * 0.47)}" r="${Math.round(Math.min(width, height) * 0.03)}" fill="#c9a45c" opacity="0.26"/>
  <circle cx="${Math.round(width * 0.62)}" cy="${Math.round(height * 0.24)}" r="${Math.round(Math.min(width, height) * 0.022)}" fill="#0d3b2e" opacity="0.18"/>
  <circle cx="${Math.round(width * 0.78)}" cy="${Math.round(height * 0.20)}" r="${Math.round(Math.min(width, height) * 0.018)}" fill="#c9a45c" opacity="0.28"/>
  <text x="${Math.round(width * 0.34)}" y="${Math.round(height * 0.11)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.04)}" font-weight="700">${escapeSvg(label)}</text>
  <text x="${Math.round(width * 0.34)}" y="${Math.round(height * 0.91)}" fill="#0d3b2e" font-family="Arial, sans-serif" font-size="${Math.round(height * 0.026)}" font-weight="600" opacity="0.70">Lecture des notes, de l’intensité et de l’équilibre</text>
</svg>`);

  const output = await sharp(svg).webp({ quality: 82, effort: 6 }).toBuffer();
  writeIfChanged(outputFile, output);

  return {
    src: outputUrl,
    width,
    height,
    bytes: output.length,
  };
}

function publicPath(url: string) {
  return resolve(publicDir, decodeURIComponent(url).replace(/^\/+/, ""));
}

function writeIfChanged(file: string, buffer: Buffer) {
  if (existsSync(file) && readFileSync(file).equals(buffer)) return;
  writeFileSync(file, buffer);
}

function srcSet(variants: GeneratedVariant[]) {
  return variants.map((variant) => `${variant.src} ${variant.width}w`).join(", ");
}

function normalize(file: string) {
  return relative(process.cwd(), file).replace(/\\/g, "/");
}

function kb(bytes: number) {
  return Math.round(bytes / 1024);
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}

function percent(before: number, after: number) {
  return before > 0 ? `${Math.round(((before - after) / before) * 100)}%` : "0%";
}

function escapeSvg(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
