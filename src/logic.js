// ================= DATA =================
const RAR=[{n:'Schrott',c:'#a3a3a3'},{n:'Gewöhnlich',c:'#f2f2f2'},{n:'Ungewöhnlich',c:'#3ddc4a'},{n:'Selten',c:'#3d8bff'},{n:'Episch',c:'#b65cff'}];
const SLOTN={waffe:'Waffe',kopf:'Kopf',brust:'Brust',beine:'Beine'};
const ICON={
 waffe:'<path d="M19.5 2.5 21.5 4.5 10 16l-2-2zM6.2 14.8l3 3-1.6 1.6-1-1-2.4 2.4-1.4-1.4 2.4-2.4-1-1z"/>',
 kopf:'<path d="M4 14a8 8 0 0 1 16 0v5h-5.2v-5H9.2v5H4z"/>',
 brust:'<path d="M7 3l5 2 5-2 4.2 4.2L18 10.4V21H6V10.4L2.8 7.2z"/>',
 beine:'<path d="M6 3h12v6l-2 12h-3.2L12 12l-.8 9H8L6 9z"/>',
 junk:'<path d="M8 4h8l-1.4 3.2A6.5 6.5 0 1 1 9.4 7.2z"/>',
 quest:'<path d="M4 20c8.5-1 14-7.5 15.5-17-4 6.5-9.5 10.5-15.5 13z"/>',
 coin:'<circle cx="12" cy="12" r="7.5"/>',
 pot:'<path d="M9 2h6v2h-1v4.2l5 8.6A3 3 0 0 1 16.4 21H7.6A3 3 0 0 1 5 16.8l5-8.6V4H9z"/>',
 flame:'<path d="M12 2c1 4 6.2 6 6.2 12a6.2 6.2 0 0 1-12.4 0c0-3 2-5 3.2-6.2 0 2 1 3.2 2.2 3.2 0-4-1-6.4.8-9z"/>',
 dash:'<path d="M3 5.5l8 6.5-8 6.5zm9 0 8 6.5-8 6.5z"/>',
 whirl:'<path d="M12 2.5A9.5 9.5 0 1 0 21.5 12h-3A6.5 6.5 0 1 1 12 5.5zm0 6a3.5 3.5 0 1 0 3.5 3.5h-2.2A1.3 1.3 0 1 1 12 10.7z"/>',
 frost:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
 heal:'<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>',
 shield:'<path d="M12 2l8 3v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V5z"/>',
 skull:'<path d="M12 2a8 8 0 0 0-8 8c0 3 1.5 5 3 6v4h10v-4c1.5-1 3-3 3-6a8 8 0 0 0-8-8zm-3 7a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
 drop:'<path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13z"/>',
 thunder:'<path d="M13 2 4 14h6l-2 8 9-12h-6z"/>',
 star:'<path d="M12 2l2.6 6.4L21 9l-5 4.4 1.6 6.6L12 16.6 6.4 20 8 13.4 3 9l6.4-.6z"/>',
 eye:'<path d="M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 3.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z"/>',
 fist:'<path d="M6 8h11a3 3 0 0 1 3 3v4a6 6 0 0 1-6 6h-3a5 5 0 0 1-5-5zm0-4h3v3H6zm4 0h3v3h-3zm4 0h3v3h-3z"/>',
 blink:'<path d="M4 12h10M10 6l6 6-6 6M19 4v16" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
 food:'<path d="M3 11h18a9 9 0 0 1-18 0z"/>',
 root:'<path d="M12 2v8M12 10c-3 2-6 3-8 7M12 10c3 2 6 3 8 7M12 10v12" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
};
const svg=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
const BASE={waffe:['Kurzschwert','Breitschwert','Langschwert','Runenklinge','Bastardschwert'],kopf:['Lederkappe','Kettenhaube','Eisenhelm','Hörnerhelm'],brust:['Lederwams','Kettenhemd','Schuppenpanzer','Brustplatte'],beine:['Lederhose','Kettenbeinlinge','Beinschienen','Schuppengamaschen']};
const STAFF=['Eichenstab','Eschenstab','Runenstab','Sternenstab','Kristallstab'],DAG=['Dolch','Langdolch','Kris','Schattendolch','Stilett'];
const SUF=[['der Stärke',{str:1}],['der Ausdauer',{sta:1}],['des Geistes',{int:1}],['des Kriegers',{str:.6,sta:.6}],['des Runenwirkers',{int:.6,sta:.6}],['des Wolfes',{str:.6,int:.6}],['des Wächters',{sta:.7,str:.4,int:.3}]];
const PRE=['Talwacht-','Dornfeld-','Grauwind-','Sternstahl-','Eichenherz-'];
const CHESTCOL=['#6b5b4a','#8a7a62','#3f7a46','#2f5d8a','#6a3a8a'];
let iid=1;
function genItem(lvl,rar,slot,name){
  slot=slot||pick(['waffe','kopf','brust','beine','brust','beine']);lvl=Math.max(1,lvl);
  const list=slot==='waffe'?(P.cls==='arkanist'?STAFF:P.cls==='schatten'?DAG:BASE.waffe):BASE[slot];
  const base=list[Math.min(list.length-1,Math.floor((lvl-1)/2)+ri(0,1))];
  const it={id:iid++,slot,rar,lvl,str:0,sta:0,int:0,arm:0};
  const budget=(lvl*1.25+2)*[0,0,1,1.65,2.4][rar];
  let suf=null;if(rar>=2){suf=P.cls==='arkanist'&&Math.random()<.6?pick([SUF[2],SUF[4]]):(P.cls==='krieger'||P.cls==='schatten')&&Math.random()<.6?pick([SUF[0],SUF[3]]):pick(SUF);for(const k in suf[1])it[k]=Math.max(1,Math.round(budget*suf[1][k]))}
  it.name=name||((rar>=3?pick(PRE):'')+base+(suf?' '+suf[0]:''));
  const rm=[.6,1,1.15,1.32,1.55][rar];
  if(slot==='waffe'){const avg=(3+lvl*2.3)*rm;it.dmin=Math.round(avg*.75);it.dmax=Math.round(avg*1.25)}
  else it.arm=Math.round((lvl*3+5)*rm*{kopf:.7,brust:1.2,beine:1}[slot]);
  it.val=Math.round((lvl*9+10)*(1+rar*1.3));
  return it;
}
function junkItem(e){return{id:iid++,junk:true,rar:0,name:pick(KINDS[e.kind].junk),val:e.lvl*5+ri(1,8),lvl:e.lvl}}
const score=it=>!it?0:(it.str||0)+(it.sta||0)+(it.int||0)+(it.arm||0)*.25+((it.dmin||0)+(it.dmax||0))*.75;
function money(c,txt){c=Math.round(c);const g=Math.floor(c/10000),s=Math.floor(c/100)%100,k=c%100;if(txt){const a=[];if(g)a.push(g+' Gold');if(s)a.push(s+' Silber');if(k||!a.length)a.push(k+' Kupfer');return a.join(' ')}let h='';if(g)h+=g+'<i class="cg"></i> ';if(g||s)h+=s+'<i class="cs"></i> ';return h+k+'<i class="ck"></i>'}

const KINDS={
  hase:{name:'Rotfuchs',spd:7,hostile:false,critter:1,junk:['Fuchsfell'],beast:1,r:.6,h:.9,hpM:.06,build:()=>charModel('Fox',{h:1,set:'animal'})},
  hirsch:{name:'Rotwild',spd:9,hostile:false,critter:1,junk:['Hirschfell'],beast:1,r:1,h:2.2,hpM:.15,build:()=>Math.random()<.5?charModel('Deer',{h:2.1,set:'animal',anims:{atk:'AnimalArmature|Attack_Headbutt'}}):charModel('Stag',{h:2.5,set:'animal',anims:{atk:'AnimalArmature|Attack_Headbutt'}})},
  wolf:{name:'Dornwolf',spd:7.2,hostile:true,junk:['Zerzauster Pelz','Abgebrochener Reißzahn'],beast:1,r:1.1,h:1.6,build:()=>charModel('Wolf',{h:1.6,set:'animal'})},
  guard:{name:'Rudelwächter',spd:7.4,hostile:true,junk:['Dicker Wolfspelz','Scharfe Klaue'],beast:1,r:1.3,h:1.9,hpM:1.2,build:()=>charModel('Wolf',{h:1.95,set:'animal',tint:'#6a6066'})},
  boar:{name:'Zottelbulle',spd:6.4,hostile:false,junk:['Zottiges Fell','Zähes Bullenfleisch'],beast:1,r:1.3,h:2.2,hpM:1.1,build:()=>charModel('Bull',{h:2.1,set:'animal',anims:{atk:'AnimalArmature|Attack_Headbutt'}})},
  moor:{name:'Moorkröte',spd:6.2,hostile:true,flee:1,junk:['Moorschleim','Schleimige Krötenhaut','Krumme Knochenkette'],r:1.1,h:1.5,coins:1,build:()=>charModel('Frog',{h:1.4,set:'frog'})},
  seer:{name:'Sumpfnatter',spd:6,hostile:true,flee:1,junk:['Moorschleim','Giftzahn'],r:1,h:1.7,coins:1,hpM:.85,ranged:15,abils:[{n:'Giftspucke',type:'bolt',cast:1.9,cd:3.2,range:24,m:1.35,col:'#9aff6a'}],build:()=>charModel('Snake_angry',{h:1.7,set:'snake'})},
  boss:{name:'Gnarzahn der Alte',spd:7.6,hostile:true,junk:['Uralter Reißzahn'],beast:1,elite:1,r:2.4,h:3.2,boss:1,leash:36,abils:[{n:'Erschütterndes Heulen',type:'aoe',cast:2.4,cd:13,range:14,m:2.3,aoe:8.5,col:'#ff4a2a',warn:'Gnarzahn holt tief Luft!'}],summon:{kind:'wolf',n:2,lvl:5,yell:'Rudel! Zu mir!'},build:()=>charModel('Wolf',{h:3.1,set:'animal',tint:'#5a4a50'})},
  wurz:{name:'Grabdiener',spd:6,hostile:true,dun:1,junk:['Morsche Rippe','Moderwurzel'],r:1.1,h:2.4,hpM:1.25,coins:1,build:()=>charModel('Skeleton_Minion',{scale:1.05,anims:{death:'Death_C_Skeletons',atk:'1H_Melee_Attack_Chop'}})},
  grab:{name:'Grabwächter',spd:6.4,hostile:true,dun:1,junk:['Verblichener Knochen','Rostiges Kettenglied'],r:1.1,h:2.8,hpM:1.15,coins:1,build:()=>charModel('Skeleton_Warrior',{scale:1.1,anims:{death:'Death_C_Skeletons'}})},
  ratte:{name:'Gruftratte',spd:7,hostile:true,dun:1,junk:['Rattenschwanz'],beast:1,r:.7,h:1,hpM:.5,build:()=>charModel('Rat',{h:.85,set:'rat'})},
  spinne:{name:'Gruftspinne',spd:6.6,hostile:true,dun:1,junk:['Klebrige Spinnenseide'],beast:1,r:1.2,h:1.4,hpM:.9,build:()=>charModel('Spider',{h:1.2,set:'spider'})},
  dboss:{name:'Morgrath der Knochenfürst',spd:6.5,hostile:true,dun:1,elite:1,boss:1,leash:30,junk:['Uraltes Knochenherz'],r:2,h:4.8,coins:1,abils:[{n:'Knochensturm',type:'aoe',cast:2.6,cd:12,range:14,m:2.2,aoe:9,col:'#7aff3a',warn:'Morgrath lässt den Boden beben!'},{n:'Totengriff',type:'root',cast:1.5,cd:17,range:30,m:.6,col:'#c8a050'}],summon:{kind:'wurz',n:2,lvl:7,yell:'Knochen der Tiefe, erhebt euch!'},build:()=>charModel('Skeleton_Mage',{scale:1.8,anims:{death:'Death_C_Skeletons',atk:'Spellcast_Shoot'}})}
};

// ================= CLASSES =================
const CL={
  krieger:{n:'Krieger',role:'Nahkampf · robust',res:'wut',resN:'Wut',g:[2.8,2.6,.4],sw:2.5,am:1.25,col:'#c0392b',look:{model:'Knight',anims:{atk:'1H_Melee_Attack_Slice_Diagonal'}},
    desc:'Stürmt mitten ins Getümmel. Wut entsteht durch Austeilen und Einstecken und treibt seine mächtigen Schläge an.'},
  schatten:{n:'Schattenklinge',role:'Nahkampf · schneller Schaden',res:'energie',resN:'Energie',g:[2.6,2,.6],sw:1.7,am:.72,col:'#e0c020',look:{model:'Rogue_Hooded',anims:{atk:'Dualwield_Melee_Attack_Slice'}},
    desc:'Flink und tödlich. Sammelt mit Angriffen Kombopunkte und entlädt sie in verheerenden Finishern.'},
  arkanist:{n:'Arkanist',role:'Fernkampf · Zauberei',res:'mana',resN:'Mana',g:[.5,1.8,3.2],sw:2.6,am:.55,col:'#6a5aff',look:{model:'Mage',anims:{atk:'Spellcast_Shoot'}},
    desc:'Schleudert Arkan- und Feuermagie aus der Distanz und kontrolliert Gegner mit Frost. Wenig Rüstung, viel Wirkung.'},
  runenklinge:{n:'Runenklinge',role:'Nahkampf · Selbstheilung',res:'mana',resN:'Mana',g:[2,2.1,1.8],sw:2.2,am:1,col:'#3a8ad0',look:{model:'Barbarian',anims:{atk:'1H_Melee_Attack_Chop'}},
    desc:'Verbindet Klinge und Runenmagie. Kämpft im Nahkampf, wirft Flammen und heilt sich selbst.'}
};
const POT={k:'trank',n:'Heiltrank',lvl:1,cost:0,cd:25,nogcd:1,a:'#ff7a8a',b:'#7a1020',ic:ICON.pot,d:'Stellt sofort 40 % deiner Gesundheit wieder her.'};
const ABS={
  krieger:[
    {k:'kerbe',n:'Kerbschlag',lvl:1,cost:15,range:3.6,tgt:1,a:'#e0703a',b:'#5a1a0a',ic:ICON.waffe,d:'Ein brutaler Waffenschlag.'},
    {k:'sturm',n:'Sturmangriff',lvl:1,cost:0,range:25,min:6,cd:15,tgt:1,gen:20,a:'#7ad0ff',b:'#1a3a8a',ic:ICON.dash,d:'Stürmt zum Ziel, betäubt es kurz und erzeugt 20 Wut.'},
    {k:'donner',n:'Donnerschlag',lvl:2,cost:20,cd:6,a:'#ffe27a',b:'#6a4a0a',ic:ICON.thunder,d:'Schaden an allen Gegnern in der Nähe und verlangsamt sie.'},
    {k:'gnade',n:'Gnadenstoß',lvl:3,cost:20,range:3.6,tgt:1,exe:1,a:'#ff5a4a',b:'#3a0a0a',ic:ICON.skull,d:'Gewaltiger Schlag gegen ein Ziel unter 25 % Gesundheit.'},
    {k:'wirbel',n:'Wirbelklinge',lvl:4,cost:25,cd:10,a:'#e0e0e0',b:'#4a4a5a',ic:ICON.whirl,d:'Trifft alle Gegner um dich herum.'},
    {k:'bastion',n:'Letzte Bastion',lvl:6,cost:0,cd:60,nogcd:1,a:'#c8d0e0',b:'#2a3a5a',ic:ICON.shield,d:'Heilt 30 % Gesundheit und verringert erlittenen Schaden 8 Sek. lang um 40 %.'},POT],
  schatten:[
    {k:'stich',n:'Finsterstich',lvl:1,cost:40,range:3.6,tgt:1,cp:1,a:'#c0c0c8',b:'#2a2a3a',ic:ICON.waffe,d:'Schneller Stich. Erzeugt 1 Kombopunkt.'},
    {k:'kehle',n:'Kehlschnitt',lvl:1,cost:35,range:3.6,tgt:1,fin:1,a:'#ff5a5a',b:'#4a0a0a',ic:ICON.skull,d:'Finisher: Schaden pro Kombopunkt.'},
    {k:'gift',n:'Giftklinge',lvl:2,cost:35,range:3.6,tgt:1,cp:1,a:'#9aff6a',b:'#1a4a0a',ic:ICON.drop,d:'Vergiftet das Ziel 12 Sek. lang. Erzeugt 1 Kombopunkt.'},
    {k:'schritt',n:'Schattenschritt',lvl:3,cost:0,range:25,min:3,cd:18,tgt:1,a:'#a87aff',b:'#1a0a3a',ic:ICON.eye,d:'Springt hinter das Ziel. Dein nächster Angriff verursacht 50 % mehr Schaden.'},
    {k:'knauf',n:'Knaufschlag',lvl:4,cost:25,range:3.6,cd:15,tgt:1,fin:1,a:'#e0b070',b:'#4a2a0a',ic:ICON.fist,d:'Finisher: betäubt das Ziel, länger pro Kombopunkt.'},
    {k:'tanz',n:'Klingentanz',lvl:6,cost:0,cd:45,nogcd:1,a:'#fff2a0',b:'#5a4a0a',ic:ICON.whirl,d:'Erhöht deine Ausweichchance 10 Sek. lang um 50 %.'},POT],
  arkanist:[
    {k:'arkan',n:'Arkanschuss',lvl:1,cost:12,range:30,cast:1.8,tgt:1,a:'#c8a8ff',b:'#3a1a8a',ic:ICON.star,d:'Ein Geschoss aus reiner Arkanenergie.'},
    {k:'glut',n:'Glutmal',lvl:1,cost:10,range:30,tgt:1,a:'#ffb24a',b:'#a8240a',ic:ICON.flame,d:'Setzt das Ziel in Brand: Schaden über 12 Sek.'},
    {k:'nova',n:'Frostring',lvl:2,cost:18,cd:20,a:'#bff0ff',b:'#2a6aa8',ic:ICON.frost,d:'Friert alle Gegner in der Nähe 5 Sek. lang ein.'},
    {k:'splitter',n:'Sternensplitter',lvl:3,cost:16,range:30,cd:6,tgt:1,a:'#fff2a0',b:'#6a4aa8',ic:ICON.star,d:'Sofortiger Zauber mit hohem Schaden.'},
    {k:'phase',n:'Phasensprung',lvl:4,cost:15,cd:15,nogcd:1,a:'#a8e0ff',b:'#1a3a6a',ic:ICON.blink,d:'Teleportiert dich 14 Meter nach vorn. Befreit aus Wurzeln.'},
    {k:'schild',n:'Manaschild',lvl:6,cost:25,cd:25,a:'#7ab0ff',b:'#1a2a6a',ic:ICON.shield,d:'Ein Schild, der Schaden absorbiert.'},POT],
  runenklinge:[
    {k:'hieb',n:'Runenhieb',lvl:1,cost:6,range:3.6,tgt:1,a:'#d9893a',b:'#6a2a0a',ic:ICON.waffe,d:'Ein wuchtiger Schlag mit Runenkraft.'},
    {k:'pfeil',n:'Flammenpfeil',lvl:1,cost:14,range:28,cast:1.6,tgt:1,a:'#ffb24a',b:'#a8240a',ic:ICON.flame,d:'Ein Feuergeschoss auf Distanz.'},
    {k:'sprung',n:'Sturmsprung',lvl:2,cost:0,range:25,min:5,cd:12,tgt:1,a:'#7ad0ff',b:'#1a3a8a',ic:ICON.dash,d:'Springt zum Ziel und betäubt es kurz.'},
    {k:'wirbel',n:'Wirbelklinge',lvl:3,cost:18,cd:8,a:'#e0e0e0',b:'#4a4a5a',ic:ICON.whirl,d:'Trifft alle Gegner um dich herum.'},
    {k:'frost',n:'Frostsiegel',lvl:5,cost:20,cd:22,a:'#bff0ff',b:'#2a6aa8',ic:ICON.frost,d:'Friert Gegner in der Nähe ein.'},
    {k:'licht',n:'Lichtquell',lvl:1,cost:22,cast:2,a:'#fff2a0',b:'#3a8a3a',ic:ICON.heal,d:'Heilt dich.'},POT]
};
const TAL={
  krieger:[['dmg','Waffenmeisterschaft','+4 % Schaden pro Rang'],['crit','Brutale Hiebe','+2 % kritische Trefferchance pro Rang'],['hp','Eiserne Haut','+5 % Gesundheit pro Rang'],['spec','Ungezügelter Zorn','+15 % Wut-Erzeugung pro Rang']],
  schatten:[['dmg','Tödliche Klingen','+4 % Schaden pro Rang'],['crit','Schwachstellen','+2 % kritische Trefferchance pro Rang'],['hp','Zähigkeit','+5 % Gesundheit pro Rang'],['spec','Flinke Hände','+8 % Energie-Regeneration pro Rang']],
  arkanist:[['dmg','Arkane Macht','+4 % Schaden pro Rang'],['crit','Brennender Fokus','+2 % kritische Trefferchance pro Rang'],['hp','Runenbarriere','+5 % Gesundheit pro Rang'],['spec','Klarer Geist','-6 % Manakosten pro Rang']],
  runenklinge:[['dmg','Runenschärfe','+4 % Schaden pro Rang'],['crit','Sternenzorn','+2 % kritische Trefferchance pro Rang'],['hp','Wächterblut','+5 % Gesundheit pro Rang'],['spec','Lebensquell','+12 % Heilung pro Rang']]
};
let AB=ABS.runenklinge;

