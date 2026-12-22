const VERIFICATION={
 'word-counter':`Word Counter was checked with emoji, combining marks, CRLF and LF line endings, CJK text, very long single words and input at the 1 MiB limit. Word boundaries follow the selected language rather than one English rule.`,
 'text-cleaner':`Text Cleaner was checked with non-breaking spaces, tabs, hard-wrapped paragraphs, zero-width joiners, CRLF input and option combinations where one cleanup step creates work for the next.`,
 'remove-duplicate-lines':`Remove Duplicate Lines was checked with case variants, surrounding spaces, Unicode normalization forms, kept-first versus kept-last order and lists close to the 50,000-record ceiling.`,
 'sort-lines':`Sort Lines was checked with natural ordering (item2 before item10), numeric values, mixed case, locale-specific collation, descending mode and large lists.`,
 'case-converter':`Text Case Converter was checked with Turkish dotless i, German sharp s, apostrophes, acronyms, sentence boundaries and title-case edge cases across the supported languages.`,
 'find-and-replace':`Find and Replace Text was checked with literal metacharacters, replacement text containing dollar signs and backslashes, whole-word boundaries, case-insensitive matching and real line breaks.`,
 'text-diff':`Text Diff was checked with line and word modes, whitespace normalization, repeated lines that allow several valid alignments, insertions at the start and end, and 256 KiB inputs.`,
 'compare-lists':`Compare Lists was checked with duplicates inside each list, case and trim options, Unicode normalization, empty lists and each of the shared, only-A, only-B and union export views.`,
 'json-formatter':`JSON Formatter was checked with integers beyond the safe range, duplicate keys, comments and trailing commas, deeply nested input, and minified, two-space and four-space output.`,
 'json-to-csv':`JSON to CSV was checked with nested objects, arrays kept inside one cell, dot-path collisions, missing and null fields, column reordering and identifiers with leading zeros.`,
 'csv-to-json':`CSV to JSON was checked with quoted delimiters, embedded newlines, duplicate and blank headers, typed versus string values and numeric identifiers that must not be rounded.`,
 'csv-viewer':`CSV Viewer was checked with quoted separators, multiline fields, BOM-prefixed files, inconsistent record widths, delimiter choices and previews that must not truncate an export.`,
 'csv-deduplicate':`CSV Deduplicate was checked with whole-row, header-name and positional key modes, composite keys containing the delimiter, case and whitespace differences, first or last retention and large files.`,
 'csv-column-editor':`CSV Column Editor was checked with keep, rename and reorder operations, duplicate header names, every-column-removed guards, delimiter preservation and multi-row data.`,
 'delimiter-converter':`Delimiter Converter was checked with fields containing the target delimiter, doubled quotes, embedded line breaks, CRLF output, a UTF-8 BOM and quote-every-field mode.`,
 'csv-merge':`Append CSV Files was checked with compatible files, different header orders, mismatched column sets, BOM-prefixed files, delimiter choices and inputs near the record ceiling. A structural mismatch is refused rather than guessed.`,
 'csv-split':`CSV Split was checked with quoted newlines, repeated headers, one-record parts, exact multiples of the part size and files near the 50,000-record limit.`,
 'image-resizer':`Image Resizer was checked with fit, stretch and percentage modes, locked and unlocked aspect ratios, upscaling disabled, one-pixel images and outputs near the 16-megapixel limit.`,
 'image-compressor':`Image Compressor was checked with unreachable byte targets, transparent PNGs, JPEG and WebP quality searches, optional dimension reduction and honest reporting of the smallest tested result.`,
 'image-converter':`Image Converter was checked with transparent PNGs flattened onto a chosen matte, JPEG re-encodes, WebP output, one-pixel images and files close to the 10 MiB or 16-megapixel limits.`,
 'image-cropper':`Image Cropper was checked with EXIF-rotated photos, exact pixel rectangles, fixed 1:1, 4:3 and 16:9 ratios, out-of-bounds selections and one-pixel source images.`,
 'image-inspector':`Image Inspector was checked with progressive JPEGs, transparent PNGs, WebP files, one-pixel images, corrupt headers and dimensions near the 16-megapixel limit.`,
 'image-color-picker':`Image Color Picker was checked with transparent pixels, anti-aliased edges, JPEG chroma noise, square averaging at the image boundary and the decoded sRGB values actually selected.`,
 'slug-generator':`Slug Generator was checked with accented Latin text, non-Latin scripts, emoji, punctuation-only input, hyphen and underscore separators and long titles.`,
 'url-parser':`URL Parser was checked with repeated query keys, plus-as-space form mode, credentials that must be redacted, fragments, default ports and malformed percent escapes.`,
 'url-encoder-decoder':`URL Encoder / Decoder was checked with spaces, plus signs, emoji, reserved characters, repeated encode and decode layers and invalid percent sequences.`,
 'utm-builder':`UTM Builder was checked with existing query parameters, a fragment, missing optional fields, values needing percent-encoding and replacement of existing UTM fields.`,
 'url-cleaner':`URL Tracking Parameter Cleaner was checked with mixed-case and unknown parameters, repeated keys, fragments, signed-looking URLs and each individually removable tracking field.`,
 'color-converter':`Color Converter was checked with shorthand and full HEX, RGB percentages, HSL hue wrapping, alpha values, out-of-range channels and malformed notation.`,
 'contrast-checker':`Color Contrast Checker was checked at the exact 4.5:1 and 3:1 boundaries, large and bold text thresholds, fractional channels, identical colours and transparent inputs that need compositing.`,
 'base64':`Base64 was checked with UTF-8 text, emoji, Base64URL, missing or incorrect padding, invalid canonical bits, binary output and empty input.`,
 'html-entities':`HTML Entity Encoder / Decoder was checked with named references, decimal and hexadecimal references, legacy names, unknown names, one-layer decoding and markup-significant characters.`,
 'json-viewer':`JSON Viewer was checked with integers beyond the safe range, duplicate keys, primitive roots, deep trees, large arrays and the 50-level nesting limit.`,
 'json-compare':`JSON Compare was checked with object key order, equivalent number and string spellings, missing versus null values, large integers and differing primitive roots.`,
 'regex-tester':`Regex Tester was checked with capture groups, named groups, zero-width matches, sticky and Unicode flags, invalid patterns and a worker timeout that stops runaway expressions.`,
 'jwt-decoder':`JWT Decoder was checked with standard NumericDate claims, string claims that must not be coerced, malformed segments, unsigned tokens that stay labelled unverified and large numeric values.`,
 'uuid-generator':`UUID Generator was checked for version-4 and variant bits, secure-context behaviour, batch limits and the absence of Math.random or timestamp-based fallbacks.`,
 'hash-generator':`SHA Hash Generator was checked with empty input, multi-byte UTF-8, trailing spaces, exact newlines and known SHA-256, SHA-384 and SHA-512 digests.`,
 'unix-timestamp':`Unix Timestamp Converter was checked with seconds and milliseconds, fractional seconds, negative epochs, the Date range boundary and impossible calendar dates.`,
 'number-base-converter':`Number Base Converter was checked with integers beyond the safe range, signs before prefixes, leading zeros, invalid digits for the selected base and negative zero.`,
 'json-yaml-converter':`JSON / YAML Converter was checked with mappings, core scalar types, block scalars, exact integers, anchors and aliases, duplicate keys and multi-document input.`,
 'unicode-converter':`Unicode Converter was checked with astral pairs, surrogate boundaries, invalid code points, one-layer escapes, combining marks and large inputs.`,
 'markdown-to-html':`Markdown to HTML was checked with headings, lists, tables, fenced code, raw HTML escaping, unsafe link destinations and large documents.`
};

