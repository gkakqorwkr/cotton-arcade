process.chdir(__dirname);
const fs=require('fs');
const js=require('esbuild').buildSync({entryPoints:['release.js'],bundle:true,format:'iife',target:'safari15',minify:true,write:false}).outputFiles[0].text;
fs.writeFileSync('index.html',fs.readFileSync('template.html','utf8').replace('/*GAME_CODE*/',()=>js.replaceAll('</script','<\\/script')));
