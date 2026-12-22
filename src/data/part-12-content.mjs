const targets={
 'compare-lists':{
  title:'Compare Two Lists — Shared, Missing & Unique Items | UtilityPilot',
  h1:'Compare Two Lists',
  description:'Compare two lists to find shared, missing and unique entries. Ignore case, spaces or Unicode differences, preview every group and export the one you need.',
  intro:'Compare two lists online to find shared, missing and unique entries, or combine them into one union list. Paste one item per line, choose whether case, surrounding whitespace or Unicode spelling affects matching, review all four groups and export the one you need.',
  sections:{
   replace:{
    'how-to':[['<li>Select Compare lists. Check the group counts and duplicate totals in the result.</li>','<li>Select Compare lists. Review the duplicate totals, group counts and all four group previews in the result.</li>']],
   },
   append:{
    'how-to':'<p>Each group preview shows up to 12 entries so large lists stay responsive. The output panel and Copy or Download contain every entry in the selected Result to export group.</p>',
   }
  },
  faqAppend:[['How do I compare two lists online?','Paste one list in Input A and the other in Input B, with one item per line. Choose any matching options, select the group to export and choose Compare lists. The result previews all four groups and counts; Copy or Download exports only the selected group.']]
 },
 'text-diff':{
  title:'Diff Text Checker — Compare Two Texts Online | UtilityPilot',
  h1:'Diff Text Checker',
  description:'Use this diff text checker to compare two texts by line or word. Review added, removed and unchanged passages, normalize whitespace and copy the report.',
  intro:'Compare two texts online with this diff text checker. Paste a draft, message or text file pair and choose line or word comparison to see added, removed and unchanged passages, with counts and a copyable report.',
  sections:{
   append:{
    labels:'<p>The result summary cards count Added, Removed and Unchanged passages. These are diff segments, not line or word totals: replacing one line typically appears as removed text plus added text.</p>',
   }
  },
  faqAppend:[['How do I compare two texts online?','Paste the earlier version in Input A and the revised version in Input B, choose Lines or Words and select Compare text. The result shows added, removed and unchanged passages with counts; Copy or Download exports the labeled report.']]
 },
 'unicode-converter':{
  title:'Unicode to Text Converter — Encode & Decode U+ | UtilityPilot',
  h1:'Unicode to Text Converter',
  description:'Convert Unicode to text or text to Unicode escapes and U+ code points. Inspect emoji, accents and invisible characters without normalization.',
  intro:'Use this Unicode to text converter to decode UTF-16 escapes or U+ code points back to text, or encode text into either notation. Inspect emoji, accents and invisible characters without evaluating code or changing normalization.',
  sections:{
   titles:{
    'unicode-text':'Unicode to text and text to Unicode conversion tasks',
   }
  },
  faqAppend:[['How do I convert Unicode to text?','Choose Notation to text, select UTF-16 escapes for four-digit \\uXXXX tokens or U+ code points for tokens such as U+1F44B, paste the notation and select Convert Unicode. Complete tokens are required; isolated surrogate code units are rejected.']]
 },
 'image-inspector':{
  title:'Image Size Checker — Dimensions, Aspect Ratio & KB | UtilityPilot',
  h1:'Image Size Checker',
  description:'Use this image size checker to find pixel width and height, file size in KB or KiB, aspect ratio, detected format and transparency in your browser.',
  intro:'Use this image size checker to inspect pixel width and height, actual bytes, aspect ratio, format and transparent pixels before uploading or editing.',
  faqAppend:[['How do I check the pixel dimensions and file size of an image?','Choose a static JPEG, PNG or WebP. This image size checker reports decoded pixel width and height, actual file bytes in KB and KiB, reduced aspect ratio, detected format and whether transparent pixels are present.']]
 },
 'json-formatter':{
  title:'JSON Formatter Online — Format, Validate & Minify | UtilityPilot',
  sections:{
   titles:{
    'how-the-operation-works':'How JSON formatting preserves numbers and key order',
    'original-example':'Worked JSON formatting example with a large integer',
   }
  }
 },
 'json-to-csv':{
  sections:{
   titles:{
    use:'How to convert JSON to CSV',
    'how-the-operation-works':'How JSON records become CSV rows',
    'original-example':'Worked JSON to CSV example',
   }
  }
 },
 'unix-timestamp':{
  title:'Unix Timestamp Converter — Epoch to Date & Back | UtilityPilot',
  h1:'Unix Timestamp Converter',
  description:'Convert a Unix timestamp to a UTC date or turn a date into epoch time. Choose seconds or milliseconds and inspect UTC, Unix seconds and Unix milliseconds.',
  intro:'Use this Unix timestamp converter to change epoch seconds or milliseconds into a UTC date, or convert a timezone-qualified date back to epoch time. Review UTC, Unix seconds and Unix milliseconds together.',
  sections:{
   append:{
    use:'<p>The result panel displays UTC, Unix seconds and Unix milliseconds as summary cards, with the same values in the JSON output.</p>',
   }
  },
  faqAppend:[['How do I convert a Unix timestamp to a date?','Choose Timestamp to date, select seconds or milliseconds to match the source value, paste the whole-number timestamp and select Convert timestamp. The result shows the UTC date and both Unix epoch units.']]
 },
 'url-parser':{
  title:'URL Parser Online — Components & Query String | UtilityPilot',
  h1:'URL Parser Online — URL Components & Query Parameters',
  description:'Use this online URL parser to break a link into scheme, host, port, path, fragment and ordered query pairs. Decode parameters once and redact credentials.',
  intro:'Use this online URL parser to break a URL into readable components and ordered query parameters. Parse a link or query string, preserve repeated parameters and distinguish form-style spaces from literal plus signs.',
  sections:{
   titles:{
    use:'How to parse a URL online',
   },
   append:{
    components:'<p>When parsing a complete URL, the result panel displays scheme, hostname, port, path, fragment and credential status as summary cards above the ordered parameter preview and full JSON output. Query-string mode displays the parameter count instead.</p>',
   }
  },
  faqAppend:[['How do I parse a URL online?','Paste a complete HTTP(S) URL, or select query-string mode for bare parameters. Choose whether plus signs decode as form-style spaces and select Parse URL. Review the component summary cards and ordered parameter table; the destination is never requested.']]
 },
 'hash-generator':{
  title:'SHA-256 Hash Generator — SHA-384 & SHA-512 Online | UtilityPilot',
  h1:'SHA-256 Hash Generator',
  description:'Use this SHA-256 hash generator for exact UTF-8 text. Choose SHA-256, SHA-384 or SHA-512, see input bytes and copy the lowercase hexadecimal digest.',
  intro:'Generate a SHA-256, SHA-384 or SHA-512 hash online with this SHA-256 hash generator. It hashes exact UTF-8 text, reports input bytes and returns a lowercase hexadecimal digest to copy or download. Hashing creates a fingerprint; it is not encryption.',
  faqAppend:[['How do I generate a SHA-256 hash?','Paste the exact text, choose SHA-256 and select Calculate hash. The result reports the UTF-8 input-byte count and a 64-character lowercase hexadecimal digest, which you can copy or download.']]
 },
 'csv-to-json':{
  title:'CSV to JSON Converter Online — Headers & Types | UtilityPilot',
  description:'Convert CSV or TSV to JSON online. Choose headers, delimiter and optional exact typing; values stay strings by default so leading zeros are preserved.',
  intro:'Convert CSV to JSON online with this CSV to JSON converter. Paste delimited text or choose a file, select the delimiter and header mode, and keep values as strings by default, including identifiers with leading zeros.',
  sections:{
   titles:{
    use:'How to convert CSV to JSON',
    'how-the-operation-works':'How CSV records become JSON objects or arrays',
    'original-example':'Worked CSV to JSON example with headers',
   }
  },
  faqAppend:[['How do I convert CSV to JSON?','Paste CSV text or choose a file, select the correct delimiter and confirm whether the first row contains headers. Select Convert to JSON. Values remain strings by default; enable typed values only when exact JSON numbers, true, false and null should become native JSON types.']]
 },
 'image-compressor':{
  title:'Image Compressor — Reduce Image Size to Target KB | UtilityPilot',
  description:'Reduce image size by compressing JPEG, PNG or WebP toward a decimal KB target. See actual output bytes and whether the target was met; resize only when allowed.',
  intro:'Reduce image size online with this image compressor. Enter a target in decimal KB, choose JPEG, PNG or WebP, and see actual output bytes and whether the target was met. Dimensions stay unchanged unless you allow resizing.',
  sections:{
   titles:{
    use:'How to reduce image size with Image Compressor',
    'original-example':'Worked example: 200 KB means 200,000 bytes',
   }
  },
  faqAppend:[['How do I reduce an image size to a specific KB?','Enter the target in decimal KB, choose an accepted output format and select Compress. JPEG and WebP search quality within the maximum you set; if the target is still unmet, allow resizing or choose another format. A 200 KB target means at most 200,000 bytes.']]
 }
};

export function applyPart12Content(content){
 for(const [slug,update] of Object.entries(targets)){
  const current=content[slug];if(!current)continue;
  const {sections:sectionUpdate,faqAppend,...fields}=update;
  let sections=current.sections;
  if(sectionUpdate)sections=sections.map(section=>{
   let html=section.html;
   for(const [oldText,newText] of sectionUpdate.replace?.[section.id]||[])html=html.replace(oldText,newText);
   if(sectionUpdate.append?.[section.id])html+=sectionUpdate.append[section.id];
   return {...section,title:sectionUpdate.titles?.[section.id]||section.title,html};
  });
  content[slug]={...current,...fields,sections,faqs:[...current.faqs,...(faqAppend||[])]};
 }
}
