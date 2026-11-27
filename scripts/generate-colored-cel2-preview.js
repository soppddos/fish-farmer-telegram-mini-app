const fs=require('fs');
const path=require('path');

const width=1774;
const height=1050;
const origin={x:621,y:42};
const halfW=191.5;
const halfH=86;
const wall=22;
const colors=[
  {name:'green',top:'#29aa3c',side:'#29aa3c',line:'#e5ffe7'},
  {name:'yellow',top:'#f6f409',side:'#f6f409',line:'#fffbd9'},
  {name:'red',top:'#eb1702',side:'#eb1702',line:'#ffe4e5'},
];

const fmt=n=>Number(n.toFixed(2));
const p=(x,y)=>`${fmt(x)},${fmt(y)}`;
const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const cells=[];

for(let row=0;row<3;row++){
  for(let col=0;col<6;col++){
    const top={x:origin.x+(col-row)*halfW,y:origin.y+(col+row)*halfH};
    const right={x:top.x+halfW,y:top.y+halfH};
    const bottom={x:top.x,y:top.y+halfH*2};
    const left={x:top.x-halfW,y:top.y+halfH};
    cells.push({row,col,top,right,bottom,left,color:colors[(row+col)%3]});
  }
}

const surface=c=>`<polygon points="${p(c.top.x,c.top.y)} ${p(c.right.x,c.right.y)} ${p(c.bottom.x,c.bottom.y)} ${p(c.left.x,c.left.y)}"/>`;
const outline=c=>`<path class="top-line" d="M${p(c.top.x,c.top.y)}L${p(c.right.x,c.right.y)}L${p(c.bottom.x,c.bottom.y)}L${p(c.left.x,c.left.y)}Z"/>`;

function meshStrip(a,b,color,kind='internal-fence'){
  const ad={x:a.x,y:a.y+wall};
  const bd={x:b.x,y:b.y+wall};
  const lines=[];
  const sections=10;
  for(let i=0;i<sections;i++){
    const u=i/sections;
    const v=(i+1)/sections;
    const au=lerp(a,b,u),av=lerp(a,b,v),du=lerp(ad,bd,u),dv=lerp(ad,bd,v);
    lines.push(`M${p(au.x,au.y)}L${p(dv.x,dv.y)}M${p(du.x,du.y)}L${p(av.x,av.y)}`);
  }
  return `<g class="fence ${kind}"><polygon fill="${color.side}" points="${p(a.x,a.y)} ${p(b.x,b.y)} ${p(bd.x,bd.y)} ${p(ad.x,ad.y)}"/><path class="mesh" stroke="${color.line}" d="${lines.join('')}"/><path class="fence-edge" stroke="${color.line}" d="M${p(a.x,a.y)}L${p(b.x,b.y)}L${p(bd.x,bd.y)}L${p(ad.x,ad.y)}Z"/></g>`;
}

function meshStripCoverNoTop(a,b,color,kind='internal-fence'){
  const ad={x:a.x,y:a.y+wall};
  const bd={x:b.x,y:b.y+wall};
  const lines=[];
  const sections=10;
  for(let i=0;i<sections;i++){
    const u=i/sections;
    const v=(i+1)/sections;
    const au=lerp(a,b,u),av=lerp(a,b,v),du=lerp(ad,bd,u),dv=lerp(ad,bd,v);
    lines.push(`M${p(au.x,au.y)}L${p(dv.x,dv.y)}M${p(du.x,du.y)}L${p(av.x,av.y)}`);
  }
  return `<g class="fence ${kind}"><polygon fill="${color.side}" points="${p(a.x,a.y)} ${p(b.x,b.y)} ${p(bd.x,bd.y)} ${p(ad.x,ad.y)}"/><path class="mesh" stroke="${color.line}" d="${lines.join('')}"/><path class="fence-edge" stroke="${color.line}" d="M${p(a.x,a.y)}L${p(ad.x,ad.y)}L${p(bd.x,bd.y)}L${p(b.x,b.y)}"/></g>`;
}

