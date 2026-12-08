import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-reduce-pdf-file-size-for-email-attachments",
  title: "How to Reduce PDF File Size for Email Attachments",
  description: "Why PDFs blow past email size limits, what actually makes them heavy, and how to shrink them below 10MB or 25MB without wrecking the text or scans.",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  authorId: "team",
  tags: ["PDF", "How-to", "Compression"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              You finish a contract, a portfolio, or a scanned form, hit{" "}
              <strong>attach</strong> in your email, and get bounced back with the
              dreaded &ldquo;attachment too large&rdquo; message. PDFs are the usual
              culprit, and the reason is almost never the text &mdash; it is the images
              buried inside. The good news is that most oversized PDFs can be cut by
              half or more while the document still looks clean. This guide explains
              where the weight comes from and how to get under common email limits
              without turning your file into mush.
            </p>

            <h2 id="email-limits">The size limits you are fighting</h2>
            <p>
              Every mail provider caps attachment size, and the numbers are smaller
              than people expect. Gmail and Outlook both allow up to{" "}
              <strong>25&nbsp;MB</strong> per message, but that limit applies to the
              <em>encoded</em> message &mdash; attachments are inflated by roughly 33%
              when they are MIME-encoded, so a 25&nbsp;MB cap really means about
              20&nbsp;MB of actual file. Many corporate mail servers are stricter still,
              rejecting anything over <strong>10&nbsp;MB</strong>. If you are sending to
              an unknown recipient, aiming under <strong>10&nbsp;MB</strong> is the safe
              target that gets through almost everywhere.
            </p>
            <p>
              Portals and government upload forms are tighter again &mdash; many cap
              individual PDFs at 2 to 4&nbsp;MB. If that is your situation, our dedicated
              guide on{" "}
              <Link href="/blog/compress-pdf-for-ircc">compressing a PDF for IRCC</Link>{" "}
              walks through hitting a hard limit without losing legibility.
            </p>

            <h2 id="what-makes-pdfs-big">What actually makes a PDF big</h2>
            <p>
              A PDF full of ordinary text is tiny &mdash; a 40-page text document can
              weigh well under a megabyte. When a PDF balloons to 20, 50, or
              100&nbsp;MB, the weight is almost always coming from one of a few sources:
            </p>
            <ul>
              <li>
                <strong>Scanned pages.</strong> A scanner saves each page as a
                full-resolution photograph. A single color scan at 600&nbsp;DPI can be
                several megabytes on its own, so a 20-page scanned document easily
                crosses 40&nbsp;MB.
              </li>
              <li>
                <strong>High-resolution embedded images.</strong> Photos dragged in
                straight from a camera or phone keep their full pixel dimensions even
                when they are displayed small on the page.
              </li>
              <li>
                <strong>Embedded fonts.</strong> Full font files bundled into the
                document add overhead, especially when several fonts are embedded in
                their entirety rather than subset to the characters actually used.
              </li>
              <li>
                <strong>Hidden bloat.</strong> Thumbnails, revision history, form data,
                and metadata left over from the authoring tool.
              </li>
            </ul>
            <p>
              We dig into this in more detail in{" "}
              <Link href="/blog/why-is-my-pdf-so-big">why is my PDF so big</Link>, but
              the headline is simple: if your PDF is heavy, look at the images first.
            </p>

            <h2 id="the-fastest-fix">The fastest fix: run it through a compressor</h2>
            <p>
              Before you start manually re-exporting anything, try the one-step
              approach. A PDF compressor re-encodes the embedded images at a sensible
              resolution and quality, subsets the fonts, and strips the leftover
              metadata &mdash; all in one pass. For the majority of documents this
              alone gets you comfortably under 10&nbsp;MB.
            </p>
            <p>
              Drop your file into the{" "}
              <Link href="/pdf-compressor">PDF compressor</Link> and it processes
              entirely in your browser &mdash; nothing is uploaded to a server, which
              matters a great deal when the document is a signed contract, a tax form,
              or anything with personal information. You see the new size immediately
              and can dial the setting up or down until it fits.
            </p>

            <h2 id="downsample-scans">Downsampling: the big win for scans</h2>
            <p>
              The single most effective lever for a scanned PDF is{" "}
              <strong>downsampling</strong> the page images. Scanners often capture at
              300 to 600&nbsp;DPI, but a document that will only ever be read on screen
              or printed on an ordinary office printer looks perfectly sharp at{" "}
              <strong>150&nbsp;DPI</strong>. Because image data scales with the square
              of resolution, dropping from 600 to 150&nbsp;DPI can cut the image weight
              to a sixteenth of its original size.
            </p>
            <p>
              A sensible rule of thumb:
            </p>
            <ul>
              <li>
                <strong>150&nbsp;DPI</strong> &mdash; fine for on-screen reading and
                everyday email. This is the setting to reach for first.
              </li>
              <li>
                <strong>200&ndash;300&nbsp;DPI</strong> &mdash; use when the recipient
                will print the document or needs to zoom into fine print.
              </li>
              <li>
                <strong>Keep the original</strong> &mdash; for legal or archival copies
                where every detail must be preserved, store the full-resolution master
                and only send the compressed version.
              </li>
            </ul>

            <h2 id="color-vs-grayscale">Convert color scans to grayscale</h2>
            <p>
              If you scanned a black-and-white document in color mode &mdash; which
              scanners frequently default to &mdash; every page is storing three color
              channels it does not need. Converting those scans to{" "}
              <strong>grayscale</strong>, or even pure black-and-white for text-only
              pages, removes two-thirds of the color data at a stroke. For a signed
              form or a printed letter this is often invisible to the reader while
              slashing the file size. Reserve full color for pages that genuinely
              contain it, like photos, charts, or color-coded diagrams.
            </p>

            <h2 id="export-settings">Export smaller from the source when you can</h2>
            <p>
              If you are the one creating the PDF &mdash; from Word, Google Docs,
              InDesign, or a slide deck &mdash; you can prevent the bloat before it
              happens. A few habits help:
            </p>
            <ul>
              <li>
                <strong>Resize images before placing them.</strong> Shrinking a
                4000-pixel photo to the size it actually appears on the page, using the{" "}
                <Link href="/image-compressor">image compressor</Link> first, keeps
                the PDF lean from the start.
              </li>
              <li>
                <strong>Choose a &ldquo;smallest file size&rdquo; or &ldquo;web&rdquo;
                export preset</strong> rather than &ldquo;high quality print&rdquo; when
                the document is for screen use.
              </li>
              <li>
                <strong>Subset your fonts.</strong> Most export dialogs have an option
                to embed only the characters used, which is far smaller than embedding
                the whole typeface.
              </li>
              <li>
                <strong>Flatten before exporting</strong> if your tool kept layers,
                comments, or form fields you no longer need.
              </li>
            </ul>

            <h2 id="split-the-file">Split or link instead of forcing it smaller</h2>
            <p>
              Sometimes a document genuinely has to stay large &mdash; a high-detail
              portfolio or a technical report full of figures. Rather than compress it
              into blurriness, consider two alternatives. You can{" "}
              <strong>split the PDF</strong> into logical parts and send them across a
              couple of emails, keeping each under the limit. Or you can upload the
              file to a storage service and send a <strong>link</strong> instead;
              every major mail provider nudges you toward this for oversized
              attachments anyway. Compression and splitting are not mutually exclusive
              &mdash; shrink first, then split only if you still need to.
            </p>

            <h2 id="privacy">A word on privacy</h2>
            <p>
              Many free &ldquo;compress PDF&rdquo; websites work by uploading your
              document to their servers, processing it there, and handing back a link.
              For a throwaway flyer that is fine, but for anything containing a
              signature, an address, financial figures, or medical information, you are
              handing a stranger&rsquo;s server a copy of a sensitive file. Browser-based
              tools avoid this entirely because the compression runs on your own
              machine. If you want to understand the mechanics, we cover it in{" "}
              <Link href="/blog/how-client-side-file-compression-works">how client-side
              file compression works</Link>.
            </p>

            <h2 id="recap">The short version</h2>
            <p>
              To get a PDF under an email limit: run it through the{" "}
              <Link href="/pdf-compressor">PDF compressor</Link> first, downsample
              scanned pages to around 150&nbsp;DPI, convert color scans to grayscale
              when there is no real color to keep, and resize images before you build
              the document. Aim under 10&nbsp;MB to clear almost any inbox, and if the
              file still will not shrink enough, split it or share a link rather than
              destroying the quality. Everything you need runs in your browser, so the
              document never leaves your device along the way.
            </p>
    </>
  );
}