const PRIVACY={
 'word-counter':`Word Counter counts the text you paste inside the page; the text is not uploaded, saved or used to build a profile.`,
 'text-cleaner':`Text Cleaner rewrites the pasted text in page memory; the original and cleaned versions are not sent to a server.`,
 'remove-duplicate-lines':`Remove Duplicate Lines compares and reorders the list locally; no line or file leaves the browser.`,
 'sort-lines':`Sort Lines reorders the pasted list in the page; the list is not uploaded or stored between visits.`,
 'case-converter':`Text Case Converter changes letter case locally; the input text is never sent to a conversion service.`,
 'find-and-replace':`Find and Replace Text performs literal matching in the page; search terms and replacement text stay on the device.`,
 'text-diff':`Text Diff compares the two versions in page memory; neither version is uploaded or retained after you leave.`,
 'compare-lists':`Compare Lists works on the two pasted lists locally; membership results are not sent anywhere.`,
 'json-formatter':`JSON Formatter parses and reformats the JSON in the page; the document is not uploaded to a validation API.`,
 'json-to-csv':`JSON to CSV converts records locally; keys and values are not sent to a conversion server.`,
 'csv-to-json':`CSV to JSON parses the table in page memory; the file or pasted rows are not uploaded.`,
 'csv-viewer':`CSV Viewer reads the file locally to report structure; the rows are not sent to a server.`,
 'csv-deduplicate':`CSV Deduplicate compares rows in the page; key columns and retained records stay on the device.`,
 'csv-column-editor':`CSV Column Editor rewrites headers and column order locally; the table is not uploaded.`,
 'delimiter-converter':`Delimiter conversion parses and re-serializes the table in the page; the file is not sent to a conversion service.`,
 'csv-merge':`Append CSV Files combines the selected files in page memory; the files are not uploaded to an append service.`,
 'csv-split':`CSV Split divides the table locally and creates parts only when you download them; the source file is not uploaded.`,
 'image-resizer':`Image Resizer decodes the selected image into an in-page canvas; the original and resized copies are not uploaded.`,
 'image-compressor':`Image Compressor re-encodes the selected image on the device; the image never goes to a compression server.`,
 'image-converter':`Image Converter decodes and re-encodes the image in the page; the file is not uploaded to a format service.`,
 'image-cropper':`Image Cropper copies the selected rectangle from an in-page canvas; the source image is not uploaded.`,
 'image-inspector':`Image Inspector reads dimensions and headers locally; the image file is not uploaded for analysis.`,
 'image-color-picker':`Image Color Picker samples the decoded image in the page; the image and sampled colours are not sent anywhere.`,
 'slug-generator':`Slug Generator transforms the pasted title locally; the title is not sent to a slug service.`,
 'url-parser':`URL Parser inspects the pasted URL in the page; the address and its query values are not uploaded.`,
 'url-encoder-decoder':`URL Encoder / Decoder processes the text locally; the input and output are not sent to an encoding service.`,
 'utm-builder':`UTM Builder assembles the campaign link in page memory; the base URL and campaign values are not uploaded.`,
 'url-cleaner':`URL Tracking Parameter Cleaner edits the pasted link locally; the URL is not fetched or sent to a server.`,
 'color-converter':`Color Converter changes notation in the page; the entered colour values are not sent to a colour service.`,
 'contrast-checker':`Colour Contrast Checker computes the ratio locally; the foreground and background values are not uploaded.`,
 'base64':`Base64 encodes or decodes in the page; the text or bytes are not sent to an encoding API.`,
 'html-entities':`HTML Entity Encoder / Decoder transforms the pasted text locally; the markup is not uploaded or rendered as active HTML.`,
 'json-viewer':`JSON Viewer parses the document in your browser; the JSON tree is not uploaded or stored.`,
 'json-compare':`JSON Compare evaluates both documents locally in your browser; neither JSON value is sent to a comparison service.`,
 'regex-tester':`Regex Tester runs the pattern in a worker in your browser; the pattern and sample text are not uploaded.`,
 'jwt-decoder':`JWT Decoder splits and decodes the token in your browser; the token is not sent to a verification API and is not stored.`,
 'uuid-generator':`UUID Generator uses the browser Web Crypto API locally; generated identifiers are never sent to a server.`,
 'hash-generator':`SHA Hash Generator computes the digest in your browser with Web Crypto; the hashed text is not uploaded.`,
 'unix-timestamp':`Unix Timestamp Converter performs date arithmetic in your browser; the timestamp and resulting date are not sent anywhere.`,
 'number-base-converter':`Number Base Converter converts the integer locally in your browser; the value is not uploaded to a calculation service.`,
 'json-yaml-converter':`JSON / YAML Converter parses and serializes locally; the document is not uploaded to a conversion API.`,
 'unicode-converter':`Unicode Converter transforms escapes and code points in the page; the text is not sent to a lookup service.`,
 'markdown-to-html':`Markdown to HTML renders the source in the page with raw HTML escaped; the document is not uploaded or executed.`
};

