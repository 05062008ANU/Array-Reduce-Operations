const numbers = [45,67,89,12,56,90,33,48];

function loadData(){
    arrayElements.innerHTML = ``;
   // for(i=0;i< numbers.length;i++) , for displaying elements we can either use for loop or map function 
       // arrayElements.innerHTML += `${numbers[i]}, `;
    //map()
    numbers.map((ele)=>{arrayElements.innerHTML += `${ele}, `;});
    
}
function calculate(){
    //SUM
   // let sum = 0;
   // for(i=0;i<numbers.length;i++)
     // sum += numbers[i];
   //numbers.map((ele)=>{sum+=ele;}); //map element we can use instead of for loop but result is same
 let sum =  numbers.reduce((sum, ele)=>sum += ele);

 //MAXIMUM ELEMENT
 //let max = 0;
 //for(i=0;i< numbers.length;i++)
    //if(max< numbers[i])
//   max = numbers[i];
    //numbers.map((ele)=>{if(max< ele)max = ele;(max< ele) ? ele : max; });//map with conditional statement
    let max = numbers.reduce((max , ele)=> (max< ele) ? ele : max);

 //MINIMUM ELEMENT
 //let min = numbers[0];
 //for(i=0;i<numbers.length;i++)
    //if(min>numbers[i])
       // min = numbers[i];
    //map with if()
   // numbers.map((ele)=>{if(min > ele) min = ele;});
    let min = numbers.reduce((min , ele)=>(min > ele)? ele : min);

    //AVERAGE ELEMENT
    let avg = (sum / numbers.length).toFixed(2);

    //COUNT ELEMENT
    let count = numbers.length;
    let result = [
        {op : "Sum", res : sum},
        {op : "Maximum", res : max},
        {op : "Minimum", res : min},
        {op : "Average" ,res : avg},
        {op : "Count" , res : count}
    ];
    tableRows.innerHTML = ``;
    result.map((row)=>{
        tableRows.innerHTML += `<tr>
                                    <td>${row.op}</td>
                                    <td>${row.res}</td>
                                </tr>`;
    });
}