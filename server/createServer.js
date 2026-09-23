import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { resolveSEO, injectSEO } from "./seo.js";

const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};
function safePath(root, pathname){const relative=path.normalize(pathname).replace(/^([.][.][/\\])+/,"");const filePath=path.join(root,relative);return filePath.startsWith(root)?filePath:null;}
export function createServer(options={}){
  const root=path.resolve(options.root || process.cwd());
  const port=Number(options.port || process.env.PORT || 4173);
  const host=options.host || process.env.HOST || "0.0.0.0";
  const siteUrl=(options.siteUrl || process.env.SITE_URL || `http://localhost:${port}`).replace(/\/$/,"");
  const siteName=options.siteName || process.env.SITE_NAME || "App";
  const apiUrl=options.apiUrl || process.env.API_URL || process.env.MARSDOVE_API_URL || "";
  async function readStatic(pathname){const filePath=safePath(root,pathname);if(!filePath)return null;try{return {filePath,data:await fs.readFile(filePath)}}catch{return null;}}
  async function renderShell(pathname){const source=await fs.readFile(path.join(root,"index.html"),"utf8");const seo=await resolveSEO(pathname,{siteUrl,siteName,apiUrl,debug:options.debug});return Buffer.from(injectSEO(source,seo,{siteName}));}
  const server=http.createServer(async(req,res)=>{try{const url=new URL(req.url||"/",siteUrl);const pathname=decodeURIComponent(url.pathname);if(pathname==="/health"){res.writeHead(200,{"content-type":"application/json"});res.end(JSON.stringify({ok:true,name:siteName}));return;}const staticFile=await readStatic(pathname);if(staticFile && path.extname(pathname)){res.writeHead(200,{"content-type":MIME[path.extname(pathname).toLowerCase()]||"application/octet-stream","cache-control":"public, max-age=3600"});res.end(staticFile.data);return;}const seo=await resolveSEO(pathname,{siteUrl,siteName,apiUrl,debug:options.debug});if(seo?.redirect){res.writeHead(308,{location:seo.redirect});res.end();return;}const html=await renderShell(pathname);const status=seo?200:404;res.writeHead(status,{"content-type":MIME['.html'],"cache-control":"no-cache"});res.end(html);}catch(error){console.error(error);res.writeHead(500,{"content-type":"text/plain; charset=utf-8"});res.end(options.debug?error.stack:"Marsdove server error");}});
  server.site={root,port,host,siteUrl,siteName};
  return server;
}