function hangingNet(a,b){
  const startA={x:a.x,y:a.y+wall};
  const startB={x:b.x,y:b.y+wall};
  const depth=122;
  const fadeSteps=9;
  const paths=Array.from({length:fadeSteps},()=>[]);
  const map=(u,v)=>{const edgePoint=lerp(startA,startB,u);return{x:edgePoint.x,y:edgePoint.y+depth*v}};
  for(const slope of [-.42,.42]){
    for(let base=-.5;base<=1.5;base+=.085){
      const candidates=[];
      const add=(u,v)=>{if(u>=-1e-6&&u<=1+1e-6&&v>=-1e-6&&v<=1+1e-6&&!candidates.some(q=>Math.abs(q.u-u)<1e-5&&Math.abs(q.v-v)<1e-5))candidates.push({u,v})};
      add(base,0);
      add(base+slope,1);
      add(0,-base/slope);
      add(1,(1-base)/slope);
      if(candidates.length>=2){
        const first=candidates[0];
        const last=candidates[candidates.length-1];
        for(let step=0;step<fadeSteps;step++){
          const bandStart=step/fadeSteps;
          const bandEnd=(step+1)/fadeSteps;
          const v0=Math.max(Math.min(first.v,last.v),bandStart);
          const v1=Math.min(Math.max(first.v,last.v),bandEnd);
          if(v1<=v0)continue;
          const uAt=v=>first.u+(last.u-first.u)*((v-first.v)/(last.v-first.v||1));
          const point0=map(uAt(v0),v0);
          const point1=map(uAt(v1),v1);
          paths[step].push(`M${p(point0.x,point0.y)}L${p(point1.x,point1.y)}`);
        }
      }
    }
  }
  const layers=paths.map((segments,step)=>{
    const opacity=Math.pow(1-(step+.5)/fadeSteps,2.2).toFixed(3);
    const y0=depth*step/fadeSteps;
    const y1=depth*(step+1)/fadeSteps;
    const edgePath=`M${p(startA.x,startA.y+y0)}L${p(startA.x,startA.y+y1)}M${p(startB.x,startB.y+y0)}L${p(startB.x,startB.y+y1)}`;
    return `<g opacity="${opacity}"><path class="hanging-mesh" d="${segments.join('')}"/><path class="hanging-edge" d="${edgePath}"/></g>`;
  }).join('');
  return `<g class="hanging-net">${layers}</g>`;
}

const ordered=[...cells].sort((a,b)=>(a.row+a.col)-(b.row+b.col)||a.row-b.row);
const fences=[];
const hanging=[];
const internalHanging=[];
for(const c of ordered){
  fences.push(meshStrip(c.top,c.left,c.color));
  fences.push(meshStrip(c.top,c.right,c.color));
  internalHanging.push(`<g clip-path="url(#cellClip-${c.row}-${c.col})">${hangingNet(c.top,c.left)}${hangingNet(c.top,c.right)}</g>`);
  if(c.row===2){fences.push(meshStrip(c.left,c.bottom,c.color,'outer-fence'));hanging.push(hangingNet(c.left,c.bottom))}
  if(c.col===5){fences.push(meshStrip(c.right,c.bottom,c.color,'outer-fence'));hanging.push(hangingNet(c.right,c.bottom))}
}

const cellClipDefs=ordered.map(c=>`<clipPath id="cellClip-${c.row}-${c.col}">${surface(c)}</clipPath>`).join('');
const cellVolumeClipDefs=ordered.map(c=>`<clipPath id="cellVolumeClip-${c.row}-${c.col}"><polygon points="${p(c.top.x,c.top.y)} ${p(c.right.x,c.right.y)} ${p(c.right.x,c.right.y+wall)} ${p(c.bottom.x,c.bottom.y+wall)} ${p(c.left.x,c.left.y+wall)} ${p(c.left.x,c.left.y)}"/></clipPath>`).join('');

