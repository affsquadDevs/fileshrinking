import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-compress-files-for-email-attachment-limits",
  title: "How to Compress Files to Fit Email Attachment Limits",
  description: "Gmail, Outlook, and iCloud attachment limits explained, why your file is really too big, and how to shrink PDFs, photos, and video to fit under the cap.",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  authorId: "team",
  tags: ["How-to", "Compression", "PDF"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              Few errors are as quietly frustrating as hitting send and watching your
              email bounce back with &ldquo;attachment too large.&rdquo; You compressed
              it, you think &mdash; or you did not realize you needed to. Email was
              never designed to move large files, and every provider enforces a size
              cap. The good news is that almost any attachment can be made to fit with
              a few minutes of work. This guide covers the real limits, why your file
              is bigger than you expect, and how to shrink each common type to slide
              under the cap.
            </p>

            <h2 id="the-limits">What the actual attachment limits are</h2>
            <p>
              The number you need to beat depends on your provider, and there is an
              important catch: the limit applies to the <em>encoded</em> message, not
              the raw file. Email attachments are wrapped in a text encoding called
              Base64 that inflates binary data by roughly <strong>33%</strong>. So a
              &ldquo;25&nbsp;MB&rdquo; limit really means your file needs to be around
              <strong>18&ndash;20&nbsp;MB</strong> before encoding to be safe.
            </p>
            <ul>
              <li>
                <strong>Gmail</strong> &mdash; 25&nbsp;MB per message. Attach something
                larger and it automatically offers a Google Drive link instead.
              </li>
              <li>
                <strong>Outlook / Microsoft 365</strong> &mdash; 20&nbsp;MB for
                Outlook.com, often 25&nbsp;MB for Microsoft 365, though organizations
                can set their own lower limits.
              </li>
              <li>
                <strong>iCloud Mail</strong> &mdash; 20&nbsp;MB, with Mail Drop
                stepping in for larger files via an iCloud link.
              </li>
              <li>
                <strong>Yahoo</strong> &mdash; 25&nbsp;MB per message.
              </li>
            </ul>
            <p>
              Just as important: the recipient&rsquo;s server has its own limit too,
              and the <strong>smaller of the two</strong> wins. A corporate mail
              server might reject anything over 10&nbsp;MB regardless of what your
              provider allows. When in doubt, aiming for under 10&nbsp;MB keeps you
              safe almost everywhere.
            </p>

            <h2 id="why-too-big">Why your file is bigger than you think</h2>
            <p>
              Before shrinking anything, it helps to know where the weight comes from,
              because the fix is different for each:
            </p>
            <ul>
              <li>
                <strong>PDFs</strong> are usually bloated by high-resolution images
                embedded inside them &mdash; especially scanned documents, where every
                page is a full photograph. Our breakdown of{" "}
                <Link href="/blog/why-is-my-pdf-so-big">why PDFs get so big</Link>{" "}
                goes deeper here.
              </li>
              <li>
                <strong>Photos</strong> from a modern phone are 4000+ pixels wide and
                several megabytes each; attach a handful and you blow past the limit
                instantly.
              </li>
              <li>
                <strong>Video</strong> is the worst offender. A minute of phone video
                can be 100&nbsp;MB or more, far beyond any email cap. See{" "}
                <Link href="/blog/why-is-my-phone-video-so-large">why phone video is
                so large</Link>{" "}
                for the reasons.
              </li>
            </ul>
            <p>
              Knowing which of these you are dealing with tells you which lever to
              pull. Let us take them one at a time.
            </p>

            <h2 id="pdfs">Shrinking PDFs for email</h2>
            <p>
              For most PDFs, the size is dominated by images, so compressing those is
              the fastest path under the cap. A document that is mostly text will
              barely budge &mdash; text is already tiny &mdash; but a scanned contract
              or an image-heavy report can often drop by half or more.
            </p>
            <p>
              Run the file through the{" "}
              <Link href="/pdf-compressor">PDF compressor</Link>, which downsamples and
              re-encodes the embedded images while leaving the text and layout intact.
              For scanned documents, lowering the image resolution to around 150&nbsp;
              DPI is plenty for on-screen reading and email, and it dramatically cuts
              size. If your PDF is a stack of photos, the deeper walkthrough in{" "}
              <Link href="/blog/how-to-reduce-pdf-file-size-for-email-attachments">how
              to reduce PDF file size for email attachments</Link>{" "}
              covers the specifics. Also consider whether you need the whole document
              &mdash; sending only the relevant pages is the simplest reduction of all.
            </p>

            <h2 id="photos">Shrinking photos for email</h2>
            <p>
              Photos are the easiest win because they are almost always far larger
              than the recipient will ever view them. Two moves handle nearly every
              case:
            </p>
            <ul>
              <li>
                <strong>Resize the dimensions.</strong> Nobody reads an email
                attachment at 4000 pixels. Resizing the longest edge to
                1600&ndash;2000 pixels keeps it sharp on any screen while cutting the
                file to a fraction of the original.
              </li>
              <li>
                <strong>Re-export at quality 75&ndash;85.</strong> At that range the
                image looks identical to the eye but sheds most of its weight.
              </li>
            </ul>
            <p>
              The <Link href="/image-compressor">image compressor</Link> does both at
              once, and because it runs in your browser you can compare settings
              instantly. If you are attaching many photos, do not compress them one by
              one &mdash; our guide on{" "}
              <Link href="/blog/how-to-batch-compress-many-images-at-once">batch
              compressing many images</Link>{" "}
              shows how to process a whole folder at once. And if sheer count is the
              problem, zipping the compressed images into a single archive keeps the
              message tidy, though it will not shrink already-compressed JPEGs much
              further.
            </p>

            <h2 id="video">Shrinking video for email</h2>
            <p>
              Video is the one type that often cannot fit, no matter how hard you
              compress &mdash; and that is fine to know up front. A short clip can be
              squeezed under the cap; a multi-minute one usually cannot without
              destroying it.
            </p>
            <p>
              For clips you <em>can</em> shrink, the biggest levers are resolution and
              bitrate. Dropping a 4K or 1080p clip to <strong>720p</strong> and
              lowering the bitrate can cut size by 80% or more, which is often enough
              for a 30-second clip to fit. The{" "}
              <Link href="/video-compressor">video compressor</Link> handles this in
              the browser, and{" "}
              <Link href="/blog/what-is-bitrate-and-how-it-affects-file-size">our
              explainer on bitrate</Link>{" "}
              explains exactly why that works. For anything longer, accept reality and
              send a link instead &mdash; which is the next section.
            </p>

            <h2 id="when-not-to-attach">When to send a link instead</h2>
            <p>
              Sometimes the right call is not to attach the file at all. If your
              compressed result is still over the limit, or you are sending a large
              video or a big batch of files, a shared link is cleaner and more
              reliable:
            </p>
            <ul>
              <li>
                <strong>Cloud storage links</strong> &mdash; Google Drive, OneDrive,
                Dropbox, or iCloud let you share a file of any size and let the
                recipient download on demand. Gmail and iCloud do this automatically
                when you exceed the cap.
              </li>
              <li>
                <strong>It survives forwarding.</strong> A 20&nbsp;MB attachment
                forwarded to five people becomes 100&nbsp;MB of mailbox storage; a link
                stays a link.
              </li>
              <li>
                <strong>You keep control.</strong> You can revoke access, update the
                file, or see that it was downloaded &mdash; none of which an
                attachment allows.
              </li>
            </ul>
            <p>
              A sensible rule of thumb: compress and attach anything that comfortably
              fits under 10&nbsp;MB, and share a link for anything larger.
            </p>

            <h2 id="privacy">A note on privacy</h2>
            <p>
              Many &ldquo;free online compressor&rdquo; sites upload your file to their
              servers to do the work &mdash; which means your contract, your medical
              scan, or your family video passes through a stranger&rsquo;s computer.
              Every tool on FileShrinking runs <strong>entirely in your browser</strong>,
              so the file you are trying to email never leaves your device. If you are
              curious how that is possible, our post on{" "}
              <Link href="/blog/is-it-safe-to-compress-files-online">whether it is safe
              to compress files online</Link>{" "}
              explains the difference.
            </p>

            <h2 id="recap">Putting it together</h2>
            <p>
              Email limits are real but rarely a dead end. Remember that Base64
              encoding adds about a third, so aim for a few megabytes below the stated
              cap &mdash; and under 10&nbsp;MB to be safe for any recipient. Compress
              the right way for the file type: squeeze the embedded images in PDFs,
              resize and re-export photos, and drop the resolution of short video. When
              the result still will not fit, send a cloud link instead. Shrink it in
              your browser with the{" "}
              <Link href="/pdf-compressor">PDF</Link>,{" "}
              <Link href="/image-compressor">image</Link>, and{" "}
              <Link href="/video-compressor">video</Link> compressors &mdash; no
              uploads, no accounts, and nothing leaves your device.
            </p>
    </>
  );
}