const NPCS=[
  {id:'edda',name:'Hauptfrau Edda Rauhfels',title:'Lagerkommandantin',x:3,z:-4,ry:-.5,greet:'Das Dornfeldtal braucht jede Klinge, die es kriegen kann. Was führt Euch zu mir?',look:{model:'Knight',tint:'#d8c8c0'}},
  {id:'mira',name:'Mira Kesselfeld',title:'Händlerin',x:-6.2,z:3.6,ry:2.5,vendor:1,greet:'Ware gegen Münze, so einfach ist das. Proviant, Tränke, und für die Glücklichen sogar ein Reittier.',look:{model:'Rogue'}},
  {id:'brannoc',name:'Brannoc',title:'Schmied',x:7,z:-1,ry:-1.6,greet:'Ein guter Hammer und ein heißes Feuer, mehr braucht man nicht.',look:{model:'Barbarian',work:1},lines:['Bringt Ihr mir Bullenhörner, schleife ich Euch die schärfste Klinge im Tal.','Hört Ihr das? Die Wölfe heulen wieder.','In den alten Grüften im Südwesten regt sich etwas. Ich spüre es in den Knochen.']},
  {id:'thoren',name:'Wache Thoren',title:'Lagerwache',x:16,z:6.4,ry:1.4,greet:'Haltet die Augen offen, Fremder. Und wenn Ihr nach Westen geht, haltet sie doppelt offen.',look:{model:'Knight',tint:'#b8c4dc'},lines:['Haltet die Augen offen, Fremder.','Im Südosten soll ein Wolf hausen, groß wie ein Ochse.','Das Schlickmoor stinkt heute schlimmer als sonst.']},
  {id:'hueter',name:'Die Grabhüterin',title:'Hüterin der Seelen',x:-28,z:23,ry:.8,spirit:1,greet:'Dein Licht flackert, Wanderer. Ich kann dich hier zurückholen, doch dein Körper wird eine Weile geschwächt sein.',look:{model:'Mage',tint:'#c8e0ff'}}
];
const QUESTS=[
  {id:'wolf',giver:'edda',turn:'edda',lvl:1,t:'Wölfe vor dem Lager',kinds:['wolf'],need:6,obj:'Dornwölfe getötet',xp:170,coins:90,rew:['kopf',2],area:[52,38,26],
   text:'Gut, dass Ihr da seid. Seit dem letzten Vollmond schleichen Dornwölfe bis an unsere Palisaden. Gestern haben sie zwei Schafe gerissen, morgen vielleicht einen unserer Späher. Geht in den Wolfsforst östlich des Lagers und dünnt das Rudel aus. Sechs von ihnen sollten genügen.',
   prog:'Die Wölfe heulen noch immer. Habt Ihr das Rudel ausgedünnt?',done:'Sechs Wölfe weniger. Das Lager wird heute Nacht ruhiger schlafen. Nehmt diesen Helm, Ihr habt ihn Euch verdient.'},
  {id:'kraut',giver:'mira',turn:'mira',lvl:1,t:'Glimmkraut für die Tränke',gather:'kraut',need:6,obj:'Glimmkraut gesammelt',xp:140,coins:70,rew:['pots',3],area:[22,42,22],
   text:'Meine Heiltränke gehen aus, und ohne Glimmkraut kann ich keine neuen brauen. Es wächst südöstlich des Lagers auf den Lichtungen und leuchtet in der Dämmerung blau. Bringt mir sechs Stängel, und ich gebe Euch einige Tränke ab.',
   prog:'Noch kein Glimmkraut? Achtet auf das blaue Leuchten im Gras.',done:'Wunderbar, die sind ganz frisch! Hier, nehmt diese Tränke. Sie haben schon manchem Abenteurer das Leben gerettet.'},
  {id:'hauer',giver:'brannoc',turn:'brannoc',lvl:2,t:'Hörner für die Schmiede',item:'Bullenhörner',kinds:['boar'],need:5,obj:'Bullenhörner',xp:300,coins:160,rew:['beine',2],area:[-38,68,22],
   text:'Nichts schleift eine Klinge so fein wie gemahlenes Bullenhorn. Die Zottelbullen auf den Wiesen im Süden sind friedlich, bis man sie reizt. Bringt mir fünf Hörner. Und gebt acht: Ein Bulle kommt selten allein.',
   prog:'Meine Schleifsteine warten. Wie viele Hörner habt Ihr?',done:'Prächtige Hörner! Daraus mache ich Schleifpulver für ein ganzes Jahr. Hier, diese Beinschienen habe ich für Euch zurückgelegt.'},
  {id:'spaeher',giver:'thoren',turn:'edda',lvl:3,t:'Der vermisste Späher',gather:'tagebuch',need:1,obj:'Tagebuch des Spähers gefunden',xp:260,coins:120,rew:['waffe',2],area:[-46,-26,10],
   text:'Unser Späher Jorik ist vor drei Tagen Richtung Schlickmoor aufgebrochen und nicht zurückgekehrt. Er führte immer ein Tagebuch. Folgt dem Pfad nach Nordwesten bis zum Rand des Moores. Was auch immer Ihr findet, bringt es Hauptfrau Edda.',
   prog:'Ihr habt Joriks Tagebuch gefunden? Zeigt es mir.',done:'Jorik … Er war ein guter Mann. Sein Tagebuch spricht von Kröten und Nattern, die sich sammeln, und von einem riesigen Wolf im Südosten. Danke, dass Ihr ihn gefunden habt. Nehmt seine Klinge, er hätte es so gewollt.'},
  {id:'moor',giver:'edda',turn:'edda',lvl:3,pre:['wolf'],t:'Unruhe im Schlickmoor',kinds:['moor','seer'],need:6,obj:'Moorgezücht besiegt',xp:480,coins:260,rew:['brust',3],area:[-70,-50,40],
   text:'Unsere Späher berichten von Feuerschein im Schlickmoor nordwestlich des Lagers. Die Moorkröten und Sumpfnattern sammeln sich, und ihre Seher murmeln Flüche in den Nebel. Bevor sie zu uns kommen, schlagt Ihr zuerst zu. Besiegt sechs von ihnen. Hütet Euch vor den Sehern, ihre Blitze treffen aus der Ferne.',
   prog:'Das Moor ist noch immer unruhig. Weiter, Abenteurer!',done:'Ihr riecht nach Sumpf, aber Ihr lebt. Nehmt diesen Harnisch, Ihr werdet ihn brauchen.'},
  {id:'gnarz',giver:'edda',turn:'edda',lvl:5,pre:['moor','spaeher'],t:'Der alte Gnarzahn',kinds:['boss'],need:1,obj:'Gnarzahn der Alte besiegt',xp:950,coins:700,rew:['waffe',4,'Gnarzahns Reißklinge'],area:[118,98,16],elite:1,
   text:'Joriks Tagebuch hat es bestätigt: Gnarzahn der Alte, ein Rudelführer so groß wie ein Ochse, haust in seinem Bau weit im Südosten, hinter dem Wolfsforst. Er ist kein gewöhnliches Tier. Geht erst, wenn Ihr Stufe 5 oder höher erreicht habt. Und wenn er tief Luft holt, lauft aus seiner Nähe!',
   prog:'Gnarzahn lebt noch. Ich höre sein Heulen bis hierher.',done:'Ihr habt Gnarzahn bezwungen? Bei allen Sternen! Das ganze Tal steht in Eurer Schuld. Nehmt diese Klinge, geschmiedet aus seinem eigenen Reißzahn.'},
  {id:'gruft',giver:'brannoc',turn:'brannoc',lvl:6,pre:['hauer'],t:'Die Wurzelgruft',kinds:['dboss'],need:1,obj:'Morgrath der Knochenfürst besiegt',xp:1300,coins:1200,rew:['brust',4,'Knochenpanzer des Knochenfürsten'],area:[-86,91,8],elite:1,dungeon:1,
   text:'Im Südwesten, am Ende des Bullenpfads, liegt die Wurzelgruft. Früher haben wir dort unsere Ahnen bestattet. Jetzt kriechen Wurzeln aus dem Eingang, und die Toten stehen nicht mehr still. Etwas Altes namens Morgrath herrscht dort unten. Geht hinein und beendet seine Herrschaft. Es ist ein Verlies für die Mutigen: Rüstet Euch gut und nehmt Tränke mit.',
   prog:'Morgrath herrscht noch in der Gruft. Ich spüre es im Boden.',done:'Die Wurzeln ziehen sich zurück! Ihr habt Morgrath bezwungen. Aus seiner Rinde habe ich Euch etwas geschmiedet, das kein Schwert durchdringt.'}
];
const ZONES=[['Die Wurzelgruft',1000,950,200],['Gnarzahns Bau',118,98,24],['Lager Rauhfels',0,0,19],['Friedhof des Lagers',-28,22,9],['Wolfsforst',60,44,42],['Bullenwiesen',-38,68,30],['Gruftpfad',-80,88,16],['Schlickmoor',-70,-50,44]];

// ================= PLAYER =================
const P={pos:new T.Vector3(0,0,7),rot:Math.PI,vy:0,ground:true,hp:1,mp:1,lvl:1,xp:0,coins:0,pots:3,food:0,drink:0,bag:[],eq:{},qs:{},qdone:[],tal:{},cls:'runenklinge',name:'Abenteurer',target:null,auto:false,swingT:0,gcd:0,cds:[0,0,0,0,0,0,0],cast:null,dead:false,ghost:false,corpse:null,charge:null,combat:false,lastCombat:-99,cp:0,buffs:[],rootT:0,rest:null,hasMount:false,mounted:false,runeCd:0,inDun:false};
let pm=null;
function makePM(){if(pm){scene.remove(pm.g)}const lk=CL[P.cls].look;pm=charModel(lk.model,{scale:1.12,anims:lk.anims,atkTs:1.6});scene.add(pm.g);P.model=pm}
makePM();P.anim={phase:0,walk:0,atk:0,cast:0,spin:0,seed:0};addShadow(P,1.6);
const mountM=charModel('Horse',{h:2.4,set:'animal'});scene.add(mountM.g);mountM.g.visible=false;const SEAT=1.42;
const mountA={phase:0,walk:0,atk:0,cast:0,seed:1};
let ST={};
const tl=k=>P.tal[k]||0;
const hasBuff=k=>P.buffs.find(b=>b.k===k);
function stats(){const c=CL[P.cls],L=P.lvl;const s={str:Math.round(7+L*c.g[0]),sta:Math.round(7+L*c.g[1]),int:Math.round(7+L*c.g[2]),arm:L*4};
  for(const k in P.eq){const it=P.eq[k];if(!it)continue;s.str+=it.str||0;s.sta+=it.sta||0;s.int+=it.int||0;s.arm+=it.arm||0}
  if(hasBuff('satt'))s.sta+=4+Math.floor(L/2);
  s.mhp=Math.round((50+s.sta*5+L*12)*(1+tl('hp')*.05));s.mmp=c.res==='mana'?Math.round(40+s.int*5+L*6):100;ST=s;P.hp=Math.min(P.hp,s.mhp);P.mp=Math.min(P.mp,s.mmp);return s}
function applyLook(){}
const need=l=>80+l*l*40;const MAXL=10;
function setGhostLook(on){for(const m of pm.emats){m.transparent=on;m.opacity=on?.45:1;m.needsUpdate=true}$('c').classList.toggle('ghost',on)}

// ================= WORLD EXTRAS: graveyard, dungeon, nodes =================
const GY={x:-26,z:20};
{const stones=[];for(let i=0;i<9;i++)stones.push({x:GY.x+(i%3)*2.6-2.6+rnd(-.3,.3),z:GY.z+Math.floor(i/3)*2.6-2.6,a:rnd(-.2,.2)});
 inst(new T.BoxGeometry(.9,1.2,.25),lam('#8d8a86'),stones,t=>({x:t.x,y:H(t.x,t.z)+.5,z:t.z,sx:1,sy:1,sz:1,ry:t.a,rz:t.a*.3}));
 propsAt('Fence',1.1,Array.from({length:14},(_,i)=>{const a=i/14*6.283;return[GY.x+Math.cos(a)*6.2,null,GY.z+Math.sin(a)*6.2,-a-Math.PI/2]}));
 propsAt('Column_Broken',1.8,[[GY.x-4.6,null,GY.z-4.2,.4],[GY.x+4.4,null,GY.z+3.8,2.2]]);propsAt('Skull',.45,[[GY.x+1.2,null,GY.z-3.9,1]]);}
// outdoor dungeon entrance
const ENT={x:-86,z:91};
const portalM=new T.MeshBasicMaterial({color:'#7a5aff',transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
function makePortal(x,y,z,ry){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;const disc=new T.Mesh(new T.CircleGeometry(2.1,32),portalM);disc.position.y=2.4;g.add(disc);const ring=new T.Mesh(new T.TorusGeometry(2.2,.18,8,32),lam('#4a3a6a',{emissive:'#5a3aff',emissiveIntensity:.8}));ring.position.y=2.4;g.add(ring);scene.add(g);return g}
const entG=new T.Group();entG.position.set(ENT.x,H(ENT.x,ENT.z),ENT.z);entG.rotation.y=Math.atan2(-38-ENT.x,66-ENT.z);scene.add(entG);
for(let i=0;i<9;i++){const a=i/8*Math.PI;const r=prop(i%2?'Rock_Moss_1':'Rock_Moss_2',3.4+(i%3)*.6,Math.cos(a)*3.8,Math.sin(a)*4.4-1.6,-.5,a,entG)}
for(let i=0;i<6;i++){const r=new T.Mesh(new T.CylinderGeometry(.12,.2,3.5,5),lam('#4a3a22'));r.position.set(rnd(-3,3),rnd(1,4),.2);r.rotation.z=rnd(-1,1);entG.add(r)}
const entPortal=makePortal(ENT.x,H(ENT.x,ENT.z),ENT.z,entG.rotation.y);
addCol(ENT.x-Math.cos(entG.rotation.y)*3.6,ENT.z+Math.sin(entG.rotation.y)*3.6,1.6);addCol(ENT.x+Math.cos(entG.rotation.y)*3.6,ENT.z-Math.sin(entG.rotation.y)*3.6,1.6);
// dungeon interior
const DR=[[988,1012,985,1016],[996,1004,955,986],[980,1020,928,956],[996,1004,904,929],[978,1022,868,905]];
const inRect=(x,z,m)=>DR.some(r=>x>r[0]+m&&x<r[1]-m&&z>r[2]+m&&z<r[3]-m);
function dunClamp(p,ox,oz,m){if(inRect(p.x,p.z,m))return;if(inRect(p.x,oz,m)){p.z=oz;return}if(inRect(ox,p.z,m)){p.x=ox;return}p.x=ox;p.z=oz}
{const fl=lam('#3a342c'),cl=lam('#1e1a16');
 for(const[x0,x1,z0,z1]of DR){const f=new T.Mesh(new T.BoxGeometry(x1-x0+.2,1,z1-z0+.2),fl);f.position.set((x0+x1)/2,-.5,(z0+z1)/2);scene.add(f);const c=new T.Mesh(new T.BoxGeometry(x1-x0+2,1,z1-z0+2),cl);c.position.set((x0+x1)/2,8.8,(z0+z1)/2);scene.add(c)}
 const tiles=[];for(const[x0,x1,z0,z1]of DR)for(let x=x0+2;x<x1;x+=4)for(let z=z0+2;z<z1;z+=4)tiles.push([x,0,Math.min(z,z1-2),Math.floor(x*z)%4*Math.PI/2]);
 propsAt('floor_tile_large',.15,tiles,{shadow:false});
 const walls=[],broken=[];let wi=0;for(const[x0,x1,z0,z1]of DR){const edge=(ax,az,bx2,bz2,nx,nz,ry)=>{const L=Math.hypot(bx2-ax,bz2-az),n=Math.ceil(L/4);for(let i=0;i<n;i++){const t=(i+.5)*4/L;const x=lerp(ax,bx2,Math.min(t,1-2/L)),z=lerp(az,bz2,Math.min(t,1-2/L));if(inRect(x+nx*1.2,z+nz*1.2,0))continue;for(const y of[0,4])((++wi)%7==0&&y==0?broken:walls).push([x+nx*.5,y,z+nz*.5,ry])}};
  edge(x0,z0,x1,z0,0,-1,0);edge(x0,z1,x1,z1,0,1,Math.PI);edge(x0,z0,x0,z1,-1,0,Math.PI/2);edge(x1,z0,x1,z1,1,0,-Math.PI/2)}
 propsAt('wall',4,walls);propsAt('wall_broken',4,broken);
 const pil=[];for(const r of[DR[0],DR[2],DR[4]]){for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]])pil.push([(r[0]+r[1])/2+sx*(r[1]-r[0])/2*.62,0,(r[2]+r[3])/2+sz*(r[3]-r[2])/2*.62,0])}
 propsAt('pillar',8.3,pil);pil.forEach(p=>addCol(p[0],p[2],1.2));
 const roots=[];for(let i=0;i<90;i++){const r=DR[i%DR.length];roots.push({x:rnd(r[0],r[1]),z:rnd(r[2],r[3]),l:rnd(1,4),a:rnd(-.4,.4)})}
 inst(new T.CylinderGeometry(.06,.18,1,5).translate(0,-.5,0),lam('#4a3820'),roots,t=>({x:t.x,y:8.3,z:t.z,sx:1,sy:t.l,sz:1,rx:t.a,rz:t.a*.7}));
 const deco=[];for(let i=0;i<28;i++){const r=DR[i%DR.length];deco.push([rnd(r[0]+1.5,r[1]-1.5),0,rnd(r[2]+1.5,r[3]-1.5),rnd(0,6)])}
 propsAt('Bones',1.1,deco.filter((_,i)=>i%3==0));propsAt('Bones2',.8,deco.filter((_,i)=>i%3==1));propsAt('Skull',.5,deco.filter((_,i)=>i%3==2));
 const webs=[];for(const[x0,x1,z0,z1]of DR)webs.push([x0+.9,2.2,z0+.9,Math.PI*.25],[x1-.9,2.4,z1-.9,Math.PI*1.25]);propsAt('Cobweb',1.6,webs,{shadow:false});
 propsAt('Column_Broken',1.7,[[984,0,932,1],[1016,0,950,2.2],[983,0,900,.5],[1018,0,875,2.8]]);
 propsAt('chest',1.3,[[1000,0,871,Math.PI],[1018,0,990,-Math.PI/2]]);
 propsAt('WallRocks',2.6,[[1006,0,881,0],[994,0,881,0]],{shadow:false});}