const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <filter id="softGlow" x="-10%" y="-15%" width="120%" height="135%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="previewBg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#236b7d"/><stop offset="1" stop-color="#082f43"/></linearGradient>
    <clipPath id="waterSurfaces">${ordered.map(surface).join('')}</clipPath>
    ${cellClipDefs}
    ${cellVolumeClipDefs}
  </defs>
  <style>.top-line{fill:none;stroke:#fff;stroke-width:5.2;stroke-linejoin:round}.water-tint{fill:#37cfe4;fill-opacity:.12}.fence{filter:url(#softGlow)}.mesh{fill:none;stroke-width:1.05;stroke-linecap:round;opacity:.83}.fence-edge{fill:none;stroke-width:3.5;stroke-linejoin:round}.hanging-net{opacity:.2}.hanging-mesh{fill:none;stroke:#fff;stroke-width:1.05;stroke-linecap:round;stroke-linejoin:round}.hanging-edge{fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round}</style>
  <image href="lagoon-wide-v4.png" xlink:href="lagoon-wide-v4.png" x="-500" y="-800" width="3000" height="1714" preserveAspectRatio="none" clip-path="url(#waterSurfaces)"/>
  <g class="water-tint">${ordered.map(surface).join('')}</g>
  <g class="internal-nets">${internalHanging.join('')}</g>
  <g class="field-hanging-net">${hanging.join('')}</g>
  <g class="field-fences">${fences.join('')}</g>
  <g class="field-outlines">${ordered.map(outline).join('')}</g>
</svg>`;

fs.writeFileSync(path.join(__dirname,'..','assets','cel2-colored-preview.svg'),svg);

const colorVignetteDefs=colors.map(c=>`<radialGradient id="cellVignette-${c.name}" cx="50%" cy="50%" r="70%"><stop offset="0%" stop-color="${c.top}" stop-opacity=".42"/><stop offset="22%" stop-color="${c.top}" stop-opacity=".3"/><stop offset="48%" stop-color="${c.top}" stop-opacity=".08"/><stop offset="72%" stop-color="${c.top}" stop-opacity="0"/><stop offset="100%" stop-color="${c.top}" stop-opacity="0"/></radialGradient>`).join('');
const coloredCells=ordered.map(c=>`<polygon fill="url(#cellVignette-${c.color.name})" points="${p(c.top.x,c.top.y)} ${p(c.right.x,c.right.y)} ${p(c.bottom.x,c.bottom.y)} ${p(c.left.x,c.left.y)}"/>`).join('');
const coloredFillSvg=svg.replace(
  '  </defs>',
  `    ${colorVignetteDefs}\n  </defs>`
).replace(
  '  <g class="internal-nets">',
  `  <g class="cell-color-fills">${coloredCells}</g>\n  <g class="internal-nets">`
).replace('.fence{filter:', '.internal-fence{opacity:.65}.outer-fence{opacity:.2}.fence{filter:');

fs.writeFileSync(path.join(__dirname,'..','assets','cel2-colored-fill-20-preview.svg'),coloredFillSvg);
fs.writeFileSync(path.join(__dirname,'..','assets','cel2-fish-condition.svg'),coloredFillSvg);

const blueFieldSvg=coloredFillSvg
  .replaceAll('#29aa3c','#04a1d3')
  .replaceAll('#f6f409','#04a1d3')
  .replaceAll('#eb1702','#04a1d3')
  .replace('.internal-fence{opacity:.65}.outer-fence{opacity:.2}', '.internal-fence,.outer-fence{opacity:.6}')
  .replaceAll('stop-opacity=".42"','stop-opacity=".3"')
  .replaceAll('stop-opacity=".3"','stop-opacity=".3"')
  .replaceAll('stop-opacity=".08"','stop-opacity=".3"')
  .replaceAll('stop-opacity="0"','stop-opacity=".3"');

fs.writeFileSync(path.join(__dirname,'..','assets','cel2-blue-grid.svg'),blueFieldSvg);

const demoFishData=cells.map(c=>({
  row:c.row,
  col:c.col,
  src:'fish/Зебровая акула/3.png',
  width:216,
  height:130,
}));

const demoFishLayers=demoFishData.map(f=>{
  const c=cells.find(cell=>cell.row===f.row&&cell.col===f.col);
  const centerX=c.top.x;
  const centerY=c.top.y+halfH;
  const x=centerX-f.width/2;
  const y=centerY-f.height/2-1;
  const waterY=centerY-8;
  return {
    fish:`<image href="${f.src}" xlink:href="${f.src}" x="${fmt(x)}" y="${fmt(y)}" width="${f.width}" height="${f.height}" preserveAspectRatio="xMidYMid meet"/>`,
    mask:`<mask id="fishMask-${f.row}-${f.col}" maskUnits="userSpaceOnUse" x="${fmt(x)}" y="${fmt(y)}" width="${f.width}" height="${f.height}" style="mask-type:alpha"><image href="${f.src}" xlink:href="${f.src}" x="${fmt(x)}" y="${fmt(y)}" width="${f.width}" height="${f.height}" preserveAspectRatio="xMidYMid meet"/></mask>`,
    water:`<g clip-path="url(#cellClip-${f.row}-${f.col})"><g mask="url(#fishMask-${f.row}-${f.col})"><rect x="${fmt(x-16)}" y="${fmt(waterY)}" width="${fmt(f.width+32)}" height="${fmt(halfH+28)}" fill="#04a1d3" fill-opacity=".2" filter="url(#waterEdgeBlur)"/><rect x="${fmt(x-12)}" y="${fmt(waterY)}" width="${fmt(f.width+24)}" height="${fmt(halfH+20)}" fill="#04a1d3" fill-opacity=".3" mask="url(#waterCenterFade)"/></g></g>`
  };
});
const demoFish=demoFishLayers.map(layer=>layer.fish).join('');
const demoWater=demoFishLayers.map(layer=>layer.water).join('');
const fishMaskDefs=demoFishLayers.map(layer=>layer.mask).join('');
const demoPredators=cells.map(c=>{
  const centerX=c.top.x;
  const centerY=c.top.y+halfH;
  return `<image href="predatory fish.png" xlink:href="predatory fish.png" x="${fmt(centerX+25)}" y="${fmt(centerY-35)}" width="138" height="93" preserveAspectRatio="xMidYMid meet"/>`;
}).join('');

const predatorMaskDefs=cells.map(c=>{
  const centerX=c.top.x;
  const centerY=c.top.y+halfH;
  return `<mask id="predatorMask-${c.row}-${c.col}" maskUnits="userSpaceOnUse" x="${fmt(centerX+25)}" y="${fmt(centerY-35)}" width="138" height="93" style="mask-type:alpha"><image href="predatory fish.png" xlink:href="predatory fish.png" x="${fmt(centerX+25)}" y="${fmt(centerY-35)}" width="138" height="93" preserveAspectRatio="xMidYMid meet"/></mask>`;
}).join('');

const garbageMaskDefs=cells.map(c=>`<mask id="garbageMask-${c.row}-${c.col}" maskUnits="userSpaceOnUse" x="${fmt(c.bottom.x-83.6)}" y="${fmt(c.bottom.y-78.2)}" width="123.2" height="96.8" style="mask-type:alpha"><image href="garbage.png" xlink:href="garbage.png" x="${fmt(c.bottom.x-83.6)}" y="${fmt(c.bottom.y-78.2)}" width="123.2" height="96.8" preserveAspectRatio="xMidYMid meet"/></mask>`).join('');

const blueGridReadySvg=blueFieldSvg.replace(
  '  </defs>',
  `    <filter id="waterEdgeBlur" x="-25%" y="-30%" width="150%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>\n    <linearGradient id="waterFadeGradient" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="black"/><stop offset=".24" stop-color="black"/><stop offset=".43" stop-color="white"/><stop offset=".57" stop-color="white"/><stop offset=".76" stop-color="black"/><stop offset="1" stop-color="black"/></linearGradient>\n    <mask id="waterCenterFade" maskContentUnits="objectBoundingBox"><rect x="0" y="0" width="1" height="1" fill="url(#waterFadeGradient)"/></mask>\n    ${predatorMaskDefs}\n    ${fishMaskDefs}\n    ${garbageMaskDefs}\n  </defs>`
);

fs.writeFileSync(path.join(__dirname,'..','assets','cel2-blue-grid-fish-ready.svg'),blueGridReadySvg);

const waterImprovementItems=ordered.map(c=>{
  const centerX=c.top.x;
  const centerY=c.top.y+halfH;
  return `<image href="water improvement.png" xlink:href="water improvement.png" x="${fmt(centerX-190)}" y="${fmt(centerY-202)}" width="380" height="380" preserveAspectRatio="xMidYMid meet"/>`;
}).join('');
const waterImprovementTopEdges=ordered.map(outline).join('');
const waterImprovementSvg=blueGridReadySvg.replace(
  '</svg>',
  `  <g class="water-improvement-top-edges">${waterImprovementTopEdges}</g>\n  <g class="water-improvements">${waterImprovementItems}</g>\n</svg>`
);
fs.writeFileSync(path.join(__dirname,'..','assets','cel2-water-improvement-demo.svg'),waterImprovementSvg);

const garbageWidth=123.2;
const garbageHeight=96.8;
const demoGarbage=cells.map(c=>`<g clip-path="url(#cellVolumeClip-${c.row}-${c.col})"><image href="garbage.png" xlink:href="garbage.png" x="${fmt(c.bottom.x-83.6)}" y="${fmt(c.bottom.y-78.2)}" width="${garbageWidth}" height="${garbageHeight}" preserveAspectRatio="xMidYMid meet"/></g>`).join('');
const demoSideCovers=[];
for(const c of ordered){
  if(c.row===2)demoSideCovers.push(meshStripCoverNoTop(c.left,c.bottom,c.color,'outer-fence'));
  if(c.col===5)demoSideCovers.push(meshStripCoverNoTop(c.right,c.bottom,c.color,'outer-fence'));
}
const demoLowerEdges=ordered.map(c=>`<path class="top-line" d="M${p(c.left.x,c.left.y)}L${p(c.bottom.x,c.bottom.y)}L${p(c.right.x,c.right.y)}"/>`).join('');
const demoFrontFences=demoSideCovers.join('')
  .replaceAll('#29aa3c','#04a1d3')
  .replaceAll('#f6f409','#04a1d3')
  .replaceAll('#eb1702','#04a1d3');
const demoFrontOutlines=ordered.map(outline).join('');
const demoPredatorLowerNets=ordered.map(c=>{
  const covers=[
    meshStripCoverNoTop(c.left,c.bottom,c.color,'internal-fence'),
    meshStripCoverNoTop(c.right,c.bottom,c.color,'internal-fence')
  ].join('')
    .replaceAll('#29aa3c','#04a1d3')
    .replaceAll('#f6f409','#04a1d3')
    .replaceAll('#eb1702','#04a1d3');
  return `<g mask="url(#predatorMask-${c.row}-${c.col})">${covers}</g>`;
}).join('');
const demoGarbageLowerNets=ordered.map(c=>{
  const covers=[
    meshStripCoverNoTop(c.left,c.bottom,c.color,'internal-fence'),
    meshStripCoverNoTop(c.right,c.bottom,c.color,'internal-fence'),
    `<path class="top-line" d="M${p(c.left.x,c.left.y)}L${p(c.bottom.x,c.bottom.y)}L${p(c.right.x,c.right.y)}"/>`
  ].join('')
    .replaceAll('#29aa3c','#04a1d3')
    .replaceAll('#f6f409','#04a1d3')
    .replaceAll('#eb1702','#04a1d3');
  return `<g mask="url(#garbageMask-${c.row}-${c.col})">${covers}</g>`;
}).join('');

const blueFishDemoSvg=blueGridReadySvg.replace(
  '</svg>',
  `  <g class="demo-predators">${demoPredators}</g>\n  <g class="demo-lower-edges">${demoLowerEdges}</g>\n  <g class="demo-front-fences">${demoFrontFences}</g>\n  <g class="demo-predator-lower-nets">${demoPredatorLowerNets}</g>\n  <g class="demo-fish">${demoFish}</g>\n  <g class="demo-water">${demoWater}</g>\n  <g class="demo-garbage">${demoGarbage}</g>\n  <g class="demo-garbage-lower-nets">${demoGarbageLowerNets}</g>\n</svg>`
);

fs.writeFileSync(path.join(__dirname,'..','assets','cel2-blue-grid-fish-demo.svg'),blueFishDemoSvg);
