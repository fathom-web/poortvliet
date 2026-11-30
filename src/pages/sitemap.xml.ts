import type { APIRoute } from 'astro';
import { base, detailServices } from '../data/details';
import { infoPages } from '../data/info';
import { localPages } from '../data/local';

export const GET: APIRoute = ({ site }) => {
  const routes = ['', 'diensten/', 'privacy/', ...detailServices.map(s=>'diensten/'+s.slug+'/'),
    ...infoPages.map(p=>p.slug+'/'), ...localPages.map(p=>p.slug+'/')];
  const entries = routes.map(path=>'<url><loc>'+new URL(base+path,site).href+'</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries.join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
};
