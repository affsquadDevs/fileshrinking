import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-images-for-etsy-and-online-marketplaces",
  title: "How to Compress Product Photos for Etsy and Online Marketplaces",
  description: "Meet Etsy, eBay, Amazon, and Shopify image rules without blurry listings: the right dimensions, formats, file-size limits, and a simple prep workflow.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  authorId: "team",
  tags: ["Images", "How-to", "Compression"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              If you sell online, your photos do two jobs at once: they have to look
              crisp enough to convince a buyer, and they have to satisfy the upload
              rules of whatever marketplace you are listing on. Those two goals pull in
              opposite directions. Buyers want big, zoomable, detailed images; the
              platform wants files small enough to serve fast to millions of shoppers.
              The good news is that with a little preparation you can comfortably have
              both &mdash; sharp listings that upload without errors and load quickly on
              a phone. This guide walks through the real requirements and a repeatable
              workflow.
            </p>

            <h2 id="why-marketplaces-are-picky">Why marketplaces are picky about images</h2>
            <p>
              Every large marketplace re-processes the images you upload. When you add
              a photo to Etsy or Amazon, the platform generates its own set of resized
              thumbnails, zoom crops, and mobile variants from your original. That means
              two things. First, there is a <strong>minimum</strong> size you must hit
              so their zoom feature has enough pixels to work with. Second, there is a
              <strong>maximum</strong> file size and dimension so their pipeline is not
              chewing through needlessly huge uploads. Send a file that is too small and
              zoom looks soft; send one that is enormous and you get a rejection or a
              painfully slow upload on a weak connection.
            </p>
            <p>
              The sweet spot is a file that is large enough in dimensions to satisfy
              zoom, but compressed efficiently so the byte count stays modest. That is
              exactly the gap a good prep step fills.
            </p>

            <h2 id="the-numbers">The numbers that actually matter</h2>
            <p>
              Requirements shift over time and differ by platform, so always confirm
              against current documentation. As a practical set of targets that works
              across the major marketplaces in 2026:
            </p>
            <ul>
              <li>
                <strong>Etsy</strong> recommends the shortest side be around
                2000&nbsp;pixels, with files up to roughly 20&nbsp;MB. In practice a
                2000&ndash;3000&nbsp;pixel longest edge is plenty.
              </li>
              <li>
                <strong>eBay</strong> wants photos at least 500&nbsp;pixels on the
                longest side, but rewards larger images with a zoom feature; aim for
                1600&nbsp;pixels or more.
              </li>
              <li>
                <strong>Amazon</strong> requires the longest side to be at least
                1000&nbsp;pixels to enable zoom, and recommends around
                1600&nbsp;pixels or more for the main image.
              </li>
              <li>
                <strong>Shopify</strong> and most standalone stores are flexible, but
                for speed you rarely want to serve more than about 2048&nbsp;pixels.
              </li>
            </ul>
            <p>
              Notice the pattern: <strong>a longest edge of roughly 2000&nbsp;pixels
              satisfies essentially every platform&rsquo;s zoom requirement</strong>
              while keeping the file reasonable. That single dimension is the anchor for
              the whole workflow.
            </p>

            <h2 id="pick-a-format">Pick the right format for product photos</h2>
            <p>
              Most marketplaces accept JPEG and PNG, and some now accept WebP. For the
              vast majority of product photography, <strong>JPEG is the correct
              choice</strong>: it is universally supported, it handles the smooth tones
              and textures of real objects well, and it compresses to a fraction of a
              PNG&rsquo;s size. Reserve <strong>PNG</strong> for the cases where it
              genuinely helps &mdash; graphics with text, flat-color labels, or images
              that need a transparent background (some platforms require a pure white
              background for the main image anyway, in which case transparency is moot).
            </p>
            <p>
              If your store is self-hosted and you control how images are served, WebP
              can shave another 25&ndash;35% off the file size with no visible
              difference. See our{" "}
              <Link href="/blog/jpeg-vs-png-vs-webp-vs-avif">format comparison</Link>{" "}
              for a deeper breakdown of when each one wins. But when you are uploading
              directly to a marketplace, stick with JPEG unless their documentation
              explicitly recommends otherwise.
            </p>

            <h2 id="the-workflow">A simple four-step prep workflow</h2>
            <p>
              Here is a routine you can run on every product photo before it goes live.
              It takes under a minute once you have done it a couple of times, and it
              produces consistent, fast-loading listings.
            </p>
            <h3 id="step-crop">1. Crop to a consistent shape</h3>
            <p>
              Decide on one aspect ratio &mdash; square (1:1) is the safest default
              because it fills grid thumbnails cleanly on almost every platform &mdash;
              and crop all your photos to match. Consistent framing makes a shop look
              professional and prevents the platform from adding awkward letterbox bars.
            </p>
            <h3 id="step-resize">2. Resize the longest edge to ~2000&nbsp;px</h3>
            <p>
              This is the biggest single lever on file size. A modern camera or phone
              shoots at 4000&nbsp;pixels or more, and file size scales with the
              <em>area</em> of the image &mdash; so halving the dimensions cuts the byte
              count to roughly a quarter. Drop the longest edge to about
              2000&nbsp;pixels with the{" "}
              <Link href="/image-resizer">image resizer</Link> and you lose nothing a
              buyer will ever see, because the platform was going to down-scale it
              anyway.
            </p>
            <h3 id="step-compress">3. Compress at quality 80&ndash;85</h3>
            <p>
              Product photos need to hold up to zoom, so do not crank the compression
              too hard. Export at <strong>quality 80 to 85</strong> &mdash; high enough
              to keep fabric texture, metal highlights, and fine edges clean, low enough
              to shed most of the weight. Run the file through the{" "}
              <Link href="/image-compressor">image compressor</Link>, check the result
              at full size, and only lower the quality if you still need a smaller file.
            </p>
            <h3 id="step-check">4. Check the final size and metadata</h3>
            <p>
              After resize plus compression, a 2000-pixel product JPEG typically lands
              somewhere between 300&nbsp;KB and 1&nbsp;MB &mdash; comfortably under every
              marketplace limit. That is also small enough to upload reliably from a
              phone on mobile data, which matters if you list on the go.
            </p>

            <h2 id="batch-it">Batch it when you have a whole listing to prep</h2>
            <p>
              Most listings need five to ten photos, and a shop can have dozens of
              listings. Processing them one at a time is a slog. The trick is to apply
              the same resize-and-compress settings to the entire batch at once, so
              every image comes out at the same dimensions and quality. Our{" "}
              <Link href="/blog/how-to-batch-compress-many-images-at-once">guide to
              batch compressing images</Link> covers how to do this efficiently without
              uploading anything &mdash; useful when you are refreshing a whole catalog
              before a sale.
            </p>

            <h2 id="mistakes">Common mistakes that hurt listings</h2>
            <ul>
              <li>
                <strong>Uploading straight from the camera.</strong> A raw 8&nbsp;MB
                phone photo uploads slowly, sometimes fails, and gets re-compressed by
                the platform anyway &mdash; so you lose quality <em>twice</em>.
              </li>
              <li>
                <strong>Over-compressing to hit a tiny size.</strong> Zoom is where
                buyers inspect stitching, grain, and finish. Quality 60 saves a little
                but introduces blocky artifacts that make an item look cheap.
              </li>
              <li>
                <strong>Mixing formats and shapes.</strong> A grid of mismatched
                aspect ratios and random backgrounds reads as amateur. Pick one crop
                and one background style and stick to them.
              </li>
              <li>
                <strong>Re-saving an already-compressed image.</strong> Editing and
                re-exporting a JPEG repeatedly stacks up generation loss. Always start
                from your highest-quality original and compress once.
              </li>
            </ul>

            <h2 id="privacy">A note on privacy</h2>
            <p>
              Product photos often carry embedded metadata &mdash; GPS coordinates from
              where the shot was taken (sometimes your home studio), camera serial
              numbers, and timestamps. You usually do not want that attached to a public
              listing. Compressing and re-exporting an image typically strips most of
              this metadata as a side effect, which is a quiet bonus. And because every
              tool on FileShrinking runs entirely in your browser, your photos are never
              uploaded to a server during prep &mdash; they only leave your device when
              <em>you</em> choose to post them.
            </p>

            <h2 id="recap">The quick recap</h2>
            <p>
              For clean, fast, policy-compliant marketplace listings: crop to a
              consistent shape, resize the longest edge to around 2000&nbsp;pixels,
              export as JPEG at quality 80&ndash;85, and confirm the file lands under
              the platform&rsquo;s limit. Work from your original, batch the whole
              listing at once, and keep the masters so you can re-export if a platform
              changes its rules. Try the workflow now with the{" "}
              <Link href="/image-resizer">image resizer</Link> and{" "}
              <Link href="/image-compressor">image compressor</Link> &mdash; no
              uploads, no accounts, and nothing leaves your device.
            </p>
    </>
  );
}
