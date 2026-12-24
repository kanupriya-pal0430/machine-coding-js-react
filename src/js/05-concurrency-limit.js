async function runWithLimit(tasks,limit){
    let next=0;
    let workers=[];
    let result=[];

    const worker=async()=>{
        while(next<tasks.length){
     const id=next++;
     result[id]= await tasks[id]();
        }
    }

    for(let i=0;i<limit;i++){
        workers.push(worker())
    }

    await Promise.all(workers);
    return result;
}

const task=(namet)=>()=>new Promise((resolve)=>{
    console.log("start",namet);
    setTimeout(()=>{
     console.log("end",namet)
     resolve(namet)
    },100)
})

runWithLimit(["A","B","C","D","E","F"].map(task),2)
