import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "how-to-choose-video-resolution-and-fps-for-smaller-files",
  title: "How to Choose Video Resolution and Frame Rate for Smaller Files",
  description: "How resolution and frame rate drive video file size, which settings to pick for the web, messaging, and archives, and how they interact with bitrate and codecs.",
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  authorId: "team",
  tags: ["Video", "How-to", "Compression"],
  readingMinutes: 7,
};

export default function Content() {
  return (
    <>
      <p>
              When a video file is too big, most people reach straight for the bitrate
              slider &mdash; and bitrate does matter. But two settings upstream of it
              quietly decide how much work that bitrate has to do: the
              <strong> resolution</strong> (how many pixels per frame) and the
              <strong> frame rate</strong> (how many frames per second). Get these two
              right for your actual use case and you can cut a file in half before you
              touch anything else, often with no visible loss. Get them wrong and
              you are paying to encode pixels and frames nobody will ever notice.
              Here is how to think about both.
            </p>

            <h2 id="why-resolution-dominates">Why resolution is the biggest lever</h2>
            <p>
              Resolution is usually described by its height &mdash; 1080p, 720p, 480p
              &mdash; but the thing that drives file size is the total pixel count,
              which scales with <em>area</em>. That has a surprising consequence:
              dropping from 1080p (1920&times;1080) to 720p (1280&times;720) does not
              remove a third of the pixels, it removes well over half. A 1080p frame
              holds about 2.07&nbsp;million pixels; a 720p frame holds about
              0.92&nbsp;million. That is why stepping down one resolution tier so often
              produces a dramatic size drop while still looking clean on a phone or in
              an embedded web player.
            </p>
            <p>
              The encoder has to describe every one of those pixels across every
              frame, so fewer pixels per frame means fewer bytes to spend. If your
              video will be watched in a small window &mdash; a product demo on a
              landing page, a clip in a Slack thread, a tutorial embedded at 640px wide
              &mdash; encoding it at 4K is pure waste. The viewer&rsquo;s screen or the
              player will downscale it anyway, throwing away the detail you paid to
              store.
            </p>

            <h2 id="pick-resolution">Pick a resolution for where it will actually play</h2>
            <p>
              Match the resolution to the largest size the video will realistically be
              displayed, not to the size you captured it at:
            </p>
            <ul>
              <li>
                <strong>4K (2160p)</strong> &mdash; only worth keeping for
                large-screen viewing, archival masters, or footage you will crop and
                re-edit. Almost never necessary for sharing or the web.
              </li>
              <li>
                <strong>1080p</strong> &mdash; the sensible default for most online
                video: sharp on laptops and TVs, still reasonable in size.
              </li>
              <li>
                <strong>720p</strong> &mdash; excellent for messaging apps, email,
                screen recordings, and anything that plays in a modest-sized window.
                Often indistinguishable from 1080p on a phone.
              </li>
              <li>
                <strong>480p and below</strong> &mdash; fine for thumbnails, quick
                previews, or hitting a hard size cap when nothing else fits.
              </li>
            </ul>
            <p>
              A good habit: before exporting, check the actual pixel width of the
              container the video will live in. If a page displays your clip at 800px
              wide, there is little point shipping 1920px of width &mdash; 1280px (720p)
              covers you with headroom for high-density displays. When you need to step
              a clip down, the{" "}
              <Link href="/video-compressor">video compressor</Link> lets you change
              resolution and re-encode entirely in your browser, so you can compare the
              output size against the original without uploading the file anywhere.
            </p>

            <h2 id="frame-rate">Frame rate: smoothness you may not need</h2>
            <p>
              Frame rate is the second lever, and it is widely misunderstood. More
              frames per second means smoother motion, but it also means more frames to
              encode &mdash; and the relationship with file size is roughly linear.
              Halving the frame rate removes half the frames the encoder has to
              describe. The question is whether your content actually benefits from the
              extra frames.
            </p>
            <ul>
              <li>
                <strong>24&ndash;30&nbsp;fps</strong> &mdash; the standard range for
                talking-head video, interviews, tutorials, and most online content.
                24&nbsp;fps is the cinematic standard; 30&nbsp;fps is common for web
                and phone footage. Either looks perfectly natural.
              </li>
              <li>
                <strong>60&nbsp;fps</strong> &mdash; genuinely useful for fast motion:
                sports, gaming captures, action footage, or anything you plan to slow
                down. For a static screen recording or a person speaking, it mostly
                just doubles your file size for no perceptible gain.
              </li>
              <li>
                <strong>Below 24&nbsp;fps</strong> &mdash; motion starts to look
                choppy. Fine for a slideshow-style screen capture, but avoid it for
                anything with real movement.
              </li>
            </ul>
            <p>
              The practical rule: if your source was recorded at 60&nbsp;fps but the
              content has little motion, re-encoding at 30&nbsp;fps can shed a large
              chunk of the file with no meaningful loss. Do not go the other way,
              though &mdash; interpolating up to a higher frame rate than you captured
              adds bytes without adding real smoothness.
            </p>

            <h2 id="how-they-interact">How resolution, frame rate, and bitrate interact</h2>
            <p>
              These three settings are not independent. Bitrate is the budget of bytes
              per second the encoder gets to spend; resolution and frame rate decide
              how many pixels that budget has to cover. If you keep a high resolution
              and frame rate but slash the bitrate to force the file smaller, the
              encoder runs out of budget and you get the ugly results everyone
              recognizes: blocky skies, smeared motion, and mushy detail.
            </p>
            <p>
              The smarter order of operations is to <strong>reduce pixels and frames
              first</strong>, then set a bitrate appropriate to what remains. A 720p
              30&nbsp;fps clip needs far less bitrate to look clean than a 1080p
              60&nbsp;fps one, because there is simply less information to preserve per
              second. If you want a deeper look at how bitrate ties into perceived
              quality and file size, our explainer on{" "}
              <Link href="/blog/what-is-bitrate-and-how-it-affects-file-size">what
              bitrate is and how it affects file size</Link> covers the trade-offs in
              detail.
            </p>

            <h2 id="codec-note">Do not forget the codec</h2>
            <p>
              Resolution and frame rate decide how much there is to compress; the codec
              decides how efficiently it gets compressed. An older codec like H.264
              will produce a noticeably larger file than a modern one like H.265 or
              VP9/AV1 at the same resolution and quality. So two clips with identical
              720p 30&nbsp;fps settings can differ substantially in size depending on
              the codec and container. If you are weighing container and codec choices,
              the comparison in{" "}
              <Link href="/blog/mp4-vs-webm-vs-mov-vs-mkv">MP4 vs WebM vs MOV vs
              MKV</Link> is a good companion to this guide &mdash; pick the right
              resolution here, then pick the right container there.
            </p>

            <h2 id="audio-too">A quick word on the audio track</h2>
            <p>
              It is easy to obsess over the picture and forget that the audio stream
              also eats bytes. For a talking video or screen recording, mono or
              moderate-bitrate stereo audio is plenty; there is rarely a reason to ship
              studio-grade audio inside a web clip. If audio is a meaningful share of
              your file, compressing it separately can help &mdash; the{" "}
              <Link href="/audio-compressor">audio compressor</Link> is handy when you
              are working with a standalone soundtrack or voiceover.
            </p>

            <h2 id="workflow">A simple, repeatable workflow</h2>
            <p>
              Put it all together and the recipe for a smaller video that still looks
              good is short:
            </p>
            <ul>
              <li>
                <strong>Decide where it will play</strong> and pick the smallest
                resolution that still looks sharp there &mdash; usually 1080p or 720p.
              </li>
              <li>
                <strong>Match the frame rate to the motion.</strong> 24&ndash;30&nbsp;fps
                for talking and screen capture, 60&nbsp;fps only for genuinely fast
                action.
              </li>
              <li>
                <strong>Then set the bitrate</strong> to fit the reduced pixel and
                frame load, nudging it down until you see artifacts, then back up one
                notch.
              </li>
              <li>
                <strong>Always work from the original</strong> high-quality file, not a
                clip that has already been re-encoded, to avoid stacking compression
                artifacts.
              </li>
            </ul>
            <p>
              Each of these steps compounds with the others, which is why they add up
              to such large savings. Try it on a real file: drop a clip into the{" "}
              <Link href="/video-compressor">video compressor</Link>, step the
              resolution and frame rate down to match where it will actually be
              watched, and compare the result. Everything runs in your browser, so the
              video never leaves your device and you can experiment freely.
            </p>
    </>
  );
}
