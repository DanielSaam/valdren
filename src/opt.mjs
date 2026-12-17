import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, resample, quantize, getBounds, weld, simplify } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
await MeshoptSimplifier.ready;
const SIMP={CommonTree_1:.3,CommonTree_2:.3,CommonTree_3:.4,PineTree_1:.35,PineTree_2:.35,PineTree_3:.3,Willow_1:.35,Willow_2:.3,CommonTree_Dead_1:.35,Bush_1:.5,Bush_2:.6,BushBerries_1:.4,House_1:.45,House_2:.4,House_3:.5,House_4:.6,Inn:.45,Stable:.45,Blacksmith:.45,Flowers:.6,Plant_1:.7,Skull:.4,Cobweb:.5,Cart:.5,Barrel:.4,Crate:.5,Hay:.5,Well:.5,MarketStand_1:.5,MarketStand_2:.5,Bonfire_Lit:.5,Chest:.5,Bones:.6,Bones2:.6};
import fs from 'fs';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const A='/home/user/assets', Q=A+'/qs/public/glb', K=A+'/adv/addons/kaykit_character_pack_adventures/Characters/gltf', S=A+'/skel/addons/kaykit_character_pack_skeletons/Characters/gltf', D=A+'/dun/addons/kaykit_dungeon_remastered/Assets/gltf', M=A+'/qs/public/glb/medieval_village_pack', N=A+'/qs/public/glb/nature_pack';
const KEEP=['Idle','Walking_A','Running_A','1H_Melee_Attack_Slice_Diagonal','1H_Melee_Attack_Chop','2H_Melee_Attack_Spin','Spellcasting','Spellcast_Shoot','Death_A','Hit_A','Jump_Full_Short','Sit_Floor_Idle','Sit_Chair_Idle','Cheer','Interact'];
const ONLY=process.argv[2];
function downsample(doc){for(const anim of doc.getRoot().listAnimations())for(const smp of anim.listSamplers()){const inp=smp.getInput(),out=smp.getOutput();if(!inp||!out)continue;const n=inp.getCount();if(n<9)continue;const ia=inp.getArray(),oa=out.getArray(),es=out.getElementSize();const keep=[];for(let i=0;i<n;i+=2)keep.push(i);if(keep[keep.length-1]!==n-1)keep.push(n-1);const ni=new Float32Array(keep.length),no=new Float32Array(keep.length*es);keep.forEach((k,j)=>{ni[j]=ia[k];for(let e=0;e<es;e++)no[j*es+e]=oa[k*es+e]});const i2=doc.createAccessor().setType('SCALAR').setArray(ni),o2=doc.createAccessor().setType(out.getType()).setArray(no);smp.setInput(i2).setOutput(o2)}}
function quantRot(doc){for(const anim of doc.getRoot().listAnimations())for(const ch of anim.listChannels()){if(ch.getTargetPath()!=='rotation')continue;const out=ch.getSampler().getOutput();if(!out||out.getNormalized())continue;const a=out.getArray(),q=new Int16Array(a.length);for(let i=0;i<a.length;i++)q[i]=Math.round(Math.max(-1,Math.min(1,a[i]))*32767);out.setArray(q).setNormalized(true)}}
function stripConst(doc){let n=0;for(const anim of doc.getRoot().listAnimations()){for(const ch of anim.listChannels()){const s=ch.getSampler(),node=ch.getTargetNode(),path=ch.getTargetPath();if(!s||!node)continue;const out=s.getOutput();if(!out)continue;const arr=out.getArray(),es=out.getElementSize(),cnt=out.getCount();if(cnt>2)continue;let same=true;for(let i=1;i<cnt&&same;i++)for(let k=0;k<es;k++)if(Math.abs(arr[i*es+k]-arr[k])>1e-5){same=false;break}if(!same)continue;const rest=path==='translation'?node.getTranslation():path==='rotation'?node.getRotation():path==='scale'?node.getScale():null;if(!rest)continue;let eq=true;for(let k=0;k<es;k++)if(Math.abs(arr[k]-rest[k])>1e-4){eq=false;break}if(eq){ch.dispose();s.dispose();n++}}}return n}
const list={
 chars:[[K,'Knight'],[K,'Rogue_Hooded'],[K,'Mage'],[K,'Barbarian'],[K,'Rogue'],[S,'Skeleton_Warrior'],[S,'Skeleton_Minion'],[S,'Skeleton_Mage']],
 anim:[[Q+'/animals_pack','Wolf'],[Q+'/animals_pack','Deer'],[Q+'/animals_pack','Stag'],[Q+'/animals_pack','Fox'],[Q+'/animals_pack','Horse'],[Q+'/animals_pack','Bull'],[Q+'/easy_enemies_pack','Frog'],[Q+'/easy_enemies_pack','Snake_angry'],[Q+'/easy_enemies_pack','Spider'],[Q+'/easy_enemies_pack','Rat']],
 props:[...['CommonTree_1','CommonTree_2','CommonTree_3','PineTree_1','PineTree_2','PineTree_3','Bush_1','Bush_2','BushBerries_1','Rock_Moss_1','Rock_Moss_2','Rock_Moss_3','Rock_1','Rock_2','Rock_5','Flowers','Grass','Willow_1','Willow_2','TreeStump','WoodLog_Moss','Plant_1','CommonTree_Dead_1'].map(n=>[N,n]),
  ...['House_1','House_2','House_3','House_4','Blacksmith','MarketStand_1','MarketStand_2','Bonfire_Lit','Well','Fence','Crate','Barrel','Cart','Hay','Bench_1','Bag','Inn','Stable'].map(n=>[M,n]),
  ...['Bones','Bones2','WallRocks','Column_Broken','Column'].map(n=>[Q+'/modular_dungeon_pack',n]),...['Skull','Cobweb','Chest','Torch'].map(n=>[Q+'/modular_dungeon_1',n]),
  [D,'wall.gltf'],[D,'wall_corner.gltf'],[D,'pillar.gltf'],[D,'torch_mounted.gltf'],[D,'chest'],[D,'floor_tile_large.gltf'],[D,'wall_doorway'],[D,'wall_broken.gltf']]
};
const out={};let total=0;
for(const [grp,items] of Object.entries(list))for(const [dir,name] of items){if(ONLY&&grp!==ONLY)continue;
  const src=`${dir}/${name}.glb`;if(!fs.existsSync(src)){console.log('MISSING',src);continue}
  const doc=await io.read(src);
  if(grp==='chars'){const keep=[...KEEP];if(name.includes('Rogue'))keep.push('Dualwield_Melee_Attack_Slice');if(name.startsWith('Skeleton'))keep.push('Death_C_Skeletons');for(const a of doc.getRoot().listAnimations())if(!keep.includes(a.getName())){for(const c of a.listChannels())c.dispose();for(const s of a.listSamplers())s.dispose();a.dispose()}}
  const n0=fs.statSync(src).size;
  await doc.transform(dedup(),prune(),weld());const oname0=name.replace('.gltf','');if(SIMP[oname0]){for(const m of doc.getRoot().listMeshes())for(const pr of m.listPrimitives()){const n=pr.getAttribute('NORMAL');if(n){pr.setAttribute('NORMAL',null)}}await doc.transform(prune(),weld({tolerance:1e-4}),simplify({simplifier:MeshoptSimplifier,ratio:SIMP[oname0],error:.015}))}if(grp==='chars'){downsample(doc)}await doc.transform(resample({tolerance:5e-4}));if(grp!=='props'){quantRot(doc)}if(grp!=='props')console.log('  const channels removed:',stripConst(doc));await doc.transform(prune(),dedup(),quantize({quantizePosition:14,quantizeNormal:10,quantizeTexcoord:12}),prune());
  const sc=doc.getRoot().getDefaultScene()||doc.getRoot().listScenes()[0];const b=getBounds(sc);
  const oname=name.replace('.gltf','');const dst=`/home/user/game/models/${oname}.glb`;await io.write(dst,doc);
  const n1=fs.statSync(dst).size;total+=n1;
  out[oname]={grp,size:n1,min:b.min.map(v=>+v.toFixed(2)),max:b.max.map(v=>+v.toFixed(2)),anims:doc.getRoot().listAnimations().map(a=>a.getName())};
  console.log(oname.padEnd(22),(n0/1024|0)+'KB ->',(n1/1024|0)+'KB  h='+(b.max[1]-b.min[1]).toFixed(2),'w='+(b.max[0]-b.min[0]).toFixed(2),'d='+(b.max[2]-b.min[2]).toFixed(2));
}
fs.writeFileSync('/home/user/game/models/manifest.json',JSON.stringify(out));console.log('TOTAL',(total/1024/1024).toFixed(1)+'MB');
