let input= document.getElementById('input');
let toDoBox=document.querySelector(".items");
input.addEventListener("keyup",

    function(event)
    {
        if(event.key == "Enter")
        {
            addToDo(this.value);
            this.value="";
        }
    });

const addToDo=(item)=>
{
    const list_item=document.createElement("li");
    list_item.innerHTML=`${item}
      <i class="fa-solid fa-xmark"></i>`;
    toDoBox.appendChild(list_item);
    list_item.addEventListener('click',()=>
        {
           list_item.classList.toggle('skip')
        })
    list_item.querySelector("i").addEventListener('click',()=>
    {
        list_item.remove();
    })
}

