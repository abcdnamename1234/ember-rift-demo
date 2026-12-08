const fs=require('fs'),path=require('path');
const root=__dirname,assetRoot=path.resolve(root,'../assets');
if(fs.existsSync(path.join(assetRoot,'player_fire_spirit_v02/manifest.json'))){
const manifest=JSON.parse(fs.readFileSync(path.join(assetRoot,'player_fire_spirit_v02/manifest.json'),'utf8'));
const images={};for(const s of manifest.sheets)images[s.id]='data:image/png;base64,'+fs.readFileSync(path.join(assetRoot,'player_fire_spirit_v02',s.file)).toString('base64');
images.hub='data:image/png;base64,'+fs.readFileSync(path.join(assetRoot,'environments/spirit_hub_v02/spirit_realm_floating_hub_v02.png')).toString('base64');
const assets='window.ASSETS = '+JSON.stringify({images,animations:manifest.animations})+';';
fs.writeFileSync(path.join(root,'assets.js'),assets);
}else if(!fs.existsSync(path.join(root,'assets.js')))throw Error('Missing embedded assets.js');
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
html=html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+fs.readFileSync(path.join(root,'style.css'),'utf8')+'</style>');
for(const file of ['assets.js','data.js','core.js','render.js','ui.js'])html=html.replace(`<script src="${file}"></script>`,()=>'<script>'+fs.readFileSync(path.join(root,file),'utf8').replace(/<\/script/gi,'<\\/script')+'</script>');
fs.mkdirSync(path.join(root,'release'),{recursive:true});fs.writeFileSync(path.join(root,'release/Ember_Rift_Demo.html'),html);
console.log('Built offline demo:',(Buffer.byteLength(html)/1024/1024).toFixed(2),'MB');
