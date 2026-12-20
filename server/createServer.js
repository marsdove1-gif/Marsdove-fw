import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { resolveSEO, injectSEO } from "./seo.js";

const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};
function safePath(root, pathname){const normalized=path.posix.normalize(`/${pathname}`);const filePath=path.resolve(root, `.${normalized}`);return filePath===root||filePath.startsWith(`${root}${path.sep}`)?filePath:null;}

export function createServer(options={}){
  const root=path.resolve(options.root || process.cwd());
  const port=Number(options.port || process.env.PORT || 4173);
  const host=options.host || process.env.HOST || "0.0.0.0";
  const siteUrl=(options.siteUrl || process.env.SITE_URL || `http://localhost:${port}`).replace(/\/$/,"");
  const siteName=options.siteName || process.env.SITE_NAME || "App";
  const apiUrl=options.apiUrl || process.env.API_URL || process.env.MARSDOVE_API_URL || "";
  const apiPrefix=(options.apiPrefix || "/api").replace(/\/$/,"") || "/api";
  const securityHeaders = {
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "x-frame-options": "SAMEORIGIN",
    "permissions-policy": "camera=(), microphone=(), geolocation=()"
  };
  async function readStatic(pathname){const filePath=safePath(root,pathname);if(!filePath)return null;try{return {filePath,data:await fs.readFile(filePath)}}catch{return null;}}
  async function renderShell(pathname,seo){const source=await fs.readFile(path.join(root,"index.html"),"utf8");return Buffer.from(injectSEO(source,seo,{siteName}));}
  const server=http.createServer(async(req,res)=>{try{
    const url=new URL(req.url||"/",siteUrl);
    let pathname;try{pathname=decodeURIComponent(url.pathname);}catch{res.writeHead(400,{"content-type":"text/plain; charset=utf-8",...securityHeaders});res.end("Bad request");return;}

    if(options.api && (pathname===apiPrefix || pathname.startsWith(`${apiPrefix}/`))){
      const originalUrl=req.url;
      const apiPath=pathname.slice(apiPrefix.length) || "/";
      req.url=`${apiPath}${url.search}`;
      try { await options.api.handle(req,res); }
      finally { req.url=originalUrl; }
      return;
    }

    if(pathname==="/health"){res.writeHead(200,{"content-type":"application/json",...securityHeaders});res.end(JSON.stringify({ok:true,name:siteName}));return;}
    const staticFile=await readStatic(pathname);
    if(staticFile && path.extname(pathname)){res.writeHead(200,{"content-type":MIME[path.extname(pathname).toLowerCase()]||"application/octet-stream","cache-control":"public, max-age=3600",...securityHeaders});res.end(staticFile.data);return;}
    const seo=await resolveSEO(pathname,{siteUrl,siteName,apiUrl,debug:options.debug,routeManifest:options.routeManifest});
    if(seo?.redirect){res.writeHead(308,{location:seo.redirect,...securityHeaders});res.end();return;}
    const status=seo?200:404;const html=await renderShell(pathname,seo);
    res.writeHead(status,{"content-type":MIME['.html'],"cache-control":"no-cache",...securityHeaders});res.end(html);
  }catch(error){console.error(error);if(res.headersSent){res.destroy(error);return;}res.writeHead(500,{"content-type":"text/plain; charset=utf-8",...securityHeaders});res.end(options.debug?error.stack:"Marsdove server error");}});
  server.site={root,port,host,siteUrl,siteName,apiPrefix};
  server.api=options.api || null;
  return server;
}
