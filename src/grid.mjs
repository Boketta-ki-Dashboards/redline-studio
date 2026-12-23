export const at=b=>Math.round(b*3600/145);
export function beatAt(frame){
 const n=Math.floor(frame*145/3600);
 return at(n+1)<=frame?n+1:n;
}
