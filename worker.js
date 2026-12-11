const html = `<!DOCTYPE html>
<html lang="tl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AMBER VPN</title>
<style>
body{margin:0;font-family:sans-serif;background:#111;color:#fff;padding:20px;display:flex;justify-content:center}
.box{width:100%;max-width:600px}
h1{color:#f5a623;text-align:center;font-size:2.2rem;margin:10px 0 20px}
textarea{width:100%;box-sizing:border-box;min-height:100px;padding:12px;border-radius:8px;border:1px solid #333;background:#1c1c1c;color:#fff;font-size:1rem}
button{background:#f5a623;color:#000;border:0;padding:12px 24px;border-radius:8px;font-size:1rem;margin-top:10px}
button.del{background:#333;color:#fff;padding:6px 12px;margin:0;font-size:.8rem}
.note{background:#1c1c1c;border-left:4px solid #f5a623;border-radius:8px;padding:12px;margin-top:12px}
.note p{margin:0 0 8px;white-space:pre-wrap;word-break:break-word}
.note small{color:#888;display:block;margin-bottom:8px}
#clear{background:#444;color:#fff;margin-left:8px}
</style>
</head>
<body>
<div class="box">
<h1>AMBER VPN</h1>
<textarea id="msg" placeholder="Isulat ang message o note dito..."></textarea>
<button id="add">Idagdag</button>
<button id="clear">Burahin Lahat</button>
<div id="list"></div>
</div>
<script>
var KEY="amber_notes";
var list=document.getElementById("list");
var msg=document.getElementById("msg");
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
function save(n){try{localStorage.setItem(KEY,JSON.stringify(n))}catch(e){}}
function render(){
var notes=load();list.innerHTML="";
for(var i=notes.length-1;i>=0;i--){(function(idx){
var n=notes[idx];
var div=document.createElement("div");div.className="note";
var s=document.createElement("small");s.textContent=n.date;
var p=document.createElement("p");p.textContent=n.text;
var b=document.createElement("button");b.className="del";b.textContent="Burahin";
b.onclick=function(){var all=load();all.splice(idx,1);save(all);render()};
div.appendChild(s);div.appendChild(p);div.appendChild(b);list.appendChild(div);
})(i)}
}
document.getElementById("add").onclick=function(){
var t=msg.value.trim();if(!t)return;
var all=load();all.push({text:t,date:new Date().toLocaleString()});
save(all);msg.value="";render();
};
document.getElementById("clear").onclick=function(){
if(confirm("Burahin lahat ng notes?")){save([]);render()}
};
render();
</script>
</body>
</html>`;

export default {
  async fetch() {
    return new Response(html, {
      headers: { "content-type": "text/html; charset=UTF-8" },
    });
  },
};
