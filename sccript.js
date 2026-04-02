const addbutton = document.querySelectorAll('.addbtn');
const cartempty = document.querySelector('#emptycart');


let cart =[];

addbutton.forEach(btn => {
    btn.addEventListener('click', function () {
          const price = Number( btn.dataset.price);
          const serviceName =  btn.dataset.name;
            
        if (btn.textContent === " Add Item ⊕ ") {
            btn.textContent = "Remove item";
            btn.style.backgroundColor ='#ff0000';
             cart.push({
                name:serviceName,
                price:price

            });
             cartempty.innerHTML='';
            
        } else {
            btn.textContent = " Add Item ⊕ ";
             btn.style.backgroundColor ='rgba(128, 128, 128, 0.081)';

             cart = cart.filter(item => item.name !== serviceName);
   
        }
       console.log(cart);
       entrytable();
       formUpdate();
       enable();
        
    });
});

const cartBody =document.querySelector('#cartbody');
const totalAmount = document.querySelector('#totalAmount');

const originalEmptyHTML = cartempty.innerHTML;
const originalAmount = totalAmount.innerHTML;

function entrytable() {

    cartBody.innerHTML = '';

    if (cart.length === 0) {
        cartempty.innerHTML = originalEmptyHTML;
         totalAmount.innerHTML = originalAmount;
          nameInput.disabled  =true;
    phoneInput.disabled=true;
    emailInput.disabled=true;

        return;
    }

    cartempty.innerHTML = '';

    let serialNo = 1;
    let total = 0;

    cart.forEach(item => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${serialNo++}</td>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
        `;
        cartBody.appendChild(row);
         total += Number(item.price); 
    });
 
    // console.log(total);


totalAmount.textContent =   total ;

}
const nameInput = document.getElementById('userName');


const phoneInput = document.getElementById('userPhone');4

const emailInput = document.getElementById('userEmail');

function formUpdate(){
if (cart.length === 0) {
      
          nameInput.disabled  =true;
    phoneInput.disabled=true;
    emailInput.disabled=true;
 return;
    }

    nameInput.disabled  =false;
    phoneInput.disabled=false;
    emailInput.disabled=false;

}

const bookNowBtn = document.getElementById('booknow');

emailInput.addEventListener('input', enable);
nameInput.addEventListener('input', enable);
phoneInput.addEventListener('input',enable);

function enable() {
    const email = emailInput.value.trim();
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    bookNowBtn.disabled = !(email && name && phone);
}


bookNowBtn.addEventListener('click', function () {

    const email = emailInput.value.trim();
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    const serviceDetails = cart.map(item => item.name).join(", ");
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    bookNowBtn.disabled = true;

    emailjs.send(
        "service_u0ngxic",
        "template_66xgwie",
        {
            to_email: email,
            user_name: name,
            phone: phone,
            services: serviceDetails,
            total: total
        }
    )


    .then(() => {
        document.getElementById('successMsg').style.display = 'block';
        resetAfterBooking();
    })


    .catch(() => {
        bookNowBtn.disabled = false;
    });


    resetAfterBooking();

});

function resetAfterBooking() {
    cart = [];

    formUpdate();
    entrytable();
    
    nameInput.value = '';
    
    phoneInput.value = '';
emailInput.value = '';
 nameInput.disabled = true;
    
phoneInput.disabled = true;
    emailInput.disabled = true;
    
    bookNowBtn.disabled = true;


addbutton.forEach(btn => {
       btn.textContent = " Add Item ⊕ ";
        btn.style.backgroundColor ='rgba(128, 128, 128, 0.081)';

    });



}
