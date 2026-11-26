// All charts are drawn locally with native SVG elements.
export function donut(values, labels, colors, center, subtitle) {
  const total=values.reduce((a,b)=>a+b,0), radius=78, circumference=2*Math.PI*radius;
  let offset=0;
  const arcs=values.map((value,i)=>{
    const length=total ? value/total*circumference : 0;
    const arc=`<circle cx="110" cy="110" r="${radius}" fill="none" stroke="${colors[i]}" stroke-width="24" stroke-dasharray="${Math.max(0,length-3)} ${circumference-Math.max(0,length-3)}" stroke-dashoffset="${-offset}" transform="rotate(-90 110 110)"><title>${labels[i]}: ${value.toLocaleString('en-US')} won</title></circle>`;
    offset+=length;return arc;
  }).join('');
  return `<svg viewBox="0 0 220 220" class="donut" role="img" aria-label="${subtitle}: ${labels.map((l,i)=>`${l} ${values[i].toLocaleString('en-US')} won`).join(', ')}"><circle cx="110" cy="110" r="78" fill="none" stroke="#eee9de" stroke-width="24"/>${total?arcs:''}<text x="110" y="105" text-anchor="middle" class="donut-value">${center}</text><text x="110" y="129" text-anchor="middle" class="donut-label">${subtitle}</text></svg>`;
}
export function progress(value,limit,label) {
  const pct=limit>0 ? Math.min(100,value/limit*100) : value>0 ? 100 : 0;
  return `<div class="progress ${value>limit?'over':''}" role="progressbar" aria-label="${label}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${Math.max(limit,value,1)}"><span style="width:${pct}%"></span></div>`;
}
