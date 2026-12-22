import {createHash} from 'node:crypto';
import {readdir,readFile} from 'node:fs/promises';
import path from 'node:path';

export const PRIVATE_ROOTS=['docs','private-audit','test-results','tests','scripts','node_modules','.git','.cache'];
const privateRootSet=new Set(PRIVATE_ROOTS);
const privateExtensions=new Set(['.md','.markdown','.csv','.mjs']);
const privateFiles=new Set(['readme.md','package.json','package-lock.json','.gitignore','.gitattributes','.env']);
const siteOrigin='https://utilitypilot.online';

export function privateDeploymentReason(relativePath,{allowBuildMetadata=true}={}){
 const normalized=String(relativePath).replaceAll('\\','/').replace(/^\/+/,'');
 if(!normalized)return null;
 if(normalized.split('/').some(part=>part==='.'||part==='..'))return 'invalid deployment path';
 const segments=normalized.split('/'),first=segments[0].toLowerCase(),base=segments.at(-1).toLowerCase(),ext=path.posix.extname(base);
 if(privateRootSet.has(first))return `private source directory: ${segments[0]}`;
 if(privateFiles.has(base)||base.startsWith('.env.'))return `private repository file: ${segments.at(-1)}`;
 if(privateExtensions.has(ext))return `private document or source extension: ${ext}`;
 if(ext==='.json'&&!(allowBuildMetadata&&normalized.toLowerCase()==='route-manifest.json'))return 'internal JSON is not a public deployment asset';
 return null;
}

async function walk(dir,root,files){
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const full=path.join(dir,entry.name);
  if(entry.isDirectory())await walk(full,root,files);
  else files.push(path.relative(root,full).replaceAll(path.sep,'/'));
 }
 return files;
}

export async function listDeploymentFiles(root){const resolved=path.resolve(root);return walk(resolved,resolved,[]);}

async function existingFiles(dir){try{return await listDeploymentFiles(dir);}catch(error){if(error.code==='ENOENT')return [];throw error;}}

export async function privateDocumentFiles(sourceRoot=process.cwd()){
 const source=path.resolve(sourceRoot),files=[];
 for(const dir of ['docs','private-audit'])for(const rel of await existingFiles(path.join(source,dir)))files.push(`${dir}/${rel}`);
 for(const name of ['README.md']){try{await readFile(path.join(source,name));files.push(name);}catch(error){if(error.code!=='ENOENT')throw error;}}
 return files;
}

async function hashFile(file){return createHash('sha256').update(await readFile(file)).digest('hex');}

export async function validateDeploymentPrivacy(targetRoot,{sourceRoot=process.cwd(),allowBuildMetadata=true}={}){
 const target=path.resolve(targetRoot),source=path.resolve(sourceRoot);
 const files=await listDeploymentFiles(target),violations=[],blocked=new Set();
 for(const rel of files){
  const reason=privateDeploymentReason(rel,{allowBuildMetadata});
  if(reason){violations.push({path:rel,reason});blocked.add(rel);}
 }
 const privateFiles=await privateDocumentFiles(source),privateHashes=new Map();
 for(const rel of privateFiles){
  const content=await readFile(path.join(source,...rel.split('/')));
  if(!content.length)continue;
  const hash=createHash('sha256').update(content).digest('hex');
  if(!privateHashes.has(hash))privateHashes.set(hash,[]);
  privateHashes.get(hash).push(rel);
 }
 for(const rel of files){
  if(blocked.has(rel))continue;
  const hash=await hashFile(path.join(target,...rel.split('/')));
  if(privateHashes.has(hash)){violations.push({path:rel,reason:`content matches private document: ${privateHashes.get(hash).join(', ')}`});blocked.add(rel);}
 }
 return {target,filesChecked:files.length,privateSourceFiles:privateFiles.length,violations};
}

export async function assertDeploymentPrivacy(targetRoot,options){
 const report=await validateDeploymentPrivacy(targetRoot,options);
 if(report.violations.length)throw Error(`Deployment privacy violations in ${report.target}:\n${report.violations.map(v=>`- ${v.path}: ${v.reason}`).join('\n')}`);
 return report;
}

export function privateDocumentReferenceReason(value,base=`${siteOrigin}/`){
 let url,baseUrl;
 try{url=new URL(String(value),base);baseUrl=new URL(base);}catch{return null;}
 if(!['http:','https:'].includes(url.protocol))return null;
 const host=url.hostname.toLowerCase(),baseHost=baseUrl.hostname.toLowerCase();
 const allowed=new Set([baseHost,baseHost.startsWith('www.')?baseHost.slice(4):`www.${baseHost}`]);
 if(!allowed.has(host))return null;
 let decoded;try{decoded=decodeURIComponent(url.pathname);}catch{return 'invalid encoded URL path';}
 return privateDeploymentReason(decoded.replace(/^\/+/,''),{allowBuildMetadata:false});
}

export function findPrivateDocumentReferences(html,pageUrl='/'){
 const base=new URL(pageUrl,`${siteOrigin}/`).href,refs=[],seen=new Set();
 const add=value=>{
  const reference=String(value??'').trim();
  if(!reference||seen.has(reference))return;
  const reason=privateDocumentReferenceReason(reference,base);
  if(reason){seen.add(reference);refs.push({reference,reason});}
 };
 const text=String(html);
 for(const match of text.matchAll(/\b(?:href|src|action)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi))add(match[1]??match[2]??match[3]);
 for(const match of text.matchAll(/\bhttps?:\/\/[^\s"'<>)]*/gi))add(match[0]);
 return refs;
}
