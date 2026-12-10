let a=require("fs"),d=a.readdirSync("/input")[0],t=a.readFileSync("/input/"+d,"utf8").replace(/.*\n/,"").replace(/(.)\1*/g,m=>m.length+m[0])
a.writeFileSync("/output/"+d.slice(0,-2)+"out",t)