const torches=[];for(const[x,z]of[[990,990],[1010,990],[990,1012],[1010,1012],[997,970],[1003,960],[982,935],[1018,935],[982,950],[1018,950],[997,915],[980,872],[1020,872],[980,900],[1020,900]]){prop('torch_mounted',1.3,x,2.5,z,Math.atan2(1000-x,(z>960?1000:900)-z));const f=new T.Mesh(new T.ConeGeometry(.22,.6,6),new T.MeshBasicMaterial({color:'#ffb040',transparent:true,blending:T.AdditiveBlending,depthWrite:false}));f.position.set(x,3.5,z);scene.add(f);torches.push(f)}
const exitPortal=makePortal(1000,0,1015.2,Math.PI);
const dunLight=new T.PointLight('#ffb070',0,30,1.4);scene.add(dunLight);
const ENV={out:{fog:'#d9b09a',n:60,f:250,hemi:1.55,sun:2.5},dun:{fog:'#0c0a08',n:8,f:55,hemi:.55,sun:0}};
function setEnv(d){P.inDun=d;const e=d?ENV.dun:ENV.out;scene.fog.color.set(e.fog);scene.fog.near=e.n;scene.fog.far=e.f;hemi.intensity=e.hemi;sun.intensity=e.sun;sky.visible=!d;clouds.visible=!d;dunLight.intensity=d?60:0;renderer.setClearColor(d?'#0c0a08':'#000')}
// gather nodes & objects
const objs=[];
const glowTex=dotTex;
function addNode(q,x,z,name,build){const g=new T.Group();g.position.set(x,H(x,z),z);scene.add(g);build(g);const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:q==='kraut'?'#6ad8ff':'#ffe07a',blending:T.AdditiveBlending,transparent:true,depthWrite:false}));gl.scale.setScalar(2.2);gl.position.y=.8;g.add(gl);objs.push({kind:'node',q,name,pos:g.position,g,gl,hidden:0,r:1,h:1.5})}
seed=901;for(let i=0;i<14;i++){let x,z,k=0;do{const a=srnd()*6.28,d=srnd()*22;x=22+Math.cos(a)*d;z=42+Math.sin(a)*d;k++}while((pathD(x,z)<2||Math.hypot(x,z)<20)&&k<20);
  addNode('kraut',x,z,'Glimmkraut',g=>{for(let j=0;j<4;j++){const c=new T.Mesh(new T.ConeGeometry(.07,.8,4),lam('#3a8a5a'));c.position.set(rnd(-.2,.2),.4,rnd(-.2,.2));c.rotation.z=rnd(-.3,.3);g.add(c);const b=new T.Mesh(new T.OctahedronGeometry(.1,0),lam('#8ae8ff',{emissive:'#3ab8ff',emissiveIntensity:1.2}));b.position.copy(c.position);b.position.y=.85;g.add(b)}})}
addNode('tagebuch',-46,-25,'Joriks Leiche',g=>{const s=charModel('Knight',{scale:1.05,tint:'#a8a8b0'});s.g.rotation.y=.8;g.add(s.g);poseDead(s);prop('Bag',.5,1.2,0,.6,.5,g)});
objs.push({kind:'portal',to:'in',name:'Die Wurzelgruft',pos:new T.Vector3(ENT.x,H(ENT.x,ENT.z),ENT.z),r:2,h:4});
objs.push({kind:'portal',to:'out',name:'Ausgang',pos:new T.Vector3(1000,0,1014.5),r:2,h:4});
const corpseBeam=new T.Mesh(new T.CylinderGeometry(.5,.5,30,12,1,true),new T.MeshBasicMaterial({map:pillarTex,color:'#bfe8ff',transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));corpseBeam.geometry.translate(0,15,0);corpseBeam.visible=false;scene.add(corpseBeam);

// ================= ENEMIES =================
const enemies=[],npcs=[];
const npsEl=$('nps'),fxEl=$('fx');
function mkPlate(cls){const d=document.createElement('div');d.className='np '+cls;d.innerHTML='<div class="say"></div><div class="nn"></div><div class="tt"></div><div class="nb"><i></i></div><div class="nc"><i></i></div>';npsEl.appendChild(d);return{el:d,say:d.children[0],nn:d.children[1],tt:d.children[2],nb:d.children[3],nbi:d.children[3].firstChild,nc:d.children[4],nci:d.children[4].firstChild,vis:false,last:''}}
function mkEnemy(kind,x,z,lvl){
  const K=KINDS[kind];const m=K.build();scene.add(m.g);
  const e={kind,K,name:K.name,lvl,elite:!!K.elite,hostile:K.hostile,pos:new T.Vector3(x,H(x,z),z),spawn:{x,z},rot:Math.random()*6,model:m,anim:{phase:0,walk:0,atk:0,cast:0,seed:Math.random()*9},state:'idle',wT:rnd(1,5),to:null,atkT:1,abT:[],cast:null,stun:0,root:0,slow:0,dots:[],dead:false,deadT:0,loot:[],r:K.r,h:K.h,summoned:false,fled:false,flash:0};
  setStats(e);e.plate=mkPlate(K.hostile?'hos':'neu');e.plate.nn.style.color=K.hostile?'#ff5040':'#ffd23a';e.plate.tt.style.display='none';
  addShadow(e,K.boss?4:K.critter?.8:1.8);enemies.push(e);return e;
}
function setStats(e){const K=e.K;e.maxHp=Math.max(4,Math.round((34+e.lvl*18+e.lvl*e.lvl*2)*(K.hpM||1)*(e.elite?3.3:1)));e.hp=e.maxHp;e.dmg=K.critter?0:(3+e.lvl*2)*(K.dmgM||1)*(e.elite?1.55:1);e.aspd=K.boss?2.1:2}
seed=500;
function spawnGroup(kind,cx,cz,rad,n,l0,l1,minR){for(let i=0;i<n;i++){let x,z,k=0;do{const a=srnd()*6.28,d=(minR||0)+srnd()*(rad-(minR||0));x=cx+Math.cos(a)*d;z=cz+Math.sin(a)*d;k++}while((Math.hypot(x,z)<26||Math.hypot(x-LAKE.x,z-LAKE.z)<28)&&k<30);const lvl=l0+Math.round(clamp((Math.hypot(x,z)-30)/60,0,1)*(l1-l0)*srnd()+srnd()*.4);mkEnemy(kind,x,z,clamp(lvl,l0,l1))}}
spawnGroup('wolf',50,36,30,10,1,3);
spawnGroup('boar',-38,70,22,9,2,4);
spawnGroup('moor',-70,-50,46,7,4,6,32);
spawnGroup('seer',-70,-50,44,3,4,6,33);
spawnGroup('hase',0,10,60,10,1,1,28);spawnGroup('hirsch',-10,40,50,4,1,1,30);
mkEnemy('guard',106,86,6);mkEnemy('guard',110,82,6);
mkEnemy('boss',119,99,7);
for(const[k,x,z,l]of[['grab',996,990,6],['grab',1004,991,6],['wurz',1000,975,6],['wurz',990,940,7],['grab',994,944,7],['grab',1010,942,7],['wurz',1014,936,7],['grab',998,918,7],['wurz',1002,916,7],['ratte',992,1002,5],['ratte',1008,1006,5],['ratte',1000,936,6],['spinne',985,931,7],['spinne',1016,947,7],['spinne',1003,893,7]])mkEnemy(k,x,z,l);
mkEnemy('dboss',1000,882,8);

// NPC setup
for(const d of NPCS){const m=charModel(d.look.model,{scale:1.12,tint:d.look.tint});m.g.position.set(d.x,H(d.x,d.z),d.z);m.g.rotation.y=d.ry;scene.add(m.g);const n={...d,model:m,pos:m.g.position,anim:{phase:0,walk:0,atk:0,cast:0,seed:Math.random()*9},r:1,h:2.7,npc:true,sayT:0,sayNext:rnd(8,20)};n.plate=mkPlate('npc');n.plate.nn.style.color=d.spirit?'#bfe8ff':'#7dff7a';n.plate.nn.textContent=d.name;n.plate.tt.textContent='<'+d.title+'>';n.plate.nb.style.display='none';addShadow(n,1.6);
  if(d.spirit)for(const mt of m.emats){mt.emissive=new T.Color('#5a7a9a');mt.transparent=true;mt.opacity=.8}if(d.look.work)n.anim.gather=1;
  n.mark=new T.Sprite(new T.SpriteMaterial({map:MK['!'],depthTest:false,transparent:true}));n.mark.scale.set(1.5,1.5,1.5);n.mark.renderOrder=10;n.mark.visible=false;scene.add(n.mark);
  npcs.push(n)}
const npcById=id=>npcs.find(n=>n.id===id);
const mira=npcById('mira');

// ================= AUDIO =================
let AC=null,master=null,muted=false,musOn=true,musG=null,wind=null;
function audioInit(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:.55;master.connect(AC.destination);musG=AC.createGain();musG.gain.value=musOn?.32:0;musG.connect(master);
  const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
  wind=AC.createBufferSource();wind.buffer=b;wind.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=AC.createGain();g.gain.value=.08;wind.connect(f);f.connect(g);g.connect(master);wind.start();
 }catch(e){AC=null}}
function tone(f,d,type,v,slide,delay,dest){if(!AC||muted)return;const t=AC.currentTime+(delay||0);const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.15,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dest||master);o.start(t);o.stop(t+d+.05)}
let nbuf=null;function noise(d,v,f,delay,q){if(!AC||muted)return;if(!nbuf){nbuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=nbuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const t=AC.currentTime+(delay||0);const s=AC.createBufferSource();s.buffer=nbuf;const fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f||1000;fl.Q.value=q||1;const g=AC.createGain();g.gain.setValueAtTime(v||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl);fl.connect(g);g.connect(master);s.start(t);s.stop(t+d+.02)}
const SFX={
  hit:()=>{noise(.14,.35,700);tone(120,.12,'square',.06,.5)},crit:()=>{noise(.22,.5,500);tone(90,.25,'sawtooth',.1,.4)},
  swing:()=>noise(.16,.15,2600,0,.8),miss:()=>noise(.2,.12,3500,0,.6),
  cast:()=>{tone(320,.5,'sine',.05,2.2);tone(480,.5,'triangle',.03,1.8,.05)},fire:()=>{noise(.45,.35,450);tone(110,.35,'sawtooth',.07,.4)},
  arcane:()=>{tone(900,.35,'sine',.06,.4);tone(600,.4,'triangle',.05,.5);noise(.3,.15,3000,0,2)},
  heal:()=>[0,4,7,12].forEach((n,i)=>tone(587*2**(n/12),.6,'sine',.07,1,i*.08)),
  lvl:()=>{[0,4,7,12,7,12,16,19,24].forEach((n,i)=>tone(392*2**(n/12),.5,'triangle',.09,1,i*.09));noise(1.2,.15,3000,.2,.3)},
  loot:()=>[0,1,2].forEach(i=>tone(1500+i*300,.09,'triangle',.06,1,i*.06)),
  quest:()=>[0,7,12].forEach((n,i)=>tone(523*2**(n/12),.4,'triangle',.08,1,i*.12)),
  done:()=>[0,4,7,12,16].forEach((n,i)=>tone(440*2**(n/12),.55,'triangle',.08,1,i*.1)),
  hurt:()=>tone(180,.16,'sawtooth',.06,.6),err:()=>tone(140,.12,'square',.04),
  growl:()=>{tone(90,.5,'sawtooth',.06,.7);noise(.4,.1,300)},
  howl:()=>{tone(300,1.6,'sawtooth',.06,1.9);tone(303,1.6,'triangle',.05,1.85)},
  death:()=>[0,-3,-7,-12].forEach((n,i)=>tone(330*2**(n/12),.7,'triangle',.07,1,i*.25)),
  click:()=>tone(900,.05,'triangle',.04),charge:()=>{noise(.35,.25,1200,0,.5);tone(200,.3,'sawtooth',.06,2)},
  frost:()=>{noise(.6,.25,5000,0,2);tone(1200,.5,'sine',.05,.5)},whirl:()=>{noise(.5,.3,1800,0,.6)},bird:()=>{const f=rnd(2200,3400);tone(f,.12,'sine',.03,1.3);tone(f*1.1,.1,'sine',.025,1.2,.15)},
  portal:()=>{tone(200,1.2,'sine',.08,3);tone(300,1.2,'triangle',.05,2.5,.1);noise(1,.15,2000,0,.5)},
  ghost:()=>{tone(600,1.5,'sine',.05,.5);tone(900,1.5,'sine',.03,.6,.2)},
  eat:()=>{noise(.08,.12,1800);noise(.08,.12,1600,.25);noise(.08,.12,1700,.5)},
  hoof:()=>{noise(.06,.1,500);noise(.06,.1,450,.18)}
};
// procedural music
const MUS={out:[[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64],[53,57,60],[52,55,59],[52,56,59]],dun:[[50,53,57],[46,50,53],[43,46,50],[45,49,52]],ghost:[[57,60,64],[53,57,62],[50,53,57],[52,55,59]]};
const SCALE={out:[57,59,60,62,64,65,67,69,71,72,74,76],dun:[50,52,53,55,57,58,61,62,64,65],ghost:[57,60,62,64,67,69,72,74,76]};
const mf=n=>440*2**((n-69)/12);
let musNext=0,musBar=0;
function pad(n,t,d,v){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;o.type='triangle';o2.type='sine';o.frequency.value=mf(n);o2.frequency.value=mf(n)*1.004;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+1.4);g.gain.linearRampToValueAtTime(v*.8,t+d-1.2);g.gain.linearRampToValueAtTime(0,t+d+.6);o.connect(f);o2.connect(f);f.connect(g);g.connect(musG);o.start(t);o2.start(t);o.stop(t+d+.8);o2.stop(t+d+.8)}
function pluck(n,t,v){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=mf(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+1.6);o.connect(g);g.connect(musG);o.start(t);o.stop(t+1.7)}
function musicTick(){if(!AC||muted||!musOn)return;const t=AC.currentTime;if(musNext<t)musNext=t+.2;if(musNext-t>.6)return;
  const mode=P.ghost?'ghost':P.inDun?'dun':'out';const prog=MUS[mode],ch=prog[musBar%prog.length],D=mode==='dun'?6:5.2;
  ch.forEach(n=>pad(n-12,musNext,D,.05));pad(ch[0]-24,musNext,D,.06);
  const sc=SCALE[mode];const notes=mode==='dun'?3:6;for(let i=0;i<notes;i++){if(Math.random()<.35)continue;const n=Math.random()<.5?ch[ri(0,2)]+12:sc[ri(0,sc.length-1)];pluck(n,musNext+i*(D/notes)+rnd(0,.08),.045)}
  if(P.combat&&!P.ghost)for(let i=0;i<4;i++){const tt=musNext+i*D/4;const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(110,tt);o.frequency.exponentialRampToValueAtTime(40,tt+.3);g.gain.setValueAtTime(.12,tt);g.gain.exponentialRampToValueAtTime(.001,tt+.35);o.connect(g);g.connect(musG);o.start(tt);o.stop(tt+.4)}
  musNext+=D;musBar++}

// ================= UI HELPERS =================
const wCache=new Map();function setW(el,p){p=clamp(p,0,100).toFixed(1);if(wCache.get(el)!==p){wCache.set(el,p);el.style.width=p+'%'}}
const tCache=new Map();function setT(el,t){if(tCache.get(el)!==t){tCache.set(el,t);el.textContent=t}}
function logMsg(html,col){const d=document.createElement('div');d.innerHTML=html;if(col)d.style.color=col;const L=$('log');L.appendChild(d);while(L.children.length>6)L.firstChild.remove();setTimeout(()=>{d.style.opacity='.0'},9000);setTimeout(()=>d.remove(),10200)}
let msgT=0,errT=0,warnT=0;
function msg(t){const m=$('msg');m.textContent=t;m.style.opacity=1;msgT=3.2}
function err(t){const m=$('err');m.textContent=t;m.style.opacity=1;errT=1.6;SFX.err()}
function warn(t){const m=$('warn');m.textContent=t;m.style.opacity=1;warnT=2.6}
let zoneT=0;function zoneText(a,b){$('zoneb').textContent=a;$('zones').textContent=b||'';$('zone').style.opacity=1;zoneT=3.5}
const fcts=[];
function fct(pos,txt,cls,yo){const el=document.createElement('div');el.className='fct '+(cls||'');el.textContent=txt;fxEl.appendChild(el);fcts.push({el,x:pos.x,y:pos.y+(yo||2.6),z:pos.z,t:0,dx:rnd(-26,26),cr:cls==='cr'})}
const PV=new T.Vector3();
function scr(x,y,z){PV.set(x,y,z).project(camera);if(PV.z>1||PV.z<-1)return null;return{x:(PV.x*.5+.5)*innerWidth,y:(-PV.y*.5+.5)*innerHeight}}
function updFct(dt){for(let i=fcts.length-1;i>=0;i--){const f=fcts[i];f.t+=dt;const s=scr(f.x,f.y,f.z);if(f.t>1.4||!s){f.el.remove();fcts.splice(i,1);continue}const sc=f.t<.14?1+(f.cr?.9:.35)*(1-f.t/.14):1;f.el.style.transform=`translate(${s.x+f.dx*f.t*1.4}px,${s.y-70*f.t}px) translate(-50%,-50%) scale(${sc})`;f.el.style.opacity=f.t>.9?1-(f.t-.9)/.5:1}}

// ================= BUFFS =================
const BUFFIC={bastion:[ICON.shield,'#3a5a8a'],tanz:[ICON.whirl,'#8a7a1a'],schild:[ICON.shield,'#2a4aa8'],hinter:[ICON.eye,'#5a2a8a'],schwach:[ICON.skull,'#5a5a5a',1],satt:[ICON.food,'#8a5a2a'],root:[ICON.root,'#6a4a1a',1],rast:[ICON.food,'#3a7a3a']};
const BUFFN={bastion:'Letzte Bastion',tanz:'Klingentanz',schild:'Manaschild',hinter:'Hinterhalt',schwach:'Wiederbelebungsschwäche',satt:'Gut genährt',root:'Verwurzelt',rast:'Rasten'};
function addBuff(k,dur,extra){let b=hasBuff(k);if(!b){b={k,t:dur,dur};P.buffs.push(b)}b.t=dur;b.dur=dur;Object.assign(b,extra||{});if(k==='satt')stats();renderBuffs()}
function rmBuff(k){const n=P.buffs.length;P.buffs=P.buffs.filter(b=>b.k!==k);if(n!==P.buffs.length){if(k==='satt')stats();renderBuffs()}}
function renderBuffs(){$('buffs').innerHTML=P.buffs.map(b=>{const[ic,col,deb]=BUFFIC[b.k];return `<div class="bf${deb?' deb':''}" style="background:${col}" title="${BUFFN[b.k]}">${svg(ic)}<b data-bt="${b.k}"></b></div>`}).join('')}
function updBuffs(dt){let ch=false;for(const b of P.buffs){b.t-=dt;const el=document.querySelector(`[data-bt="${b.k}"]`);if(el){const s=Math.ceil(b.t);setT(el,s>=60?Math.ceil(s/60)+'m':s+'s')}if(b.t<=0)ch=true}if(ch){const had=P.buffs.some(b=>b.t<=0&&b.k==='satt');P.buffs=P.buffs.filter(b=>b.t>0);if(had)stats();renderBuffs()}}

