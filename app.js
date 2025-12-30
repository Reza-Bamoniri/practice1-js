var human=[
    {
        name:"alex",
        age:27,
        job:['lawyer'],
        gender:"male",
        hasCar:true
    },
    {
      name:"sarah",
        age:22,
        job:['student'],
        gender:"female",
        hasCar:false 
    }
]



//each condition separately//


if(human[0].job.length > 0 || human[1].job.length){console.log(true);}else{console.log(false);}

if(human[0].hasCar===true || human[1].hasCar===true){console.log(true);}else{console.log(false);}

if(human[0].age>=18 && human[1].age>=18){console.log(true);}else{console.log(false);}




//all the conditions together//

if ((human[0].job.length > 0 || human[1].job.length) && 
(human[0].hasCar===true || human[1].hasCar===true) && 
(human[0].age>=18 && human[1].age>=18)){console.log("They can get married");}else{console.log("Thet can't get married");
}