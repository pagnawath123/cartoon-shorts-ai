export const beats = [
{title:'A chicken for bread?',words:'Imagine trying to buy bread with a chicken. What if the baker already has chickens?',color:0xd9ad69},
{title:'Many ways to trade',words:'People exchanged gifts, recorded debts and traded goods. Grain, shells and weighed metals served as money in different societies.',color:0x80b8a5},
{title:'Early coins',words:'Around the seventh century BCE, some of the earliest standardized metal coins appeared in western Anatolia. Coins made transactions easier.',color:0xc9a66b},
{title:'Paper money',words:'Centuries later, merchants in China used paper instruments. The Song dynasty issued government paper money. Carrying value became lighter.',color:0xc68b75},
{title:'Banking and cards',words:'Banks, payment cards and electronic transfers changed how people paid. Money could move without carrying bags of coins.',color:0x81a7c4},
{title:'Digital payments',words:'Today a phone can move money. Money helps us measure, store and exchange value. As for that chicken? It can finally go home.',color:0x8fc4b3}
] as const;
export const FPS=30, SHOT=300, TOTAL=1800;
export function timing(frame:number){const scene=Math.min(5,Math.max(0,Math.floor(frame/SHOT)));const local=frame-scene*SHOT;const words=beats[scene].words.split(' ');const word=Math.min(words.length-1,Math.floor(Math.max(0,local)*words.length/SHOT));return {scene,local,word,words};}
