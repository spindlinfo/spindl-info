// OSM pedestrian links. Distances are estimates, not live trail conditions.
export function footpaths({net,paths}) {
  const edges=Array.from({length:net.length/2},()=>[])
  const meters=(dx,dy)=>Math.hypot(dx*1.112,dy*.704)
  for(const path of paths)for(let k=1;k<path.length;k++){
    const a=path[k-1],b=path[k],m=meters(net[2*a]-net[2*b],net[2*a+1]-net[2*b+1])
    edges[a].push([b,m]);edges[b].push([a,m])
  }
  // Prefer paths connected to the main street network over isolated indoor paths.
  let seen=new Set(),main=[]
  for(let i=0;i<edges.length;i++){
    if(seen.has(i))continue
    let component=[i];seen.add(i)
    for(const a of component)for(const [b] of edges[a])if(!seen.has(b)){seen.add(b);component.push(b)}
    if(component.length>main.length)main=component
  }
  const cache=new Map()
  function snap(p){
    const key=p[1]+','+p[2]
    if(cache.has(key))return cache.get(key)
    let x=(p[1]-50.7)*1e5,y=(p[2]-15.5)*1e5,best=Infinity,id
    for(const i of main){
      const m=(x-net[i*2])**2*1.2365+(y-net[i*2+1])**2*.4956
      if(m<best){best=m;id=i}
    }
    const result={id,gap:Math.sqrt(best)}
    cache.set(key,result)
    return result
  }
  const routes=new Map()
  function from(start){
    if(routes.has(start))return routes.get(start)
    const costs=new Float64Array(edges.length).fill(Infinity),queue=[start]
    costs[start]=0
    for(let i=0;i<queue.length;i++){
      const a=queue[i]
      for(const [b,m] of edges[a])if(costs[b]>costs[a]+m+.001){
        costs[b]=costs[a]+m;queue.push(b)
      }
    }
    if(routes.size>=20)routes.delete(routes.keys().next().value)
    routes.set(start,costs)
    return costs
  }
  return (a,b)=>{
    const x=snap(a),y=snap(b)
    if(x.gap>90||y.gap>90)return null
    return Math.ceil(x.gap+from(x.id)[y.id]+y.gap)
  }
}
