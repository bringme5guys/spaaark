import rss from '@astrojs/rss';
// Only editorially approved, dated articles belong in the feed. None are approved yet.
export function GET(context){return rss({title:'SPAAARK',description:'Culture, right now.',site:context.site,items:[]});}