const DEPTH={
 'text-cleaner':{
  sections:[],
  faqs:[
   [`How do I remove extra spaces from copied text?`,`The default options trim line edges and collapse repeated ordinary spaces, and replace non-breaking spaces. Enable Replace tabs with spaces only when tabs are not meaningful columns, then review the change counts. Single spaces between words are kept.`],
   [`How do I remove blank lines from a list?`,`There is no dedicated delete-all-blank-lines switch. Collapse extra blank lines keeps one separator; to remove every empty entry from a list, follow up with Find and Replace using two actual line breaks as Find and one as Replace.`],
   [`Can I remove all line breaks?`,`Yes, choose Join all lines under Line breaks. Every run of line breaks becomes one space, so use it only when one continuous block is wanted, not for addresses, code or one-item-per-line lists.`]
  ]
 },
 'compare-lists':{
  sections:[
   {id:'excel-google-sheets',title:'Compare two lists in Excel or Google Sheets',html:`<p>To compare two columns with this page, select the first column in your spreadsheet, copy it without the header, and paste it into Input A. Copy the second column into Input B the same way. One cell per line is required: if a value contains a line break or comma-separated items share a line, fix the source first. The tool compares membership, not row position.</p><p>Choose Shared to find common items, Only in A or Only in B to find missing entries, or Union to combine unique values. Decide which column is the reference before interpreting a difference. For a row-by-row review, keep the data in the spreadsheet or inspect a CSV export with <a href="/tools/data/csv-viewer/">CSV Viewer</a>; this page does not read workbook ranges or formulas.</p><p>Spreadsheets also offer lookup and count formulas for in-sheet comparisons. Those formulas evaluate cell ranges and can differ on case, wildcards and error handling. For a quick, transparent check of two pasted columns with explicit matching rules, use the inputs above and review the duplicate counts.</p>`}
  ],
  faqs:[
   [`How do I find common items in two lists?`,`Paste both lists one item per line and choose Shared as the result. It contains unique entries that occur in both lists. Matching ignores case and surrounding spaces only when you enable those options, and duplicate totals show repeated entries.`]
  ]
 },
 'text-diff':{
  sections:[
   {id:'text-files-versions',title:'How to compare two text files or document versions',html:`<p>This diff checker compares text you paste; it does not open saved files directly. To compare two <code>.txt</code> files, open each in a plain-text editor, copy the earlier version into Input A and the later version into Input B, then choose Lines for whole-line changes or Words for smaller edits inside a sentence. A file with unsaved changes is not the version being compared, so save or copy carefully first.</p><p>For a revision, keep the earlier copy in A and the revised copy in B so additions and removals read in the expected direction. Leave Normalize spaces and line endings off when comparing configuration or source text where indentation matters. If a paste has accidental repeated spaces, clean a copy with <a href="/tools/text/text-cleaner/">Text Cleaner</a> first, then compare and remember that those cleanup differences are part of the report. Use <a href="/tools/text/word-counter/">Word Counter</a> afterward to check the final length, and use <a href="/tools/data/json-compare/">JSON Compare</a> when you need structural JSON changes rather than raw lines.</p>`}
  ],
  faqs:[
   [`How do I compare two text files?`,`Open each plain-text file in an editor, copy its contents, and paste one into Input A and the other into Input B. Choose Lines or Words and compare. The tool does not open files directly or preserve rich formatting from Word or PDF files.`],
   [`Can I compare two versions of a document?`,`Yes. Put the earlier version in A and the revised version in B, then use Words for small wording edits or Lines for structural changes. The report shows textual differences; it does not review comments, track changes, formatting or writing quality.`]
  ]
 },
 'image-inspector':{
  sections:[
   {id:'social-media-ratios',title:'Image dimensions and aspect ratios for social media',html:`<p>Aspect ratio is the relationship between width and height, not the file size. Common crops include 1:1 square posts, 4:5 portrait feed images, 9:16 vertical stories or short videos and 16:9 landscape video. A 1080 × 1080 image is 1:1; a 1080 × 1350 image is 4:5; a 1080 × 1920 image is 9:16. The inspector reduces the ratio automatically, so you can confirm whether a source already matches the frame before cropping or resizing.</p><p>Platforms change exact upload limits and may crop or compress files on their side. Treat the ratios above as orientation examples and check the destination's current requirements for pixels, bytes and accepted format. Use <a href="/tools/image/image-cropper/">Image Cropper</a> to remove edges or <a href="/tools/image/image-resizer/">Image Resizer</a> to change dimensions; then <a href="/tools/image/image-compressor/">Image Compressor</a> if the file is still over a byte limit. Inspect the exported download again because every edit can change dimensions, bytes, format or transparency.</p>`}
  ],
 },
 'json-formatter':{
  sections:[],
  faqs:[
   [`How do I format JSON online?`,`Paste the JSON or choose a file, select two-space, four-space or minified output and select Format & validate. If it parses, copy or download the result. Processing stays in your browser and large number tokens are not rounded.`],
   [`What does pretty print mean in JSON?`,`Pretty print adds indentation and line breaks to make nested objects and arrays easier to read. It changes structural whitespace, not string contents, numbers, booleans, null or object key order.`],
   [`Does formatting change large numbers or key order?`,`No. The parser retains raw number and string tokens and displays object members in their original order, so a large integer is not converted to a floating-point value just for indentation.`]
  ]
 },
 'json-to-csv':{
  sections:[],
  faqs:[
   [`How do I convert JSON to CSV?`,`Paste a nonempty JSON array of objects or choose its file, choose whether to flatten nested objects, delimiter and any column positions, then select Convert to CSV. Review the preview and download the file. It runs locally in your browser.`]
  ]
 },
 'csv-merge':{
  sections:[],
  faqs:[
   [`Does appending match rows by ID?`,`No. Records are stacked in file order. Shared IDs do not cause matching or replacement, and duplicate IDs remain unless you deduplicate afterwards.`],
   [`What should I do if the headers differ?`,`Rename, remove or reorder columns first with CSV Column Editor so every file has the same header row and column order, then append again. A mismatch produces an error naming the file and no output.`]
  ]
 },
 'image-color-picker':{
  sections:[],
  faqs:[
   [`Does square sampling find the dominant colour?`,`No. It calculates an arithmetic average of the selected pixels, including alpha. Dominant-colour or palette extraction is a different operation.`],
   [`Why is the sampled HEX different from my design app?`,`Compression, anti-aliasing, colour profiles and different coordinates can all shift the value. Compare the exact pixel rather than a nearby edge.`]
  ]
 },
 'image-resizer':{
  sections:[],
  faqs:[
   [`Does resizing reduce the file size?`,`Not reliably. It changes dimensions, and the encoder decides the bytes. Use the compressor for a specific KB target.`],
   [`Why did fit mode produce a smaller image than I asked for?`,`Fit preserves the aspect ratio inside the requested box, so the limiting dimension is reached first.`]
  ]
 },
 'image-cropper':{
  sections:[],
  faqs:[
   [`Can I crop outside the image?`,`No. The crop must stay inside the decoded image; move the top-left corner or reduce the width and height.`],
   [`Does cropping change the aspect ratio automatically?`,`Only if you choose a ratio preset. A free crop produces the aspect ratio of the rectangle you select.`]
  ]
 },
 'image-converter':{
  sections:[],
  faqs:[
   [`Why did my transparent PNG get a white background in JPEG?`,`JPEG has no alpha channel. The transparent areas are flattened onto the selected matte colour, white by default.`],
   [`Is WebP always smaller than PNG?`,`No. The result depends on the image content and encoder; compare the actual exported bytes.`]
  ]
 },
 'csv-column-editor':{
  sections:[],
  faqs:[
   [`Does renaming a column convert its values?`,`No. Only the header changes. Convert units or formats separately with the appropriate tool or script.`],
   [`Can I remove every column?`,`No. At least one column must remain so the output has a usable schema.`]
  ]
 },
 'url-parser':{
  sections:[],
  faqs:[
   [`Does the parser decode the URL more than once?`,`No. Apply decoding deliberately; repeated decoding can turn an encoded value into a different string.`],
   [`How do I extract URL parameters?`,`Open the URL parser in full-URL or query-string mode and read the parameter table. Each name and decoded value is listed in order, repeated keys stay separate, and the fragment is excluded from the query.`]
  ]
 },
 'csv-split':{
  sections:[],
  faqs:[
   [`Are parts split by file size?`,`No. You choose a number of data records per part; byte size can vary with row width.`],
   [`Does every part include the header?`,`Only when the repeat-header option is enabled.`]
  ]
 },
 'color-converter':{
  sections:[],
  faqs:[
   [`Does a HEX to HSL round trip always return the same colour?`,`No. Rounding to whole RGB bytes and two-decimal HSL can shift a channel by one step, especially from fractional input.`],
   [`Can I convert CMYK, named colours or wide-gamut spaces?`,`No. The converter accepts sRGB HEX, rgb() and hsl() notation only and rejects other colour spaces.`]
  ]
 },
 'hash-generator':{
  sections:[],
  faqs:[
   [`Can I use SHA-256 to store passwords?`,`No. A fast general-purpose hash is easy to brute-force at scale; use a memory-hard password KDF with a per-user salt.`],
   [`Why does another tool produce a different digest?`,`Different bytes or a different algorithm. Check line endings, trailing whitespace, encoding and whether both tools used SHA-256, SHA-384 or SHA-512.`],
   [`How do I generate a SHA-256 hash online?`,`Paste exact text, choose SHA-256 and select Calculate hash. Copy or download the 64-character hexadecimal digest; nothing is sent to a server and no newline is added for you.`],
   [`Can this SHA-256 hash generator compute a file checksum?`,`No. It hashes the text in the field after UTF-8 encoding, not the original bytes of a binary file, and pasting text can change line endings or whitespace.`],
   [`Is a SHA-256 hash calculator the same as encryption?`,`No. Hashing is one-way and produces a fixed-length fingerprint, while encryption is reversible with a key. This tool provides no decryption and uses no secret key.`]
  ]
 },
 'csv-deduplicate':{
  sections:[],
  faqs:[
   [`Does deduplication merge the duplicate rows?`,`No. It keeps one record and drops the others; it does not combine or reconcile their field values.`],
    [`Why were two similar rows not treated as duplicates?`,`They differ in a compared field, including differences in letter case, surrounding whitespace or Unicode normalization. Matching is exact, so select the right key columns or prepare a normalized copy of the source first.`]
  ]
 },
 'unix-timestamp':{
  sections:[],
  faqs:[
   [`Is a ten-digit number always seconds?`,`Usually, but the converter does not guess. Select seconds or milliseconds explicitly; the wrong unit produces a date thousands of years away.`],
   [`Does the tool use my local timezone?`,`No. Numeric epochs are treated as UTC and date input requires Z or an explicit offset.`],
   [`How do I convert Unix time to a date?`,`Choose Timestamp to date, paste a whole integer, select seconds or milliseconds and select Convert timestamp. The result shows the UTC ISO date together with both epoch values; it does not shift to your browser timezone.`],
   [`How do I convert a date to epoch time?`,`Choose Date to timestamp and enter an ISO-style date with Z or a numeric offset, such as 2024-01-01T00:00:00Z. The converter returns Unix seconds and milliseconds for that exact instant and rejects impossible dates.`]
  ]
 },
 'image-compressor':{
  sections:[],
  faqs:[
   [`Why did my PNG stay the same size?`,`PNG is lossless and ignores quality levels. Enable resizing or choose JPEG or WebP if the destination accepts them.`],
   [`Why is the output larger than the input?`,`The source was converted or re-encoded and the requested format or settings produced more bytes. The tool reports the real byte change and retains the original.`]
  ]
 },
 'uuid-generator':{
  sections:[],
  faqs:[
   [`Are UUID v4 values sortable or time-ordered?`,`No. They are random. Use a sequence, ULID or timestamp-based identifier when order matters.`],
   [`Can I generate UUIDs offline?`,`Yes after the page has loaded. Generation runs locally through Web Crypto and makes no network request.`]
  ]
 },
 'slug-generator':{
  sections:[],
  faqs:[
   [`Why did accented characters disappear?`,`ASCII mode removes diacritics and transliterates some letters. Choose Unicode mode to keep the original letters.`],
   [`Does the tool check whether the slug is already taken?`,`No. It only formats the text; check availability and existing URLs in your publishing system.`]
  ]
 },
 'number-base-converter':{
  sections:[],
  faqs:[
   [`Can I convert fractional or negative values?`,`Integers only, including negative integers. Fractions and exponents are rejected.`],
   [`Why is my 0x value rejected in decimal mode?`,`The prefix must match the selected input base. Choose hexadecimal or remove the prefix.`]
  ]
 },
 'unicode-converter':{
  sections:[],
  faqs:[
   [`How do I convert Unicode to plain text?`,`Choose Notation to text, select the notation used by the source—UTF-16 escapes or U+ code points—paste complete tokens and select Convert Unicode. The output is text; the converter does not normalize characters or remove invisible ones.`],
   [`Does the converter normalize accented characters?`,`No. It changes representation only; apply NFC or NFD separately when normalization matters.`]
  ]
 },
 'html-entities':{
  sections:[],
  faqs:[
   [`Why is an entity still visible after one decode?`,`It was probably double-encoded. One pass removes one layer, so inspect the source before decoding again.`]
  ]
 }
};

