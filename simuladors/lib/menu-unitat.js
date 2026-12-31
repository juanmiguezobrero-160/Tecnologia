/* Menú lateral amb les fotos dels apartats. Llegeix els enllaços de .nav i de .tind, i les fotos cap-<vista>.jpg.
   Ús, després de lib/unitat.js: <script src="../lib/menu-unitat.js" data-fotos="unitat-nom/"></script> */
(() => {
  const NAV = document.querySelector('.nav'), B = document.body; if (!NAV) return;
  const FOTOS = document.currentScript.dataset.fotos || 'unitat-secure-the-egg/', CLAU = 's4-menu-tancat';
  const TX = c => { const k = c.cloneNode(true); k.querySelectorAll('.nn,.emo,b').forEach(x => x.remove()); return k.textContent.trim(); };
  /* Icona dels exercicis: el mateix quadern que la franja dels exercicis */
  const QUAD = '<svg viewBox="8 2 60 64" width="25" height="27" aria-hidden="true" style="display:block;margin:-3px 0 -4px -2px"><g transform="rotate(-5 40 36)"><rect x="15" y="6" width="48" height="55" rx="4" fill="#fff" stroke="#990000" stroke-width="4"/><path d="M10 15h9M10 27h9M10 39h9M10 51h9" stroke="#990000" stroke-width="4.500" stroke-linecap="round"/><path d="M28 19q4-6 7 0t7 0 7 0M28 31q4-6 7 0t7 0" fill="none" stroke="#1f4e9e" stroke-width="4" stroke-linecap="round"/><path d="M31 46l7 7 15-16" fill="none" stroke="#2e9e4f" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
  const items = [...NAV.querySelectorAll('a[data-v]')].map(a => ({v: a.dataset.v, n: a.querySelector('.nn')?.textContent || '', e: a.querySelector('.emoc')?.textContent || '', t: TX(a), subs: [...document.querySelectorAll(`#v-${a.dataset.v} .tind a`)].map(s => { /* El títol i el número surten de la pàgina, i així el menú sempre hi coincideix */ const h = document.getElementById(s.hash.slice(1)), T = h?.querySelector('.st')?.textContent.trim().replace(/\.$/, ''), N = h?.querySelector('.sn')?.textContent.trim().replace(/\.$/, ''); return {h: s.getAttribute('href'), n: N || s.querySelector('b')?.textContent || '', t: T || TX(s)}; })}));
  const apart = items.filter(i => i.n), extra = items.filter(i => !i.n && i.v !== 'inici');
  const udp = (document.querySelector('.capu .strong')?.textContent.match(/UdP\s*\d+/) || [''])[0];
  const titol = document.querySelector('#v-inici .sec .tit, #v-inici .sec')?.innerHTML || 'Portada';

  const css = document.createElement('style');
  css.textContent = `
  :root{--rm:#ae3232}.nav,.tind{display:none!important}
  .lm{position:fixed;inset:0 auto 0 0;width:306px;z-index:45;background:var(--rm);color:#fff;font:300 18px/1.15 var(--font);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;display:flex;flex-direction:column}
  .lm::-webkit-scrollbar{display:none}.lm *{box-sizing:border-box}.lm a{color:inherit;text-decoration:none}.lm ul{list-style:none;margin:0;padding:0}
  .lm a:focus-visible,.lm button:focus-visible{outline:3px solid #fff2cc;outline-offset:-4px}
  .lm img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .45s ease}
  .lm .por{position:relative;flex:none;display:flex;align-items:flex-end;height:172px;padding:0 18px 14px;overflow:hidden;font-size:27px;line-height:1.04}
  .lm .por::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(174,50,50,0) 15%,rgba(174,50,50,.72) 62%,var(--rm))}
  .lm .por span{position:relative;z-index:1;text-shadow:0 1px 8px rgba(80,0,0,.55)}.lm .por b{display:block;font-weight:700}.lm .por small{display:table;margin:0 0 8px;padding:4px 10px;background:var(--t);color:#900;font-size:17px;font-weight:700;line-height:1.1;text-shadow:none}
  .lm .tanca{position:absolute;right:8px;top:8px;z-index:3;width:40px;height:40px;border:0;border-radius:50%;padding:0;display:grid;place-items:center;background:rgba(80,0,0,.62);color:#fff;cursor:pointer;transition:background .2s,color .2s,transform .3s}.lm .tanca svg{display:block;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}.lm .tanca:hover{background:#fff;color:#900;transform:rotate(90deg)}
  .lm .ap{flex:1 0 auto;display:flex;flex-direction:column;gap:4px;padding:0 0 4px}
  .lm .ap li{flex:1 0 auto;display:flex;flex-direction:column}
  .lm .ap li{transition:margin .42s var(--ob)}.lm{--ob:cubic-bezier(.22,.9,.3,1)}
  .lm .ap li>a{position:relative;flex:1 0 auto;min-height:58px;display:flex;align-items:center;gap:15px;padding:0 18px;overflow:hidden;border-left:0 solid #fff;transition:min-height .42s var(--ob),border-left-width .3s,padding .42s var(--ob)}
  .lm .ap li>a::before{content:"";position:absolute;inset:0;z-index:1;opacity:0;background:linear-gradient(rgba(174,50,50,0) 12%,rgba(138,30,30,.86) 88%);transition:opacity .42s}
  .lm .ap li>a::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--rm) 20%,rgba(174,50,50,.74) 48%,rgba(174,50,50,.08) 100%);transition:opacity .42s}
  .lm .ap .n,.lm .ap .t{position:relative;z-index:2;transition:font-size .42s var(--ob),transform .42s var(--ob)}.lm .ap .n{width:25px;font-size:35px;line-height:1;text-align:center}.lm .ap .t{font-size:20px;text-shadow:0 1px 5px rgba(80,0,0,.5)}
  .lm .ap li>a:hover img,.lm .por:hover img{transform:scale(1.07)}.lm .ap li:not(.on)>a:hover::after{opacity:.8}.lm .ap li:not(.on)>a:hover .t{font-weight:700}
  .lm .ap li.on{margin:4px 0}
  .lm .ap li.on>a{min-height:118px;border-left-width:8px;padding-left:14px}
  .lm .ap li.on>a::after{opacity:0}.lm .ap li.on>a::before{opacity:1}.lm .ap li.on>a .n,.lm .ap li.on>a .t{transform:translateY(24px)}.lm .ap li.on>a img{animation:lmz 1.1s var(--ob)}@keyframes lmz{from{transform:scale(1.28)}}
  .lm .ap li.on .n{font-size:50px;font-weight:700;width:auto}.lm .ap li.on .t{font-size:26px;font-weight:700}
  .lm .sb{display:grid;grid-template-rows:0fr;flex:none;visibility:hidden;background:#fff;color:#000;border-left:8px solid var(--s);transition:grid-template-rows .42s var(--ob),visibility .42s}.lm .sb>div{overflow:hidden;min-height:0}.lm .sb a:first-child{margin-top:7px}.lm .sb a:last-child{margin-bottom:7px}
  .lm .on .sb{grid-template-rows:1fr;visibility:visible}.lm .on .sb a{animation:lme .4s var(--ob) backwards;animation-delay:calc(.1s + var(--i)*.045s)}@keyframes lme{from{opacity:0;transform:translateX(-22px)}}
  .vista.entra>.capfoto{animation:vcap .5s cubic-bezier(.22,.9,.3,1)}.vista.entra>.capfoto img{animation:vim .9s cubic-bezier(.22,.9,.3,1)}.vista.entra>:not(.capfoto){animation:vcos .5s .08s cubic-bezier(.22,.9,.3,1) backwards}.capfoto{overflow:hidden}
  @keyframes vcap{from{opacity:0;transform:translateX(-36px)}}@keyframes vim{from{transform:scale(1.14)}}@keyframes vcos{from{opacity:0;transform:translateY(20px)}}
  .lm .sb a{display:grid;grid-template-columns:36px minmax(0,1fr);gap:6px;padding:6px 14px;font-size:16px}.lm .sb a b{font-weight:700;color:var(--s)}
  .lm .ex a:is(:hover,:focus-visible){font-weight:700}.lm .sb a:hover{background:#fbe4e4}.lm .sb a.ara{background:var(--t);color:var(--c)}.lm .ap li:not(.on)>a[aria-current]{border-left-width:8px;padding-left:10px}
  .lm .ex{flex:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:12px}
  .lm .ex a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:78px;padding:8px 6px;background:#fbe4e4;color:#900;font-size:15.500px;line-height:1.12;font-weight:700;text-wrap:balance;text-align:center;transition:background .2s,color .2s}
  .lm .ex svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s}.lm .ex a i{font-style:normal;font-size:21px}
  .lm .ex a{overflow:hidden}.lm .ex svg{overflow:visible;width:28px;height:28px}
  :is(.lm .ex,.finals) .foc{transform-origin:12px 17.500px;transform:scaleY(.7)}:is(.lm .ex,.finals) a:is(:hover,:focus-visible) .coet,:is(.lm .ex,.finals) a.toc .coet{animation:xvo 2s both}:is(.lm .ex,.finals) a:is(:hover,:focus-visible) .foc,:is(.lm .ex,.finals) a.toc .foc{animation:xfo .13s linear 15 alternate}
  
  :is(.lm .ex,.finals) .solapa{transform-origin:12px 20px;transition:transform .36s cubic-bezier(.3,1.4,.5,1)}:is(.lm .ex,.finals) :is(a:is(:hover,:focus-visible),a[aria-current]) .solapa{transform:translateX(1px) skewX(-24deg) scaleY(.72)}
  :is(.lm .ex,.finals) .vist{stroke-dasharray:1}:is(.lm .ex,.finals) a:is(:hover,:focus-visible) .vist,:is(.lm .ex,.finals) a.toc .vist{animation:xvi .26s ease-out backwards}:is(.lm .ex,.finals) svg .vist:nth-child(2){animation-delay:.12s}:is(.lm .ex,.finals) svg .vist:nth-child(3){animation-delay:.38s}:is(.lm .ex,.finals) svg .vist:nth-child(4){animation-delay:.68s}:is(.lm .ex,.finals) svg .vist:nth-child(5){animation-delay:.94s}
  :is(.lm .ex,.finals) .volta{transform-origin:12px 12px}:is(.lm .ex,.finals) :is(a:is(:hover,:focus-visible),a.toc) .volta{animation:xvu .9s cubic-bezier(.5,0,.2,1)}:is(.lm .ex,.finals) .fet{stroke-dasharray:1}:is(.lm .ex,.finals) :is(a:is(:hover,:focus-visible),a.toc) .fet{animation:xvi .3s .75s ease-out backwards}:is(.lm .ex,.finals) :is(a:is(:hover,:focus-visible),a.toc) .llan{animation:xca 1.150s}:is(.lm .ex,.finals) :is(a:is(:hover,:focus-visible),a.toc) .sbr{animation:xca 1.150s .09s both}
  @keyframes xvu{from{transform:none}to{transform:rotate(-360deg)}}@keyframes xca{0%{transform:none;animation-timing-function:ease-out}18%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.6,0,.9,.6)}45%{transform:translate(34px,-3px);opacity:1;animation-timing-function:step-end}46%{transform:translateX(-26px);opacity:0}52%{transform:translateX(-26px);opacity:1;animation-timing-function:cubic-bezier(.1,.7,.3,1)}100%{transform:none}}
  @keyframes xvo{0%{transform:none;animation-timing-function:ease-out}14%{transform:translateY(3.500px);animation-timing-function:cubic-bezier(.6,0,.9,.6)}48%{transform:translateY(-52px);animation-timing-function:step-end}50%{transform:translateY(52px);animation-timing-function:cubic-bezier(.1,.6,.3,1)}88%{transform:translateY(-2.500px);animation-timing-function:ease-in-out}100%{transform:none}}@keyframes xfo{from{transform:scaleY(.6)}to{transform:scaleY(1.35)}}
  @keyframes xvi{from{stroke-dashoffset:1;opacity:0}1%{opacity:1}to{stroke-dashoffset:0}}
  .lm .ex{grid-template-columns:minmax(0,1fr);gap:0;margin-top:4px;padding:8px 0 10px;background:#fff}.lm .ex a{flex-direction:row;justify-content:flex-start;gap:15px;min-height:46px;padding:0 18px;background:none;color:#900;font-size:19px;font-weight:300;text-align:left}.lm .ex svg,.lm .ex a>i{flex:none;width:25px;height:25px}
  .lm .ex a:hover{background:#fbe4e4}.lm .ex a[aria-current]{background:var(--t);font-weight:700}:is(.lm .ex,.finals) .dav{fill:#fff}:is(.lm .ex,.finals) a:hover .dav{fill:#fbe4e4}.lm .ex a[aria-current] .dav{fill:var(--t)}
  .finals{gap:0 36px}.finals .final{align-items:center;gap:20px;padding:18px 10px;border:0;border-top:2px solid var(--rm);box-shadow:none;background:none;color:#000;overflow:hidden;font-size:17px;line-height:1.35}.finals .final:hover{background:#fbe4e4;transform:none}.final .icf{flex:none;display:grid;place-items:center}
  .finals .icf svg{width:42px;height:42px;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;color:#900}.finals .final b{margin:0 0 3px;color:#900;font-size:20px;line-height:1.2}
  .cami{--sep:12px;gap:12px!important;margin:16px 0 34px}.cami li::after{content:none!important}
  .cami a,.cami a:hover{position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;min-height:238px;border:0;box-shadow:none;background:var(--rm);color:#fff}.cami a:focus-visible{outline:4px solid #0b5394;outline-offset:3px}
  .cami a>img{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover;transition:transform .5s cubic-bezier(.22,.9,.3,1)}.cami a:is(:hover,:focus-visible)>img{transform:scale(1.08)}
  .cami a::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(rgba(174,50,50,.42),rgba(174,50,50,.1) 34%,rgba(150,34,34,.9) 66%,#8c2323)}
  .cami .nod,.cami a:hover .nod{left:14px;top:8px;z-index:2;display:block;width:auto;height:auto;border:0;border-radius:0;background:none;color:#fff;font-size:58px;font-weight:300;line-height:1;text-align:left;text-shadow:0 1px 10px rgba(80,0,0,.75)}
  .cami .ctxt{position:relative;z-index:2;padding:0 14px 15px;text-align:left}.cami a b,.cami a:hover b{margin:0 0 4px;color:#fff;font-size:21px;line-height:1.15;text-decoration:none}.cami a .dsc{color:#fff;font-size:15px;line-height:1.3;min-height:2.6em}
  .cami .estat-ou{color:#fff!important;font-size:14px;font-weight:700}
  @media(max-width:760px){.cami a,.cami a:hover{min-height:112px;flex-direction:row;align-items:center;justify-content:flex-start}.cami a::before{background:linear-gradient(90deg,var(--rm) 32%,rgba(174,50,50,.82) 62%,rgba(174,50,50,.25))}.cami .nod,.cami a:hover .nod{position:relative;left:auto;top:auto;flex:none;width:62px;text-align:center;font-size:50px}.cami .ctxt{flex:1;padding:12px 60px 12px 6px}.cami a .dsc{min-height:0}}
  @media(min-width:1000px){.lmr{transition:none!important}}
  .ict{overflow:hidden}.ict svg{display:block;width:clamp(46px,7vw,76px);height:auto;aspect-ratio:1;margin:auto;fill:none;stroke:#900;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;overflow:visible}.ict .dav{fill:#fff}
  .ict .coet{animation:xvL 4s infinite}.ict .foc{transform-origin:12px 17.500px;animation:xfo .13s linear infinite alternate}@keyframes xvL{0%,32%{transform:none;animation-timing-function:ease-out}40%{transform:translateY(3.500px);animation-timing-function:cubic-bezier(.6,0,.9,.6)}58%{transform:translateY(-34px);animation-timing-function:step-end}60%{transform:translateY(34px);animation-timing-function:cubic-bezier(.1,.6,.3,1)}90%{transform:translateY(-1.500px);animation-timing-function:ease-in-out}100%{transform:none}}
  .rep *{transform-box:view-box}.rep .rg{transform-origin:40px 40px;animation:rpG 5s infinite cubic-bezier(.6,0,.3,1)}.rep .rl,.rep .rv{transform-origin:40px 40px;animation:rpL 5s infinite ease-in-out}.rep .rv{animation-name:rpV}.rep .r1,.rep .r2,.rep .r3,.rep .r4{stroke-dasharray:1.02;stroke-dashoffset:1.02;animation:rp1 5s infinite linear}.rep .r2{animation-name:rp2}.rep .r3{animation-name:rp3}.rep .r4{animation-name:rp4}
  @keyframes rpG{0%,36%{transform:none}54%,86%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}@keyframes rpL{0%,38%{transform:none}45%,95%{transform:scaleX(0)}100%{transform:none}}@keyframes rpV{0%,45%{transform:scaleX(0)}52%,88%{transform:none}95%,100%{transform:scaleX(0)}}@keyframes rp1{0%,3%{stroke-dashoffset:1.02}12%,95%{stroke-dashoffset:0}96%,100%{stroke-dashoffset:1.02}}@keyframes rp2{0%,13%{stroke-dashoffset:1.02}22%,95%{stroke-dashoffset:0}96%,100%{stroke-dashoffset:1.02}}@keyframes rp3{0%,23%{stroke-dashoffset:1.02}30%,95%{stroke-dashoffset:0}96%,100%{stroke-dashoffset:1.02}}@keyframes rp4{0%,53%{stroke-dashoffset:1.02}62%,95%{stroke-dashoffset:0}96%,100%{stroke-dashoffset:1.02}}
  .ict.rept svg{color:#990000}.ict.rept svg{width:clamp(54px,7.500vw,86px)}@media(prefers-reduced-motion:reduce){.rep *{animation:none!important}.rep .rl{display:none}.rep .r4{stroke-dashoffset:0}}
  .ict .solapa{transform-origin:12px 20px;animation:xsL 3.400s infinite cubic-bezier(.4,0,.2,1)}@keyframes xsL{0%,22%,90%,100%{transform:none}38%,72%{transform:translateX(1px) skewX(-24deg) scaleY(.72)}}
  .ict .vist{stroke-dasharray:1;animation:xtL 4.200s infinite both}.ict .vist:nth-child(3){animation-delay:.3s}.ict .vist:nth-child(4){animation-delay:.65s}.ict .vist:nth-child(5){animation-delay:.95s}@keyframes xtL{0%{stroke-dashoffset:1;opacity:0}1%{stroke-dashoffset:1;opacity:1}8%,70%{stroke-dashoffset:0;opacity:1}75%,100%{stroke-dashoffset:0;opacity:0}}
  @media(prefers-reduced-motion:reduce){.ict *{animation:none!important}}.pas.seg2 .gn .gi{display:block;width:46px;height:46px;margin:0;stroke-width:1.6;overflow:visible;filter:none;transform:none!important}.gi .dav{fill:#a03434}
  /* El logo, a la dreta i més gros */
  .pc-fila:has(>.logo-jm){display:flex!important;flex-wrap:nowrap!important;align-items:center;justify-content:space-between}.pc-fila>.pc-barra{display:none}.pc-fila>.logo-jm{--h:64px;order:0!important;flex:none!important;left:0;margin:0 0 0 auto!important}
  @media(max-width:700px){.pc-fila>.logo-jm{--h:clamp(30px,11.200vw,46px)}.pc-fila .rotol{flex:none}.pc-fila .rotol{font-size:clamp(13px,3.900vw,16px);padding:5px 8px}}
  body:not(.enportada) .capu{display:none}.pc-fila{margin-bottom:18px!important}
  .llic-peu{max-width:none!important;margin-top:34px!important;padding:24px max(4vw,16px) 26px!important;background:var(--rm);color:#fff!important}.llic-peu>*{max-width:1085px;margin-inline:auto!important;padding-right:64px!important}
  .llic-peu .nomu{margin:0;font:300 22px/1.2 var(--font)}.nomu b{font-weight:700}.nomu span:first-child{display:inline-block;margin-right:13px;padding:4px 10px;background:var(--t);color:#900;font-size:17px;font-weight:700;line-height:1.1;vertical-align:2px}
  .llic-peu .llic{border:0!important;padding-top:12px!important;color:#f4cccc}
  .segapt{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.9fr);gap:10px;margin:34px 0 0;padding:0;border:0}
  .segapt .pas{position:relative;overflow:hidden;display:flex;align-items:center;gap:16px;min-height:100px;padding:14px 22px;background:var(--rm);color:#fff;font:300 17px/1.15 var(--font);text-decoration:none}
  .pas>*{position:relative;z-index:2}.pas>img{position:absolute;inset:0;z-index:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}.pas:hover>img{transform:scale(1.06)}
  .pas::after{content:"";position:absolute;inset:0;z-index:1;background:rgba(174,50,50,.88)}.pas.seg2::after{background:linear-gradient(90deg,var(--rm) 22%,rgba(174,50,50,.8) 52%,rgba(174,50,50,.25))}
  .pas small{display:block;margin-bottom:3px;font-size:15px;font-weight:300}.pas b{font-size:21px;font-weight:700}.pas.seg2 b{font-size:29px}.pas .gn{font-size:56px;line-height:1}
  .pas svg{width:28px;height:28px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s}.pas.seg2 svg{margin-left:auto;width:42px;height:42px;filter:drop-shadow(0 1px 5px rgba(80,0,0,.8))}
  .pas:hover svg{transform:translateX(-6px)}.pas.seg2:hover svg{transform:translateX(6px)}.pas:focus-visible{outline:3px solid #0b5394;outline-offset:3px}
  @media(max-width:600px){.segapt{grid-template-columns:minmax(0,1fr)}.pas.seg2{order:-1}.segapt .pas.ant2{min-height:62px}.pas.seg2 b{font-size:24px}}
  .obm{position:fixed;left:0;top:24px;z-index:44;display:none;flex-direction:column;align-items:center;justify-content:space-between;width:46px;height:176px;padding:15px 0 16px;border:0;overflow:hidden;background:var(--rm);color:#fff;font:700 18px/1 var(--font);cursor:pointer;transition:width .25s cubic-bezier(.22,.9,.3,1)}
  .obm>*{position:relative;z-index:2}.obm img{position:absolute;inset:0;z-index:0;width:100%;height:100%;object-fit:cover}.obm::after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(rgba(174,50,50,.97) 30%,rgba(174,50,50,.62));transition:opacity .25s}
  .obm span{writing-mode:vertical-rl;transform:rotate(180deg);letter-spacing:.01em}.obm:hover{width:58px}.obm:hover::after{opacity:.86}.obm:focus-visible{outline:3px solid #0b5394;outline-offset:2px}
  .obm i,.lmb .m i{width:22px;height:16px;background:linear-gradient(currentColor 0 2px,transparent 2px 7px,currentColor 7px 9px,transparent 9px 14px,currentColor 14px)}
  .lmb{display:none}
  @media(min-width:1000px){
    body{padding-left:306px!important;transition:padding .38s cubic-bezier(.22,.9,.3,1)}html{scroll-padding-top:18px!important}.lm{transition:transform .38s cubic-bezier(.22,.9,.3,1),visibility .38s}
    .lmc .lm{transform:translateX(-101%);visibility:hidden}.lmc .obm{display:flex;animation:obm .35s .2s cubic-bezier(.22,.9,.3,1) backwards}body.lmc{padding-left:46px!important}.llic-peu{transition:margin .38s cubic-bezier(.22,.9,.3,1),width .38s cubic-bezier(.22,.9,.3,1)}.lmc .llic-peu{width:calc(100% + 46px)!important;margin-left:-46px!important;padding-left:calc(46px + max(4vw,16px))!important}@keyframes obm{from{transform:translateX(-100%)}}
  }
  @media(max-width:999px){
    .lmb{display:block;position:sticky;top:0;z-index:40}
    .lmb button{position:relative;display:flex;align-items:center;gap:14px;width:100%;height:62px;padding:0 18px;border:0;background:var(--rm);color:#fff;font:700 21px var(--font);text-align:left;cursor:pointer;overflow:hidden}
    .lmb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.lmb button::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--rm) 25%,rgba(174,50,50,.75) 60%,rgba(174,50,50,.45))}
    .lmb span{position:relative;z-index:1}.lmb .q{font-size:36px;font-weight:300}.lmb .q:empty{display:none}.lmb .m{margin-left:auto;display:flex;align-items:center;gap:10px;font-size:16px;font-weight:300}
    .lm{width:min(306px,88vw);transform:translateX(-102%);visibility:hidden;transition:transform .22s,visibility .22s}
    .lmo .lm{transform:none;visibility:visible;box-shadow:0 0 0 100vmax rgba(0,0,0,.5)}html{scroll-padding-top:76px!important}
  }
  @media(prefers-reduced-motion:reduce){body,.obm,.llic-peu{transition:none!important;animation:none!important}.lm,.lm *,.lm *::before,.lm *::after,.vista.entra>*,.vista.entra img{transition:none!important;animation:none!important}}
  @media print{.lm,.lmb,.obm{display:none!important}body{padding:0!important}}`;
  document.head.append(css);

  const ICO = {
    mes: '<g transform="rotate(45 12 12)"><g class="coet"><path d="M12 1C15.900 3.900 17.100 8.300 16.200 14.200H7.800C6.900 8.300 8.100 3.900 12 1zM7.700 10.300C4.900 11.700 3.900 14.200 4.200 18L8.300 15.600M16.300 10.300C19.100 11.700 20.100 14.200 19.800 18L15.700 15.600"/><circle cx="12" cy="8.700" r="1.900"/><path class="foc" d="M10 17C9.500 19.300 11 20.500 12 22.700 13 20.500 14.500 19.300 14 17"/></g></g>',
    glossari: '<g class="llib" transform="translate(-7.250 0)"><path class="dav" d="M12 3.500h14.500v17h-14.500z"/><path class="ll" d=""/><path class="dav" d=""/><path class="dav" d=""/><path class="dav" d=""/><path class="dav" d="M12 3.500h14.500v17h-14.500z"/><path class="ll" d="M15.200 3.500v17M18.600 8.500h4.500M18.600 12h4.500"/></g>',
    documents: '<path d="M3.500 20V4.500h6l2.500 3h8.500v3.500"/><path class="solapa" d="M3.500 11h17v9h-17z"/>',
    avaluacio: '<path d="M4.500 2.500h15v19h-15z"/><path class="vist" pathLength="1" d="M7.500 8 9 9.500l2.500-3"/><path class="vist" pathLength="1" d="M13.500 8.500h3"/><path class="vist" pathLength="1" d="M7.500 15.500 9 17l2.500-3"/><path class="vist" pathLength="1" d="M13.500 16h3"/>',
    exercicis: '<path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z"/>', repas: '<g class="volta"><path d="M3.500 12a8.500 8.500 0 1 0 2.700-6.200M3.500 3.500v4.800h4.800"/></g><path class="fet" pathLength="1" d="M8.300 12.400l2.700 2.700 4.800-5.400"/>', lliurables: '<g class="sbr"><path d="M1.500 9h15v11.500h-15zM1.500 9.500l7.500 5.700 7.500-5.700"/></g><path class="llan" d="M11 4.500h11M18.500 1l3.500 3.500L18.500 8"/>'};
  document.querySelectorAll('.finals .final').forEach(a => { const e = a.querySelector('.emo'), k = ICO[a.hash.slice(1)]; if (e && k) e.outerHTML = `<span class="icf" aria-hidden="true"><svg viewBox="0 0 24 24">${k}</svg></span>`; });
  /* La mateixa icona a la capçalera de l'apartat */
  /* A la capçalera el coet es veu gros: hi va una versió amb color i més detall */
  const COET = '<g transform="rotate(45 12 12)" stroke="#6d0000" stroke-width=".75"><g class="coet"><g class="foc" stroke="none"><path d="M9.300 16.400C8.200 19.300 10.600 20.900 12 24 13.400 20.900 15.800 19.300 14.700 16.400z" fill="#e8710a"/><path d="M10.500 16.400C10 18.300 11.300 19.300 12 21.200 12.700 19.300 14 18.300 13.500 16.400z" fill="#ffd34d"/></g><path d="M8 9.900C5 11.300 3.800 14 4.200 18.300L8.700 15.300zM16 9.900C19 11.300 20.200 14 19.800 18.300L15.300 15.300z" fill="#cc0000"/><path d="M9.600 14.200L9 16.600H15L14.400 14.200z" fill="#555"/><path d="M12 .8C15.900 3.800 17.100 8.300 16.100 14.600H7.900C6.900 8.300 8.100 3.800 12 .8z" fill="#fff"/><path d="M12 .8C13.900 2.200 15.100 4 15.800 6.100 13.400 5.200 10.600 5.200 8.200 6.100 8.900 4 10.100 2.200 12 .8z" fill="#cc0000"/><path d="M7.700 12.400C10.400 13.200 13.600 13.200 16.300 12.400L16.100 14.600H7.900z" fill="#e9a3a3"/><circle cx="12" cy="9.200" r="2.100" fill="#bfe0f5" stroke-width="1"/><path d="M11 9.100A1.100 1.100 0 0 1 12 8.100" fill="none" stroke="#fff" stroke-width=".6"/></g></g>';
  /* Repàs: un full que es torna a fer i surt bé */
  const REP = `<svg viewBox="0 0 80 80" aria-hidden="true"><g class="rep" fill="none" stroke-linecap="round" stroke-linejoin="round"><g class="rg" stroke="currentColor" stroke-width="6"><path d="M9.0 28.7A33 33 0 0 1 67.0 21.1"/><path d="M-9 -8.500L8 0L-9 8.500Z" transform="translate(67.0 21.1) rotate(421)" fill="currentColor" stroke-width="2"/><path d="M71.0 51.3A33 33 0 0 1 13.0 58.9"/><path d="M-9 -8.500L8 0L-9 8.500Z" transform="translate(13.0 58.9) rotate(241)" fill="currentColor" stroke-width="2"/></g><g class="rl"><rect x="25" y="20" width="30" height="40" rx="2.500" fill="#fff" stroke="#1a1a1a" stroke-width="2.200"/><path class="r1" pathLength="1" d="M31 29H49" stroke="#1f4e9e" stroke-width="3"/><path class="r2" pathLength="1" d="M31 37H49" stroke="#1f4e9e" stroke-width="3"/><path class="r3" pathLength="1" d="M31 45H43" stroke="#1f4e9e" stroke-width="3"/><path d="M31 53H49" stroke="#c9d1d7" stroke-width="2"/></g><g class="rv"><rect x="25" y="20" width="30" height="40" rx="2.500" fill="#fff" stroke="#1a1a1a" stroke-width="2.200"/><path class="r4" pathLength="1" d="M31.500 41l6 7 11-15" stroke="#2e9e4f" stroke-width="6"/></g></g></svg>`;
  extra.forEach(i => { const e = document.querySelector(`#v-${i.v} .ic-t`); if (e && i.v === 'repas') { e.classList.add('ict', 'rept'); e.innerHTML = REP; return; } if (e && ICO[i.v]) { e.classList.add('ict'); e.innerHTML = `<svg viewBox="0 0 24 24">${i.v === 'mes' ? COET : ICO[i.v]}</svg>`; } });
  const foto = v => `<img src="${FOTOS}cap-${v}.jpg" alt="">`;
  const lm = document.createElement('nav'); lm.className = 'lm'; lm.id = 'lm'; lm.setAttribute('aria-label', 'Apartats de la unitat');
  lm.innerHTML = `<button type="button" class="tanca" aria-label="Amaga el menú" title="Amaga el menú"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2.500 2.500l13 13M15.500 2.500l-13 13"/></svg></button><a class="por" href="#inici" data-v="inici">${foto('inici')}<span>${udp ? `<small>${udp}</small>` : ''}${titol}</span></a>
  <ul class="ap">${apart.map(i => `<li data-v="${i.v}"><a href="#${i.v}">${foto(i.v)}<span class="n">${i.n}</span><span class="t">${i.t}</span></a>${i.subs.length ? `<div class="sb"><div>${i.subs.map((s, k) => `<a href="${k ? s.h : '#' + i.v}" style="--i:${k}"><b>${/^✏/.test(s.n) ? QUAD : s.n}${/\d$/.test(s.n) ? '.' : ''}</b><span>${s.t}</span></a>`).join('')}</div></div>` : ''}</li>`).join('')}</ul>
  <div class="ex">${extra.map(i => `<a href="#${i.v}" data-v="${i.v}">${ICO[i.v] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[i.v]}</svg>` : `<i aria-hidden="true">${i.e}</i>`}<span class="et">${i.t}</span></a>`).join('')}</div>`;
  const barra = document.createElement('div'); barra.className = 'lmb'; barra.innerHTML = `<button type="button" aria-controls="lm" aria-expanded="false"><img alt=""><span class="q"></span><span class="nm"></span><span class="m">Menú <i></i></span></button>`;
  const obre = document.createElement('button'); obre.type = 'button'; obre.className = 'obm'; obre.setAttribute('aria-label', 'Obre el menú'); obre.title = 'Obre el menú'; obre.innerHTML = '<img alt=""><i></i><span>Menú</span>';
  B.prepend(lm, barra, obre);
  /* Peu: la unitat i la llicència juntes */
  const peu = document.querySelector('p.peu'), px = document.createElement('p');
  px.className = 'nomu'; px.innerHTML = `${udp ? `<span>${udp}</span>` : ''}${titol}`; if (peu) peu.remove();
  const posaPeu = () => { const l = document.querySelector('.llic-peu'); if (l && !l.contains(px)) l.prepend(px); return !!l; };
  if (!posaPeu()) { const o = new MutationObserver(() => { if (posaPeu()) o.disconnect(); }); o.observe(B, {childList: true}); }
  /* Botons per passar d'apartat, amb la foto d'on duen */
  const fletxa = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d ? 'M4 12h16M13 5l7 7-7 7' : 'M20 12H4M11 5l-7 7 7 7'}"/></svg>`;
  document.querySelectorAll('.segapt').forEach(d => {
    const a = items.find(x => x.v === d.dataset.ant), s = items.find(x => x.v === d.dataset.seg); if (!a || !s) return;
    const im = i => foto(i.n ? i.v : 'inici').replace('alt=""', 'alt="" loading="lazy"'), fi = s.v === 'inici';
    d.innerHTML = `<a class="pas ant2" href="#${a.v}">${im(a)}${fletxa(0)}<span><small>${a.v === 'inici' ? 'Torna a la' : 'Apartat anterior'}</small><b>${a.v === 'inici' ? 'Portada' : a.t}</b></span></a><a class="pas seg2" href="#${s.v}">${im(s)}${s.n || (!fi && s.e) ? `<span class="gn">${s.n || (ICO[s.v] ? `<svg class="gi" viewBox="0 0 24 24" aria-hidden="true">${ICO[s.v]}</svg>` : s.e)}</span>` : ''}<span><small>${fi ? 'Heu acabat la unitat' : 'Avançam a l\'apartat següent'}</small><b>${fi ? 'Torna a la portada' : s.t}</b></span>${fletxa(1)}</a>`;
  });
  let vista = null, rellotge = 0;
  const bb = barra.firstChild, ampla = () => innerWidth >= 1000;
  const calaix = si => { B.classList.toggle('lmo', si); bb.setAttribute('aria-expanded', si); };
  const amaga = si => { B.classList.toggle('lmc', si); try { localStorage.setItem(CLAU, si ? '1' : ''); } catch (e) { /* sense emmagatzematge */ } };
  try { if (localStorage.getItem(CLAU)) B.classList.add('lmc'); } catch (e) { /* sense emmagatzematge */ }
  lm.querySelector('.tanca').addEventListener('click', () => ampla() ? amaga(true) : calaix(false)); obre.addEventListener('click', () => { desplega(vista); amaga(false); }); bb.addEventListener('click', () => { desplega(vista); calaix(true); });
  /* Clicar un apartat només el desplega: la pàgina no canvia fins que es tria un subapartat. El primer duu al començament de l'apartat */
  const desplega = v => lm.querySelectorAll('.ap li').forEach(l => { const si = l.dataset.v === v; l.classList.toggle('on', si); if (l.querySelector('.sb')) l.firstChild.setAttribute('aria-expanded', si); });
  const ensenya = () => { const p = lm.querySelector('li.on'); if (!p) return; const t = p.getBoundingClientRect(), m = lm.getBoundingClientRect(); if (t.top < m.top || t.bottom > m.bottom) lm.scrollBy({top: t.top - m.top - 64, behavior: 'smooth'}); };
  lm.querySelector('.ap').addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; const l = a.closest('li');
    if (a.parentNode !== l) { if (a.hash === location.hash && !document.getElementById(a.hash.slice(1))) scrollTo(0, 0); return; }
    if (!l.querySelector('.sb')) return;
    e.preventDefault(); e.stopPropagation(); desplega(l.classList.contains('on') ? '' : l.dataset.v); clearTimeout(rellotge); rellotge = setTimeout(ensenya, 460);
  });
  /* En triar on anar, el menú es tanca; no es recorda per a la pròxima visita */
  document.addEventListener('click', e => {
    const a = e.target.closest?.('.lm a,.cami a,.finals a'); if (!a) return; calaix(false); if (!ampla() || !a.hash || a.matches('.cas,.por')) return;
    B.classList.add('lmr', 'lmc'); setTimeout(() => B.classList.remove('lmr'), 500); if (!e.detail) obre.focus();
  });
  /* També es tanca en clicar qualsevol part de la unitat; el que s'ha clicat no es mou de lloc */
  document.addEventListener('click', e => {
    const x = e.target; if (!ampla() || B.classList.contains('lmc') || !x.isConnected || x.closest('.lm,.obm,.obc,.cer,#acB,#acP') || !x.closest('.vista,.capu,.pc-fila,.llic-peu') && x !== B && x !== document.documentElement) return;
    const y = x.getBoundingClientRect().top; B.classList.add('lmr', 'lmc'); scrollBy({top: x.getBoundingClientRect().top - y, behavior: 'instant'}); setTimeout(() => B.classList.remove('lmr'), 500);
  });
  document.addEventListener('click', e => { if (B.classList.contains('lmo') && !lm.contains(e.target) && !barra.contains(e.target)) calaix(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') calaix(false); });

  /* Les icones també es mouen en obrir l'apartat, per a les pantalles tàctils */
  lm.querySelector('.ex').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; a.classList.remove('toc'); void a.offsetWidth; a.classList.add('toc'); setTimeout(() => a.classList.remove('toc'), 2400); });

  /* El llibre gros de la capçalera. Cada full és una corba en l'espai (x, z) vista un poc des de dalt: gira de 0 (dreta) a pi (esquerra) */
  function llibre(svg) {
    const PI = Math.PI, K = .4, H = 4.6, YT = 5.200, YB = 18.200, N = v => v.toFixed(2), S = x => { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (6 * x - 15) + 10); };
    /* Punts d'un full: w amplada, g gir, c corba en repòs, z altura del llom */
    const corba = (w, g, c, z, fl = 0) => { const P = [[12, z]], n = 14; for (let i = 0; i < n; i++) { const s = (i + .5) / n, a = g + c * (1 - 1.7 * s) * Math.cos(g) - fl * Math.sin(g) * (s - .25), [x, y] = P[i]; P.push([x + Math.cos(a) * w / n, y + Math.sin(a) * w / n]); } return P; };
    const punt = (P, s, y) => { const q = s * (P.length - 1), i = Math.min(P.length - 2, q | 0), k = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * k, y - K * (P[i][1] + (P[i + 1][1] - P[i][1]) * k)]; };
    const linia = (P, a, b, y) => { let d = ''; for (let i = 0; i <= 8; i++) { const [x, v] = punt(P, a + (b - a) * i / 8, y); d += (i ? 'L' : 'M') + N(x) + ' ' + N(v); } return d; };
    const cara = (P, y1, y2) => 'M' + P.map(([x, z]) => N(x) + ' ' + N(y1 - K * z)).join('L') + 'L' + [...P].reverse().map(([x, z]) => N(x) + ' ' + N(y2 - K * z)).join('L') + 'z';
    const p = (d, f, s = '#6d0000', w = .5) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
    const text = P => { const a = P[P.length - 1][0] - 12, v = l => a < 0 ? [.84, .84 - l] : [.2, .2 + l]; /* de cantell no es llegeix; a l'esquerra comença per la vora */
      return Math.abs(a) < 2.200 ? '' : p(linia(P, ...v(.42), 8.300), 'none', '#cc0000', 1.100) + [10.700, 12.700, 14.700].map((y, i) => p(linia(P, ...v(i === 2 ? .38 : .62), y), 'none', '#a6a6a6', .65)).join(''); };
    const full = (P, llum = 0) => p(cara(P, YT, YB), `rgb(${[255, 255, 255].map((v, i) => Math.round(v - llum * [26, 32, 44][i]))})`, '#6d0000', .35) + text(P);
    const FULLS = 5, FI = 8600;
    const escena = t => {
      const tanca = S((t - 6300) / 1300), o = S((t - 900) / 1200) - tanca, g = o * PI, dav = g < PI / 2, z = H * (1 - o) + 1.100 * o, sura = Math.sin(t / FI * 2 * PI * 2) * .25;
      const base = corba(10.600, 0, 0, 0), dreta = corba(9.900, 0, .5 * o, z), tapa = corba(10.600, g, 0, z * (1 - o)), esq = corba(9.900, g, .5 * o, z * (1 - o) + 1.100 * o);
      const passa = [...Array(FULLS)].map((_, i) => S((t - 1750 - i * 520) / 1050));
      let h = `<ellipse cx="${N(17.300 - 5.300 * o)}" cy="21.300" rx="${N(6.500 + 5.500 * o)}" ry="1.200" fill="#000" opacity=".12" stroke="none"/>`;
      const c = 1.500 * Math.sin(t / 420) * o * .35; h += p(`M13 17v6.200l${N(.9 + c)} -.9l.9 .9V17z`, '#f1b400', '#6d0000', .4);
      h += p(cara(base, YT - .6, YB + .8), '#b30000');
      const gruix = P => p('M' + P.map(([x, a]) => N(x) + ' ' + N(YB - K * a)).join('L') + 'L' + [...P].reverse().map(([x]) => N(x) + ' ' + N(YB + .1)).join('L') + 'z', '#efe5cf', '#6d0000', .35);
      h += gruix(dreta);
      const cob = () => p(cara(tapa, YT - .6, YB + .8), dav ? '#cc0000' : '#b30000') + (dav ? p(linia([[...punt(tapa, .13, 0)].map((v, i) => i ? -v / K : v), [...punt(tapa, .13, 0)].map((v, i) => i ? -v / K : v)], 0, 1, YT) + 'V' + N(punt(tapa, .13, YB + .2)[1]), 'none', '#ffd34d', .8) + p(linia(tapa, .32, .82, 8.600) + linia(tapa, .32, .82, 11) + linia(tapa, .44, .7, 15.300), 'none', '#ffd34d', .95) : '');
      h += full(dreta); if (!dav) h += cob() + (o > .97 ? gruix(esq) : '') + full(esq, 1 - o);
      if (o > .5) passa.map((q, i) => [q, i]).filter(([q]) => q > 0 && q < 1).reverse().sort((a, b) => Math.abs(b[0] - .5) - Math.abs(a[0] - .5)).forEach(([q]) => { const a = q * PI; h += full(corba(9.900, a, .5, 1.100, 1.150), Math.sin(a) * (q < .5 ? .45 : .9)); });
      if (dav) h += cob();
      return `<g transform="translate(${N(-5.300 * (1 - o))} ${N(sura)})">${h}</g>`;
    };
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { svg.innerHTML = escena(5800); return; }
    let t0 = 0; const pas = ara => { if (!svg.getClientRects().length) { t0 = 0; setTimeout(() => requestAnimationFrame(pas), 300); return; } t0 = t0 || ara; svg.innerHTML = escena((ara - t0) % FI); requestAnimationFrame(pas); };
    svg.innerHTML = escena(0); svg.escena = escena; requestAnimationFrame(pas);
  }

  /* La carpeta grossa de Documents: s'inclina la tapa, en surten tres fulls un darrere l'altre i es torna a tancar */
  document.querySelectorAll('#v-documents .ict svg').forEach(svg => {
    const FI = 6800, N = v => v.toFixed(2), S = x => { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (6 * x - 15) + 10); }, B = x => { x = Math.max(0, Math.min(1, x)); return x === 0 ? 0 : x === 1 ? 1 : 1 + 2.200 * (x - 1) ** 3 + 1.200 * (x - 1) ** 2; };
    const p = (d, f, w = .5, c = '#6d0000') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`, g = '#a6a6a6';
    const DINS = [p('M1.500 2.300H5.500', 'none', 1, '#cc0000') + p('M1.500 4.500H8.500M1.500 6.200H8.500M1.500 7.900H6', 'none', .6, g), p('M1.500 2.200H8.500V6.200H1.500z', '#cfe2f3', .35) + p('M1.700 6L4 3.800 5.500 5.200 6.500 4.300 8.300 6', '#8fb98a', .3) + p('M1.500 8H8.500', 'none', .6, g), p('M1.500 2H8.500V8.500H1.500zM1.500 4.200H8.500M1.500 6.400H8.500M5 2V8.500', 'none', .4, '#777') + p('M5.700 7.500H7.900', 'none', .9, '#cc0000')];
    const escena = t => {
      const tanca = S((t - 5000) / 800), o = S((t - 700) / 700) - tanca, sura = Math.sin(t / FI * 4 * Math.PI) * .2;
      let h = `<ellipse cx="12" cy="21.600" rx="${N(9 + o)}" ry="1.100" fill="#000" opacity=".12" stroke="none"/>` + p('M2.600 20.500V6.400Q2.600 5.400 3.600 5.400H8.600L10.800 7.700H20.400Q21.400 7.700 21.400 8.700V20.500z', '#a81010');
      [[2.700, -9], [11.300, 9], [7, 0]].forEach(([x, r], i) => { const q = B((t - 1150 - i * 380) / 750) - S((t - 4350 + i * 160) / 650), u = Math.max(0, q); h += `<g transform="translate(${N(x + (7 - x) * (1 - u) * .55)} ${N(9.300 - 6.600 * q)}) rotate(${N(r * u + Math.sin(t / 380 + i * 2) * u * .8)} 5 12)">${p('M0 0H7.600L10 2.400V10.800H0z', '#fff', .4)}${p('M7.600 0V2.400H10', '#e9e2d4', .35)}${DINS[i]}</g>`; });
      const y = 9 + 4 * o, a = 2.600 - 1.700 * o, b = 24 - a;
      h += p(`M3 20.500L${N(a)} ${N(y + .8)}Q${N(a - .1)} ${N(y)} ${N(a + .8)} ${N(y)}H${N(b - .8)}Q${N(b + .1)} ${N(y)} ${N(b)} ${N(y + .8)}L21 20.500z`, '#cc0000') + p(`M${N(7.500 - .6 * o)} ${N(12.400 + 2.700 * o)}H${N(16.500 + .6 * o)}`, 'none', 1.100, '#ffd34d') + p(`M9.500 ${N(15.200 + 1.700 * o)}H14.500`, 'none', .9, '#ffd34d');
      return `<g transform="translate(0 ${N(sura)})">${h}</g>`;
    };
    svg.escena = escena; if (matchMedia('(prefers-reduced-motion:reduce)').matches) { svg.innerHTML = escena(3600); return; }
    let t0 = 0; const pas = ara => { if (!svg.getClientRects().length) { t0 = 0; setTimeout(() => requestAnimationFrame(pas), 300); return; } t0 = t0 || ara; svg.innerHTML = escena((ara - t0) % FI); requestAnimationFrame(pas); };
    svg.innerHTML = escena(0); requestAnimationFrame(pas);
  });

  /* La carta grossa de Lliurables: hi entra el full, es tanca, surt disparada amb la fletxa i queda entregada */
  document.querySelectorAll('#v-lliurables .ict svg').forEach(svg => {
    const FI = 7000, N = v => v.toFixed(2), S = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, B = x => { x = Math.max(0, Math.min(1, x)); return x === 0 ? 0 : x === 1 ? 1 : 1 + 2.700 * (x - 1) ** 3 + 1.700 * (x - 1) ** 2; };
    const p = (d, f, w = .5, c = '#6d0000') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`, sobre = (full, tapa, segell) => {
      const y = 9.500 + 7 * tapa, sol = p(`M3.200 9.500L12 ${N(y)}L20.800 9.500z`, tapa > 0 ? '#e04848' : '#a81010');
      return p('M3 9.500H21V20.500H3z', '#a81010') + (tapa <= 0 ? sol : '') + (full > -14 ? `<g transform="translate(0 ${N(full)})">${p('M5 10H19V20H5z', '#fff', .45, '#777')}${p('M7 12.200H12', 'none', 1, '#cc0000')}${p('M7 14.400H17M7 16.200H17M7 18H14', 'none', .6, '#a6a6a6')}</g>` : '')
        + p('M3 9.500L12 16L21 9.500V20.500H3z', '#cc0000') + p('M3.200 20.300L9.700 14.600M20.800 20.300L14.300 14.600', 'none', .5) + (tapa > 0 ? sol : '') + (segell > .02 ? `<g transform="translate(12 15.200) scale(${N(segell)})">${p('M-2.300 0a2.300 2.300 0 1 0 4.600 0a2.300 2.300 0 1 0 -4.600 0z', '#ffd34d')}${p('M-1 .1l.7 .8 1.400-1.600', 'none', .6)}</g>` : '');
    };
    const escena = t => {
      const sura = Math.sin(t / FI * 4 * Math.PI) * .2, agafa = S((t - 2900) / 300) - S((t - 3200) / 120), u = Math.max(0, Math.min(1, (t - 3200) / 480)), fora = u * u * 34, torna = 1 - S((t - 6100) / 700);
      let h = '';
      if (t < 3700) {
        const full = -15 + 15.300 * B((t - 500) / 850), tapa = -1 + 2 * S((t - 1500) / 600), seg = B((t - 2250) / 380), x = -2.600 * agafa + fora;
        h += `<ellipse cx="${N(12 + x)}" cy="22" rx="8.500" ry=".9" fill="#000" opacity=".12" stroke="none"/><g transform="translate(${N(x)} ${N(sura - fora * .1)}) rotate(${N(-5 * agafa - 6 * Math.min(1, u * 3))} 12 15)">${sobre(t < 480 ? -20 : full, tapa, seg)}</g>`;
        if (u > 0) { const a = fora - 7; h += `<g transform="translate(${N(a)} ${N(-fora * .1)}) rotate(-6 6 15)">${p('M-9 13.500H1V10.500L7 15.300 1 20.100V17.100H-9z', '#ffd34d')}</g>` + [[8, 5], [12.500, 9], [18.500, 6]].map(([y, l]) => p(`M${N(fora * .55 - l)} ${y}H${N(fora * .55)}`, 'none', .8, '#e06666')).join(''); }
      }
      const ok = B((t - 3800) / 500) - S((t - 5700) / 350);
      if (ok > .02) { const k = S((t - 4050) / 350), q = k * 9.400; h += `<ellipse cx="12" cy="22" rx="${N(6 * ok)}" ry=".9" fill="#000" opacity=".12" stroke="none"/><g transform="translate(12 ${N(12 + sura)}) scale(${N(ok)})">${p('M-8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z', '#38761d', .6, '#1c3d0e')}<path d="${q < 3.700 ? `M-4 .3L${N(-4 + q / 3.700 * 2.700)} ${N(.3 + q / 3.700 * 2.900)}` : `M-4 .3L-1.300 3.200L${N(-1.300 + (q - 3.700) / 5.700 * 5.400)} ${N(3.200 - (q - 3.700) / 5.700 * 6.200)}`}" fill="none" stroke="#fff" stroke-width="2.200"/></g>`; }
      if (t >= 6100) h += `<g transform="translate(${N(-30 * torna)} ${N(sura)})"><ellipse cx="12" cy="22" rx="8.500" ry=".9" fill="#000" opacity=".12" stroke="none"/>${sobre(-20, -1, 0)}</g>`;
      return h;
    };
    svg.escena = escena; if (matchMedia('(prefers-reduced-motion:reduce)').matches) { svg.innerHTML = escena(2700); return; }
    let t0 = 0; const pas = ara => { if (!svg.getClientRects().length) { t0 = 0; setTimeout(() => requestAnimationFrame(pas), 300); return; } t0 = t0 || ara; svg.innerHTML = escena((ara - t0) % FI); requestAnimationFrame(pas); };
    svg.innerHTML = escena(0); requestAnimationFrame(pas);
  });

  /* La rúbrica grossa d'Avaluació: el llapis marca tres criteris, cau la medalla i es torna a començar */
  document.querySelectorAll('#v-avaluacio .ict svg').forEach(svg => {
    const FI = 7400, N = v => v.toFixed(2), S = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, B = x => { x = Math.max(0, Math.min(1, x)); return x === 0 ? 0 : x === 1 ? 1 : 1 + 2.700 * (x - 1) ** 3 + 1.700 * (x - 1) ** 2; };
    const p = (d, f, w = .5, c = '#6d0000') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`, Y = [8.600, 12.400, 16.200], M = (a, b, k) => a + (b - a) * k;
    const vist = (y, k) => { const A = [5, y], C = [6, y + 1.200], D = [8.100, y - 1.600], q = k * 3.400; return q < 1.100 ? [[A, [M(A[0], C[0], q / 1.100), M(A[1], C[1], q / 1.100)]]] : [[A, C, [M(C[0], D[0], (q - 1.100) / 2.300), M(C[1], D[1], (q - 1.100) / 2.300)]]]; };
    const estrella = (x, y, r) => 'M' + [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return N(x + q * Math.cos(a)) + ' ' + N(y + q * Math.sin(a)); }).join('L') + 'z';
    const escena = t => {
      const buida = S((t - 6500) / 600), sura = Math.sin(t / FI * 4 * Math.PI) * .2, INI = 800, PAS = 950;
      let h = '<ellipse cx="11.500" cy="22.400" rx="9" ry="1" fill="#000" opacity=".12" stroke="none"/>' + p('M3.600 3H17.400Q18.400 3 18.400 4V20.700Q18.400 21.700 17.400 21.700H3.600Q2.600 21.700 2.600 20.700V4Q2.600 3 3.600 3z', '#cc0000') + p('M4 5H17V20.300H4z', '#fff', .4) + p('M7.300 4.300V3Q7.300 2.300 8 2.300H9.200Q9.300 .8 10.500 .8 11.700 .8 11.800 2.300H13Q13.700 2.300 13.700 3V4.300Q13.700 5 13 5H8Q7.300 5 7.300 4.300z', '#d9d9d9', .45);
      let lx = 21, ly = 6, la = 0;
      Y.forEach((y, i) => {
        const k = S((t - INI - i * PAS - 350) / 420), L = [5.200, 4, 4.700][i];
        h += p(`M4.900 ${N(y - 1.300)}H7.500V${N(y + 1.300)}H4.900z`, k > .95 && buida < 1 ? '#d9ead3' : '#fff', .35, '#777') + p(`M9 ${y - .6}H${9 + L}M9 ${y + .9}H${N(9 + L * .7)}`, 'none', .65, '#a6a6a6');
        if (k > 0 && buida < 1) h += `<g opacity="${N(1 - buida)}">${vist(y, k).map(P => p('M' + P.map(q => N(q[0]) + ' ' + N(q[1])).join('L'), 'none', .95, '#38761d')).join('')}</g>`;
        const u = t - INI - i * PAS; if (u > 0) { const e = S(u / 350), P = vist(y, Math.max(.001, k))[0].slice(-1)[0], x0 = i ? 8.100 : 21, y0 = i ? Y[i - 1] - 1.600 : 6; lx = M(x0, P[0], e); ly = M(y0, P[1], e) - Math.sin(Math.min(1, u / 350) * Math.PI) * 1; la = e; }
      });
      const fora = S((t - INI - 3 * PAS) / 500); lx = M(lx, 24, fora); ly = M(ly, 0, fora);
      const m = B((t - INI - 3 * PAS - 250) / 650) - S((t - 6400) / 450);
      if (m > .02) { const r = Math.sin(t / 500) * 4; h += `<g transform="translate(17.300 16.700) rotate(${N(r)}) scale(${N(Math.max(0, m))})">${p('M-2.600 2.200L-4 7.200 -2.200 6.500 -1.100 8 .2 3.200zM2.600 2.200L4 7.200 2.200 6.500 1.100 8 -.2 3.200z', '#cc0000', .4)}${p('M0 -4.600A4.600 4.600 0 1 1 -.01 -4.600z', '#f1b400', .5)}${p('M0 -3.400A3.400 3.400 0 1 1 -.01 -3.400z', '#ffd34d', .3)}${p(estrella(0, .1, 2.500), '#fff', .35)}</g>`; }
      const vis = Math.min(S((t - INI + 250) / 250), 1 - fora); if (vis > .01) h += `<g opacity="${N(vis)}" transform="translate(${N(lx)} ${N(ly)}) rotate(38)">${p('M0 0L-1.100 -2.400H1.100z', '#f0d2a0', .35)}${p('M-1.100 -2.400H1.100V-9H-1.100z', '#f1c232', .4)}${p('M-1.100 -9H1.100V-10.600Q0 -11.300 -1.100 -10.600z', '#e06666', .35)}${p('M0 0L-.45 -.95H.45z', '#333', .2, '#333')}</g>`;
      return `<g transform="translate(.8 ${N(sura)})">${h}</g>`;
    };
    svg.escena = escena; if (matchMedia('(prefers-reduced-motion:reduce)').matches) { svg.innerHTML = escena(5600); return; }
    let t0 = 0; const pas = ara => { if (!svg.getClientRects().length) { t0 = 0; setTimeout(() => requestAnimationFrame(pas), 300); return; } t0 = t0 || ara; svg.innerHTML = escena((ara - t0) % FI); requestAnimationFrame(pas); };
    svg.innerHTML = escena(0); requestAnimationFrame(pas);
  });

  /* El llibre del glossari: s'obre pel llom, passen tres fulles i queda obert. Cada full és una corba que gira de 0 a pi */
  document.querySelectorAll('.llib').forEach(g => {
    if (g.closest('.ict')) return llibre(g.ownerSVGElement);
    const a = g.closest('a'); const P = [...g.children], [dreta, ld, f1, f2, f3, tapa, lt] = P, quiet = matchMedia('(prefers-reduced-motion:reduce)');
    const N = v => v.toFixed(2), M = (x, y, k) => x + (y - x) * k, S = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    const full = (g, o) => { /* g: gir; o: 0 tancat, 1 obert */
      const c = Math.cos(g), s = Math.sin(g), d = Math.cos(Math.min(Math.PI, g + .5 * s)), w = M(14.5, 9.8, o), x = 12 + w * c, m = 12 + w * .52 * d, y1 = M(3.5, 6, o), y2 = M(20.5, 20.2, o), e1 = M(3.5, 5, o) - 1.5 * s, e2 = M(20.5, 19.2, o) - 1.5 * s, m1 = M(3.5, 3.6, o) - .3 * s, m2 = M(20.5, 17.8, o) - .3 * s;
      return `M12 ${N(y1)}Q${N(m)} ${N(m1)} ${N(x)} ${N(e1)}V${N(e2)}Q${N(m)} ${N(m2)} 12 ${N(y2)}z`;
    };
    const ratlles = (k, o) => `M${N(12 + 3.2 * k)} ${N(M(8.5, 8.3, o))}L${N(12 + 6.6 * k)} ${N(M(8.5, 8.4, o))}` + (o > .5 ? `M${N(12 + 3.2 * k)} 12L${N(12 + 6.6 * k)} 12.100` : '');
    const titolT = k => { const x = n => N(12 + n * k); return `M${x(3.2)} 3.500V20.500M${x(6.6)} 8.500H${x(11.1)}M${x(6.6)} 12H${x(11.1)}`; }; /* llom i títol de la tapa */
    let p = 0, t = 0, meta = 0, ant = 0, id = 0;
    const pinta = () => {
      const o = S(p), gir = o * Math.PI; g.setAttribute('transform', `translate(${N(-7.25 * (1 - o))} 0)`);
      dreta.setAttribute('d', full(0, o)); ld.setAttribute('d', o > .55 ? ratlles(1, 1) : ''); tapa.setAttribute('d', full(gir, o));
      lt.setAttribute('d', Math.abs(Math.cos(gir)) > .55 ? (gir < 1.5 ? titolT : ratlles)(Math.cos(gir), 1) : '');
      [f1, f2, f3].forEach((f, i) => { const q = (t - i * 330) / 760; const r = S(q) * Math.PI, k = Math.cos(r); f.setAttribute('d', q > 0 && q < 1 ? full(r, 1) + (Math.abs(k) > .6 ? ratlles(k, 1) : '') : ''); });
    };
    const pas = ara => {
      const dt = Math.min(40, ara - ant); ant = ara; p = Math.max(0, Math.min(1, p + (meta ? dt : -dt) / 520)); if (meta && p === 1) t += dt; if (!meta) t = 0;
      pinta(); id = (meta ? p < 1 || t < 1450 : p > 0) ? requestAnimationFrame(pas) : 0;
    };
    const va = (m, passa) => { if (passa && m && p === 1 && t >= 1450) t = 0; meta = m; if (quiet.matches) { p = m; t = 9999; pinta(); return; } if (!id) { ant = performance.now(); id = requestAnimationFrame(pas); } };
    P.splice(2, 3).forEach(f => g.append(f)); /* les fulles, damunt de tot */
    if (!a) { /* a la capçalera de l'apartat, el moviment és continu */
      pinta(); if (quiet.matches) return; let k = 0; setInterval(() => { if (g.getClientRects().length && !document.hidden) { va(++k % 2, true); } }, 2600); return;
    }
    const obert = () => a.matches(':hover,:focus-visible,[aria-current]') ? 1 : 0;
    ['pointerenter', 'focus'].forEach(n => a.addEventListener(n, () => va(1, true))); ['pointerleave', 'blur'].forEach(n => a.addEventListener(n, () => va(obert())));
    new MutationObserver(() => va(obert())).observe(a, {attributes: true, attributeFilter: ['aria-current']}); pinta();
  });

  function llegint() {
    lm.querySelectorAll('.sb a.ara').forEach(a => a.classList.remove('ara')); const L = [...lm.querySelectorAll(`li[data-v="${vista}"] .sb a`)]; let k = 0;
    L.forEach((a, i) => { const t = document.getElementById(a.hash.slice(1)); if (t && t.getBoundingClientRect().top < innerHeight * .3) k = i; });
    L.forEach((a, i) => a.classList.toggle('ara', i === k));
  }
  function ara() {
    const a = NAV.querySelector('a[aria-current=page]'), v = a ? a.dataset.v : 'inici', i = items.find(x => x.v === v) || items[0];
    B.classList.toggle('enportada', v === 'inici');
    lm.querySelectorAll('[data-v]').forEach(e => { const on = e.dataset.v === v, l = e.matches('a') ? e : e.firstChild; e.classList.toggle('on', on); on ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'); });
    obre.querySelector('img').src = bb.querySelector('img').src = `${FOTOS}cap-${i.n ? v : 'inici'}.jpg`; bb.querySelector('.q').textContent = i.n; bb.querySelector('.nm').textContent = i.t;
    if (vista !== null && vista !== v) { const w = document.getElementById('v-' + v); document.querySelectorAll('.vista.entra').forEach(x => x.classList.remove('entra')); if (w) { w.classList.add('entra'); setTimeout(() => w.classList.remove('entra'), 1000); } }
    clearTimeout(rellotge); rellotge = setTimeout(() => { const p = lm.querySelector('li.on'); if (p) { ensenya(); } else if (v === 'inici') lm.scrollTo({top: 0, behavior: 'smooth'}); }, vista === null ? 0 : 460);
    vista = v; desplega(v);
    llegint();
  }
  let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; llegint(); }); }, {passive: true});
  addEventListener('hashchange', () => setTimeout(ara, 0)); ara();

  /* Cercador: troba un concepte dins la unitat i hi duu directament */
  const cs = document.createElement('style');
  cs.textContent = `
  .lm .cb{position:sticky;top:0;z-index:4;flex:none;padding:8px 12px 10px;background:var(--rm)}
  .lm .cb{display:flex;gap:8px}.lm .cb button{flex:1;min-width:0;overflow:hidden;white-space:nowrap;display:flex;align-items:center;gap:11px;width:100%;height:46px;padding:0 14px;border:0;background:#fff;color:#444;font:300 17px var(--font);text-align:left;cursor:pointer}
  .lupa{width:22px;height:22px;flex:none;fill:none;stroke:#900;stroke-width:2.4;stroke-linecap:round;transition:transform .35s cubic-bezier(.22,.9,.3,1)}button:is(:hover,:focus-visible)>.lupa{transform:scale(1.32)}
  .obc{position:fixed;left:0;top:208px;z-index:44;display:none;align-items:center;gap:12px;box-sizing:border-box;width:46px;height:50px;padding:0 12px;border:0;overflow:hidden;white-space:nowrap;background:var(--rm);color:#fff;font:300 17px var(--font);text-decoration:none;cursor:pointer;transition:width .35s cubic-bezier(.22,.9,.3,1)}.obc.cas{top:266px}.obc:is(:hover,:focus-visible){width:134px}.obc.cas:is(:hover,:focus-visible){width:196px}.obc>svg{flex:none;width:22px;height:22px}.obc .lupa,.lmb .lbc .lupa{stroke:#fff}.obc:focus-visible{outline:3px solid #0b5394;outline-offset:2px}
  .casa{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;overflow:visible}.casa .teu{transition:transform .35s cubic-bezier(.3,1.7,.5,1)}.casa .porta{transform-origin:9.500px 17.500px;transition:transform .4s cubic-bezier(.4,0,.2,1)}a:is(:hover,:focus-visible)>.casa .teu{transform:translateY(-2.500px)}a:is(:hover,:focus-visible)>.casa .porta{transform:scaleX(0)}
  .lm .cb .cas{flex:none;display:flex;align-items:center;gap:11px;box-sizing:border-box;width:46px;height:46px;padding:0 11px;overflow:hidden;white-space:nowrap;background:#fff;color:#900;font:300 17px var(--font);transition:width .35s cubic-bezier(.22,.9,.3,1)}.lm .cb .cas .casa{flex:none;width:24px;height:24px}.lm .cb .cas:is(:hover,:focus-visible){width:188px}
  @media(min-width:1000px){.lmc .obc{display:flex;animation:obm .35s .25s cubic-bezier(.22,.9,.3,1) backwards}}
  @media(max-width:999px){.lmb{display:flex}.lmb button:first-child{flex:1;min-width:0}.lmb .lbc{width:62px;flex:none;justify-content:center;padding:0;border-left:2px solid #fff}.lmb .lbc::after{display:none}}
  .cer{width:min(860px,calc(100vw - 24px));max-width:none;max-height:min(760px,calc(100dvh - 40px));margin:min(9vh,80px) auto auto;padding:0;border:2px solid #000;background:#fff;color:#000;font:300 18px/1.4 var(--font);overflow:hidden}
  .cer[open]{display:flex;flex-direction:column;animation:cer .2s ease-out}@keyframes cer{from{opacity:0;transform:translateY(-10px)}}.cer::backdrop{background:rgba(60,0,0,.55)}.cer *{box-sizing:border-box}
  .cer .cap{position:relative;flex:none;display:flex;align-items:center;gap:18px;min-height:112px;padding:0 12px 0 24px;overflow:hidden;background:var(--rm)}.cer .cap>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.cer .cap::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--rm) 30%,rgba(174,50,50,.8) 62%,rgba(174,50,50,.3))}.cer .cap>:not(img){position:relative;z-index:1}
  .cer .cap .lupa{width:50px;height:50px;stroke:#fff;stroke-width:1.9}
  .cer input{flex:1;min-width:0;height:70px;padding:0;border:0;outline:0;background:none;color:#fff;font:300 30px var(--font)}.cer input:is(:focus,:focus-visible){outline:0!important;box-shadow:none!important}.cer input::placeholder{color:#f4cccc;opacity:1}.cer input::-webkit-search-cancel-button{display:none}
  .cer .x{width:46px;height:46px;flex:none;border:0;padding:0;display:grid;place-items:center;background:none;color:#fff;cursor:pointer}.cer .x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}.cer .x:hover{background:#fff;color:#900}.cer .x:focus-visible{outline:3px solid #fff2cc;outline-offset:-4px}
  .cer .crs{margin:0;padding:0;border:0;overflow-y:auto;overscroll-behavior:contain}.cer .crs p{margin:0;color:inherit}.cer .def p{color:#000;font-weight:300}.cer .tt{padding:18px 20px 8px;font-size:16px;font-weight:700;color:#900}
  .cer .ch{display:flex;flex-wrap:wrap;gap:8px;padding:2px 20px 22px}.cer .ch button{border:0;padding:8px 13px;background:#fbe4e4;color:#900;font:700 16px var(--font);cursor:pointer}.cer .ch button:is(:hover,:focus-visible){background:#900;color:#fff}
  .cer .def{display:flex;align-items:center;gap:18px;margin:16px 20px 6px;padding:13px 16px;background:#fbe4e4;border-left:6px solid var(--s)}.cer .def b{color:#900;font-size:21px}
  .cer a.r{display:grid;grid-template-columns:118px minmax(0,1fr);gap:18px;padding:0 20px 0 0;border-bottom:4px solid #fff;background:#f6f6f6;color:#000;text-decoration:none}.cer a.r:last-child{border:0}.cer a.r.tri{background:#fbe4e4}.cer .r .cs{padding:13px 0}
  .cer a.r,.cer .r small,.cer .r .tx{font-weight:300}.cer .r .nr{position:relative;overflow:hidden;display:grid;place-items:center;min-height:84px;background:var(--rm);color:#fff;font-size:32px;font-weight:700}.cer .nr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .45s}.cer .nr::after{content:"";position:absolute;inset:0;background:rgba(174,50,50,.66);transition:background .3s}.cer .tri .nr::after{background:rgba(120,20,20,.6)}.cer a.r:is(:hover,.tri) .nr img{transform:scale(1.18)}.cer .nr>:not(img){position:relative;z-index:1;text-shadow:0 1px 6px rgba(80,0,0,.7)}.cer .r .nr svg{width:40px;height:40px;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  .cer .r strong{display:block;font-size:19px;font-weight:700;line-height:1.25}.cer .r small{display:block;margin-bottom:3px;font-size:15px;color:#555}.cer .r span.tx{font-size:16.500px}.cer mark{background:#fff2cc;color:inherit;font-weight:700;box-shadow:0 -2px 0 #ffe08a inset}
  .cer .no{padding:20px 20px 4px}
  .trobat{animation:trb 2.6s ease-out}@keyframes trb{0%,55%{box-shadow:0 0 0 7px #fff2cc;background-color:#fff2cc}}::highlight(cerca){background:#ffe08a;color:#000}
  @media(max-width:600px){.cer{margin-top:12px}.cer input{font-size:20px;height:62px}.cer a.r{gap:12px}.cer .ch,.cer .tt{padding-inline:14px}.cer .def{margin-inline:14px}.cer a.r{grid-template-columns:74px minmax(0,1fr);padding:0 12px 0 0}.cer .r .nr{font-size:23px}.cer .cap{min-height:84px;gap:12px;padding:0 6px 0 14px}.cer .cap .lupa{width:34px;height:34px}}
  @media(prefers-reduced-motion:reduce){.cer[open],.cer *,.cer::backdrop,.lmc .obc,.lm .cb .cas,.casa *{animation:none!important;transition:none!important}}@media print{.obc,.cer{display:none!important}}`;
  document.head.append(cs);
  const LUPA = '<svg class="lupa" viewBox="0 0 24 24" aria-hidden="true"><circle pathLength="1" cx="10" cy="10" r="6.500"/><path pathLength="1" d="M15 15l6 6"/></svg>';
  const BT = (c, t) => { const b = document.createElement('button'); b.type = 'button'; b.className = c; b.innerHTML = LUPA + (t || ''); if (!t) b.setAttribute('aria-label', 'Cercador'); b.title = 'Cercador'; b.addEventListener('click', obreC); return b; };
  const cb = document.createElement('div'); cb.className = 'cb'; cb.append(BT('', '<span>Cercador</span>')); lm.querySelector('.por').after(cb);
  const tl = BT('obc', '<span>Cercador</span>'); tl.setAttribute('aria-label', 'Cercador'); B.insertBefore(tl, obre.nextSibling);
  /* «Torna a l'inici» passa de la capçalera al menú */
  const pc = document.querySelector('.pc-casa');
  if (pc) {
    const CS = c => { const a = document.createElement('a'); a.className = c; a.href = pc.href; a.title = 'Totes les unitats'; a.setAttribute('aria-label', 'Totes les unitats'); a.innerHTML = `<svg class="casa" viewBox="0 0 24 24" aria-hidden="true">${pc.querySelector('svg').innerHTML}</svg><span>Totes les <b>unitats</b></span>`; return a; };
    cb.prepend(CS('cas')); tl.after(CS('obc cas')); pc.style.display = 'none';
  } barra.append(BT('lbc'));
  const cer = document.createElement('dialog'); cer.className = 'cer'; cer.setAttribute('aria-label', 'Cercador de la unitat');
  cer.innerHTML = `<div class="cap"><img alt="">${LUPA}<input type="search" placeholder="Què estàs cercant?" aria-label="Què estàs cercant?" autocomplete="off" spellcheck="false" enterkeyhint="go"><button type="button" class="x" aria-label="Tanca el cercador"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2.500 2.500l13 13M15.500 2.500l-13 13"/></svg></button></div><div class="crs" aria-live="polite"></div>`;
  B.append(cer);
  const inp = cer.querySelector('input'), res = cer.querySelector('.crs');
  const ES = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const NM = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f·]/g, '');
  const PAR = s => [...s.matchAll(/[\p{L}\p{N}·]+/gu)].map(m => ({w: NM(m[0]), i: m.index, l: m[0].length}));
  const ARR = w => { const a = w.replace(/(os|es|s)$/, ''), b = a.length >= 4 ? a.replace(/[aeo]$/, '') : a; return b.length >= 4 ? b : a.length >= 4 ? a : w; };
  const BUIDES = new Set('a al als amb com d de del dels el els en es i l la les o on per que quin quina s un una'.split(' '));
  const COINC = (p, t) => t.length < 3 ? p === t : p.startsWith(t);
  let IDX = null, GL = [], VOC = null;
  function indexa() {
    IDX = []; GL = [...document.querySelectorAll('#v-glossari .glo')].map(g => ({t: g.querySelector('h4').textContent.trim(), d: g.querySelector('.cos p')?.textContent.trim() || ''})); VOC = new Map();
    const SEL = 'h2,h3,h4,p,li,td,th,figcaption,summary,dt,dd';
    items.filter(i => i.v !== 'inici' && i.v !== 'glossari').forEach(i => {
      const v = document.getElementById('v-' + i.v); if (!v) return;
      let g = {v: i.v, i, n: i.n, t: i.t, h: i.v, el: null, bl: []}; IDX.push(g);
      v.querySelectorAll(SEL).forEach(e => {
        if (e.querySelector(SEL) || e.closest('.tind,.segapt,.capu,svg,button') || /^Concreció curricular/.test(e.closest('details')?.textContent.trim() || '')) return; const oc = e.closest('[hidden]:not(.ppn):not(.exd)'); if (oc && oc !== v) return;
        const k = e.cloneNode(true); k.querySelectorAll('.katex,svg,.emo,script').forEach(x => x.remove()); k.querySelector('.rec')?.remove(); k.querySelectorAll('br,div,small,span,strong').forEach(x => { if (x.previousSibling?.nodeType === 1 || x.matches('br')) x.before(' '); }); const tx = k.textContent.replace(/\s+/g, ' ').trim(); if (!tx) return;
        if (e.matches('h2')) { if (!g.el) g.el = e; return; }
        if (e.matches('h3,h4.s3')) { const m = tx.match(/^([\d.]+)\.\s+(.*)/); g = {v: i.v, i, n: m ? m[1] : i.n, t: (m ? m[2] : tx).replace(/\.$/, ''), h: e.id || i.v, el: e, bl: []}; IDX.push(g); return; }
        const p = PAR(tx); g.bl.push({el: e, tx, p, h: e.matches('h4'), b: new Set(PAR([...k.querySelectorAll('b,strong')].map(x => x.textContent).join(' ')).map(x => x.w))});
      });
    });
    IDX.forEach(g => { g.p = PAR(g.t); [g, ...g.bl].forEach(b => b.p.forEach(x => { if (x.w.length > 3) VOC.set(x.w, (b.tx || g.t).substr(x.i, x.l).toLowerCase()); })); });
    GL.forEach(g => { g.p = PAR(g.t); g.p.forEach(x => VOC.set(x.w, g.t.substr(x.i, x.l).toLowerCase())); });
  }
  const DIST = (a, b) => { let f = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(f[j] + 1, n[j - 1] + 1, f[j - 1] + (a[i - 1] !== b[j - 1])); f = n; } return f[b.length]; };
  const TOK = q => { const p = PAR(q).map(x => x.w), u = p.filter(w => !BUIDES.has(w)); return u.map(ARR); };
  function cerca(T) {
    return IDX.map(g => {
      const ti = T.every(t => g.p.some(x => COINC(x.w, t))); let pt = ti ? 100 - g.p.length : 0, mb = null, mp = 0; const vist = new Set(T.filter(t => g.p.some(x => COINC(x.w, t))));
      g.bl.forEach(b => { let s = 0; T.forEach(t => { const c = b.p.filter(x => COINC(x.w, t)); if (c.length) { vist.add(t); s += (c.some(x => ARR(x.w) === t) ? 10 : 3) + (b.h ? 25 : 0) + (c.some(x => b.b.has(x.w)) ? 15 : 0); } }); if (s > mp) { mp = s; mb = b; } if (s) pt += 1; });
      return vist.size === T.length ? {g, ti, b: mb, pt: pt + mp} : null;
    }).filter(Boolean).sort((a, b) => b.pt - a.pt).slice(0, 10);
  }
  const marca = (tx, p, T, de, a) => { let o = '', k = de; p.forEach(x => { if (x.i >= de && x.i + x.l <= a && T.some(t => COINC(x.w, t))) { o += ES(tx.slice(k, x.i)) + '<mark>' + ES(tx.substr(x.i, x.l)) + '</mark>'; k = x.i + x.l; } }); return o + ES(tx.slice(k, a)); };
  const tros = (b, T) => { const c = b.p.find(x => T.some(t => COINC(x.w, t))); let de = 0, a = b.tx.length; if (a > 150) { de = c.i > 60 ? b.p.find(x => x.i >= c.i - 50).i : 0; const f = b.p.filter(x => x.i + x.l <= de + 145).pop(); a = Math.min(a, f.i + f.l); if (b.tx.length - a < 4) a = b.tx.length; } return (de ? '… ' : '') + marca(b.tx, b.p, T, de, a) + (a < b.tx.length ? ' …' : ''); };
  let R = [], sel = 0, TT = [];
  const xips = l => `<div class="ch">${l.map(t => `<button type="button" data-q="${ES(t)}">${ES(t)}</button>`).join('')}</div>`;
  const pinta = () => { cer.querySelectorAll('a.r').forEach((a, i) => { a.classList.toggle('tri', i === sel); if (i === sel) a.scrollIntoView({block: 'nearest'}); }); };
  function mira() {
    const q = inp.value.trim(); TT = TOK(q); R = []; sel = 0; res.scrollTop = 0;
    if (!TT.length) { res.innerHTML = GL.length ? `<p class="tt">Conceptes de la unitat</p>${xips(GL.map(g => g.t))}` : ''; return; }
    R = cerca(TT); const d = GL.find(g => TT.every(t => g.p.some(x => COINC(x.w, t))) && TT.length >= g.p.filter(x => !BUIDES.has(x.w)).length) || (R.length ? null : GL.find(g => TT.every(t => g.p.some(x => COINC(x.w, t)))));
    if (!R.length && !d) {
      const w = PAR(q).map(x => x.w).filter(x => !BUIDES.has(x)), s = new Set();
      w.filter(x => x.length > 3).forEach(x => [...VOC].map(([k, o]) => [DIST(x, k), o]).filter(([n]) => n <= (x.length > 6 ? 2 : 1)).sort((a, b) => a[0] - b[0]).slice(0, 4).forEach(([, o]) => s.add(o)));
      res.innerHTML = `<p class="no">En aquesta unitat no hi surt <b>«${ES(q)}»</b>.</p>` + (s.size ? `<p class="tt">Volies dir…?</p>${xips([...s])}` : `<p class="tt">Prova amb un d'aquests conceptes</p>${xips(GL.map(g => g.t))}`); return;
    }
    res.innerHTML = (d ? `<div class="def"><div><b>${ES(d.t)}</b><p>${ES(d.d)}</p></div></div>` : '') + R.map((r, i) => `<a class="r" href="#${r.g.h}" data-i="${i}" style="--i:${i}"><span class="nr">${r.g.i.n ? foto(r.g.v) : ''}${r.g.n ? `<b>${r.g.n}</b>` : `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[r.g.v] || ''}</svg>`}</span><span class="cs"><strong>${marca(r.g.t, r.g.p, TT, 0, r.g.t.length)}</strong><small>${r.g.t === r.g.i.t ? '' : ES(r.g.i.t)}</small>${r.b ? `<span class="tx">${tros(r.b, TT)}</span>` : ''}</span></a>`).join('');
    pinta();
  }
  function obreC() { if (!IDX) indexa(); calaix(false); inp.value = ''; cer.querySelector('.cap img').src = obre.querySelector('img').src; mira(); cer.showModal(); inp.focus(); }
  function ves(r) {
    const T = TT, e = (r.ti || !r.b) ? r.g.el : r.b.el; cer.close(); if (location.hash !== '#' + r.g.h) location.hash = r.g.h;
    setTimeout(() => {
      if (!e) return; window.obrePlecs?.(e); for (let d = e.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
      const cap = e.matches('h2,h3'); e.scrollIntoView({block: cap ? 'start' : 'center'}); if (!e.matches('h2')) { e.classList.remove('trobat'); void e.offsetWidth; e.classList.add('trobat'); setTimeout(() => e.classList.remove('trobat'), 2700); }
      if (window.Highlight && CSS.highlights) {
        const rs = [], w = document.createTreeWalker(cap && r.b ? r.b.el : e, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) { if (n.parentElement.closest('.katex')) continue; PAR(n.data).forEach(x => { if (T.some(t => COINC(x.w, t))) { const g = new Range(); g.setStart(n, x.i); g.setEnd(n, x.i + x.l); rs.push(g); } }); }
        CSS.highlights.set('cerca', new Highlight(...rs)); clearTimeout(ves.t); ves.t = setTimeout(() => CSS.highlights.delete('cerca'), 9000);
      }
    }, 90);
  }
  inp.addEventListener('input', mira);
  inp.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (R.length) { sel = (sel + (e.key === 'ArrowDown' ? 1 : R.length - 1)) % R.length; pinta(); } } else if (e.key === 'Enter') { e.preventDefault(); if (R[sel]) ves(R[sel]); } });
  res.addEventListener('click', e => { const b = e.target.closest('[data-q]'), a = e.target.closest('a.r'); if (b) { inp.value = b.dataset.q; mira(); inp.focus(); } else if (a) { e.preventDefault(); ves(R[+a.dataset.i]); } });
  cer.querySelector('.x').addEventListener('click', () => cer.close()); cer.addEventListener('click', e => { if (e.target === cer) cer.close(); });
  addEventListener('keydown', e => { if (e.key === '/' && !cer.open && !e.target.closest?.('input,textarea,select,[contenteditable]')) { e.preventDefault(); obreC(); } });
})();
