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
 ]
};
