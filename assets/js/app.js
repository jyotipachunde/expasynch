const input=document.getElementById('input');
const btnsub=document.getElementById('btnsub');
const ff=document.getElementById('ff');
const dd=document.getElementById('dd');
const body=document.getElementById('body');



let arr1=[
    {title:'card',body:'Lorem ipsum dolor sit amet consecteturadipisicing elit. Dignissimos adipisci sed '},
   {title:'card',body:'Lorem ipsum dolor sit amet consecteturadipisicing elit. Dignissimos adipisci sed '}
];




function onsub(eve){
    eve.preventDefault();
    let obj={
        title:input.value,
        body:body.value
    };
     dd.reset();
     post(obj);
     //console.log(obj);
   
   
}
function post(b){
    setTimeout(()=>{
        let error=Math.random()>0.5? true:false;
        if(!error){
            arr1.push(b);
            fetchdata();

        }else{
            console.log('error: something went wrong');
            swal.fire({
        title:'wrong',
        text:' something went wrong',
        icon:'error',
        timer:3000
    })
        }
    },2000);
}

function fetchdata(){
    setTimeout(()=>{
        let error=Math.random()>0.5? true:false;
        if(!error){
           let data=arr1;
           create(data);

        swal.fire({
        title:'added',
        text:'details added successfully',
        icon:'success',
        timer:3000
          })

        }else{
            console.log('error: something went wrong');
            swal.fire({
        title:'wrong',
        text:'something went wrong',
        icon:'erroe',
        timer:3000
    })
        }
    },1000);
}
 

function create(arr){ 
let r='';
r+=arr.map(e=> {
     // console.log(e);
    return `
         <div class="card m-3">
             <form id="ff">
                <div class="card-header">${e.title}
                </div>
                <div class="card-body">${e.body}</div>
                <div class="card-footer d-flex justify-content-between">
                    <button type="button" class="btn btn-outline-primary">edit</button>
                    <button type="button" class="btn btn-outline-danger ">delete</button>
                </div>
                </form>
            </div>
            `});
ff.innerHTML=r;
}


 btnsub.addEventListener('click',onsub)