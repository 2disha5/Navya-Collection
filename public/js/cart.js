const payBtn = document.querySelector('.btn-buy')

payBtn.addEventListener('click' , function(){
    fetch('/stripe-checkout',{
        method:'post',
        headers : new Headers({'Content-Type': 'application/json'}),
        body : JSON.stringify({
            items : JSON.parse(localStorage.getItem('cartItems')),
        }),
    })

    .then((res)=>res.json())
    .then((url)=>{
        location.href = url
    })
    .cath((err)=>console.log(err))
    
})