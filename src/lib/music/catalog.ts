import { createIsomorphicFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { queryOptions } from '@tanstack/react-query';
import { notFound } from '@tanstack/react-router';
import { adaptArtist, normalize, type RawArtist, type ArtistSummary, type BrowseData, type SongResult } from './types';

const fetchCatalog = createIsomorphicFn()
 .server((path: string) => {
  const request = getRequest();
  const headers = new Headers({ accept: 'application/json' });
  // Preview access is session-protected. Only forward access credentials to
  // this request's own origin, never to an artwork/audio host or a redirect.
  for (const name of ['cookie', 'authorization']) {
   const value = request.headers.get(name);
   if (value) headers.set(name, value);
  }
  return fetch(new URL(path, request.url), { headers, redirect: 'error' });
 })
 .client((path: string) => fetch(path));
export async function readCatalog<T>(path: string): Promise<T> {
 if (!/^[a-zA-Z0-9/-]+\.json$/.test(path)) throw notFound();
 const response = await fetchCatalog(`/data/music-catalog/${path}`);
 if (response.status===404) throw notFound();
 if (!response.ok) throw new Error('The music collection could not be loaded.');
 return response.json() as Promise<T>;
}
const cache = { staleTime: 300_000, gcTime: 60_000 };
export const browseOptions = () => queryOptions({queryKey:['browse'],queryFn:()=>readCatalog<BrowseData>('browse.json'),...cache});
export const artistOptions = (id:string) => queryOptions({queryKey:['artist',id],queryFn:async()=>{
 if(!/^[a-z0-9-]+$/.test(id)) throw notFound();
 return adaptArtist(id,await readCatalog<RawArtist>(`artists/${id}.json`));
},...cache});
export const directoryOptions = (letter:string,page:number) => queryOptions({queryKey:['directory',letter,page],queryFn:async()=>{
 if(!['All','#',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].includes(letter) || !Number.isInteger(page) || page<1) throw notFound();
 const browse=await readCatalog<BrowseData>('browse.json');
 const total=letter==='All'?browse.totalArtists:(browse.alphabet[letter] ?? 0);
 const pageSize=letter==='All'?100:48;
 if(page>Math.ceil(total/pageSize)) throw notFound();
 const data=await readCatalog<{items:ArtistSummary[]}>(letter==='All'?`directory/${page}.json`:`alphabet/${letter==='#'?'other':letter}-${page}.json`);
 return {items:data.items,total,pageSize};
},...cache});
interface SearchShard { key:string; pages:number; count:number }
export const searchOptions = (q:string,page:number) => queryOptions({ queryKey:['search',q,page], queryFn:async()=>{
 const text=normalize(q); if(text.length<2) return {artists:[] as ArtistSummary[],songs:[] as SongResult[],more:false};
 const manifest=await readCatalog<Record<string,SearchShard>>('search-manifest.json');
 const token=text.split(' ')[0] ?? '';
 const a=manifest[`a-${token.slice(0,2)}`], s=token.length>=3?manifest[`s-${token.slice(0,3)}`]:undefined;
 const load = async <T extends {name?:string;title?:string}>(shard:SearchShard|undefined):Promise<{items:T[];more:boolean}> => {
  const items:T[]=[];
  if(!shard) return {items,more:false};
  let matches=0;
  const offset=(page-1)*200;
  for(let shardPage=1;shardPage<=shard.pages;shardPage++) {
   const rows=await readCatalog<T[]>(`search/${shard.key}-${shardPage}.json`);
   for(const row of rows) {
    if(!normalize(row.name ?? row.title ?? '').includes(text)) continue;
    if(matches++<offset) continue;
    if(items.length===200) return {items,more:true};
    items.push(row);
   }
  }
  return {items,more:false};
 };
 const [artists,songs]=await Promise.all([load<ArtistSummary>(a),load<SongResult>(s)]);
 return {artists:artists.items,songs:songs.items,more:artists.more || songs.more};
 },...cache });
const siteOrigin = createIsomorphicFn()
  .server(() => { try { return new URL(getRequest().url).origin; } catch { return ''; } })
  .client(() => { try { return window.location.origin; } catch { return ''; } });

/** Joins an origin and a path; falls back to the path alone when the origin is unknown. */
export function withOrigin(origin: string, path: string) {
  const base = origin.replace(/\/+$/, '');
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return base ? `${base}${suffix}` : suffix;
}

/** Canonical and social tags need absolute URLs; crawlers ignore relative ones. */
export function absoluteUrl(path?: string) {
  if (!path) return undefined;
  if (/^https?:\/\//.test(path)) return path;
  return withOrigin(siteOrigin(), path);
}

/** Cover art usable in a share preview: real https artwork, never a placeholder. */
export function shareImage(cover?: string) {
  return cover && cover.startsWith('https://') && !cover.includes('no_cover') ? cover : undefined;
}
export function musicHead(title:string,description:string,image?:string,path?:string,type='website') {
 const url = absoluteUrl(path);
 return {
  meta:[
   {title:`${title} — Binyanyanyanya`},
   {name:'description',content:description},
   {property:'og:title',content:`${title} — Binyanyanyanya`},
   {property:'og:description',content:description},
   {property:'og:type',content:type},
   {name:'twitter:card',content:'summary_large_image'},
   ...(url?[{property:'og:url',content:url}]:[]),
   ...(image?.startsWith('https://')?[{property:'og:image',content:image},{name:'twitter:image',content:image}]:[]),
  ],
  links:url?[{rel:'canonical',href:url}]:[],
 };
}