// ================= COMBAT =================
const dist2=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function wdmg(){const w=P.eq.waffe;return rnd(w?w.dmin:2,w?w.dmax:4)}
function levelCol(l){const d=l-P.lvl;return d>=5?'#ff2020':d>=3?'#ff8a2a':d>=-2?'#ffd23a':d>=-4?'#3ddc4a':'#a3a3a3'}
function xpFor(e){if(e.K.critter)return 0;const d=e.lvl-P.lvl;if(d<=-5)return 0;let x=(25+e.lvl*12)*(d>=0?1+d*.1:1+d*.18);if(e.elite)x*=2.5;if(e.K.dun)x*=1.3;return Math.max(1,Math.round(x))}
function dmul(){let m=(1+tl('dmg')*.04)*(hasBuff('schwach')?.75:1);const h=hasBuff('hinter');if(h){m*=1.5;rmBuff('hinter')}return m}
function crit(){return Math.random()<.07+ST.int*.0012+ST.str*.0008+tl('crit')*.02}
function gainRes(n){const c=CL[P.cls];if(c.res==='wut')P.mp=Math.min(100,P.mp+n*(1+tl('spec')*.15))}
function dmgEnemy(e,amt,cr,src){
  if(e.dead)return;
  if(e.state==='evade'){fct(e.pos,'Entkommen','mi',e.h);return}
  amt=Math.max(1,Math.round(amt));e.hp-=amt;e.flash=.12;
  fct(e.pos,amt+(cr?'!':''),cr?'cr':src==='spell'?'sp':src==='dot'?'sp':'',e.h);
  if(src!=='dot'){emit(e.pos.x,e.pos.y+e.h*.5,e.pos.z,cr?'#ffe14a':'#ff8a5a',cr?10:5,{sp:3,up:3,size:.3,life:.35});cr?SFX.crit():SFX.hit()}
  if(e.state!=='fight'&&e.state!=='flee')engage(e);
  if(!P.target||P.target.dead)setTarget(e);
  if(e.hp<=0)killEnemy(e);
  else if(e.K.summon&&!e.summoned&&e.hp<e.maxHp*.5){e.summoned=true;const s=e.K.summon;logMsg(`<b>${esc(e.name)} ruft:</b> ${s.yell}`,'#ff6a4a');warn(e.name.split(' ')[0]+' ruft Verstärkung!');SFX.howl();for(let i=0;i<s.n;i++){let x=e.pos.x+rnd(-6,6),z=e.pos.z+rnd(-6,6);if(e.K.dun&&!inRect(x,z,1)){x=e.pos.x;z=e.pos.z}const a=mkEnemy(s.kind,x,z,s.lvl);a.temp=true;engage(a)}}
  else if(e.K.flee&&!e.fled&&e.hp<e.maxHp*.2){e.fled=true;e.state='flee';e.fleeT=3.5;logMsg(`${esc(e.name)} versucht zu fliehen!`,'#ffb35a')}
}
function engage(e){if(e.dead||e.state==='fight'||P.dead||P.ghost)return;if(e.K.critter){e.state='flee';e.fleeT=6;return}e.state='fight';e.atkT=.6;e.abT=(e.K.abils||[]).map(()=>rnd(2,4));if(e.K.beast)SFX.growl();
  for(const o of enemies)if(o!==e&&!o.dead&&!o.K.critter&&o.state!=='fight'&&o.state!=='evade'&&(o.kind===e.kind||(e.kind==='seer'&&o.kind==='moor')||(e.kind==='moor'&&o.kind==='seer')||(e.K.dun&&o.K.dun&&!o.K.boss))&&dist2(o.pos,e.pos)<(e.kind==='wolf'?5:8))o.state='fight',o.atkT=1,o.abT=(o.K.abils||[]).map(()=>rnd(2,4))}
function questKill(kind){for(const q of QUESTS){if(!(q.id in P.qs)||q.item||q.gather||!q.kinds.includes(kind))continue;if(P.qs[q.id]<q.need){P.qs[q.id]++;msg(`${q.obj}: ${P.qs[q.id]}/${q.need}`);if(P.qs[q.id]>=q.need)questReady(q)}}}
function questReady(q){SFX.quest();const n=npcById(q.turn);logMsg(`Quest erfüllt: <b>${q.t}</b>. Kehre zu ${esc(n.name)} zurück.`,'#ffd23a');updQuest()}
function killEnemy(e){
  e.dead=true;e.hp=0;e.state='dead';e.deadT=0;e.cast=null;e.dots=[];e.anim.dead=true;e.anim.dk=0;
  const xp=xpFor(e);if(!e.K.critter)logMsg(`${esc(e.name)} stirbt.${xp?` Du erhältst <span style="color:#d6a6ff">${xp} Erfahrung</span>.`:''}`);
  if(xp){fct(P.pos,'+'+xp+' EP','xp',3.2);gainXP(xp)}
  e.loot=e.K.critter?[]:genLoot(e);
  questKill(e.kind);
  if(P.target===e)P.auto=false;if(e.K.boss){tele.visible=false;warn(e.name+' ist besiegt!');SFX.done()}
  updQuest();save();
}
function genLoot(e){
  const L=[];const K=e.K;
  if(K.coins||Math.random()<.25)L.push({coins:Math.round((e.lvl*7+rnd(0,e.lvl*9))*(e.elite?8:1))});
  if(Math.random()<(K.beast?.65:.3))L.push(junkItem(e));
  for(const q of QUESTS)if(q.item&&q.id in P.qs&&q.kinds.includes(e.kind)&&P.qs[q.id]<q.need&&Math.random()<.7)L.push({quest:q.id,name:q.item,rar:1});
  const r=Math.random();
  if(e.kind==='boss'){L.push(genItem(e.lvl,3));if(Math.random()<.5)L.push(Object.assign(genItem(e.lvl+1,4,'kopf','Krone des Rudelführers'),{str:7,sta:9,int:4}))}
  else if(e.kind==='dboss'){L.push(genItem(e.lvl+1,4));L.push(genItem(e.lvl,3));L.push({pot:1,name:'Heiltrank',rar:1})}
  else if(r<(K.dun?.12:.045))L.push(genItem(e.lvl,3));else if(r<(K.dun?.4:.22))L.push(genItem(e.lvl,2));else if(r<.36)L.push(genItem(e.lvl,1));
  if(Math.random()<.04)L.push({pot:1,name:'Heiltrank',rar:1});
  return L;
}
function hurtPlayer(amt,src,school){
  if(P.dead||P.ghost)return;
  const dodge=.05+(hasBuff('tanz')?.5:0)+(P.cls==='schatten'?.05:0);
  if(!school&&Math.random()<dodge){fct(P.pos,'Ausgewichen','mi',2.4);SFX.miss();return}
  const red=ST.arm/(ST.arm+40+P.lvl*15);amt=amt*(school?1-red*.3:1-red);if(hasBuff('bastion'))amt*=.6;
  const sh=hasBuff('schild');if(sh){const ab=Math.min(sh.amt,amt);sh.amt-=ab;amt-=ab;if(ab>0)fct(P.pos,'Absorbiert','mi',2.8);if(sh.amt<=0)rmBuff('schild')}
  amt=Math.round(amt);if(amt<=0)return;
  P.hp-=amt;fct(P.pos,'-'+amt,'me',2.3);SFX.hurt();P.lastCombat=now;gainRes(amt/ST.mhp*70);
  if(P.rest)stopRest();
  if(P.cast){P.cast.t=Math.max(0,P.cast.t-.3)}
  if(P.hp<=0){P.hp=0;playerDie()}
}
function playerDie(){P.dead=true;P.cast=null;P.auto=false;P.rest=null;dismount(true);P.anim.dead=true;P.anim.dk=0;P.buffs=[];renderBuffs();P.corpse={x:P.pos.x,z:P.pos.z,dun:P.inDun};$('c').classList.add('dead');setTimeout(()=>$('death').classList.add('on'),900);SFX.death();for(const e of enemies)if(e.state==='fight'||e.state==='flee')evade(e);logMsg('Du bist gestorben.','#ff6a5a')}
function evade(e){e.state='evade';e.cast=null;e.dots=[];if(e.K.boss)tele.visible=false;if(e.temp){e.hp=0;e.dead=true;e.removeMe=true}}
function releaseSpirit(){$('death').classList.remove('on');$('c').classList.remove('dead');P.dead=false;P.ghost=true;P.anim.dead=false;P.anim.dk=0;pm.g.rotation.z=0;pm.busy=0;
  if(P.inDun)setEnv(false);P.pos.set(GY.x+2,0,GY.z+2);P.pos.y=groundY(P.pos.x,P.pos.z);setGhostLook(true);setTarget(null);SFX.ghost();
  msg(P.corpse.dun?'Lauf als Geist zum Eingang der Wurzelgruft.':'Lauf als Geist zurück zu deinem Körper.');logMsg('Du bist jetzt ein Geist. Folge dem Pfeil auf der Minikarte zu deinem Körper.','#bfe8ff')}
function resurrect(atCorpse){P.ghost=false;setGhostLook(false);corpseBeam.visible=false;
  if(atCorpse){if(P.corpse.dun){setEnv(true);P.pos.set(1000,0,1005)}else P.pos.set(P.corpse.x,0,P.corpse.z);P.hp=ST.mhp*.5;P.mp=CL[P.cls].res==='mana'?ST.mmp*.5:CL[P.cls].res==='energie'?100:0}
  else{P.hp=ST.mhp*.6;P.mp=CL[P.cls].res==='mana'?ST.mmp*.6:CL[P.cls].res==='energie'?100:0;addBuff('schwach',180);logMsg('Du leidest unter Wiederbelebungsschwäche: 25 % weniger Schaden für 3 Minuten.','#ff9a7a')}
  P.pos.y=groundY(P.pos.x,P.pos.z);P.corpse=null;closePanels();emit(P.pos.x,P.pos.y+1.5,P.pos.z,'#fff4c0',30,{sp:2,up:4,size:.5,life:1});SFX.heal()}
function gainXP(n){if(P.lvl>=MAXL)return;P.xp+=n;while(P.lvl<MAXL&&P.xp>=need(P.lvl)){P.xp-=need(P.lvl);P.lvl++;levelUp()}if(P.lvl>=MAXL)P.xp=0}
function talPts(){return Math.max(0,P.lvl-2)-Object.values(P.tal).reduce((a,b)=>a+b,0)}
function levelUp(){stats();P.hp=ST.mhp;P.anim.cheer=1.8;if(CL[P.cls].res==='mana')P.mp=ST.mmp;pillar.visible=true;pillarT=0;SFX.lvl();
  emit(P.pos.x,P.pos.y+1,P.pos.z,'#ffe080',60,{sp:3,up:7,g:-2,size:.5,life:1.4,spread:1});
  $('lvlb').textContent='Stufe '+P.lvl+'!';const nw=AB.filter(a=>a.lvl===P.lvl);const lines=[];if(nw.length)lines.push('Neue Fähigkeit: '+nw.map(a=>a.n).join(', '));if(P.lvl>=3)lines.push('Talentpunkt erhalten');if(!lines.length)lines.push('Deine Werte sind gestiegen');$('lvls').textContent=lines.join(' · ');$('lvlup').style.opacity=1;setTimeout(()=>$('lvlup').style.opacity=0,3400);
  logMsg(`<b>Glückwunsch! Du hast Stufe ${P.lvl} erreicht.</b>`,'#ffe066');nw.forEach(a=>logMsg(`Du hast eine neue Fähigkeit erlernt: <b>${a.n}</b>.`,'#ffe066'));if(P.lvl>=3)logMsg('Du hast einen Talentpunkt erhalten. Öffne die Talente über den Stern.','#ffe066');
  buildBar();updQuest();updBadges();save()}

