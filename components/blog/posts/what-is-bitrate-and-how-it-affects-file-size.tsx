import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog/types";

export const meta: BlogPostMeta = {
  slug: "what-is-bitrate-and-how-it-affects-file-size",
  title: "What Is Bitrate and How It Affects File Size and Quality",
  description: "A plain-English guide to bitrate for audio and video: constant vs variable, how it sets file size, target numbers that sound and look good, and common mistakes.",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  authorId: "team",
  tags: ["Audio", "Video", "Fundamentals", "Compression"],
  readingMinutes: 8,
};

export default function Content() {
  return (
    <>
      <p>
              If you have ever wondered why one three-minute song is 3&nbsp;MB and
              another is 30&nbsp;MB, or why two videos of the same length can differ
              tenfold in size, the answer is almost always <strong>bitrate</strong>.
              It is the single most important number in audio and video compression,
              and understanding it takes the guesswork out of shrinking media files.
              This guide explains what bitrate is, how it trades off against quality,
              and what numbers to actually aim for.
            </p>

            <h2 id="what-is-bitrate">What bitrate actually is</h2>
            <p>
              Bitrate is simply the amount of data used to represent{" "}
              <strong>one second</strong> of audio or video. It is measured in bits per
              second, usually written as <strong>kbps</strong> (thousands of bits per
              second) for audio and <strong>Mbps</strong> (millions) for video. A
              128&nbsp;kbps MP3 uses 128,000 bits &mdash; about 16 kilobytes &mdash; for
              every second of sound.
            </p>
            <p>
              That definition leads directly to the most useful mental model in all of
              media compression: file size is just bitrate multiplied by duration. More
              bits per second means more detail preserved, but also a bigger file.
              Everything else is a refinement of that one trade-off.
            </p>

            <h2 id="the-size-formula">The file-size formula</h2>
            <p>
              Because bitrate is data-per-second, you can estimate a file&rsquo;s size
              before you even export it. The rough formula is:
            </p>
            <p>
              <code>file size = bitrate &times; duration</code>
            </p>
            <p>
              For example, a 4-minute song at 320&nbsp;kbps works out to roughly
              320&nbsp;kbps &times; 240&nbsp;seconds = 76,800 kilobits, or about
              9.6&nbsp;megabytes. Drop that to 128&nbsp;kbps and the same song is around
              3.8&nbsp;MB. For video you add the audio bitrate on top of the video
              bitrate, but the principle is identical: to predict the size, multiply
              the total bitrate by the length. This is why cutting bitrate is the most
              direct way to hit a size target &mdash; you are turning the one dial that
              maps straight to megabytes.
            </p>

            <h2 id="cbr-vs-vbr">Constant vs variable bitrate (CBR vs VBR)</h2>
            <p>
              Not all seconds of a file are equally complex. A silent pause or a static
              shot needs far fewer bits than a crashing cymbal or a fast action scene.
              Encoders handle this in one of two ways:
            </p>
            <ul>
              <li>
                <strong>Constant bitrate (CBR)</strong> spends the same number of bits
                on every second regardless of complexity. It is predictable and good
                for streaming, but it wastes bits on simple passages and can starve
                complex ones.
              </li>
              <li>
                <strong>Variable bitrate (VBR)</strong> lets the encoder spend more
                bits on difficult moments and fewer on easy ones, aiming for a
                consistent <em>quality</em> rather than a consistent size. For a given
                average file size, VBR almost always looks and sounds better.
              </li>
            </ul>
            <p>
              For most purposes VBR is the better choice. The main time CBR still wins
              is when something downstream needs a predictable, steady data rate &mdash;
              certain live streams and older hardware players, for instance.
            </p>

            <h2 id="audio-targets">Audio bitrate targets that sound good</h2>
            <p>
              For lossy audio formats like MP3 and AAC, the returns diminish sharply
              past a certain point &mdash; most listeners cannot tell
              256&nbsp;kbps from a lossless original on ordinary equipment. Practical
              targets:
            </p>
            <ul>
              <li>
                <strong>Spoken word, podcasts, audiobooks:</strong> 64&ndash;96&nbsp;kbps
                is plenty. Voice is simple, and lower bitrates keep download sizes
                small.
              </li>
              <li>
                <strong>Music for casual listening:</strong> 128&ndash;192&nbsp;kbps
                strikes a good balance of size and quality for most people.
              </li>
              <li>
                <strong>High-quality music:</strong> 256&ndash;320&nbsp;kbps for
                critical listening or when you want headroom.
              </li>
            </ul>
            <p>
              Modern codecs matter here too: AAC and Opus deliver noticeably better
              quality than MP3 at the same bitrate, so a 96&nbsp;kbps Opus file can
              rival a 128&nbsp;kbps MP3. Our guide on{" "}
              <Link href="/blog/how-to-compress-audio-files">how to compress audio
              files</Link> goes deeper on choosing a codec, and you can try different
              bitrates in the browser with the{" "}
              <Link href="/audio-compressor">audio compressor</Link>.
            </p>

            <h2 id="video-targets">Video bitrate targets by resolution</h2>
            <p>
              Video is trickier because the right bitrate depends on resolution, frame
              rate, and how much motion is on screen. As a starting point for
              efficient modern codecs like H.264:
            </p>
            <ul>
              <li>
                <strong>720p:</strong> roughly 2&ndash;4&nbsp;Mbps for typical content.
              </li>
              <li>
                <strong>1080p:</strong> roughly 4&ndash;8&nbsp;Mbps, leaning higher for
                fast motion like sports or gameplay.
              </li>
              <li>
                <strong>4K:</strong> roughly 15&ndash;25&nbsp;Mbps with H.264, though
                newer codecs like H.265 and AV1 achieve the same quality at
                substantially lower rates.
              </li>
            </ul>
            <p>
              Resolution and bitrate have to move together. Pushing a huge bitrate at
              low resolution wastes space, while a high resolution starved of bitrate
              produces blocky, smeary results that look worse than a lower resolution
              would have. If a video needs to meet a size limit, lowering the
              resolution <em>and</em> the bitrate together is usually smarter than
              crushing the bitrate alone. The{" "}
              <Link href="/video-compressor">video compressor</Link> lets you adjust
              both and preview the result.
            </p>

            <h2 id="two-pass">Why two-pass encoding helps</h2>
            <p>
              When you need to hit a specific target size &mdash; say, a video under
              25&nbsp;MB for email &mdash; <strong>two-pass encoding</strong> is worth
              knowing about. On the first pass the encoder analyzes the whole file to
              see which sections are complex, and on the second pass it distributes
              your bit budget intelligently, spending more where it matters. It takes
              longer than a single pass but produces better quality at a fixed target
              size, which is exactly what you want when the size is non-negotiable.
            </p>

            <h2 id="mistakes">Common bitrate mistakes</h2>
            <p>
              A few traps catch people repeatedly:
            </p>
            <ul>
              <li>
                <strong>Raising bitrate above the source.</strong> Re-encoding a
                128&nbsp;kbps MP3 at 320&nbsp;kbps does not restore lost detail &mdash;
                it just makes a bigger file holding the same degraded audio. You can
                never add back quality that was already discarded.
              </li>
              <li>
                <strong>Chasing numbers instead of listening or watching.</strong>
                Bitrate interacts with the codec, the content, and the encoder
                settings. Trust your eyes and ears over a target figure.
              </li>
              <li>
                <strong>Ignoring the codec.</strong> A modern codec at a lower bitrate
                often beats an old one at a higher bitrate, so comparing bitrates
                across formats is meaningless on its own.
              </li>
              <li>
                <strong>Forgetting the audio track in video.</strong> A bloated audio
                stream can quietly add megabytes; set it to a sensible 128&nbsp;kbps or
                so unless you have a reason not to.
              </li>
            </ul>

            <h2 id="recap">Putting it together</h2>
            <p>
              Bitrate is the amount of data spent per second, and it is the lever that
              connects quality to file size. Use variable bitrate for better results at
              a given size, match your resolution and bitrate sensibly, pick targets
              appropriate to the content, and never try to inflate quality by raising
              bitrate above the source. Once you think in bits per second, hitting a
              size limit stops being trial and error. Try it for yourself with the{" "}
              <Link href="/audio-compressor">audio compressor</Link> and{" "}
              <Link href="/video-compressor">video compressor</Link> &mdash; both run
              entirely in your browser, so your files are never uploaded anywhere.
            </p>
    </>
  );
}
