import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "why-is-my-scanned-document-so-large",
  title: "Why Is My Scanned Document So Large (and How to Fix It)",
  description: "Scans balloon to tens of megabytes because every page is stored as a high-resolution image. Here is why that happens and how to shrink scans without losing legibility.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  authorId: "team",
  tags: ["PDF", "How-to", "Compression"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              You scan a three-page letter and end up with a 25&nbsp;MB file. You scan a
              receipt and it is somehow 8&nbsp;MB. Meanwhile the same documents typed
              out as plain text would weigh a few kilobytes. If scanned PDFs always
              seem absurdly heavy compared to &ldquo;normal&rdquo; documents, you are
              not imagining it &mdash; and the reason comes down to one simple fact
              about how scanners work. This article explains what is actually inside a
              scan, why it gets so big, and how to bring it back down to a sensible
              size while keeping every word readable.
            </p>

            <h2 id="scans-are-images">A scan is a stack of photographs, not text</h2>
            <p>
              The crucial thing to understand is that a scanner does not read your
              document &mdash; it <strong>photographs</strong> it. Each page becomes a
              full-color raster image, exactly like a photo, and those images are
              wrapped inside a PDF container. So even a page that is 99% white space
              with a few lines of black text is stored as millions of individual
              pixels, most of them describing the blank paper in exhaustive detail.
            </p>
            <p>
              This is why a typed PDF exported from a word processor can be tiny while a
              scan of the <em>same</em> page is enormous. The typed version stores the
              actual letters as compact text and font instructions; the scan stores a
              picture of the letters. Once you know a scan is really a photo album in
              disguise, every other cause of bloat makes sense.
            </p>

            <h2 id="dpi">The DPI trap: resolution you will never see</h2>
            <p>
              The single biggest driver of scan size is <strong>DPI</strong> &mdash;
              dots per inch, the resolution the scanner captures at. Many scanners and
              scanning apps default to 600&nbsp;DPI, and some go higher. That sounds
              like a good thing &mdash; more detail! &mdash; but it is wildly more than
              you need for a text document.
            </p>
            <p>
              Because resolution is two-dimensional, doubling the DPI roughly{" "}
              <strong>quadruples</strong> the number of pixels, and therefore the file
              size. A page scanned at 600&nbsp;DPI holds four times the data of the same
              page at 300&nbsp;DPI, and sixteen times a 150&nbsp;DPI scan. Yet for
              reading text on screen or printing on a normal office printer:
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> is perfectly legible for most text
                documents viewed on screen.
              </li>
              <li>
                <strong>300&nbsp;DPI</strong> is the standard for crisp printing and is
                plenty for virtually any everyday document, including those with small
                print.
              </li>
              <li>
                <strong>600&nbsp;DPI and above</strong> is really only needed for
                archival work, fine line art, or OCR on very small type &mdash; and it
                costs you dearly in file size.
              </li>
            </ul>
            <p>
              For the vast majority of scans, dropping from 600 to 300&nbsp;DPI cuts
              the size by about three-quarters with no visible difference when you
              actually read or print the document.
            </p>

            <h2 id="color-mode">Color mode: scanning white paper in full color</h2>
            <p>
              The second big culprit is <strong>color depth</strong>. Many scanners
              capture everything in 24-bit full color by default, which means every
              pixel &mdash; including the vast sea of white background &mdash; is
              described with three color channels. For a black-and-white letter, that
              is a huge amount of data spent recording the fact that the paper is, in
              fact, white.
            </p>
            <ul>
              <li>
                <strong>Black and white (bitonal)</strong> is ideal for plain text
                documents with no photos or colored elements. It is dramatically
                smaller and keeps text sharp.
              </li>
              <li>
                <strong>Grayscale</strong> is a good middle ground for documents with
                shading, pencil marks, or light handwriting that you want to preserve.
              </li>
              <li>
                <strong>Full color</strong> should be reserved for documents where
                color genuinely matters &mdash; highlighted sections, color photos, or
                forms where ink color is significant.
              </li>
            </ul>
            <p>
              Matching the color mode to the content can shrink a scan several times
              over before you touch anything else.
            </p>

            <h2 id="wrong-format">The wrong format inside the wrapper</h2>
            <p>
              There is also a quieter source of bloat: <em>how</em> each page image is
              compressed inside the PDF. Some scanning software stores pages as
              lossless or lightly compressed images, which is fine for a single photo
              but hugely wasteful across dozens of pages. The encoder choice matters as
              much as the resolution. This is one of several reasons PDFs balloon in
              general &mdash; our companion piece on{" "}
              <Link href="/blog/why-is-my-pdf-so-big">why PDFs get so big</Link>{" "}
              breaks down the other common offenders, like duplicated fonts and
              embedded thumbnails.
            </p>

            <h2 id="fix-existing">How to shrink a scan you have already made</h2>
            <p>
              Most of the time you discover the problem <em>after</em> the scan exists
              &mdash; it is already sitting on your drive at 25&nbsp;MB and the email
              form will not take it. You do not need to re-scan. The fix is to
              downsample the images inside the PDF and re-compress them with a more
              efficient encoder, which is exactly what a{" "}
              <Link href="/pdf-compressor">PDF compressor</Link> does. Running a bloated
              scan through it typically reduces the file by 70&ndash;90% because it is
              attacking the exact two problems above &mdash; excessive DPI and
              inefficient image compression &mdash; while leaving the text perfectly
              readable.
            </p>
            <p>
              Because FileShrinking processes everything{" "}
              <strong>in your browser</strong>, this matters especially for scans: the
              documents people scan &mdash; contracts, IDs, medical forms, tax papers
              &mdash; are often deeply personal, and they never leave your device or get
              uploaded to a server. You can shrink a scanned passport or bank statement
              without it touching the internet at all.
            </p>

            <h2 id="scan-better">How to scan smaller in the first place</h2>
            <p>
              If the scan does not exist yet, a few choices prevent the problem
              entirely:
            </p>
            <ul>
              <li>
                <strong>Set the resolution to 300&nbsp;DPI</strong> (or 150 for
                on-screen-only documents) instead of leaving it at the 600&nbsp;DPI
                default.
              </li>
              <li>
                <strong>Choose black-and-white or grayscale</strong> for text
                documents, saving full color for pages that truly need it.
              </li>
              <li>
                <strong>Scan straight to PDF</strong> rather than saving each page as a
                separate full-resolution image and stitching them together later.
              </li>
              <li>
                <strong>Use your phone&rsquo;s document scanner</strong> if you have
                one &mdash; modern scanning apps crop, flatten, and compress pages far
                more intelligently than many flatbed defaults.
              </li>
            </ul>

            <h2 id="legibility">Will compression make my scan unreadable?</h2>
            <p>
              This is the fear that keeps people sending 25&nbsp;MB files, and it is
              mostly unfounded. The reason is the same one that makes lossy image
              compression work so well: you are removing detail the eye and the printer
              were never going to resolve anyway. A scan reduced from 600 to
              300&nbsp;DPI still has twice the resolution of a typical screen and
              matches a standard printer exactly. The savings come from throwing out
              invisible excess, not from blurring your text. If you want the deeper
              reasoning, our explainer on{" "}
              <Link href="/blog/lossy-vs-lossless-compression">
                lossy versus lossless compression
              </Link>{" "}
              covers where each one belongs &mdash; and for text-only scans, lossless
              or bitonal modes can keep every edge razor-sharp.
            </p>

            <h2 id="recap">The short version</h2>
            <p>
              Scans are large because every page is stored as a high-resolution
              photograph, usually at far more DPI and color depth than the content
              needs. To fix a scan you already have, run it through a{" "}
              <Link href="/pdf-compressor">PDF compressor</Link> to downsample and
              re-encode the page images &mdash; often cutting the file by 80% with no
              loss of legibility. To avoid the problem next time, scan at 300&nbsp;DPI
              in black-and-white or grayscale for text documents. Either way, your
              pages stay readable and your inbox stays happy.
            </p>
            <p>
              Got an oversized scan right now? Drop it into the{" "}
              <Link href="/pdf-compressor">PDF compressor</Link> and watch it shrink
              &mdash; entirely in your browser, with nothing uploaded and no account
              required.
            </p>
    </>
  );
}