// ================= ABILITIES =================
const projs=[];
function costOf(a){return CL[P.cls].res==='mana'?Math.round(a.cost*(1-tl('spec')*.06)):a.cost}
function proj(t,col,spd,size,hit){const s=new T.Sprite(new T.SpriteMaterial({map:dotTex,color:col,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));s.scale.setScalar(size);s.position.set(P.pos.x+Math.sin(P.rot)*.6,P.pos.y+2,P.pos.z+Math.cos(P.rot)*.6);scene.add(s);projs.push({s,t,spd,col,hit})}
function addDot(e,n,per,ticks,col){let d=e.dots.find(x=>x.n===n);if(!d){d={n,t:2,col};e.dots.push(d)}d.per=per;d.left=ticks;d.t=2}
function useAbility(i){
  if(P.dead)return;if(P.ghost)return err('Als Geist kannst du nicht kämpfen.');const a=AB[i];audioInit();
  if(P.lvl<a.lvl)return err(`${a.n} erlernst du auf Stufe ${a.lvl}.`);
  if(a.k==='trank'&&P.pots<=0)return err('Du hast keine Heiltränke.');
  if(P.cast)return err('Du wirkst bereits etwas.');
  if(!a.nogcd&&P.gcd>0)return err('Fähigkeit noch nicht bereit.');
  if(P.cds[i]>0)return err('Fähigkeit noch nicht bereit.');
  const cost=costOf(a);if(P.mp<cost)return err(`Nicht genug ${CL[P.cls].resN}.`);
  if(P.charge)return;
  if(a.fin&&P.cp<1)return err('Dazu brauchst du Kombopunkte.');
  if(a.tgt){
    const t=P.target;if(!t||t.npc||t.dead){const n=autoTarget();if(!n)return err('Du hast kein Ziel.');}
    const tt=P.target;const d=dist2(P.pos,tt.pos)-tt.r*.5;
    if(d>a.range)return err('Außer Reichweite.');
    if(a.min&&d<a.min)return err('Zu nah.');
    if(a.exe&&tt.hp>tt.maxHp*.25)return err('Das Ziel hat noch zu viel Gesundheit.');
    P.rot=Math.atan2(tt.pos.x-P.pos.x,tt.pos.z-P.pos.z);P.auto=true;
  }
  if(P.mounted)dismount();if(P.rest)stopRest();
  if(a.cast){if(moving())return err('Du kannst dich dabei nicht bewegen.');P.cast={i,t:0,dur:a.cast,tg:P.target,n:a.n};P.anim.cast=1;SFX.cast();if(!a.nogcd)P.gcd=1.5;return}
  exec(i);
}
function melee(t,amt,c,delay){P.anim.atk=.38;SFX.swing();const m=dmul();setTimeout(()=>{if(t&&!t.dead)dmgEnemy(t,amt*(c?1.7:1)*m,c)},delay??140)}
function exec(i){
  const a=AB[i],t=P.target;P.mp-=costOf(a);if(!a.nogcd)P.gcd=Math.max(P.gcd,P.cls==='schatten'?1:1.5);if(a.cd)P.cds[i]=a.cd;if(a.tgt||['donner','wirbel','nova','frost'].includes(a.k))P.lastCombat=now;
  const c=crit(),L=P.lvl;
  switch(a.k){
  case 'hieb':melee(t,wdmg()+ST.str*.6+4,c);P.swingT=Math.max(P.swingT,.6);break;
  case 'kerbe':melee(t,wdmg()*1.1+ST.str*.75+6+L,c);break;
  case 'stich':melee(t,wdmg()*1.05+ST.str*.5+5,c);addCp(1);break;
  case 'gift':melee(t,wdmg()*.5+3,c);addDot(t,'Gift',(3+L*1.6+ST.str*.12)*dmul(),6,'#9aff6a');addCp(1);break;
  case 'kehle':{const cp=P.cp;melee(t,wdmg()+(8+L*3.2+ST.str*.32)*cp,c);P.cp=0;break}
  case 'knauf':{const cp=P.cp;melee(t,wdmg()*.4,false);setTimeout(()=>{if(!t.dead){t.stun=1+cp*.8;t.cast=null;fct(t.pos,'Betäubt','mi',t.h+.6)}},150);P.cp=0;break}
  case 'gnade':melee(t,wdmg()*1.5+ST.str*1.6+20+L*4,c);break;
  case 'pfeil':{proj(t,'#ffa030',30,1.3,()=>{dmgEnemy(t,(rnd(12,17)+L*3+ST.int*.9)*(c?1.5:1)*dmul(),c,'spell');SFX.fire();emit(t.pos.x,t.pos.y+t.h*.5,t.pos.z,'#ff8a2a',18,{sp:4,up:4,size:.6,life:.5})});break}
  case 'arkan':{proj(t,'#c08aff',34,1.4,()=>{dmgEnemy(t,(rnd(13,18)+L*3.4+ST.int*1.05)*(c?1.5:1)*dmul(),c,'spell');SFX.arcane();emit(t.pos.x,t.pos.y+t.h*.5,t.pos.z,'#c8a8ff',18,{sp:4,up:4,size:.6,life:.5})});break}
  case 'splitter':{proj(t,'#fff2a0',45,1,()=>{dmgEnemy(t,(10+L*2.7+ST.int*.75)*(c?1.5:1)*dmul(),c,'spell');SFX.arcane();emit(t.pos.x,t.pos.y+t.h*.5,t.pos.z,'#fff2a0',14,{sp:4,up:3,size:.45,life:.4})});break}
  case 'glut':{proj(t,'#ff7a2a',40,.9,()=>{dmgEnemy(t,4+L,false,'spell');addDot(t,'Glutmal',(4+L*1.7+ST.int*.28)*dmul(),6,'#ff8a2a');SFX.fire()});break}
  case 'sprung':case 'sturm':P.charge={t,time:0};SFX.charge();if(a.gen)gainRes(a.gen);break;
  case 'schritt':{const b=t.rot+Math.PI;P.pos.x=t.pos.x+Math.sin(b)*1.8;P.pos.z=t.pos.z+Math.cos(b)*1.8;P.rot=t.rot;emit(P.pos.x,P.pos.y+1,P.pos.z,'#a87aff',25,{sp:2,up:2,size:.5,life:.5,spread:.6});SFX.portal();addBuff('hinter',4);break}
  case 'wirbel':{P.anim.spin=.5;SFX.whirl();ringFx(P.pos.x,P.pos.z,'#e8f0ff',1,7,.45);let n=0;const m=dmul();for(const e of enemies)if(!e.dead&&!e.K.critter&&dist2(e.pos,P.pos)<6.5+e.r*.4){const cc=crit();dmgEnemy(e,(wdmg()*.8+ST.str*.45+5)*(cc?1.7:1)*m,cc);n++}if(!n)fct(P.pos,'Kein Ziel getroffen','mi',3);break}
  case 'donner':{SFX.crit();ringFx(P.pos.x,P.pos.z,'#ffe27a',1,8,.5);emit(P.pos.x,P.pos.y+.5,P.pos.z,'#ffe27a',30,{sp:7,up:1,g:-1,size:.4,life:.5,spread:1.5});const m=dmul();for(const e of enemies)if(!e.dead&&!e.K.critter&&e.state!=='evade'&&dist2(e.pos,P.pos)<8){const cc=crit();dmgEnemy(e,(8+L*3+ST.str*.3)*(cc?1.7:1)*m,cc);e.slow=6}break}
  case 'frost':case 'nova':{SFX.frost();ringFx(P.pos.x,P.pos.z,'#9adfff',1,10,.6);emit(P.pos.x,P.pos.y+1,P.pos.z,'#bff0ff',40,{sp:8,up:2,g:-1,size:.45,life:.8,spread:2});for(const e of enemies)if(!e.dead&&!e.K.critter&&e.state!=='evade'&&dist2(e.pos,P.pos)<9.5){e.root=e.K.boss?2:5;dmgEnemy(e,(4+L*1.5)*dmul(),false,'spell');if(!e.dead)fct(e.pos,'Gefroren','mi',e.h+.6)}break}
  case 'licht':{const h=Math.round((30+L*8+ST.int*1.6)*(c?1.5:1)*(1+tl('spec')*.12));P.hp=Math.min(ST.mhp,P.hp+h);fct(P.pos,'+'+h+(c?'!':''),'he',2.8);SFX.heal();emit(P.pos.x,P.pos.y+1,P.pos.z,'#c8ffa0',30,{sp:1.5,up:4,g:1,size:.4,life:1,spread:1});break}
  case 'bastion':{const h=Math.round(ST.mhp*.3);P.hp=Math.min(ST.mhp,P.hp+h);fct(P.pos,'+'+h,'he',2.8);addBuff('bastion',8);SFX.heal();ringFx(P.pos.x,P.pos.z,'#c8d0e0',1,3,.6);break}
  case 'tanz':addBuff('tanz',10);SFX.whirl();emit(P.pos.x,P.pos.y+1.2,P.pos.z,'#fff2a0',20,{sp:2,up:2,size:.35,life:.6,spread:.8});break;
  case 'phase':{const ox=P.pos.x,oz=P.pos.z;emit(ox,P.pos.y+1.2,oz,'#a8e0ff',20,{sp:2,up:2,size:.5,life:.5,spread:.6});for(let s=0;s<14;s+=.5){P.pos.x+=Math.sin(P.rot)*.5;P.pos.z+=Math.cos(P.rot)*.5;if(P.inDun)dunClamp(P.pos,P.pos.x-Math.sin(P.rot)*.5,P.pos.z-Math.cos(P.rot)*.5,.8);else collide(P.pos,.5)}P.rootT=0;rmBuff('root');emit(P.pos.x,P.pos.y+1.2,P.pos.z,'#a8e0ff',20,{sp:2,up:2,size:.5,life:.5,spread:.6});SFX.portal();break}
  case 'schild':addBuff('schild',30,{amt:30+L*10+ST.int*2});SFX.arcane();ringFx(P.pos.x,P.pos.z,'#7ab0ff',1,2.5,.6);break;
  case 'trank':{P.pots--;const h=Math.round(ST.mhp*.4);P.hp=Math.min(ST.mhp,P.hp+h);fct(P.pos,'+'+h,'he',2.8);SFX.heal();emit(P.pos.x,P.pos.y+1,P.pos.z,'#ff8a9a',20,{sp:1.5,up:3,g:1,size:.35,life:.8,spread:.8});updBadges();break}
  }
}
function addCp(n){P.cp=Math.min(5,P.cp+n)}
function finishCast(){const c=P.cast;P.cast=null;P.anim.cast=0;
  if(c.i==='mount'){P.mounted=true;mountM.g.visible=true;SFX.hoof();return}
  if(c.i==='rune'){P.runeCd=300;teleport(false,0,6.5);logMsg('Die Rückkehrrune bringt dich zum Lager Rauhfels.','#bfe8ff');return}
  if(c.i==='gather'){const o=c.node;if(o.hidden)return;o.hidden=o.q==='kraut'?45:120;o.g.visible=false;const q=QUESTS.find(x=>x.gather===o.q);if(q&&q.id in P.qs&&P.qs[q.id]<q.need){P.qs[q.id]++;SFX.loot();msg(`${q.obj}: ${P.qs[q.id]}/${q.need}`);if(P.qs[q.id]>=q.need)questReady(q);updQuest();save()}return}
  const a=AB[c.i];
  if(a.tgt){const t=c.tg;if(!t||t.dead){return err('Ungültiges Ziel.')}if(dist2(P.pos,t.pos)>a.range+2)return err('Außer Reichweite.');P.target=t}
  if(P.mp<costOf(a))return err(`Nicht genug ${CL[P.cls].resN}.`);exec(c.i)}
function moving(){return Math.hypot(joy.x,joy.y)>.15||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright||!P.ground}
function teleport(dun,x,z){SFX.portal();setEnv(dun);P.pos.set(x,0,z);P.pos.y=groundY(x,z);P.vy=0;setTarget(null);P.auto=false;for(const e of enemies)if(e.state==='fight')evade(e);$('c').style.filter='brightness(3)';setTimeout(()=>$('c').style.filter='',250);curZone='';save()}
// rest / mount / rune
function startRest(){if(P.dead||P.ghost)return;if(P.combat)return err('Nicht im Kampf.');if(P.mounted)dismount();if(P.rest)return stopRest();const mana=CL[P.cls].res==='mana';if(P.food<=0&&(!mana||P.drink<=0))return err(mana?'Du hast nichts zu essen oder trinken. Mira verkauft Proviant.':'Du hast nichts zu essen. Mira verkauft Proviant.');
  const f=P.food>0,d=mana&&P.drink>0;if(f)P.food--;if(d)P.drink--;P.rest={t:0,f,d};SFX.eat();addBuff('rast',18);updBadges();logMsg(`Du setzt dich und ${f&&d?'isst und trinkst':f?'isst':'trinkst'}.`)}
function stopRest(){if(!P.rest)return;if(P.rest.t>=10&&P.rest.f){addBuff('satt',600);logMsg('Du bist gut genährt: mehr Ausdauer für 10 Minuten.','#ffd27a')}P.rest=null;rmBuff('rast')}
function toggleMount(){if(P.dead||P.ghost)return;if(P.mounted)return dismount();if(!P.hasMount)return err('Du besitzt kein Reittier. Mira verkauft eines ab Stufe 3.');if(P.inDun)return err('Hier drinnen kannst du nicht reiten.');if(P.combat)return err('Nicht im Kampf.');if(P.cast)return;if(moving())return err('Du kannst dich dabei nicht bewegen.');if(P.rest)stopRest();P.cast={i:'mount',t:0,dur:1.5,n:'Steppenläufer rufen'};P.anim.cast=1;SFX.cast()}
function dismount(silent){if(!P.mounted)return;P.mounted=false;mountM.g.visible=false;pm.body.position.y=0;if(!silent)SFX.hoof()}
function useRune(){if(P.dead||P.ghost)return;if(P.runeCd>0)return err(`Die Rückkehrrune lädt sich noch auf (${Math.ceil(P.runeCd/60)} Min.).`);if(P.combat)return err('Nicht im Kampf.');if(P.cast)return;if(moving())return err('Du kannst dich dabei nicht bewegen.');if(P.mounted)dismount();if(P.rest)stopRest();P.cast={i:'rune',t:0,dur:6,n:'Rückkehrrune'};P.anim.cast=1;SFX.cast()}

// ================= TARGETING =================
function setTarget(t){if(P.target!==t){P.auto=false;P.cp=0}P.target=t;if(t&&!t.npc&&t.state!=='fight'&&!t.hostile)P.auto=false;updTargetFrame(true)}
function autoTarget(){const c=enemies.filter(e=>!e.dead&&!e.K.critter&&e.state!=='evade'&&dist2(e.pos,P.pos)<30).sort((a,b)=>dist2(a.pos,P.pos)-dist2(b.pos,P.pos));if(!c.length)return null;setTarget(c[0]);return c[0]}
function cycleTarget(){if(P.ghost)return;const fw=new T.Vector3();camera.getWorldDirection(fw);const c=enemies.filter(e=>{if(e.dead||e.state==='evade'||e.K.critter)return false;const d=dist2(e.pos,P.pos);if(d>34)return false;const dx=e.pos.x-camera.position.x,dz=e.pos.z-camera.position.z;return(dx*fw.x+dz*fw.z)/Math.hypot(dx,dz)>.25||d<6}).sort((a,b)=>dist2(a.pos,P.pos)-dist2(b.pos,P.pos));if(!c.length)return err('Keine Gegner in der Nähe.');const i=c.indexOf(P.target);setTarget(c[(i+1)%c.length]);SFX.click()}
function tap(x,y){
  let best=null,bd=1e9;
  const cands=[...enemies.filter(e=>!e.removeMe&&(!e.dead||e.loot.length)&&e.model.g.visible),...npcs,...objs.filter(o=>o.kind==='node'&&!o.hidden)];
  for(const o of cands){const d=dist2(o.pos,camera.position);if(d>90)continue;const s=scr(o.pos.x,o.pos.y+o.h*.5,o.pos.z);if(!s)continue;const px=Math.hypot(s.x-x,s.y-y);const rad=clamp(o.h*innerHeight/(d*1.1),34,140);if(px<rad&&px/rad<bd){bd=px/rad;best=o}}
  if(!best){if(P.target&&!P.combat)setTarget(null);return}
  if(best.kind==='node'){if(dist2(best.pos,P.pos)<6)interact(best);else err('Zu weit entfernt.');return}
  if(best.npc){setTarget(best);if(dist2(best.pos,P.pos)<6)interact(best);return}
  if(best.dead){if(dist2(best.pos,P.pos)<6)openLoot(best);else err('Zu weit entfernt.');return}
  if(P.target===best&&dist2(best.pos,P.pos)<4)P.auto=true;
  setTarget(best);SFX.click();
}

// ================= QUESTS =================
const qAvail=q=>!P.qdone.includes(q.id)&&!(q.id in P.qs)&&P.lvl>=q.lvl&&(q.pre||[]).every(p=>P.qdone.includes(p));
const qComplete=q=>q.id in P.qs&&P.qs[q.id]>=q.need;
function npcMark(n){if(QUESTS.some(q=>q.turn===n.id&&qComplete(q)))return '?';if(QUESTS.some(q=>q.giver===n.id&&qAvail(q)))return '!';if(QUESTS.some(q=>q.turn===n.id&&q.id in P.qs))return 'g';return null}
function updMarkers(){for(const n of npcs){const m=n.spirit?null:npcMark(n);n.markC=m;n.mark.visible=!!m;if(m){n.mark.material.map=MK[m];n.mark.material.needsUpdate=true}}}
const pendingRew={};
function rewardItem(q){if(q.rew[0]==='pots')return null;if(!pendingRew[q.id]){const it=genItem(Math.max(P.lvl,q.lvl)+1,q.rew[1],q.rew[0],q.rew[2]);if(q.rew[2]){it.str=Math.round(it.str*1.2)+5;it.sta+=6;it.int+=P.cls==='arkanist'?8:2;if(it.dmin){it.dmin+=4;it.dmax+=7}else it.arm+=20}pendingRew[q.id]=it}return pendingRew[q.id]}
function rewText(q){const it=rewardItem(q);return `${q.xp} Erfahrung, ${money(q.coins)}<br>${it?itemLine(it):`${q.rew[1]} Heiltränke`}`}

// ================= INTERACTION =================
function nearest(){let best=null,bd=5.5;
  if(P.ghost){if(P.corpse){if(P.corpse.dun){const o=objs.find(o=>o.to==='in');if(dist2(o.pos,P.pos)<7)return{kind:'corpse',lbl:'Gruft betreten und wiederbeleben'}}else if(dist2(P.corpse,P.pos)<10)return{kind:'corpse',lbl:'Wiederbeleben'}}const h=npcById('hueter');if(dist2(h.pos,P.pos)<6)return h;return null}
  for(const n of npcs){if(n.spirit)continue;const d=dist2(n.pos,P.pos);if(d<bd){bd=d;best=n}}
  for(const e of enemies)if(e.dead&&e.loot.length&&!e.removeMe&&e.model.g.visible){const d=dist2(e.pos,P.pos);if(d<bd-.5){bd=d;best=e}}
  for(const o of objs){if(o.kind==='node'){const q=QUESTS.find(x=>x.gather===o.q);if(o.hidden||!q||!(q.id in P.qs)||qComplete(q))continue}const d=dist2(o.pos,P.pos);if(d<bd){bd=d;best=o}}
  return best}
function actLabel(n){if(n.kind==='corpse')return n.lbl;if(n.npc)return 'Sprechen: '+n.name.split(' ').slice(-2).join(' ');if(n.kind==='node')return n.q==='kraut'?'Sammeln':'Untersuchen';if(n.kind==='portal')return n.to==='in'?'Wurzelgruft betreten':'Gruft verlassen';return 'Plündern'}
function interact(o){if(!o||P.dead)return;audioInit();
  if(o.kind==='corpse')return resurrect(true);
  if(o.npc){if(P.mounted)dismount();if(!o.spirit){o.model.g.rotation.y=Math.atan2(P.pos.x-o.pos.x,P.pos.z-o.pos.z);o.face=3}npcDlg(o);return}
  if(o.kind==='node'){if(P.combat)return err('Nicht im Kampf.');if(P.cast)return;if(P.mounted)dismount();P.cast={i:'gather',t:0,dur:o.q==='kraut'?1.5:2,n:o.q==='kraut'?'Sammeln':'Untersuchen',node:o};P.anim.cast=1;P.rot=Math.atan2(o.pos.x-P.pos.x,o.pos.z-P.pos.z);return}
  if(o.kind==='portal'){if(P.mounted)dismount();if(o.to==='in'){if(P.lvl<5)msg('Achtung: Die Wurzelgruft ist für Stufe 6 bis 8 gedacht.');teleport(true,1000,1005);zoneText('Die Wurzelgruft','Verlies');}else{teleport(false,ENT.x+Math.sin(entG.rotation.y)*6,ENT.z+Math.cos(entG.rotation.y)*6)}return}
  openLoot(o)}
function say(n,t){n.plate.say.textContent=t;n.plate.say.style.display='block';n.sayT=5;logMsg(`<span style="color:#fffbe0">${esc(n.name)} sagt: ${esc(t)}</span>`)}
const PANELS=['dlg','loot','inv','menu','ql','tal'];
function openPanel(id){for(const p of PANELS)$(p).classList.toggle('on',p===id)}
function closePanels(){for(const p of PANELS)$(p).classList.remove('on');sellMode=false}
function itemLine(it){return `<span style="color:${RAR[it.rar].c};font-weight:800">${esc(it.name)}</span>`}
function npcDlg(n){
  $('dlgn').textContent=n.name;$('dlgs').textContent='<'+n.title+'>';
  const opts=[];
  for(const q of QUESTS){if(q.turn===n.id&&qComplete(q))opts.push([q,'?','']);}
  for(const q of QUESTS){if(q.giver===n.id&&qAvail(q))opts.push([q,'!','']);}
  for(const q of QUESTS){if(q.turn===n.id&&q.id in P.qs&&!qComplete(q))opts.push([q,'?','g']);}
  if(!n.vendor&&!n.spirit&&opts.length===1)return questView(opts[0][0],n);
  let b=`<p>${n.spirit&&!P.ghost?'Die Toten finden hier ihren Weg zurück ins Licht. Möge dir dieser Weg erspart bleiben.':n.greet}</p>`;
  b+=opts.map(([q,m,g],i)=>`<button class="ql" data-qo="${i}"><span class="qm ${g}">${m}</span><span style="flex:1"><b style="color:${g?'#bbb':'#ffd23a'}">${q.t}</b>${q.lvl>P.lvl?'':''}</span></button>`).join('');
  if(n.vendor)b+=`<button class="ql" id="vopen"><span class="qm">$</span><span style="flex:1"><b>Handeln</b></span></button>`;
  if(n.spirit&&P.ghost)b+=`<button class="ql" id="sprez"><span class="qm">+</span><span style="flex:1"><b>Hier wiederbeleben</b> <span class="sub">(3 Minuten 25 % weniger Schaden)</span></span></button>`;
  $('dlgb').innerHTML=b;$('dlgr').innerHTML='<button class="btn s" data-close="dlg">Auf Wiedersehen</button>';openPanel('dlg');
  $('dlgb').querySelectorAll('[data-qo]').forEach(el=>el.onclick=()=>questView(opts[+el.dataset.qo][0],n));
  if($('vopen'))$('vopen').onclick=()=>vendorDlg(n);if($('sprez'))$('sprez').onclick=()=>resurrect(false);
  if(n.lines&&!opts.length&&Math.random()<.5)say(n,pick(n.lines));
}
function questView(q,n){
  $('dlgn').textContent=n.name;$('dlgs').textContent='<'+n.title+'>';let b='',r='';
  if(qAvail(q)){b=`<h3>${q.t}${q.elite?' <span style="color:#ffd23a">(Elite)</span>':''}${q.dungeon?' <span style="color:#b65cff">(Verlies)</span>':''}</h3><p>${q.text}</p><div class="obj"><b>Ziel:</b> ${q.obj}: 0/${q.need}<br><b>Belohnung:</b> ${rewText(q)}</div>`;r='<button class="btn" id="qacc">Annehmen</button><button class="btn s" id="qback">Zurück</button>'}
  else if(qComplete(q)&&q.turn===n.id){b=`<h3>${q.t}</h3><p>${q.done}</p><div class="obj"><b>Belohnung:</b> ${rewText(q)}</div>`;r='<button class="btn" id="qdone">Quest abschließen</button>'}
  else{b=`<h3>${q.t}</h3><p>${q.prog}</p><div class="obj">${q.obj}: ${P.qs[q.id]||0}/${q.need}</div>`;r='<button class="btn s" id="qback">Zurück</button>'}
  $('dlgb').innerHTML=b;$('dlgr').innerHTML=r;openPanel('dlg');
  if($('qback'))$('qback').onclick=()=>npcDlg(n);
  if($('qacc'))$('qacc').onclick=()=>{if(Object.keys(P.qs).length>=6)return err('Dein Questlog ist voll.');P.qs[q.id]=0;SFX.quest();logMsg(`Quest angenommen: <b>${q.t}</b>`,'#ffd23a');closePanels();updQuest();save();if(q.id==='wolf'&&P.lvl<=2)msg('Tippe einen Wolf an und greife mit dem großen Knopf an.')};
  if($('qdone'))$('qdone').onclick=()=>{const it=rewardItem(q);if(it&&!addItem(it))return;if(!it){P.pots+=q.rew[1];updBadges()}P.coins+=q.coins;delete P.qs[q.id];P.qdone.push(q.id);delete pendingRew[q.id];logMsg(`Quest abgeschlossen: <b>${q.t}</b>. Du erhältst ${money(q.coins)}${it?' und '+itemLine(it):' und '+q.rew[1]+' Heiltränke'}.`,'#ffd23a');SFX.done();gainXP(q.xp);fct(P.pos,'+'+q.xp+' EP','xp',3.2);closePanels();updQuest();msg('Quest abgeschlossen!');save()};
}
let sellMode=false;
const SHOP=[['Heiltrank',60,()=>P.pots++,()=>P.pots],['Brotlaib',25,()=>P.food++,()=>P.food],['Quellwasser',25,()=>P.drink++,()=>P.drink]];
function vendorDlg(n){n=n||mira;$('dlgn').textContent=n.name;$('dlgs').textContent='<'+n.title+'>';
  let b=`<p>Was darf es sein? Eure Börse: ${money(P.coins)}</p>`+SHOP.map((s,i)=>`<button class="ql" data-buy="${i}"><span style="flex:1"><b>${s[0]}</b> <span class="sub">(Ihr habt ${s[3]()})</span></span><span>${money(s[1])}</span></button>`).join('');
  if(!P.hasMount)b+=`<button class="ql" id="buymount"><span style="flex:1"><b>Zügel des Steppenläufers</b> <span class="sub">Reittier, ab Stufe 3</span></span><span>${money(300)}</span></button>`;
  $('dlgb').innerHTML=b;$('dlgr').innerHTML='<button class="btn" id="vsell">Gegenstände verkaufen</button><button class="btn s" data-close="dlg">Auf Wiedersehen</button>';openPanel('dlg');
  $('dlgb').querySelectorAll('[data-buy]').forEach(el=>el.onclick=()=>{const s=SHOP[+el.dataset.buy];if(P.coins<s[1])return err('Nicht genug Geld.');P.coins-=s[1];s[2]();SFX.loot();updBadges();vendorDlg(n)});
  if($('buymount'))$('buymount').onclick=()=>{if(P.lvl<3)return err('Du musst mindestens Stufe 3 sein.');if(P.coins<300)return err('Nicht genug Geld.');P.coins-=300;P.hasMount=true;SFX.done();logMsg('Du hast einen Steppenläufer erworben! Rufe ihn mit dem Pferde-Knopf unten.','#ffd23a');updBadges();vendorDlg(n);save()};
  $('vsell').onclick=()=>{sellMode=true;openInv()}}

// ================= LOOT / INVENTORY =================
let lootE=null;
function openLoot(e){if(!e.loot.length)return;if(P.mounted)dismount();lootE=e;$('lootn').textContent=e.name;renderLoot();openPanel('loot')}
function renderLoot(){const e=lootE;if(!e||!e.loot.length){closePanels();lootE=null;return}
  $('lootl').innerHTML=e.loot.map((l,i)=>{let ic,nm,col;if(l.coins){ic=svg(ICON.coin);nm=money(l.coins);col='#e8c46a'}else if(l.quest){ic=svg(ICON.quest);nm=esc(l.name)+' <span class="sub">(Questgegenstand)</span>';col='#f2f2f2'}else if(l.pot){ic=svg(ICON.pot);nm='Heiltrank';col='#f2f2f2'}else{ic=svg(l.junk?ICON.junk:ICON[l.slot]);nm=esc(l.name);col=RAR[l.rar].c}
    return `<button class="li" data-li="${i}"><span class="slot" style="border-color:${col};color:${col}">${ic}</span><b style="color:${col}">${nm}</b></button>`}).join('')}
function takeLoot(i){const e=lootE;if(!e)return;const l=e.loot[i];if(!l)return;
  if(l.coins){P.coins+=l.coins;logMsg(`Du erhältst Beute: ${money(l.coins,true)}.`,'#e8c46a')}
  else if(l.quest){const q=QUESTS.find(x=>x.id===l.quest);if(q&&q.id in P.qs&&P.qs[q.id]<q.need){P.qs[q.id]++;msg(`${q.item}: ${P.qs[q.id]}/${q.need}`);if(P.qs[q.id]>=q.need)questReady(q)}}
  else if(l.pot){P.pots++;updBadges();logMsg('Du erhältst Beute: Heiltrank.')}
  else{if(!addItem(l))return;logMsg(`Du erhältst Beute: ${itemLine(l)}.`)}
  SFX.loot();e.loot.splice(i,1);renderLoot();updQuest();save()}
function addItem(it){if(P.bag.length>=16){err('Deine Tasche ist voll.');return false}P.bag.push(it);updBadges();return true}
function updBadges(){$('bagn').textContent=P.bag.length;const b=abEls[6];if(b)b.ct.textContent=P.pots;$('foodn').textContent=P.food+(CL[P.cls].res==='mana'?'/'+P.drink:'');$('bMount').style.opacity=P.hasMount?1:.45;const tp=talPts();$('taln').style.display=tp>0?'block':'none';$('taln').textContent=tp;$('qln').textContent=Object.keys(P.qs).length}
let selItem=null;
function openInv(){renderInv();openPanel('inv')}
function tipHtml(it,eq){const parts=[`<div class="n" style="color:${RAR[it.rar].c}">${esc(it.name)}</div>`];
  if(it.junk)parts.push('<div class="sub">Schrott, für Händler</div>');else{parts.push(`<div class="sub">${SLOTN[it.slot]} · ${RAR[it.rar].n} · Gegenstandsstufe ${it.lvl}</div>`);if(it.dmin)parts.push(`<div>${it.dmin} bis ${it.dmax} Schaden</div>`);if(it.arm)parts.push(`<div>${it.arm} Rüstung</div>`);for(const[k,n]of[['str','Stärke'],['sta','Ausdauer'],['int','Intellekt']])if(it[k])parts.push(`<div class="gn">+${it[k]} ${n}</div>`);
    if(!eq){const cur=P.eq[it.slot];const d=score(it)-score(cur);parts.push(`<div class="${d>=0?'gn':'rd'}">${cur?(d>=0?'Besser als':'Schwächer als')+' angelegt':'Slot ist leer'}</div>`)}}
  parts.push(`<div class="sub">Verkaufswert: ${money(it.val)}</div>`);return parts.join('')}
function renderInv(){
  stats();const c=CL[P.cls];
  $('invsub').textContent=sellMode?'Händlerin Mira kauft deine Gegenstände.':'Tippe einen Gegenstand an, um ihn anzulegen.';
  $('eqs').innerHTML=['waffe','kopf','brust','beine'].map(s=>{const it=P.eq[s];const col=it?RAR[it.rar].c:'#555';return `<div class="eq"><button class="slot${selItem&&selItem.eq===s?' sel':''}" data-eq="${s}" style="border-color:${col};color:${it?col:'#666'}">${svg(ICON[s])}</button><span style="color:${it?col:'#888'}">${it?esc(it.name):SLOTN[s]+': leer'}</span></div>`}).join('');
  const w=P.eq.waffe;
  $('stt').innerHTML=`${esc(P.name)}, Stufe ${P.lvl} ${c.n}<br>Leben ${ST.mhp} · ${c.resN} ${ST.mmp}<br>Stärke ${ST.str} · Ausdauer ${ST.sta} · Intellekt ${ST.int}<br>Rüstung ${ST.arm} · Waffenschaden ${w?w.dmin+' bis '+w.dmax:'2 bis 4'}<br>Proviant: ${P.food} Brot, ${P.drink} Wasser · ${P.pots} Heiltränke`;
  $('bagc').textContent=P.bag.length+'/16';
  let h='';for(let i=0;i<16;i++){const it=P.bag[i];if(!it){h+='<span class="slot"></span>';continue}const col=RAR[it.rar].c;const up=!it.junk&&score(it)>score(P.eq[it.slot]);h+=`<button class="slot${selItem&&selItem.bag===it.id?' sel':''}" data-bag="${it.id}" style="border-color:${col};color:${col}">${svg(it.junk?ICON.junk:ICON[it.slot])}${up?'<em class="gn">▲</em>':''}</button>`}
  $('bagg').innerHTML=h;$('coins').innerHTML=money(P.coins);
  $('selljunk').style.display=sellMode&&P.bag.some(i=>i.junk)?'block':'none';
  const tip=$('tip');
  if(selItem){const it=selItem.eq?P.eq[selItem.eq]:P.bag.find(i=>i.id===selItem.bag);if(!it){selItem=null;tip.classList.remove('on')}else{let btn='';if(selItem.bag){if(!it.junk)btn+='<button class="btn" id="iequip">Anlegen</button>';if(sellMode)btn+=`<button class="btn s" id="isell">Verkaufen</button>`;else btn+='<button class="btn s" id="idel">Wegwerfen</button>'}else btn='<button class="btn s" id="iun">Ablegen</button>';tip.innerHTML=tipHtml(it,!!selItem.eq)+`<div class="row">${btn}</div>`;tip.classList.add('on');
    const q=x=>$(x);if(q('iequip'))q('iequip').onclick=()=>{equip(it)};if(q('isell'))q('isell').onclick=()=>{sell(it)};if(q('idel'))q('idel').onclick=()=>{P.bag=P.bag.filter(i=>i!==it);selItem=null;updBadges();renderInv()};if(q('iun'))q('iun').onclick=()=>{if(P.bag.length>=16)return err('Deine Tasche ist voll.');P.bag.push(it);delete P.eq[selItem.eq];selItem=null;stats();applyLook();updBadges();renderInv()}}}
  else tip.classList.remove('on');
}
function equip(it){if(P.combat&&it.slot!=='waffe')return err('Rüstung kannst du im Kampf nicht wechseln.');const old=P.eq[it.slot];P.bag=P.bag.filter(i=>i!==it);if(old)P.bag.push(old);P.eq[it.slot]=it;selItem=null;stats();applyLook();SFX.click();noise(.2,.2,1500);updBadges();renderInv();logMsg(`Angelegt: ${itemLine(it)}.`);save()}
function sell(it){P.bag=P.bag.filter(i=>i!==it);P.coins+=it.val;SFX.loot();logMsg(`Verkauft: ${itemLine(it)} für ${money(it.val,true)}.`);selItem=null;updBadges();renderInv();save()}
// quest log & talents
function openQl(){const act=QUESTS.filter(q=>q.id in P.qs);$('qlsub').textContent=act.length+' von 6 Quests aktiv';
  $('qlb').innerHTML=act.length?act.map(q=>{const ok=qComplete(q);return `<div class="obj" style="margin-top:8px"><b style="color:#ffd23a">${q.t}</b>${q.elite?' <span class="sub">(Elite)</span>':''}<br><span class="${ok?'gn':''}">${ok?'Erfüllt. Kehre zu '+esc(npcById(q.turn).name)+' zurück.':`${q.obj}: ${P.qs[q.id]}/${q.need}`}</span><p class="sub" style="font-size:14px">${q.text.split('. ').slice(0,2).join('. ')}.</p><button class="btn s" data-ab="${q.id}">Aufgeben</button></div>`}).join(''):'<p>Keine aktiven Quests. Suche nach Figuren mit einem gelben Ausrufezeichen.</p>';
  $('qlb').querySelectorAll('[data-ab]').forEach(b=>b.onclick=()=>{delete P.qs[b.dataset.ab];updQuest();openQl();save()});openPanel('ql')}
function openTal(){const pts=talPts();$('talsub').textContent=P.lvl<3?'Ab Stufe 3 erhältst du mit jeder Stufe einen Talentpunkt.':`${pts} freie Talentpunkte · bis zu 3 Ränge pro Talent`;
  $('talb').innerHTML=TAL[P.cls].map(([k,n,d])=>`<div class="tr"><div><b>${n}</b><br><span class="sub">${d}</span></div><span class="rk">${tl(k)}/3</span><button class="btn" data-tal="${k}" ${pts<1||tl(k)>=3?'disabled style="opacity:.4"':''}>+</button></div>`).join('');
  $('talb').querySelectorAll('[data-tal]').forEach(b=>b.onclick=()=>{if(talPts()<1)return;P.tal[b.dataset.tal]=tl(b.dataset.tal)+1;SFX.quest();stats();updBadges();openTal();save()});openPanel('tal')}

// ================= INPUT =================
const keys={};
let started=false;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();if(k==='tab'){e.preventDefault();if(started)cycleTarget();return}keys[k]=true;if(!started)return;
  if(k>='1'&&k<='7')useAbility(+k-1);if(k===' '){e.preventDefault();jump()}if(k==='f'){interact(nearest())}if(k==='b'||k==='i'){$('inv').classList.contains('on')?closePanels():openInv()}if(k==='l')openQl();if(k==='n')openTal();if(k==='r')toggleMount();if(k==='x')startRest();if(k==='escape'){closePanels();if(P.target)setTarget(null)}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
addEventListener('contextmenu',e=>e.preventDefault());
const joy={id:null,ox:0,oy:0,x:0,y:0};const joyEl=$('joy'),knob=joyEl.firstChild;
const ptrs=new Map();let pinch0=0,cam={yaw:0,pitch:.38,dist:11,tdist:11},camDrag=0;
canvas.addEventListener('pointerdown',e=>{if(!started)return;audioInit();try{canvas.setPointerCapture(e.pointerId)}catch(_){}
  if(e.pointerType!=='mouse'&&joy.id===null&&e.clientX<innerWidth*.45&&e.clientY>innerHeight*.28){joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;joy.x=joy.y=0;joyEl.style.display='block';joyEl.style.left=e.clientX+'px';joyEl.style.top=e.clientY+'px';knob.style.transform='';$('joyhint').style.display='none';return}
  ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now(),mv:0});
  if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y)}});
