import * as hb from "/tmp/lyr/hb/node_modules/harfbuzzjs/dist/index.mjs";
import fs from "fs";
const [fontPath,out,...words]=process.argv.slice(2);
const face=new hb.Face(new hb.Blob(fs.readFileSync(fontPath).buffer));const font=new hb.Font(face);
const upem=face.upem;const res={upem,words:{}};
for(const w of words){const b=new hb.Buffer();b.addText(w);b.guessSegmentProperties();hb.shape(font,b);
 const infos=b.getGlyphInfos(),pos=b.getGlyphPositions();let x=0;const gl=[];
 infos.forEach((g,i)=>{const p=pos[i];gl.push({d:font.glyphToPath(g.codepoint),x:x+p.xOffset,y:p.yOffset,cl:g.cluster});x+=p.xAdvance});
 res.words[w]={adv:x,glyphs:gl}}
fs.writeFileSync(out,JSON.stringify(res));console.log(upem,Object.keys(res.words).map(k=>k+':'+res.words[k].glyphs.length).join(' '));