const FAQ_EXTRA={
 'regex-tester':[
  [`What does a zero-width match mean?`,`A zero-width match consumes no characters, so its start and end positions are equal. The tester advances the search position after such a match so the scan cannot loop forever.`],
  [`Why are match positions counted in UTF-16 code units?`,`JavaScript reports string indices in UTF-16 code units, not grapheme clusters. An emoji outside the Basic Multilingual Plane counts as two units, and the end position is exclusive.`],
  [`How do I test a regex online?`,`Enter the pattern without slash delimiters, put flags such as g or i in the Flags field and paste test text. Select Test regex to inspect matches, capture groups and zero-based positions; the pattern runs in a browser worker.`],
  [`How do I use capture groups in a regex tester?`,`Wrap part of the pattern in parentheses for numbered groups or use a named group such as (?<code>[A-Z])-(\\d+). After testing, the results list each matched group by name or number with its captured text and position.`]
 ],
 'json-viewer':[
  [`Does the viewer round large numbers?`,`No. Numbers are shown from their original JSON tokens instead of being converted to JavaScript numbers, so integers above the safe range keep every digit.`],
  [`Is there a nesting or size limit?`,`Yes. Documents beyond 50 nesting levels are rejected, and the stated input cap prevents a partial tree from being presented as complete.`],
  [`How do I view a JSON file online?`,`Paste the JSON or choose a JSON file, then expand keys and arrays in the tree and use search to find a key, value or path. Copy or download the complete formatted document when finished; processing runs locally in your browser.`],
  [`What is a JSON Pointer path in the viewer?`,`A JSON Pointer is a slash-separated path to a value, such as /project or /tags/0 for the first array item. The viewer shows paths for tree nodes and lets you search them; a pointer identifies a location but does not validate the data.`]
 ],
 'json-yaml-converter':[
  [`Can I convert a JSON integer larger than 2^53?`,`Yes. Exact integer tokens are preserved instead of being rounded through a JavaScript number, so large identifiers survive the round trip.`],
  [`Why does an empty document produce an error?`,`Conversion needs one complete JSON or YAML value. An empty file, a comments-only file or a bare document marker contains no value to convert.`],
  [`How do I convert JSON to YAML?`,`Paste or load one JSON document, choose JSON to YAML as the conversion direction and select 2 or 4 spaces of indentation. Select Convert configuration, inspect the YAML and copy or download it. Large integers retain every digit.`],
  [`How do I convert YAML to JSON?`,`Paste or load a single YAML document, choose YAML to JSON and select Convert configuration. The resulting JSON has quoted strings where needed and retains large integer tokens; YAML comments are not carried over because JSON has no comment syntax.`]
 ],
 'compare-lists':[
  [`Are values compared as text or as numbers?`,`As exact text after the selected options. Leading zeros are part of the value, so 01 and 1 are different members.`],
  [`Can I compare lists of different lengths?`,`Yes. Equal length is not required; the result reports shared, only-A, only-B and union members separately.`]
 ],
 'markdown-to-html':[
  [`Which Markdown features are supported?`,`CommonMark and GFM-style headings, lists, tables, fenced code, blockquotes, links and images. Raw HTML in the source is escaped rather than rendered.`],
  [`Can I paste the output into any CMS?`,`The result is an HTML fragment. A CMS may sanitize, rewrite or reject parts of it, so preview the fragment in that system before publishing.`],
  [`How do I convert Markdown to HTML?`,`Paste or load Markdown, choose the GitHub-style and line-break options, then select Convert Markdown. Inspect the generated HTML source and copy or download it. The output is a fragment rather than a full webpage, and raw HTML is escaped.`],
  [`What do the GitHub-style and line-break options do?`,`GitHub-style is on by default and enables tables, strikethrough and task lists. Convert single line breaks to br is off by default; when enabled, a single newline in a paragraph becomes a br element instead of being treated as a soft wrap.`]
 ],
 'jwt-decoder':[
  [`How are exp, iat and nbf interpreted?`,`As NumericDate values in seconds. The decoder shows the corresponding UTC time but does not compare it with the current time or verify the signature. The timestamp alone does not establish that a token is valid or trusted.`],
  [`Does it support encrypted JWE tokens?`,`No. It decodes three-part JWS-style tokens only; a five-part encrypted token is rejected rather than partially parsed.`],
  [`How do I decode a JWT?`,`Paste a compact three-part token and select Decode without verification. The header and payload appear as JSON, with iat, nbf and exp shown as UTC dates where present. The signature is displayed but not checked.`],
  [`Can I decode a JWT online without verifying its signature?`,`Yes. This page reads the header and payload and lists time claims, but it does not verify the signature, issuer, audience or expiry. A decoded token can still be forged or expired, so avoid exposing production credentials on shared screens.`]
 ],
 'remove-duplicate-lines':[
  [`How do I remove duplicate lines online?`,`Paste one entry per line, choose matching options, select First or Last under Occurrence and select Remove duplicates. Check the retained and removed counts, then copy or download the unique lines. Processing runs in your browser.`],
  [`Does remove duplicate lines keep one copy?`,`Yes. Each duplicate group keeps one occurrence: First retains the earliest entry and its order, while Last retains the final entry at the position of its last appearance. It never removes every copy of a repeated line.`]
 ],
 'sort-lines':[
  [`How do I alphabetize a list online?`,`Paste one item per line using real line breaks, choose Alphabetical, the text language and optional Ignore letter case, then select Sort lines. Leave Descending off for A to Z or enable it for Z to A. Copy or download the reordered list.`],
  [`Can I sort lines alphabetically and numerically in one run?`,`No. Each run applies one order to every line. Numeric mode requires a finite number on each line and rejects blank or mixed text lines, so separate those groups first; use Natural for numbered labels such as item2 and item10.`]
 ],
 'url-cleaner':[
  [`How do I remove UTM parameters from a URL?`,`Paste the link, keep the known tracking fields such as utm_source and utm_campaign checked, and select Clean link. Review the retained content parameters and fragment before copying. The tool only edits the pasted link and does not test or visit the destination.`],
  [`Does the URL cleaner remove only tracking parameters?`,`Yes. It removes only the tracking names you select and leaves unrecognized query parameters, the path, host and fragment unchanged. Because it can strip fields a signed URL relies on, keep the original link and test important signed links after cleaning.`]
 ],
 'delimiter-converter':[
  [`How do I convert CSV to TSV?`,`Paste or load the CSV, set the source delimiter to comma and the output delimiter to tab, then select Convert delimiter. Review the preview and download the TSV. Quoted commas and line breaks stay inside their fields instead of becoming new separators.`],
  [`Can I change a CSV delimiter and convert TSV back to CSV?`,`Yes. Choose the delimiter that matches the input as the source and the desired separator as the output. Comma, semicolon, tab and pipe are supported in both directions; only structural delimiters and quoting change, not field text.`]
 ],
 'url-encoder-decoder':[
  [`How do I encode a URL online?`,`Paste the component value rather than an entire URL, choose Encode and select component mode for %20 spaces or form mode for plus-style spaces. Select Process URL text and copy the result; keep separators such as ? and & unescaped.`],
  [`How do I decode a URL?`,`Paste the encoded text, choose Decode and select the mode that matches how it was encoded. The tool decodes one layer, so %2520 becomes %20 rather than a space; invalid percent escapes are reported as an error instead of being replaced.`]
 ],
 'base64':[
  [`How do I encode text to Base64?`,`Paste UTF-8 text, choose Encode, select the standard or URL-safe alphabet and select Process Base64. Copy the encoded string. Standard and URL-safe output use different characters for some bytes, so match the alphabet your receiving system expects.`],
  [`How do I decode Base64 to text?`,`Choose Decode, paste the Base64 or Base64URL string and select Process Base64. Valid UTF-8 bytes are shown as text; if the bytes are not text, the tool shows a hex preview and offers a binary download without replacing the bytes.`]
 ],
 'contrast-checker':[
  [`How do I check color contrast?`,`Choose or enter a foreground and background color, set the text size and bold option so large text is classified correctly, and read the actual ratio with the AA and AAA outcomes. A passing score covers color contrast only, not the rest of accessibility.`],
  [`What contrast ratio do I need for WCAG AA?`,`WCAG AA requires at least 4.5:1 for normal text and 3:1 for large text. AAA raises those thresholds to 7:1 and 4.5:1. This tool reports both; use the pass or fail result rather than the rounded two-decimal display.`]
 ]
};