canvas.addEventListener('pointermove',e=>{if(e.pointerId===joy.id){let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy;const d=Math.hypot(dx,dy),R=55;if(d>R){dx*=R/d;dy*=R/d}joy.x=dx/R;joy.y=dy/R;knob.style.transform=`translate(${dx}px,${dy}px)`;return}
  const p=ptrs.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;p.mv+=Math.abs(dx)+Math.abs(dy);
  if(ptrs.size===1){cam.yaw-=dx*.0075;cam.pitch=clamp(cam.pitch+dy*.005,-.15,1.25);camDrag=.6}
  else if(ptrs.size===2){const[a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0){cam.tdist=clamp(cam.tdist*pinch0/d,4,22)}pinch0=d}});
function ptrEnd(e){if(e.pointerId===joy.id){joy.id=null;joy.x=joy.y=0;joyEl.style.display='none';return}const p=ptrs.get(e.pointerId);if(!p)return;ptrs.delete(e.pointerId);pinch0=0;if(e.type==='pointerup'&&p.mv<12&&performance.now()-p.t<400)tap(e.clientX,e.clientY)}
canvas.addEventListener('pointerup',ptrEnd);canvas.addEventListener('pointercancel',ptrEnd);
canvas.addEventListener('wheel',e=>{cam.tdist=clamp(cam.tdist*(1+e.deltaY*.001),4,22)},{passive:true});
function jump(){if(P.dead||!P.ground||P.swim||P.rootT>0)return;if(P.rest)stopRest();P.vy=P.mounted?9.5:8.5;P.ground=false}
const abEls=[];
function buildBar(){const bar=$('bar');bar.innerHTML='';abEls.length=0;
  const mk=(html,cls,fn,a,b)=>{const el=document.createElement('button');el.className='ab '+(cls||'');el.innerHTML=html;if(a){el.style.setProperty('--a',a);el.style.setProperty('--b',b)}el.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();el.classList.add('pr');fn()});const up=()=>el.classList.remove('pr');el.addEventListener('pointerup',up);el.addEventListener('pointerleave',up);el.addEventListener('pointercancel',up);bar.appendChild(el);return el};
  AB.forEach((a,i)=>{const el=mk(svg(a.ic)+`<span class="kb">${i+1}</span><span class="ct">${a.k==='trank'?P.pots:P.lvl<a.lvl?'St. '+a.lvl:''}</span><span class="cd"></span>`,P.lvl<a.lvl?'lock':'',()=>useAbility(i),a.a,a.b);el.setAttribute('aria-label',a.n);el.title=a.n+': '+(a.d||'');abEls.push({el,cd:el.querySelector('.cd'),ct:el.querySelector('.ct'),a,last:''})});
  const j=mk('<svg viewBox="0 0 24 24"><path d="M12 3l8 9h-5v9H9v-9H4z"/></svg>','ib2',jump);j.setAttribute('aria-label','Springen');abEls.jump=j;
  const t=mk('<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm-1 3v3H8v2h3v3h2v-3h3v-2h-3V8z"/></svg>','ib2',cycleTarget);t.setAttribute('aria-label','Nächstes Ziel');abEls.tgt=t;
  layoutBar()}
function layoutBar(){if(!abEls.length)return;const k=clamp((innerHeight-140)/270,.62,1.12),c=66*k,B=16;
  const put=(el,ang,R,s)=>{const a=ang*Math.PI/180;el.style.width=el.style.height=s*k+'px';el.style.right=(c+R*k*Math.cos(a))+'px';el.style.bottom=(c+B+R*k*Math.sin(a))+'px'};
  put(abEls[0].el,0,0,90);const R1=114,R2=190;
  put(abEls[1].el,0,R1,58);put(abEls[2].el,30,R1,58);put(abEls[3].el,60,R1,58);put(abEls[4].el,90,R1,58);
  put(abEls.jump,-12,R2,52);put(abEls[5].el,14,R2,58);put(abEls[6].el,40,R2,50);put(abEls.tgt,66,R2,50)}
addEventListener('resize',resize);
document.addEventListener('click',e=>{const c=e.target.closest('[data-close]');if(c){closePanels();return}
  const li=e.target.closest('[data-li]');if(li){takeLoot(+li.dataset.li);return}
  const b=e.target.closest('[data-bag]');if(b){const id=+b.dataset.bag;selItem=selItem&&selItem.bag===id?null:{bag:id};renderInv();return}
  const q=e.target.closest('[data-eq]');if(q){if(P.eq[q.dataset.eq]){selItem={eq:q.dataset.eq};renderInv()}return}});
$('lootall').onclick=()=>{while(lootE&&lootE.loot.length){const n=lootE.loot.length;takeLoot(0);if(lootE&&lootE.loot.length===n)break}};
$('selljunk').onclick=()=>{let s=0;P.bag=P.bag.filter(i=>{if(i.junk){s+=i.val;return false}return true});P.coins+=s;SFX.loot();logMsg(`Schrott verkauft für ${money(s,true)}.`);updBadges();renderInv();save()};
$('bBag').onclick=()=>{$('inv').classList.contains('on')?closePanels():(sellMode=dist2(mira.pos,P.pos)<7,openInv())};
$('bQl').onclick=()=>{$('ql').classList.contains('on')?closePanels():openQl()};
$('bTal').onclick=()=>{$('tal').classList.contains('on')?closePanels():openTal()};
$('talreset').onclick=()=>{P.tal={};stats();updBadges();openTal();save()};
$('bMenu').onclick=()=>{$('confirmReset').style.display='none';openPanel('menu')};
for(const[id,fn]of[['bRest',startRest],['bMount',toggleMount],['bRune',useRune]])$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audioInit();fn()});
$('mSnd').onclick=()=>{muted=!muted;$('mSnd').textContent='Ton: '+(muted?'aus':'an');if(master)master.gain.value=muted?0:.55;save()};
$('mGfx').textContent='Grafik: '+(HI?'Hoch':'Niedrig');$('mGfx').onclick=()=>{try{localStorage.setItem('valdren-gfx',HI?'niedrig':'hoch')}catch(_){}save();location.reload()};
$('mMus').onclick=()=>{musOn=!musOn;$('mMus').textContent='Musik: '+(musOn?'an':'aus');if(musG)musG.gain.value=musOn?.32:0;save()};
$('mFs').onclick=()=>{const d=document.documentElement;try{const r=document.fullscreenElement?document.exitFullscreen():(d.requestFullscreen||d.webkitRequestFullscreen).call(d);if(r&&r.catch)r.catch(()=>err('Vollbild ist hier nicht erlaubt.'))}catch(_){err('Vollbild ist hier nicht erlaubt.')}};
$('mReset').onclick=()=>{$('confirmReset').style.display='block'};
$('mReset2').onclick=()=>{try{localStorage.removeItem(SKEY);localStorage.removeItem('valdren-save-1')}catch(_){}resetting=true;location.reload()};
$('act').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();interact(nearest())});
$('rez').onclick=releaseSpirit;
$('qt').onclick=()=>openQl();

// ================= SAVE =================
const SKEY='valdren-save-2';let resetting=false;
function saveObj(){return{v:2,cls:P.cls,name:P.name,lvl:P.lvl,xp:P.xp,coins:P.coins,pots:P.pots,food:P.food,drink:P.drink,bag:P.bag,eq:P.eq,qs:P.qs,qdone:P.qdone,tal:P.tal,hasMount:P.hasMount,runeCd:Math.round(P.runeCd),pos:[+P.pos.x.toFixed(1),+P.pos.z.toFixed(1)],hp:Math.round(P.hp),mp:Math.round(P.mp),iid,yaw:cam.yaw,muted,musOn,ghost:P.ghost||P.dead}}
function save(){if(resetting||!P.chosen)return;try{localStorage.setItem(SKEY,JSON.stringify(saveObj()))}catch(_){}}
function migrate(d){if(!d)return null;if(d.v===2)return d;if(d.v===1){const ids=['wolf','hauer','moor','gnarz'];const qdone=ids.slice(0,d.q);const qs={};if(d.qst===1&&ids[d.q])qs[ids[d.q]]=d.qn;return{...d,v:2,cls:'runenklinge',name:'Abenteurer',qs,qdone,tal:{},food:2,drink:2}}return null}
function load(d){d=migrate(d);if(!d)return false;P.chosen=true;Object.assign(P,{cls:CL[d.cls]?d.cls:'runenklinge',name:d.name||'Abenteurer',lvl:d.lvl,xp:d.xp,coins:d.coins,pots:d.pots??3,food:d.food||0,drink:d.drink||0,bag:d.bag||[],eq:d.eq||{},qs:d.qs||{},qdone:d.qdone||[],tal:d.tal||{},hasMount:!!d.hasMount,runeCd:d.runeCd||0});
  AB=ABS[P.cls];makePM();iid=d.iid||500;if(d.pos)P.pos.set(d.pos[0],0,d.pos[1]);if(d.ghost)P.pos.set(GY.x+2,0,GY.z+2);if(P.pos.x>600&&!inRect(P.pos.x,P.pos.z,1))P.pos.set(1000,0,1008);
  stats();P.hp=d.hp>0&&!d.ghost?d.hp:ST.mhp*.5;P.mp=d.mp??ST.mmp;cam.yaw=d.yaw??cam.yaw;muted=!!d.muted;musOn=d.musOn!==false;$('mSnd').textContent='Ton: '+(muted?'aus':'an');$('mMus').textContent='Musik: '+(musOn?'an':'aus');return true}

// ================= HUD UPDATE =================
function updTargetFrame(force){const t=P.target,tf=$('tf');if(!t){tf.classList.remove('on');selRing.visible=false;return}
  tf.classList.add('on');tf.classList.toggle('elite',!!t.elite);
  if(force||tf.dataset.n!==t.name){tf.dataset.n=t.name;$('tnm').textContent=t.name;$('tpor').firstChild.textContent=t.name[0];const col=t.npc?'#3a8a3a':t.hostile||t.state==='fight'?'#8a2a2a':'#8a7a1a';$('tpor').style.background=`radial-gradient(circle at 40% 35%,${col},#1a1414)`}
  const lv=$('tlv');const lt=t.npc?'':(t.lvl-P.lvl>=9?'??':String(t.lvl));setT(lv,lt||'NPC');lv.style.color=t.npc?'#7dff7a':levelCol(t.lvl);
  if(t.npc){setW($('thpb'),100);setT($('thpt'),t.title)}else{setW($('thpb'),t.hp/t.maxHp*100);setT($('thpt'),t.dead?'Tot':Math.ceil(t.hp)+' / '+t.maxHp)}
  $('tnm').style.color=t.npc?'#7dff7a':t.hostile||t.state==='fight'?'#ff6a5a':'#ffd23a';
  const tc=$('tcast');if(t.cast&&!t.dead){tc.classList.add('on');setW($('tcb'),t.cast.t/t.cast.dur*100);setT($('tct'),t.cast.n)}else tc.classList.remove('on');
  const cps=$('cps');cps.style.display=P.cls==='schatten'&&!t.npc?'flex':'none';if(P.cls==='schatten')[...cps.children].forEach((c,i)=>c.classList.toggle('on',i<P.cp))}
