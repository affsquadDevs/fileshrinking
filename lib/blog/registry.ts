import type { BlogPost, BlogPostModule } from "@/lib/blog/types";

// Each post is a module exporting `meta` + a default Content component.
// Add new posts here. (Explicit imports so the bundler can tree-shake and
// types stay sound — no dynamic globbing.)
import * as lossyVsLossless from "@/components/blog/posts/lossy-vs-lossless";
import * as jpegVsPngVsWebpVsAvif from "@/components/blog/posts/jpeg-vs-png-vs-webp-vs-avif";
import * as compressImagesWithoutLosingQuality from "@/components/blog/posts/compress-images-without-losing-quality";
import * as compressPdfForIrcc from "@/components/blog/posts/compress-pdf-for-ircc";
import * as whyIsMyPdfSoBig from "@/components/blog/posts/why-is-my-pdf-so-big";
import * as howToCompressVideoForEmailAndWeb from "@/components/blog/posts/how-to-compress-video-for-email-and-web";
import * as bestImageFormatsForTheWeb2026 from "@/components/blog/posts/best-image-formats-for-the-web-2026";
import * as whatIsWebp from "@/components/blog/posts/what-is-webp-and-should-you-use-it";
import * as howToCompressAudioFiles from "@/components/blog/posts/how-to-compress-audio-files";
import * as howClientSideCompressionWorks from "@/components/blog/posts/how-client-side-file-compression-works";
import * as isItSafeToCompressFilesOnline from "@/components/blog/posts/is-it-safe-to-compress-files-online";
import * as mp4VsWebmVsMovVsMkv from "@/components/blog/posts/mp4-vs-webm-vs-mov-vs-mkv";
import * as howToReducePdfFileSizeForEmailAttachments from "@/components/blog/posts/how-to-reduce-pdf-file-size-for-email-attachments";
import * as whatIsBitrateAndHowItAffectsFileSize from "@/components/blog/posts/what-is-bitrate-and-how-it-affects-file-size";
import * as howToBatchCompressManyImagesAtOnce from "@/components/blog/posts/how-to-batch-compress-many-images-at-once";
import * as whyIsMyPhoneVideoSoLarge from "@/components/blog/posts/why-is-my-phone-video-so-large";
import * as howToCompressGifsAndWhenToUseVideoInstead from "@/components/blog/posts/how-to-compress-gifs-and-when-to-use-video-instead";
import * as howToCompressFilesForEmailAttachmentLimits from "@/components/blog/posts/how-to-compress-files-for-email-attachment-limits";
import * as howToCompressImagesForFasterWordpressSites from "@/components/blog/posts/how-to-compress-images-for-faster-wordpress-sites";
import * as howToCompressPowerpointAndSlideDecks from "@/components/blog/posts/how-to-compress-powerpoint-and-slide-decks";
import * as howToCompressFilesForOnlineFormsAndUploads from "@/components/blog/posts/how-to-compress-files-for-online-forms-and-uploads";
import * as whyIsMyScannedDocumentSoLarge from "@/components/blog/posts/why-is-my-scanned-document-so-large";
import * as howToCompressImagesForFasterEmailNewsletters from "@/components/blog/posts/how-to-compress-images-for-faster-email-newsletters";
import * as howToCompressFilesForWhatsappAndMessagingApps from "@/components/blog/posts/how-to-compress-files-for-whatsapp-and-messaging-apps";
import * as howToChooseVideoResolutionAndFpsForSmallerFiles from "@/components/blog/posts/how-to-choose-video-resolution-and-fps-for-smaller-files";
import * as howToPasswordProtectAndSecureAPdf from "@/components/blog/posts/how-to-password-protect-and-secure-a-pdf";
import * as howToCompressImagesForEtsyAndOnlineMarketplaces from "@/components/blog/posts/how-to-compress-images-for-etsy-and-online-marketplaces";
import * as whatIsACodecAndWhyItMattersForFileSize from "@/components/blog/posts/what-is-a-codec-and-why-it-matters-for-file-size";

const MODULES: BlogPostModule[] = [
  lossyVsLossless,
  jpegVsPngVsWebpVsAvif,
  compressImagesWithoutLosingQuality,
  whyIsMyPdfSoBig,
  compressPdfForIrcc,
  howToCompressVideoForEmailAndWeb,
  bestImageFormatsForTheWeb2026,
  whatIsWebp,
  howToCompressAudioFiles,
  howClientSideCompressionWorks,
  isItSafeToCompressFilesOnline,
  mp4VsWebmVsMovVsMkv,
  howToReducePdfFileSizeForEmailAttachments,
  whatIsBitrateAndHowItAffectsFileSize,
  howToBatchCompressManyImagesAtOnce,
  whyIsMyPhoneVideoSoLarge,
  howToCompressGifsAndWhenToUseVideoInstead,
  howToCompressFilesForEmailAttachmentLimits,
  howToCompressImagesForFasterWordpressSites,
  howToCompressPowerpointAndSlideDecks,
  howToCompressFilesForOnlineFormsAndUploads,
  whyIsMyScannedDocumentSoLarge,
  howToCompressImagesForFasterEmailNewsletters,
  howToCompressFilesForWhatsappAndMessagingApps,
  howToChooseVideoResolutionAndFpsForSmallerFiles,
  howToPasswordProtectAndSecureAPdf,
  howToCompressImagesForEtsyAndOnlineMarketplaces,
  whatIsACodecAndWhyItMattersForFileSize,
].map((m) => m as unknown as BlogPostModule);

export const POSTS: BlogPost[] = MODULES.map((m) => ({
  ...m.meta,
  Content: m.default,
})).sort((a, b) => b.datePublished.localeCompare(a.datePublished));

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function allPostSlugs(): string[] {
  return POSTS.map((p) => p.slug);
}
