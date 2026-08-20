var e=document.querySelector("#thumbs"),t=document.querySelector("#largeImg");e.addEventListener("click",function(r){var c=r.target.closest("a");c&&e.contains(c)&&(r.preventDefault(),t.src=c.href,t.alt=c.title)});
//# sourceMappingURL=index.7719ac01.js.map
