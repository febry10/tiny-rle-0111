f=require("fs"),g=f.globSync("/in*/*")[0]
f.writeFileSync(g.replace(/in/g,"out"),(f.readFileSync(g)+"").replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:""))