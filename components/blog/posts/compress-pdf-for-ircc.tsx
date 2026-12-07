import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "compress-pdf-for-ircc",
  title: "How to Compress a Scanned PDF for IRCC’s 4 MB Limit",
  description:
    "Get a scanned supporting PDF under IRCC’s 4 MB limit. Compare real before-and-after files and check that every page stays readable.",
  datePublished: "2026-12-07",
  authorId: "team",
  tags: ["PDF", "How-to"],
  readingMinutes: 4,
};

const examplePath = "/examples/ircc-pdf";

export default function Content() {
  return (
    <>
      <p>
        If your IRCC upload field allows 4 MB and your scanned supporting PDF is
        too large, keep the original and make a compressed copy. Start with
        Balanced in the <Link href="/pdf-compressor">PDF compressor</Link>.
        Download the result, check its exact size on your device, then open it
        and check every page before submitting.
      </p>

      <h2 id="check-the-limit">Check your upload field’s limit</h2>
      <p>
        Immigration, Refugees and Citizenship Canada (IRCC) lists a 4 MB
        per-file limit for its secure account, online citizenship application,
        asylum portal and Permanent Residence Portal. The IRCC Portal, including
        its new version, lists 5 MB per file. Some applications can have a limit
        as low as 2 MB. Check the field where you plan to submit the document.
        For a 4 MB field, aim for a little below 4,000,000 bytes so you have room
        below the cap even if your device rounds the display.
        {" "}<a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1123">IRCC’s account limits</a>
        {" · "}<a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1213&amp;top=23">IRCC’s file-size guidance</a>
      </p>

      <h2 id="compress-and-check">Compress and check the downloaded copy</h2>
      <ol>
        <li>
          Open the <Link href="/pdf-compressor">PDF compressor</Link>, select
          Balanced, then add your original PDF. FileShrinking processes the
          document in your browser.
        </li>
        <li>
          Download the result and give the copy a distinct name so you can
          tell it apart from the original. Open Properties on Windows or Get
          Info on macOS and look for the file size in bytes.
        </li>
        <li>
          If the result is still too large, select Smallest and use Re-compress
          to process the original file again. If Balanced is comfortably under
          the limit but the small print looks soft, try High quality on the
          original and check the size again.
        </li>
        <li>
          Compare the copy with the original. Check the page count and order,
          then zoom in on small dates, reference numbers, stamps and page edges.
          Use the clearest copy that fits and contains every required page.
        </li>
      </ol>

      <h2 id="measured-example">Four-page scan before and after compression</h2>
      <p>
        We made a synthetic four-page PDF with one 2,000 × 2,600 pixel JPEG on
        each page. The pages contain fictional reference numbers and small print
        so you can test legibility. We ran Balanced on the original in Chromium
        on December 7, 2026.
      </p>
      <table>
        <caption>Exact downloaded sizes for the same scan</caption>
        <thead>
          <tr>
            <th scope="col">Version</th>
            <th scope="col">Size in bytes</th>
            <th scope="col">Under 4 MB</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <a href={`${examplePath}/original.pdf`} download>Original sample</a>
            </th>
            <td>5,327,688</td>
            <td>No</td>
          </tr>
          <tr>
            <th scope="row">
              <a href={`${examplePath}/balanced.pdf`} download>Balanced sample</a>
            </th>
            <td>704,635</td>
            <td>Yes</td>
          </tr>
        </tbody>
      </table>
      <p>
        To compare the downloads, open page 4 and zoom in on the last row.
        Check that you can distinguish the zero from the letter O and the one
        from the letter I. Use the same check on the smallest details in your
        own scan.
      </p>

      <h2 id="still-too-large">If the PDF still exceeds the limit</h2>
      <p>
        The presets adjust JPEG quality and cap the longest side of eligible
        images at 2,400, 1,600 or 1,200 pixels respectively. The tool has no
        target-size field. It can skip images encoded in other formats or
        images with transparency, and keeps the original if rewriting the
        file saves no space. It also leaves scanned text as an image. If a
        scan barely shrinks or a text-heavy PDF stays large, see{" "}
        <Link href="/blog/why-is-my-pdf-so-big">what can make a PDF large</Link>.
      </p>
      <p>
        If you have the editable source, try its smaller-PDF export setting.
        For a paper document, scan a fresh copy at a lower resolution and
        keep colour where it carries information. Follow the upload field’s
        instructions for page grouping and file type. Use this workflow for
        scanned supporting documents and keep any interactive or digitally
        signed originals intact.
      </p>
    </>
  );
}
