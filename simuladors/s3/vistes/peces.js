/* Peces del laboratori de vistes (S3). Eixos: x a la dreta, y cap enrere (y=0 és el davant, on mira l’alçat), z amunt.
   Totes les figures de les fitxes de 3r tenen l’alçat a la cara de baix a la dreta i el perfil esquerre a la dreta de l’alçat (fletxa R).
   Formes noves respecte de S2: {cyl:{axis,c,r,from,to,a0,a1}} (cilindre o sector) i {holebox:{axis,rect,from,to,c,r}} (bloc amb forat cilíndric). */
(function(){
const F=(id,nom,nivell,pag,fila,columna,shape,extra={})=>Object.assign({id,nom,col:'v1',nivell,fletxa:'R',N:6,font:{pag,fila,columna},img:'vistes/figures/'+id+'.png',shape},extra);
const E2=(id,nom,nivell,columna,shape)=>Object.assign(F(id,nom,nivell,2,4,columna,shape),{col:'v2',font:{pag:2,fila:4,columna,exercici:2}});
const R=(id,nom,nivell,ex,fila,columna,N,shape)=>({id,nom,col:'rep',nivell,fletxa:'R',N,font:{pag:2,fila,columna,exercici:ex},img:'vistes/figures/'+id+'.png',shape});
window.PECES_VISTES=[
F('v1-1','Figura 1',2,1,1,1,[[2,2,2,2,2,2],[2,2,2,2,6,6],[2,2,2,2,6,6],[4,4,6,6,6,6],[4,4,6,6,6,6]]),
F('v1-2','Figura 2',2,1,1,2,[[0,0,2,2,4,4],[0,0,2,2,4,4],[2,2,2,2,6,6],[2,2,2,2,6,6],[2,2,2,2,6,6],[4,4,4,4,6,6]]),
F('v1-3','Figura 3',1,1,1,3,[[0,0,0,0,2,2],[0,0,0,0,2,2],[0,0,0,0,4,4],[0,0,0,0,4,4],[2,2,4,4,6,6],[2,2,4,4,6,6]]),
F('v1-4','Figura 4',2,1,2,1,[[0,0,0,0,2,4],[0,0,0,0,2,4],[0,0,0,0,2,4],[2,2,2,2,2,4],[2,2,4,4,6,6]]),
F('v1-5','Figura 5',2,1,2,2,[[0,0,0,0,1,1],[0,0,0,0,1,1],[0,0,1,1,4,4],[0,0,1,1,4,4],[0,0,3,4,5,5],[0,0,4,4,6,6]]),
F('v1-6','Figura 6',4,1,2,3,{parts:[{box:[0,0,0,6,6,2]},{box:[4,2,2,6,6,6]},{prism:'y',poly:[[1,2],[4,2],[4,5]],from:4,to:6}]}),
F('v1-7','Figura 7',4,1,3,1,{parts:[{prism:'x',poly:[[0,0],[6,0],[6,5],[3,5],[0,2]],from:4,to:6},{box:[0,3,0,4,6,1]},{prism:'y',poly:[[2,1],[4,1],[4,3]],from:4,to:6}]}),
F('v1-8','Figura 8',4,1,3,2,{parts:[{prism:'y',poly:[[0,0],[4,0],[4,4]],from:4,to:6},{box:[2,2,0,4,4,2]},{box:[4,2,0,6,4,4]},{prism:'x',poly:[[4,0],[6,0],[6,6],[4,4]],from:4,to:6},{prism:'x',poly:[[0,0],[2,0],[2,2]],from:4,to:6}]}),
F('v1-9','Figura 9',3,1,3,3,[[2,2,2,2,2,2],[2,2,2,2,2,2],[2,2,2,0,0,2],[2,2,2,0,0,2],[2,2,2,2,2,2]]),
F('v1-10','Figura 10',3,2,1,1,{parts:[{holebox:{axis:'z',rect:[0,0,4,6],from:0,to:2,c:[2,3],r:1}},{box:[4,0,0,6,6,4]}]}),
F('v1-11','Figura 11',3,2,1,2,{parts:[{holebox:{axis:'z',rect:[0,1,5,6],from:0,to:2,c:[2.5,3.5],r:1.5}},{box:[5,1,0,6,2,2]},{box:[5,2,0,6,6,4]},{box:[4,0,0,6,1,2]}]}),
F('v1-12','Figura 12',4,2,1,3,{parts:[[[2,2,2,2,2,2],[2,0,0,0,2,2],[2,0,0,0,2,2],[2,0,0,0,2,2],[2,2,2,2,2,2],[2,2,2,2,2,2]],{prism:'x',poly:[[4,2],[6,2],[6,4]],from:2,to:4},{box:[4,4,2,6,6,4]}]}),
F('v1-13','Figura 13',4,2,2,1,{parts:[{box:[0,0,0,6,5,2]},{box:[4,1,2,6,5,6]},{hull:[[0,5,2],[4,5,2],[4,1,2],[4,5,6]]}]}),
F('v1-14','Figura 14',4,2,2,2,{parts:[{box:[0,4,0,6,6,2]},{box:[2,2,0,6,4,2]},{box:[4,0,0,6,2,2]},{prism:'x',poly:[[2,0],[4,0],[4,2]],from:0,to:2},{hull:[[2,6,2],[6,6,2],[6,2,2],[6,6,6]]}]}),
F('v1-15','Figura 15',4,2,2,3,{parts:[{box:[0,0,0,6,6,2]},{box:[4,4,2,6,6,6]},{box:[4,2,2,6,4,4]},{hull:[[0,6,2],[4,6,2],[4,2,2],[4,6,6]]},{hull:[[4,2,2],[6,0,2],[6,2,2],[6,2,4]]}]}),
F('v1-16','Figura 16',3,2,3,1,{parts:[{holebox:{axis:'y',rect:[0,0,4,4],from:5,to:6,c:[2,2],r:1}},{box:[4,3,0,6,6,6]},{box:[4,0,0,6,3,3]}]}),
F('v1-17','Figura 17',3,2,3,2,{parts:[{box:[0,2,0,2,6,1]},{box:[2,4,0,4,6,1]},{box:[4,3,0,6,6,3]},{box:[2,3,3,6,6,5]},{box:[4,0,0,6,3,2]}]}),
F('v1-18','Figura 18',3,2,3,3,{parts:[{holebox:{axis:'z',rect:[2,0,6,4],from:0,to:2,c:[4,2],r:1}},{box:[0,2,0,2,6,2]},{box:[2,4,0,6,6,2]},{box:[0,4,2,2,6,3]},{box:[2,4,2,4,6,5]}]}),
E2('v2-1','Figura 1',4,1,{parts:[{box:[0,4,0,4,6,2]},{prism:'x',poly:[[2,0],[4,0],[4,2]],from:0,to:4},{box:[1,5,2,2,6,5]},{box:[3,5,2,4,6,5]},{box:[2,5,2,3,6,3]},{box:[2,5,4,3,6,5]},{box:[4,2,0,6,6,5]},{box:[4,0,0,6,2,2]},{cyl:{axis:'y',c:[5,5],r:1,from:2,to:6,a0:0,a1:180}}]}),
E2('v2-2','Figura 2',4,2,{parts:[{prism:'x',poly:[[0,0],[1,0],[1,1],[3,1],[3,0],[6,0],[6,3],[3,6],[3,5],[0,2]],from:2,to:4},{prism:'y',poly:[[0,0],[2,0],[2,3],[0,1]],from:4,to:6}]}),
E2('v2-3','Figura 3',4,3,{parts:[{holebox:{axis:'x',rect:[0,0,6,4],from:4,to:6,c:[2,3],r:1}},{prism:'x',poly:[[0,4],[6,4],[4,6],[2,6]],from:4,to:6},{box:[0,2,0,1,4,1]},{box:[0,4,0,1,6,2]},{box:[1,4,0,4,6,3]}]}),
R('r9-1','Exercici 9 - Figura 1',4,9,1,1,4,{parts:[{box:[0,3,0,4,4,4]},{prism:'z',poly:[[0,3],[3,0],[3,3]],from:0,to:1},{prism:'x',poly:[[0,0],[3,0],[3,4],[0,1]],from:3,to:4}]}),
R('r9-2','Exercici 9 - Figura 2',4,9,1,2,4,{parts:[{box:[0,3,0,2,4,1]},{box:[2,3,0,3,4,4]},{box:[0,3,3,2,4,4]},{prism:'x',poly:[[2,0],[4,0],[4,4],[3,4],[0,1],[2,1]],from:3,to:4}]}),
R('r9-3','Exercici 9 - Figura 3',4,9,1,3,4,{parts:[{prism:'z',poly:[[0,2],[2,0],[4,0],[4,2]],from:0,to:2},{box:[2,2,0,4,4,4]},{prism:'x',poly:[[2,0],[4,0],[4,4],[2,2]],from:0,to:2}]}),
R('r9-4','Exercici 9 - Figura 4',4,9,2,1,4,{parts:[{prism:'z',poly:[[0,4],[4,4],[4,0],[3,0],[1,1],[0,3]],from:0,to:1},{box:[1,3,1,4,4,2]},{prism:'y',poly:[[1,2],[2,2],[3,3],[2,3]],from:3,to:4},{prism:'y',poly:[[3,2],[4,2],[4,3],[3,3]],from:3,to:4},{prism:'y',poly:[[2,3],[4,3],[4,4],[3,4]],from:3,to:4}]}),
R('r9-5','Exercici 9 - Figura 5',4,9,2,2,4,{parts:[{box:[0,0,0,3,4,1]},{box:[3,0,0,4,4,4]},{prism:'z',poly:[[0,4],[2,2],[3,2],[3,4]],from:3,to:4}]}),
R('r9-6','Exercici 9 - Figura 6',4,9,2,3,4,{parts:[{prism:'y',poly:[[0,0],[4,0],[4,4],[3,4],[1,2],[1,1],[0,1]],from:3,to:4},{hull:[[2,0,0],[4,0,0],[4,3,0],[2,3,0],[2,3,3],[4,3,3],[4,0,3],[2,0,1]]}]}),
R('r10-1','Exercici 10 - Figura 1',3,10,1,1,8,{parts:[{box:[0,0,0,8,5,3]},{box:[0,3,3,8,5,7]},{prism:'z',poly:[[3,3],[6,0],[8,0],[8,3]],from:3,to:7}]}),
R('r10-2','Exercici 10 - Figura 2',2,10,1,2,6,{prism:'x',poly:[[0,0],[6,0],[6,2],[4,2],[4,4],[5,4],[5,6],[1,6],[1,4],[2,4],[2,2],[0,2]],from:0,to:3}),
R('r10-3','Exercici 10 - Figura 3',2,10,1,3,6,[[2,2,2,6,6],[2,2,2,6,6],[2,2,2,4,4],[2,2,2,4,4],[2,2,2,5,5],[2,2,2,5,5]]),
R('r10-4','Exercici 10 - Figura 4',3,10,1,4,6,[[1,1,1,4,4,4],[0,0,0,0,4,4],[0,0,0,0,4,4],[1,1,1,4,4,4]]),
];
})();
