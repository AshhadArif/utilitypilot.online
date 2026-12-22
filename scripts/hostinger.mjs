export function hostingerConfig(pages){
 const aliases=pages.filter(p=>p.path!=='/404/').map(({path})=>{
  const stem=path.slice(1,-1).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const pattern=path==='/'?'^(?:index\\.html)?$':`^${stem}(?:/index\\.html|/)?$`;
  return `RewriteCond %{REQUEST_URI} !^${path}$ [OR]\nRewriteCond %{QUERY_STRING} !^$\nRewriteRule ${pattern} ${path} [R=301,L,NC,QSD]`;
 }).join('\n');
 return `# Generated for Hostinger static web hosting (Apache/LiteSpeed).
# Install a valid SSL certificate before uploading. Do not use flexible HTTP-origin TLS.
Options -Indexes -MultiViews
DirectoryIndex index.html
ErrorDocument 404 /404.html
RewriteEngine On
# Serve a crawl policy directly on each protocol/host before canonical redirects.
# Crawlers fetch robots.txt separately for http, https, www and apex origins.
RewriteRule ^robots\\.txt$ - [END]
# Internal documentation and repository files are never public.
RewriteRule ^(?:docs|private-audit|test-results|tests|scripts|node_modules|\\.git|\\.cache)(?:/|$) - [R=404,L,NC]
RewriteRule (?:^|/)(?:README\\.md|package(?:-lock)?\\.json|\\.env(?:\\..*)?|\\.gitignore|\\.gitattributes)$ - [R=404,L,NC]
RewriteRule \\.(?:md|markdown|csv|mjs|json)$ - [R=404,L,NC]
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^utilitypilot\\.online$ [NC]
RewriteRule ^ https://utilitypilot.online%{REQUEST_URI} [R=301,L]
# Build metadata is not a public resource.
RewriteRule ^(?:route-manifest\\.json|_headers)$ - [R=404,L]
RewriteRule ^404(?:/index\\.html|/)?$ - [R=404,L,NC]
RewriteCond %{THE_REQUEST} "\\s/+404\\.html(?:[?\\s])" [NC]
RewriteRule ^404\\.html$ /404/ [R=301,L]
# Canonicalize only known pages; unknown URLs remain genuine 404s.
RewriteRule ^privacy(?:/index\\.html|/)?$ /privacy-policy/ [R=301,L,NC,QSD]
${aliases}
<IfModule mod_headers.c>
 Header always set X-Content-Type-Options "nosniff"
 Header always set Referrer-Policy "no-referrer"
 Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
 Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://pagead2.googlesyndication.com https://fundingchoicesmessages.google.com https://adservice.google.com https://www.googletagservices.com https://tpc.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://www.google.com https://www.gstatic.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google; font-src 'self'; connect-src 'self' https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://adservice.google.com https://fundingchoicesmessages.google.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google; frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://*.safeframe.googlesyndication.com https://www.google.com https://ep2.adtrafficquality.google; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
 <FilesMatch "\\.(html|js|css|json|xml|txt|png|svg)$">
  Header set Cache-Control "public, max-age=0, must-revalidate"
 </FilesMatch>
 <FilesMatch "-[A-Z0-9]{8}\\.js$">
  Header set Cache-Control "public, max-age=31536000, immutable"
 </FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
 AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json application/xml text/plain image/svg+xml
</IfModule>
`;
}
