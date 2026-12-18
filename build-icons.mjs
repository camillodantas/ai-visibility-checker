// Gera ícones PWA PNG (anel ciano + check verde sobre grafite) sem dependências.
import {mkdirSync,writeFileSync} from 'node:fs';
import {deflateSync} from 'node:zlib';
const crcTable=Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
const crc32=buf=>{let c=0xffffffff;for(const b of buf)c=crcTable[(c^b)&0xff]^(c>>>8);return (c^0xffffffff)>>>0};
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length);
 const body=Buffer.concat([Buffer.from(type),data]);const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(body));
 return Buffer.concat([len,body,crc])}
function png(size,maskable){
 const raw=Buffer.alloc(size*(size*4+1));const pad=size*(maskable?0.20:0.14);
 const cx=size/2,cy=size/2,r=size/2-pad,ring=Math.max(6,size/22);
 const seg=(x,y,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1;const t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));
  return Math.hypot(x-(x1+t*dx),y-(y1+t*dy))};
 for(let y=0;y<size;y++){const row=y*(size*4+1);raw[row]=0;
  for(let x=0;x<size;x++){const o=row+1+x*4;let rgb=[12,16,17];
   if(Math.abs(Math.hypot(x-cx,y-cy)-r)<ring/2)rgb=[0,207,255];
   const w=Math.max(8,size/18)/2;
   if(seg(x,y,size*.36,size*.52,size*.47,size*.63)<w||seg(x,y,size*.47,size*.63,size*.66,size*.40)<w)rgb=[0,200,140];
   raw[o]=rgb[0];raw[o+1]=rgb[1];raw[o+2]=rgb[2];raw[o+3]=255}}
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(size,0);ihdr.writeUInt32BE(size,4);ihdr[8]=8;ihdr[9]=6;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))])}
mkdirSync('icons',{recursive:true});
for(const [name,size,mask] of [['icon-192.png',192,0],['icon-512.png',512,0],['maskable-192.png',192,1],['maskable-512.png',512,1],['apple-touch-icon.png',180,0]])
 writeFileSync('icons/'+name,png(size,!!mask));
console.log('icons generated');