function updQuest(){const el=$('qt');const act=QUESTS.filter(q=>q.id in P.qs);
  if(!act.length){const any=QUESTS.some(qAvail);el.innerHTML=any?`<h4>Neue Aufgaben</h4><p>Suche Figuren mit gelbem „!“ im Lager.</p>`:''}
  else el.innerHTML=act.slice(0,4).map(q=>{const ok=qComplete(q);return `<h4>${q.t}</h4><p class="${ok?'ok':''}">${ok?'Erfüllt. Zurück zu '+esc(npcById(q.turn).name.split(' ').pop()):`- ${q.obj}: ${P.qs[q.id]}/${q.need}`}</p>`}).join('');
  updMarkers();updBadges()}
// minimap
const mapC=document.createElement('canvas');mapC.width=mapC.height=256;
{const g=mapC.getContext('2d'),img=g.createImageData(256,256);for(let j=0;j<256;j++)for(let i=0;i<256;i++){const x=i/256*440-220,z=j/256*440-220,h=H(x,z);let c=groundCol(x,z,h);if(h<WL-.2&&Math.hypot(x-LAKE.x,z-LAKE.z)<40)c=new T.Color('#3a6a78');c=c.clone().convertLinearToSRGB();const o=(j*256+i)*4;img.data[o]=c.r*255;img.data[o+1]=c.g*255;img.data[o+2]=c.b*255;img.data[o+3]=255}g.putImageData(img,0,0);g.fillStyle='rgba(20,40,15,.55)';for(const t of trees){g.beginPath();g.arc((t.x+220)/440*256,(t.z+220)/440*256,1,0,7);g.fill()}g.fillStyle='#5a3a2a';for(const[x,z]of[[-11,-7],[11,-9],[-12,8]])g.fillRect((x+220)/440*256-2,(z+220)/440*256-2,4,4)}
const mmx=$('mmc').getContext('2d');
function edgeArrow(g,W,R,x,z,col){const dx=x-P.pos.x,dz=z-P.pos.z;if(Math.hypot(dx,dz)<=R)return false;const a=Math.atan2(dz,dx);g.fillStyle=col;g.strokeStyle='#000';g.lineWidth=2;g.save();g.translate(W/2+Math.cos(a)*(W/2-14),W/2+Math.sin(a)*(W/2-14));g.rotate(a);g.beginPath();g.moveTo(11,0);g.lineTo(-7,-8);g.lineTo(-7,8);g.closePath();g.stroke();g.fill();g.restore();return true}
function drawMinimap(){const W=244,R=62,sc=256/440,g=mmx;g.save();g.clearRect(0,0,W,W);g.beginPath();g.arc(W/2,W/2,W/2,0,7);g.clip();
  const k=W/(R*2),m=(x,z)=>[W/2+(x-P.pos.x)*k,W/2+(z-P.pos.z)*k];
  if(P.inDun){g.fillStyle='#14110e';g.fillRect(0,0,W,W);g.fillStyle='#4a4036';for(const r of DR){const[a,b]=m(r[0],r[2]);g.fillRect(a,b,(r[1]-r[0])*k,(r[3]-r[2])*k)}}
  else{const px=(P.pos.x+220)*sc,pz=(P.pos.z+220)*sc,rr=R*sc;g.drawImage(mapC,px-rr,pz-rr,rr*2,rr*2,0,0,W,W);if(P.ghost)g.fillStyle='rgba(120,160,200,.35)',g.fillRect(0,0,W,W)}
  for(const q of QUESTS){if(!(q.id in P.qs)||qComplete(q)||P.inDun)continue;const[ax,az]=m(q.area[0],q.area[1]);g.fillStyle='rgba(255,210,58,.2)';g.strokeStyle='rgba(255,210,58,.7)';g.lineWidth=2;g.beginPath();g.arc(ax,az,q.area[2]*k,0,7);g.fill();g.stroke()}
  if(!P.ghost)for(const e of enemies){if(e.dead||e.K.critter)continue;const[x,z]=m(e.pos.x,e.pos.z);if(Math.hypot(x-W/2,z-W/2)>W/2-6)continue;g.fillStyle=e.state==='fight'?'#ff2a2a':e.hostile?'#e04a3a':'#ffd23a';g.beginPath();g.arc(x,z,e.elite?7:4.5,0,7);g.fill()}
  for(const o of objs){if(o.kind!=='node'||o.hidden)continue;const q=QUESTS.find(x=>x.gather===o.q);if(!q||!(q.id in P.qs)||qComplete(q))continue;const[x,z]=m(o.pos.x,o.pos.z);if(Math.hypot(x-W/2,z-W/2)>W/2-6)continue;g.fillStyle=o.q==='kraut'?'#6ad8ff':'#ffe07a';g.beginPath();g.arc(x,z,4,0,7);g.fill()}
  {const[x,z]=m(ENT.x,ENT.z);if(Math.hypot(x-W/2,z-W/2)<W/2-8){g.fillStyle='#9a7aff';g.beginPath();g.arc(x,z,7,0,7);g.fill();g.strokeStyle='#000';g.stroke()}}
  for(const n of npcs){if(n.spirit&&!P.ghost)continue;const[x,z]=m(n.pos.x,n.pos.z);if(Math.hypot(x-W/2,z-W/2)>W/2-6)continue;if(n.markC){g.font='900 26px Georgia';g.textAlign='center';g.fillStyle=n.markC==='g'?'#bbb':'#ffd23a';g.strokeStyle='#000';g.lineWidth=4;const ch=n.markC==='!'?'!':'?';g.strokeText(ch,x,z+9);g.fillText(ch,x,z+9)}else{g.fillStyle=n.spirit?'#bfe8ff':'#ffe9a0';g.beginPath();g.arc(x,z,3.5,0,7);g.fill()}}
  if(P.ghost&&P.corpse){const tx=P.corpse.dun?ENT.x:P.corpse.x,tz=P.corpse.dun?ENT.z:P.corpse.z;if(!edgeArrow(g,W,R,tx,tz,'#bfe8ff')){const[x,z]=m(tx,tz);g.font='900 24px Georgia';g.textAlign='center';g.fillStyle='#fff';g.fillText('✝',x,z+8)}}
  else if(!P.inDun)for(const n of npcs)if(n.markC==='?'||n.markC==='!'){if(edgeArrow(g,W,R,n.pos.x,n.pos.z,'#ffd23a'))break}
  g.save();g.translate(W/2,W/2);g.rotate(Math.PI-P.rot);g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=3;g.beginPath();g.moveTo(0,-13);g.lineTo(9,10);g.lineTo(0,5);g.lineTo(-9,10);g.closePath();g.stroke();g.fill();g.restore();
  g.restore();g.font='800 20px Cinzel,serif';g.fillStyle='#ffe9a0';g.strokeStyle='#000';g.lineWidth=4;g.textAlign='center';g.strokeText('N',W/2,24);g.fillText('N',W/2,24)}
let curZone='';function zoneAt(x,z){for(const[n,zx,zz,r]of ZONES)if(Math.hypot(x-zx,z-zz)<r)return n;return 'Dornfeldtal'}