const PRIVACY_TITLES={
 'csv-deduplicate':'Local deduplication and privacy',
 'csv-column-editor':'Local column editing and privacy',
 'csv-merge':'Local appending and privacy',
 'image-resizer':'Local resizing and privacy',
 'image-color-picker':'Local sampling and privacy',
 'image-converter':'Local conversion and privacy',
 'image-cropper':'Local cropping and privacy',
 'color-converter':'Local color conversion and privacy'
};
const CHECK_TITLES={
 'csv-deduplicate':'How CSV Deduplicate was checked',
 'csv-column-editor':'How the column editor was checked',
 'csv-merge':'How Append CSV Files was checked',
 'image-resizer':'How the resizer was checked',
 'image-color-picker':'How the color picker was checked',
 'image-converter':'How the converter was checked',
 'image-cropper':'How the cropper was checked',
 'color-converter':'How the color converter was checked'
};
const PRIVACY_TAIL=` For hosting and advertising data, see the <a href="/privacy-policy/">privacy policy</a>.`;

export function applyEditorialDepth(content){
 for(const [slug,c] of Object.entries(content)){
  if(!c)continue;
  if(VERIFICATION[slug])c.verification=VERIFICATION[slug];
  if(CHECK_TITLES[slug])c.checkedTitle=CHECK_TITLES[slug];
  if(PRIVACY[slug]){
   const privacy=`<p>${PRIVACY[slug]}${PRIVACY_TAIL}</p>`;
   c.privacy=privacy;
   if(Array.isArray(c.sections)){
    const i=c.sections.findIndex(s=>s.id==='privacy'||/privacy/i.test(s.title));
    const section={id:'privacy',title:PRIVACY_TITLES[slug]||'Processing and privacy',html:privacy};
    if(i>=0)c.sections[i]=section;else c.sections.push(section);
   }
  }
  const depth=DEPTH[slug];
  if(Array.isArray(c.sections)){
   if(depth){
    const i=c.sections.findIndex(s=>s.id==='privacy'||/privacy/i.test(s.title));
    if(i>=0)c.sections.splice(i,0,...depth.sections);else c.sections.push(...depth.sections);
   }
  }else{
   if(depth&&depth.sections.length)c.extraSections=[...(c.extraSections||[]),...depth.sections];
  }
  const additions=[...((depth&&depth.faqs)||[]),...(FAQ_EXTRA[slug]||[])];
  const existing=Array.isArray(c.faqs)?c.faqs:(c.faq?[c.faq]:[]);
  const seen=new Set(),merged=[];
  for(const item of [...existing,...additions]){if(seen.has(item[0]))continue;seen.add(item[0]);merged.push(item);}
  c.faqs=merged;
 }
}
