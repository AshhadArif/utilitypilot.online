export const guideFaqs={
 'clean-copied-text':[
  ['Should I join every line copied from a PDF?','No. Join only visual wraps within a paragraph. Keep blank-line boundaries, list items, addresses and any line breaks that carry meaning. Compare a short sample with the original before processing the full text.'],
  ['Will cleaning repair OCR mistakes?','No. Whitespace cleanup cannot restore missing or misread characters. Correct OCR errors against the source document, then use cleanup for line breaks and spacing.']
 ],
 'compare-lists-and-text':[
  ['When should I use Compare Lists instead of Text Diff?','Use Compare Lists to find members that are shared or appear on only one side when order is irrelevant. Use Text Diff when order, repeated occurrences or edits within a document matter.'],
  ['Does ignoring case also change the output spelling?','No. The option changes how entries match. The output retains the selected source spelling and follows the tool’s documented first-seen order.']
 ],
 'unicode-counting':[
  ['Why can two counters disagree on the same emoji?','They may count different units. One visible emoji can consist of several code points, UTF-16 code units and UTF-8 bytes while remaining one grapheme cluster. Compare definitions before comparing totals.'],
  ['Which count should I use for an online form?','Use the unit stated by that form’s provider. A character limit may mean graphemes, code points or UTF-16 units; upload limits are measured in bytes. The destination’s validation is authoritative.']
 ],
 'csv-import-troubleshooting':[
  ['Why does a CSV open as one column?','The file may use a delimiter other than comma, such as semicolon or tab. Inspect the source export and select its actual delimiter before changing the file.'],
  ['Can a CSV converter restore leading zeros already removed by a spreadsheet?','No. If a spreadsheet changed 00123 to 123 and saved that value, the original zeros are gone from that file. Recover the original export or reconstruct the identifier from a trusted source.']
 ],
 'deduplicate-csv-by-key':[
  ['Should I deduplicate a transaction export by customer ID?','Only if the data model defines one row per customer. If customers can have several valid transactions, customer ID is too broad a key and would discard legitimate records.'],
  ['What does keeping the last matching row do?','It retains the final occurrence for each selected key according to input order. Use it only when that order has meaning, and inspect the surviving rows before replacing the source.']
 ],
 'nested-json-to-csv':[
  ['Can CSV preserve the difference between a missing field and null?','Not in this conversion. Both become an empty cell, and CSV carries no type schema. Keep JSON or use a typed format if the distinction must survive.'],
  ['Why did an array stay in one CSV cell?','Nested arrays are serialized into a cell; they do not automatically become additional rows. Extract or transform the array separately when each element should be a record.']
 ],
 'inspect-api-data':[
  ['Does valid JSON prove that an API response is correct?','No. It proves only that the text follows JSON syntax. Required fields, value types, permissions and business rules must be checked against the API’s own contract.'],
  ['Why might the response begin with HTML instead of JSON?','A proxy, login page or server error may have returned an HTML document. Check the HTTP status and response headers in the API client before treating the body as JSON.']
 ],
 'json-syntax-and-formatting':[
  ['Does pretty-printing validate an API schema?','No. It checks and formats JSON syntax. It does not know which fields or types an application requires; validate those against the relevant schema or API documentation.'],
  ['Why does an error point after the actual typo?','A missing quote or delimiter can change how later characters are parsed, so the parser reports where the inconsistency becomes clear. Inspect the token immediately before the reported position too.']
 ],
 'image-pixels-bytes-formats':[
  ['Why can two images with the same dimensions have different file sizes?','Pixel dimensions describe the image grid, while byte size also depends on format, image detail, transparency, metadata and encoder settings. Measure the actual exported file.'],
  ['Can converting a JPEG to PNG restore lost detail?','No. PNG can store the decoded pixels without another lossy compression pass, but it cannot recover detail discarded when the JPEG was created.']
 ],
 'compress-image-to-upload-limit':[
  ['Why did a file under the stated size still fail to upload?','The form may interpret KB differently, impose separate dimension or format limits, or count the request differently. Check the exact error and leave a margin below ambiguous limits.'],
  ['Should I compress an already compressed result again?','Start each attempt from the original. Repeated lossy exports can accumulate visible damage without reliably meeting the byte target.']
 ],
 'crop-versus-resize':[
  ['Does resizing to a square keep the whole photo?','Fit mode can keep the whole image inside a square while leaving unused space. Filling the entire square requires cropping or stretching, each with a different trade-off.'],
  ['Will enlarging a small crop add detail?','No. Enlargement interpolates pixels to fill the requested dimensions; it cannot restore details that were absent from the selected source area.']
 ],
 'url-encoding-and-tracking':[
  ['Why does a plus sign sometimes decode as a space?','Form-style query decoding treats + as a space. In other URL components a plus can be literal; use the correct mode and encode a literal plus as %2B when needed.'],
  ['Is it safe to remove unknown URL parameters?','Not by default. Unknown parameters may select content or be part of a signature. Remove only fields you understand, and do not modify signed or expiring links.']
 ],
 'color-contrast-method':[
  ['Does one passing color pair make a page accessible?','No. The ratio addresses a specific text and background combination. Focus indicators, non-text controls, labels, keyboard use, zoom and other accessibility requirements need separate review.'],
  ['Why can a displayed 4.50 ratio still fail?','The display rounds for readability, while the pass decision uses the unrounded ratio. A value slightly below 4.5 can therefore display as 4.50 and still fail that threshold.']
 ],
 'csv-merge-versus-join':[
  ['Does Append CSV Files match rows by a shared ID?','No. It appends records only when the headers and their order match. A relational join that matches IDs requires a separate operation and explicit rules for missing or repeated keys.'],
  ['Can I append files with the same columns in a different order?','Align their columns first with CSV Column Editor. Appending requires the same header order so values remain under the intended names.'],
  ['Does appending remove duplicate records?','No. It stacks rows and preserves duplicates. Decide separately whether a whole-row or key-based deduplication rule is appropriate.']
 ],
 'spreadsheet-safe-csv-export':[
  ['Does CSV quoting stop a spreadsheet from evaluating a formula-like cell?','Not reliably. Quoting protects CSV structure; spreadsheet formula interpretation is a separate behavior. Use the tool’s spreadsheet-safe option when opening untrusted output in a spreadsheet, then test the destination.'],
  ['Will the safety prefix work in every spreadsheet?','It reduces risk in common workflows but is not a universal guarantee. Import behavior varies; review the displayed value and preserve the original source.'],
  ['Should I use safe export for a machine-to-machine feed?','Only if the receiver expects the prefixed text. The prefix changes the cell value, so use raw export when a trusted parser requires the original exact value.']
 ],
 'compare-json-api-responses':[
  ['Does JSON Compare ignore object key order?','Yes. It compares parsed object structure without treating a different object-key order as a meaningful change. Array order remains significant.'],
  ['Are a missing field and a null field the same?','No. A missing member is absent; a null member is present with a null value. API clients may treat those cases differently.'],
  ['Does a successful comparison prove an API response is valid?','No. It compares supplied JSON documents. Use the API schema and service rules to validate required fields, authorization and business meaning.']
 ],
 'json-yaml-scalar-types':[
  ['Will converting YAML validate my application configuration?',"No. It checks and converts supported data representations. The receiving application's schema or validator must check required fields and expected types."],
  ['Why quote an identifier such as 001204?','An identifier is usually text, not a quantity. If parsed as a number, leading zeros can be lost. Keep it quoted when the schema expects a string.'],
  ['Are all YAML parsers guaranteed to interpret plain values the same way?',"No. Scalar resolution and supported features can vary by specification version and parser. Review the converter's documented rules and verify the result in the actual consumer."]
 ],
 'decode-jwt-claims-safely':[
  ['Does decoding prove who issued a JWT?','No. Header and payload decoding only displays encoded data. A trusted verifier must validate the signature, issuer, audience, time rules and application authorization.'],
  ['Are JWT payloads encrypted?','Not necessarily. A typical signed three-part JWT is readable by anyone who has it. Base64URL is an encoding, not encryption.'],
  ['Should I paste a production token into a debugging tool?','Avoid it. A token can act as a bearer credential. Use an invented or approved test token and omit signatures and personal claims from shared reports.']
 ],
 'test-regex-without-surprises':[
  ['Does a match position count visible characters?','The JavaScript engine reports UTF-16 code-unit indexes. Some emoji use two code units, so the index may differ from a grapheme or code-point count.'],
  ['Can the tester prove that a regex is safe in production?','No. It runs patterns in a worker with a time limit, but other runtimes and input limits differ. Test in the destination environment and prefer simpler patterns.'],
  ['Why does the pattern match part of an invalid value?','Without appropriate anchors, a regex may find a valid substring. Define whether the whole input or any substring should match, then test negative examples.']
 ],
 'unix-time-seconds-milliseconds-zones':[
  ['How can I tell whether a timestamp is seconds or milliseconds?','Check the API contract or field documentation; do not rely only on digit count. Seconds and milliseconds differ by a factor of 1,000.'],
  ['Does a timestamp without a time zone identify one instant?','No. A local date and time without an offset or zone is ambiguous. Use UTC or include an explicit offset when exchanging an instant.'],
  ['Does the converter verify that a server clock was correct?','No. It converts the supplied value and unit. It cannot establish whether the source clock or event record was accurate.']
 ]
};