// ================= MAIN UPDATE =================
let now=0,mmT=0,saveT=0,ambT=5;
function updPlayer(dt){
  const a=P.anim;const cl=CL[P.cls];
  if(P.dead){animModel(pm,a,dt,now);return}
  let f=-joy.y,s=joy.x;if(keys.w||keys.arrowup)f=1;if(keys.s||keys.arrowdown)f=-1;if(keys.a||keys.arrowleft)s=-1;if(keys.d||keys.arrowright)s=1;
  let len=Math.hypot(f,s);if(len>1){f/=len;s/=len;len=1}if(len<.12)len=0;
  if(P.rootT>0){P.rootT-=dt;len=0;if(P.rootT<=0)rmBuff('root')}
  const fx=-Math.sin(cam.yaw),fz=-Math.cos(cam.yaw),rx=Math.cos(cam.yaw),rz=-Math.sin(cam.yaw);
  const gy=H(P.pos.x,P.pos.z);P.swim=!P.inDun&&gy<WL-1.15;if(P.swim&&P.mounted)dismount();
  let spd=P.swim?4.5:P.ghost?9.5:P.mounted?13.5:7.6;
  const ox=P.pos.x,oz=P.pos.z;
  if(P.charge){const t=P.charge.t;P.charge.time+=dt;const d=t&&!t.dead?dist2(P.pos,t.pos):0;if(!t||t.dead||d<t.r+1.4||P.charge.time>1.2){P.charge=null;if(t&&!t.dead){const c=crit();dmgEnemy(t,(6+P.lvl*1.8+ST.str*.3)*(c?1.7:1)*dmul(),c);t.stun=1.6;t.cast=null;fct(t.pos,'Betäubt','mi',t.h+.6);P.anim.atk=.38}}else{const dx=(t.pos.x-P.pos.x)/d,dz=(t.pos.z-P.pos.z)/d;P.pos.x+=dx*34*dt;P.pos.z+=dz*34*dt;P.rot=Math.atan2(dx,dz);emit(P.pos.x,P.pos.y+1,P.pos.z,'#8ad0ff',3,{sp:.5,up:1,size:.5,life:.35})}}
  else if(len>0){
    const vx=(fx*f+rx*s)*spd*len,vz=(fz*f+rz*s)*spd*len;P.pos.x+=vx*dt;P.pos.z+=vz*dt;P.rot=Math.atan2(vx,vz);
    if(P.cast){P.cast=null;P.anim.cast=0;err('Unterbrochen.')}
    if(P.rest)stopRest();
    if(camDrag<=0&&f>-.3&&!keys.a&&!keys.d){cam.yaw+=angD(cam.yaw,P.rot+Math.PI)*dt*.9*Math.max(0,f)}
    if(P.mounted&&Math.random()<dt*3.5)SFX.hoof();
  }
  if(!P.charge&&len===0&&P.target&&!P.target.npc&&!P.target.dead&&(P.auto||P.cast))P.rot+=angD(P.rot,Math.atan2(P.target.pos.x-P.pos.x,P.target.pos.z-P.pos.z))*Math.min(1,dt*10);
  if(P.inDun)dunClamp(P.pos,ox,oz,.8);else{collide(P.pos,.5);const lr=Math.hypot(P.pos.x,P.pos.z);if(lr>176){P.pos.x*=176/lr;P.pos.z*=176/lr}}
  const g2=groundY(P.pos.x,P.pos.z);
  P.vy-=24*dt;P.pos.y+=P.vy*dt;if(P.pos.y<=g2){P.pos.y=g2;P.vy=0;P.ground=true}else if(P.pos.y-g2>.3)P.ground=false;
  if(P.ground&&P.vy===0)P.pos.y=g2;
  a.walk=P.charge?1.6:P.mounted?0:len;a.swim=P.swim;a.air=!P.ground&&!P.mounted;a.sit=P.mounted?'chair':P.rest?'floor':null;a.gather=!!(P.cast&&P.cast.i==='gather');
  if(P.mounted){mountM.g.position.copy(P.pos);mountM.g.rotation.y+=angD(mountM.g.rotation.y,P.rot)*Math.min(1,dt*10);mountA.walk=len*1.3;animModel(mountM,mountA,dt,now);pm.g.position.set(P.pos.x,P.pos.y+SEAT,P.pos.z);pm.g.rotation.y=mountM.g.rotation.y}
  else{pm.g.position.copy(P.pos);pm.g.rotation.y+=angD(pm.g.rotation.y,P.rot)*Math.min(1,dt*14)}
  animModel(pm,a,dt,now);
  P.shadow.position.set(P.pos.x,g2+.06,P.pos.z);P.shadow.scale.set(P.mounted?2.4:1.6,1,P.mounted?3:1.6);
  // timers
  P.gcd=Math.max(0,P.gcd-dt);for(let i=0;i<P.cds.length;i++)P.cds[i]=Math.max(0,P.cds[i]-dt);P.runeCd=Math.max(0,P.runeCd-dt);
  if(P.cast){P.cast.t+=dt;const k=typeof P.cast.i==='number'?AB[P.cast.i].k:P.cast.i;if(Math.random()<.5)emit(P.pos.x+Math.sin(P.rot)*.7,P.pos.y+2.2,P.pos.z+Math.cos(P.rot)*.7,k==='licht'?'#e8ffb0':k==='arkan'||k==='rune'?'#c8a8ff':k==='gather'?'#8ae8ff':'#ffa040',1,{sp:.5,up:1,size:.35,life:.4});if(P.cast.t>=P.cast.dur)finishCast()}
  // auto attack
  const t=P.target;if(t&&t.dead&&P.auto)P.auto=false;
  P.swingT-=dt;
  if(P.auto&&t&&!t.dead&&!t.npc&&!P.cast&&!P.charge&&!P.ghost){const d=dist2(P.pos,t.pos)-t.r*.5;if(d<=3.6&&P.swingT<=0){P.swingT=cl.sw;P.anim.atk=.38;SFX.swing();const c=crit();const m=dmul();setTimeout(()=>{if(!t.dead&&!P.dead){if(Math.random()<.05){fct(t.pos,'Verfehlt','mi',t.h)}else{dmgEnemy(t,(wdmg()+ST.str*.35)*cl.am*(c?1.7:1)*m,c);gainRes(c?15:9)}}},140)}}
  // combat, regen, resources
  P.combat=!P.ghost&&enemies.some(e=>e.state==='fight');
  const ooc=!P.combat&&now-P.lastCombat>4500;
  if(!P.ghost){
    let hr=ooc?ST.mhp*.03:ST.mhp*.002;if(P.rest&&P.rest.f)hr+=ST.mhp*.07;P.hp=Math.min(ST.mhp,P.hp+hr*dt);
    if(cl.res==='mana'){let mr=ooc?ST.mmp*.045:ST.mmp*.012+ST.int*.03;if(P.rest&&P.rest.d)mr+=ST.mmp*.07;P.mp=Math.min(ST.mmp,P.mp+mr*dt)}
    else if(cl.res==='energie')P.mp=Math.min(100,P.mp+10*(1+tl('spec')*.08)*dt);
    else if(ooc)P.mp=Math.max(0,P.mp-2.5*dt);
    if(P.rest){P.rest.t+=dt;if(P.rest.t>18||(P.hp>=ST.mhp&&(cl.res!=='mana'||P.mp>=ST.mmp)&&P.rest.t>10))stopRest()}
  }
  // ghost: corpse beam
  if(P.ghost&&P.corpse){const cx=P.corpse.dun?ENT.x:P.corpse.x,cz=P.corpse.dun?ENT.z:P.corpse.z;corpseBeam.visible=!P.inDun;corpseBeam.position.set(cx,groundY(cx,cz),cz)}
}
const FR=new T.Frustum(),FRM=new T.Matrix4(),FRS=new T.Sphere();function updFrustum(){FRM.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);FR.setFromProjectionMatrix(FRM)}
function inView(p,r){FRS.center.set(p.x,p.y+r*.5,p.z);FRS.radius=r;return FR.intersectsSphere(FRS)}
function updEnemy(e,dt){
  const m=e.model;
  if(e.dead){e.deadT+=dt;animModel(m,e.anim,dt,now);if(e.loot.length&&Math.random()<dt*4)emit(e.pos.x+rnd(-.5,.5),e.pos.y+1,e.pos.z+rnd(-.5,.5),'#ffe680',1,{sp:.3,up:1.2,g:0,size:.35,life:.8});
    const gone=e.removeMe?0:(e.loot.length?75:22);
    if(e.deadT>gone){m.g.visible=false;e.shadow.visible=false;if(lootE===e)closePanels();if(P.target===e)setTarget(null);if(e.temp){e.removeMe=true;return}if(e.deadT>gone+(e.K.dun?240:e.K.critter?20:15)+(e.K.boss?60:0)){respawn(e)}}
    else{m.g.position.copy(e.pos);if(e.deadT>gone-3)m.g.position.y-=(e.deadT-(gone-3))*.6}
    e.plate.el.style.display='none';e.plate.vis=false;return}
  const dx=P.pos.x-e.pos.x,dz=P.pos.z-e.pos.z,d=Math.hypot(dx,dz);
  e.stun=Math.max(0,e.stun-dt);e.root=Math.max(0,e.root-dt);e.slow=Math.max(0,e.slow-dt);
  for(let i=e.dots.length-1;i>=0;i--){const o=e.dots[i];o.t-=dt;if(o.t<=0){o.t=2;o.left--;dmgEnemy(e,o.per,false,'dot');emit(e.pos.x,e.pos.y+e.h*.6,e.pos.z,o.col,4,{sp:1,up:2,size:.3,life:.4});if(e.dead)return;if(o.left<=0)e.dots.splice(i,1)}}
  let mv=0,spd=e.K.spd*(e.slow>0?.55:1);const ghostOrDead=P.dead||P.ghost;
  if(e.state==='idle'||e.state==='wander'){
    const ar=clamp(11+(e.lvl-P.lvl)*1.5,4,18)+(e.K.boss?6:0)-(P.mounted?0:0);
    if(e.hostile&&!ghostOrDead&&d<ar&&Math.abs(P.pos.y-e.pos.y)<7)engage(e);
    else{e.wT-=dt;if(e.state==='idle'&&e.wT<=0){e.state='wander';const a=Math.random()*6.28,r=Math.random()*(e.K.dun?2:7);e.to={x:e.spawn.x+Math.cos(a)*r,z:e.spawn.z+Math.sin(a)*r}}
      if(e.state==='wander'){const tx=e.to.x-e.pos.x,tz=e.to.z-e.pos.z,td=Math.hypot(tx,tz);if(td<.5){e.state='idle';e.wT=rnd(3,9)}else{e.rot=Math.atan2(tx,tz);mv=spd*.3}}}
  }
  if(e.state==='flee'){e.fleeT-=dt;e.rot=Math.atan2(-dx,-dz);mv=spd*(e.K.critter?1:.7);if(e.fleeT<=0){e.state=e.K.critter?'evade':'fight'}}
  if(e.state==='evade'){const tx=e.spawn.x-e.pos.x,tz=e.spawn.z-e.pos.z,td=Math.hypot(tx,tz);e.hp=Math.min(e.maxHp,e.hp+e.maxHp*dt*.5);if(td<1){e.state='idle';e.wT=rnd(2,5);e.hp=e.maxHp;e.fled=false;e.summoned=false}else{e.rot=Math.atan2(tx,tz);mv=spd*1.3}}
  if(e.state==='fight'){
    if(ghostOrDead){evade(e)}
    else if(Math.hypot(e.pos.x-e.spawn.x,e.pos.z-e.spawn.z)>(e.K.leash||(e.K.dun?32:52))){evade(e);if(P.target===e)P.auto=false}
    else{
      const face=Math.atan2(dx,dz);
      if(e.cast){if(e.stun>0){e.cast=null;e.anim.cast=0;tele.visible=false}else{e.cast.t+=dt;e.rot=face;e.anim.cast=1;const ab=e.cast.ab;
        if(ab.type==='aoe'){tele.visible=true;tele.material.color.set(ab.col);tele.position.set(e.pos.x,e.pos.y+.15,e.pos.z);const k=e.cast.t/e.cast.dur;tele.scale.setScalar(ab.aoe*(.3+.7*k));tele.material.opacity=.2+.25*Math.abs(Math.sin(now*.012))}
        if(e.cast.t>=e.cast.dur){e.anim.cast=0;e.cast=null;
          if(ab.type==='aoe'){tele.visible=false;ringFx(e.pos.x,e.pos.z,ab.col,1,ab.aoe,.5);SFX.crit();if(d<ab.aoe)hurtPlayer(e.dmg*ab.m,e,'phys');else fct(P.pos,'Ausgewichen!','mi',2.6)}
          else if(ab.type==='root'){if(d<ab.range){P.rootT=3;addBuff('root',3);fct(P.pos,'Verwurzelt','mi',2.8);hurtPlayer(e.dmg*ab.m,e,'nature');emit(P.pos.x,P.pos.y+.3,P.pos.z,ab.col,20,{sp:2,up:3,size:.4,life:.6,spread:.8})}}
          else{const s=new T.Sprite(new T.SpriteMaterial({map:dotTex,color:ab.col,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));s.scale.setScalar(1.1);s.position.set(e.pos.x,e.pos.y+2.2,e.pos.z);scene.add(s);projs.push({s,t:P,spd:20,col:ab.col,hit:()=>{hurtPlayer(e.dmg*ab.m,e,'nature');emit(P.pos.x,P.pos.y+1.2,P.pos.z,ab.col,12,{sp:3,up:3,size:.45,life:.4})}})}}}
      }else if(e.stun<=0){
        e.rot=face;e.atkT-=dt*(e.slow>0?.7:1);
        const abs=e.K.abils||[];for(let i=0;i<abs.length;i++){e.abT[i]-=dt;const ab=abs[i];if(!e.cast&&e.abT[i]<=0&&d<=ab.range){e.cast={t:0,dur:ab.cast,n:ab.n,ab};e.abT[i]=ab.cd;if(ab.warn){warn(ab.warn);SFX.howl()}break}}
        const reach=1.9+e.r*.6+.6;const want=e.K.ranged&&d<e.K.ranged+1?(d<reach?0:-1):d>reach-.4?1:0;
        if(want===1&&e.root<=0)mv=spd;
        if(d<=reach+.3&&e.atkT<=0&&!e.cast){e.atkT=e.aspd;e.anim.atk=.38;setTimeout(()=>{if(!e.dead&&e.state==='fight'&&dist2(e.pos,P.pos)<=reach+1.2)hurtPlayer(e.dmg*rnd(.8,1.2))},170)}
      }
    }
  }
  if(mv>0){const ox=e.pos.x,oz=e.pos.z;e.pos.x+=Math.sin(e.rot)*mv*dt;e.pos.z+=Math.cos(e.rot)*mv*dt;if(e.K.dun)dunClamp(e.pos,ox,oz,1);else if(Math.hypot(e.pos.x-LAKE.x,e.pos.z-LAKE.z)<26){const a=Math.atan2(e.pos.z-LAKE.z,e.pos.x-LAKE.x);e.pos.x=LAKE.x+Math.cos(a)*26;e.pos.z=LAKE.z+Math.sin(a)*26}}
  e.pos.y=groundY(e.pos.x,e.pos.z);
  e.anim.walk=mv>0?mv/7:0;
  m.g.position.copy(e.pos);m.g.rotation.y+=angD(m.g.rotation.y,e.rot)*Math.min(1,dt*10);
  m.g.visible=d<130&&(d<14||inView(e.pos,e.h*1.2));
  if(d<120){if(e.K.critter&&e.state==='idle'&&!(e.anim.eat>0)&&Math.random()<dt*.08)e.anim.eat=rnd(3,6);animModel(m,e.anim,dt,now)}
  if(e.flash>0){e.flash-=dt;m.setEm(.6,.6,.6)}else if(e.root>0)m.setEm(.1,.25,.45);else if(e.dots.length)m.setEm(.15,.06,0);else m.setEm(0,0,0);
  e.shadow.position.set(e.pos.x,e.pos.y+.06,e.pos.z);
}
function respawn(e){e.dead=false;e.anim.dead=false;e.anim.dk=0;e.anim.noDeath=0;e.anim.atkOn=0;e.model.g.rotation.z=0;e.model.busy=0;e.model.g.visible=true;e.shadow.visible=true;e.pos.set(e.spawn.x,H(e.spawn.x,e.spawn.z),e.spawn.z);e.state='idle';e.wT=rnd(1,4);e.loot=[];e.summoned=false;e.fled=false;e.cast=null;e.dots=[];e.stun=e.root=e.slow=0;setStats(e)}
function updProjs(dt){for(let i=projs.length-1;i>=0;i--){const p=projs[i];const tp=p.t.pos,ty=tp.y+(p.t.h||2)*.5;const dx=tp.x-p.s.position.x,dy=ty-p.s.position.y,dz=tp.z-p.s.position.z,d=Math.hypot(dx,dy,dz);
  if(d<.8||(p.t.dead&&p.t!==P)||d>80){if(d<.8&&(!p.t.dead||p.t===P))p.hit();scene.remove(p.s);p.s.material.dispose();projs.splice(i,1);continue}
  const st=Math.min(d,p.spd*dt);p.s.position.x+=dx/d*st;p.s.position.y+=dy/d*st;p.s.position.z+=dz/d*st;emit(p.s.position.x,p.s.position.y,p.s.position.z,p.col,2,{sp:.4,up:.5,g:0,size:.55,life:.3,spread:.1})}}
function updCamera(dt){sun.position.copy(SUNDIR).multiplyScalar(120).add(P.pos);sun.target.position.copy(P.pos);sun.target.updateMatrixWorld();cam.dist=lerp(cam.dist,P.inDun?Math.min(cam.tdist,9):cam.tdist,Math.min(1,dt*8));camDrag-=dt;
  const ty=P.pos.y+(P.mounted?3.1:2.1);const cp=Math.cos(cam.pitch);let cx=P.pos.x+Math.sin(cam.yaw)*cp*cam.dist,cz=P.pos.z+Math.cos(cam.yaw)*cp*cam.dist,cy=ty+Math.sin(cam.pitch)*cam.dist;
  const gh=groundY(cx,cz)+.7;if(cy<gh)cy=gh;if(P.inDun){cy=Math.min(cy,7.8);if(!inRect(cx,cz,-1.5)){for(let s=cam.dist;s>2;s-=.5){cx=P.pos.x+Math.sin(cam.yaw)*cp*s;cz=P.pos.z+Math.cos(cam.yaw)*cp*s;if(inRect(cx,cz,-1.5))break}}}
  camera.position.set(cx,cy,cz);camera.lookAt(P.pos.x,ty,P.pos.z);sky.position.copy(camera.position)}
function updPlates(){
  const all=[...enemies,...npcs];
  for(const o of all){const pl=o.plate;if(o.removeMe||o.dead||(o.spirit&&!P.ghost&&dist2(o.pos,P.pos)>12)||(P.ghost&&!o.npc)||(o.K&&o.K.critter&&P.target!==o)){if(pl.vis){pl.el.style.display='none';pl.vis=false}continue}
    const d=dist2(o.pos,P.pos);const show=d<(o.npc?26:38)||P.target===o;const s=show?scr(o.pos.x,o.pos.y+o.h+.35,o.pos.z):null;
    if(!s){if(pl.vis){pl.el.style.display='none';pl.vis=false}continue}
    if(!pl.vis){pl.el.style.display='block';pl.vis=true}
    pl.el.style.transform=`translate(${s.x}px,${s.y}px) translate(-50%,-100%)`;
    if(!o.npc){const lbl=o.name+(o.elite?' (Elite)':'');if(pl.last!==lbl){pl.last=lbl;pl.nn.textContent=lbl}pl.nn.style.color=o.hostile||o.state==='fight'?'#ff5040':'#ffd23a';pl.nbi.style.width=(o.hp/o.maxHp*100).toFixed(1)+'%';pl.el.classList.toggle('neu',!o.hostile&&o.state!=='fight');
      if(o.cast){pl.nc.style.display='block';pl.nci.style.width=(o.cast.t/o.cast.dur*100)+'%'}else pl.nc.style.display='none'}
    pl.el.classList.toggle('tg',P.target===o);
    pl.el.style.opacity=d>30&&P.target!==o?'.7':'1'}}
function updUI(dt){
  const cl=CL[P.cls];
  setW($('phpb'),P.hp/ST.mhp*100);setT($('phpt'),P.ghost?'Geist':Math.ceil(P.hp)+' / '+ST.mhp);setW($('pmpb'),P.mp/ST.mmp*100);setT($('pmpt'),Math.floor(P.mp)+' / '+ST.mmp);setT($('plv'),String(P.lvl));
  $('pf').classList.toggle('cmb',P.combat);
  if(P.lvl<MAXL){setW($('xpi'),P.xp/need(P.lvl)*100);setT($('xpt'),`Stufe ${P.lvl} · ${Math.floor(P.xp)} / ${need(P.lvl)} EP`)}else{setW($('xpi'),100);setT($('xpt'),'Höchststufe erreicht')}
  updTargetFrame();
  if(P.cast){$('castbar').classList.add('on');setW($('cbi'),P.cast.t/P.cast.dur*100);setT($('cbt'),P.cast.n)}else $('castbar').classList.remove('on');
  const t=P.target;const td=t&&!t.npc&&!t.dead?dist2(P.pos,t.pos)-t.r*.5:null;
  for(let i=0;i<AB.length;i++){const o=abEls[i];if(!o)continue;const a=o.a;let cd=P.cds[i],tot=a.cd||0;if(!a.nogcd&&P.gcd>cd){cd=P.gcd;tot=P.cls==='schatten'?1:1.5}
    const key=cd>0?Math.ceil(cd*10):0;if(o.last!==key){o.last=key;if(cd>0){const p=(cd/tot*100).toFixed(0);o.cd.style.background=`conic-gradient(rgba(0,0,0,.7) ${p}%,rgba(0,0,0,.08) 0)`;o.cd.textContent=cd>2?Math.ceil(cd):''}else{o.cd.style.background='none';o.cd.textContent=''}}
    o.el.classList.toggle('oor',!!(a.tgt&&td!==null&&(td>a.range||(a.min&&td<a.min)))||!!(a.exe&&t&&!t.npc&&t.hp>t.maxHp*.25)||!!(a.fin&&P.cp<1));o.el.classList.toggle('oom',P.mp<costOf(a))}
  const n=nearest();const act=$('act');if(n&&!P.dead){act.classList.add('on');setT(act,actLabel(n))}else act.classList.remove('on');
  $('bMount').classList.toggle('on',P.mounted);$('bRest').classList.toggle('on',!!P.rest);setT($('runecd'),P.runeCd>0?Math.ceil(P.runeCd/60)+'m':'');$('bRune').style.opacity=P.runeCd>0?.55:1;
  if(msgT>0&&(msgT-=dt)<=0)$('msg').style.opacity=0;if(errT>0&&(errT-=dt)<=0)$('err').style.opacity=0;if(warnT>0&&(warnT-=dt)<=0)$('warn').style.opacity=0;if(zoneT>0&&(zoneT-=dt)<=0)$('zone').style.opacity=0;
  const z=zoneAt(P.pos.x,P.pos.z);if(z!==curZone){curZone=z;$('zn').textContent=z;if(started)zoneText(z,z==='Dornfeldtal'?'':z==='Die Wurzelgruft'?'Verlies':'Dornfeldtal')}
}
function updWorld(dt){
  const fl=1+Math.sin(now*.013)*.12+Math.sin(now*.031)*.08;fireL.intensity=40*fl;flames.forEach((f,i)=>{f.scale.set(1+Math.sin(now*.02+i)*.1,fl+Math.sin(now*.017+i*2)*.15,1+Math.cos(now*.023+i)*.1);f.rotation.y+=dt*(1+i)});
  if(!P.inDun){if(Math.random()<dt*7)emit(rnd(-.3,.3),.9,rnd(-.3,.3),'#ffa040',1,{sp:.4,up:2.4,g:.5,size:.18,life:1.4,spread:.2});
    for(let i=0;i<ffN;i++){const b=ffB[i];ffP[i*3]=b.x+Math.sin(now*.0005+b.p)*1.5;ffP[i*3+1]=b.y+Math.sin(now*.0011+b.p*2)*.6;ffP[i*3+2]=b.z+Math.cos(now*.0006+b.p)*1.5}ffG.attributes.position.needsUpdate=true;ff.material.opacity=.6+Math.sin(now*.003)*.3;
    banners.forEach((b,i)=>{const p=b.geometry.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setZ(k,Math.sin(now*.004+x*2.5+i)*.25*x)}p.needsUpdate=true});
    clouds.rotation.y+=dt*.004;water.material.opacity=.8+Math.sin(now*.001)*.04;rippleTex.offset.x=now*.00002;rippleTex.offset.y=now*.000013}
  else{dunLight.position.set(P.pos.x,P.pos.y+5,P.pos.z);dunLight.intensity=55+Math.sin(now*.01)*5;torches.forEach((f,i)=>{f.scale.y=1+Math.sin(now*.02+i*3)*.25;if(Math.random()<dt*2)emit(f.position.x,f.position.y+.3,f.position.z,'#ffa040',1,{sp:.2,up:1.5,g:.3,size:.2,life:.8,spread:.1})})}
  for(const u of swayU)u.value=now/1000;
  for(const p of[entPortal,exitPortal]){p.children[0].rotation.z+=dt*.8;p.children[0].material.opacity=.55+Math.sin(now*.003)*.2}
  for(const o of objs){if(o.kind!=='node')continue;if(o.hidden>0){o.hidden-=dt;if(o.hidden<=0){o.hidden=0;o.g.visible=true}continue}const q=QUESTS.find(x=>x.gather===o.q);const act=q&&q.id in P.qs&&!qComplete(q);o.gl.visible=act;if(act)o.gl.material.opacity=.5+Math.sin(now*.004+o.pos.x)*.3}
  for(const n of npcs){animModel(n.model,n.anim,dt,now);n.shadow.position.set(n.pos.x,n.pos.y+.06,n.pos.z);n.mark.position.set(n.pos.x,n.pos.y+4.5+Math.sin(now*.003)*.15,n.pos.z);
    if(n.spirit){n.model.g.position.y=n.pos.y;n.model.g.visible=P.ghost||dist2(n.pos,P.pos)<30}
    if(n.sayT>0&&(n.sayT-=dt)<=0)n.plate.say.style.display='none';
    if(n.lines&&started&&(n.sayNext-=dt)<=0){n.sayNext=rnd(25,50);if(dist2(n.pos,P.pos)<22)say(n,pick(n.lines))}
    if(n.face>0){n.face-=dt;if(n.face<=0)n.model.g.rotation.y=n.ry}}
  if(pillar.visible){pillarT+=dt;pillar.position.copy(P.pos);pillar.scale.set(1+pillarT*.3,Math.min(1,pillarT*4),1+pillarT*.3);pillar.material.opacity=Math.max(0,1-pillarT/2.2);if(Math.random()<.6)emit(P.pos.x+rnd(-1.2,1.2),P.pos.y+rnd(0,2),P.pos.z+rnd(-1.2,1.2),'#ffe080',1,{sp:.2,up:6,g:0,size:.4,life:1});if(pillarT>2.2)pillar.visible=false}
  const t=P.target;if(t&&!t.dead){selRing.visible=true;selRing.position.set(t.pos.x,groundY(t.pos.x,t.pos.z)+.12,t.pos.z);selRing.scale.setScalar(t.r*1.05);selRing.material.color.set(t.npc?'#3ddc4a':t.hostile||t.state==='fight'?'#ff3a2a':'#ffd23a')}else selRing.visible=false;
  if(started&&!P.combat&&!P.inDun&&(ambT-=dt)<=0){ambT=rnd(4,12);if(dist2(P.pos,{x:0,z:0})>15)SFX.bird()}
}
function titleCam(){const a=now*.00004+2.2;camera.position.set(Math.cos(a)*34,14,Math.sin(a)*34);camera.lookAt(0,3,0);sky.position.copy(camera.position)}
let last=performance.now();
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;now=t;
  if(started){updPlayer(dt);updBuffs(dt);updFrustum();for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];updEnemy(e,dt);if(e.removeMe&&e.dead&&e.deadT>1&&!e.loot.length){scene.remove(e.model.g);scene.remove(e.shadow);e.plate.el.remove();if(P.target===e)setTarget(null);enemies.splice(i,1)}}if(!enemies.some(e=>e.cast&&e.cast.ab.type==='aoe'))tele.visible=false;updProjs(dt);updCamera(dt);updPlates();updFct(dt);updUI(dt);musicTick();if((mmT-=dt)<=0){mmT=.1;drawMinimap()}if((saveT-=dt)<=0){saveT=6;save()}}
  else titleCam();
  updWorld(dt);updParts(dt);updRings(dt);
  renderer.render(scene,camera)}

// ================= BOOT =================
let booted=false,selCls='krieger';
function chooseClass(){const g=$('clsg');g.innerHTML=Object.entries(CL).map(([k,c])=>`<button class="cc${k===selCls?' sel':''}" data-cls="${k}"><b>${c.n}</b><div class="r" style="color:${c.col}">${c.role} · ${c.resN}</div><p>${c.desc}</p></button>`).join('');
  g.querySelectorAll('[data-cls]').forEach(b=>b.onclick=()=>{selCls=b.dataset.cls;SFX.click();chooseClass()});$('cls').classList.add('on')}
$('clsgo').onclick=()=>{P.cls=selCls;P.name=($('pname').value||'').trim().slice(0,14)||'Abenteurer';P.chosen=true;AB=ABS[P.cls];makePM();newChar();$('cls').classList.remove('on');beginPlay()};
function newChar(){const w=P.cls==='arkanist'?{name:'Krummer Wanderstab',dmin:2,dmax:5}:P.cls==='schatten'?{name:'Schartiger Dolch',dmin:1,dmax:3}:{name:'Abgenutztes Übungsschwert',dmin:2,dmax:4};
  P.eq={waffe:Object.assign({id:iid++,slot:'waffe',rar:1,lvl:1,str:0,sta:0,int:0,arm:0,val:8},w),brust:{id:iid++,slot:'brust',rar:1,lvl:1,name:'Einfaches Leinenhemd',arm:5,str:0,sta:0,int:0,val:5}};P.food=3;P.drink=CL[P.cls].res==='mana'?3:0;
  stats();P.hp=ST.mhp;P.mp=CL[P.cls].res==='mana'?ST.mmp:CL[P.cls].res==='energie'?100:0;applyLook();P.fresh=true;$('pmp').className='bar mp '+CL[P.cls].res;buildBar();updBadges();updQuest();save()}
function beginPlay(){audioInit();if(AC&&AC.state==='suspended')AC.resume();$('title').style.display='none';$('hud').classList.remove('off');started=true;
  if(P.pos.x>600)setEnv(true);
  $('pnm').textContent=P.name;$('ppor').firstChild.textContent=P.name[0].toUpperCase();$('ppor').style.background=`radial-gradient(circle at 40% 35%,${CL[P.cls].col},#1a1414)`;$('pmp').className='bar mp '+CL[P.cls].res;
  curZone=zoneAt(P.pos.x,P.pos.z);$('zn').textContent=curZone;zoneText(curZone,curZone==='Die Wurzelgruft'?'Verlies':'Dornfeldtal');
  if(P.fresh){setTimeout(()=>{if(!Object.keys(P.qs).length&&!P.qdone.length)msg('Sprich mit Hauptfrau Edda. Figuren mit gelbem „!“ haben Aufgaben.')},3000);logMsg(`Willkommen im Dornfeldtal, ${esc(P.name)}.`,'#ffe9a0')}
  renderBuffs();save()}
function boot(d){if(booted)return;booted=true;
  let data=d&&d.v?d:null;if(!data){try{data=JSON.parse(localStorage.getItem(SKEY)||'null')||JSON.parse(localStorage.getItem('valdren-save-1')||'null')}catch(_){}}
  const loaded=load(data);
  if(loaded){applyLook();P.pos.y=groundY(P.pos.x,P.pos.z);buildBar();updBadges();updQuest()}else{stats();buildBar()}
  resize();
  window.claude?.hot?.snapshot?.(()=>saveObj());
  requestAnimationFrame(loop);
  const pb=$('play');pb.disabled=false;pb.textContent=loaded?'Weiterspielen':'Spielen';
  pb.onclick=()=>{audioInit();if(loaded)beginPlay();else{$('title').style.display='none';chooseClass()}};
}
addEventListener('visibilitychange',()=>{if(document.hidden)save()});
addEventListener('pagehide',save);
const hot=window.claude?.hot;
if(hot?.ready){hot.ready(d=>boot(d));setTimeout(()=>boot(null),2000)}else boot(hot?.data??null);
}
</script>
</body>
</html>
