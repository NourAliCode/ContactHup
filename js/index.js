
var nameInput=document.getElementById("name");
var phoneInput=document.getElementById("phone");
var emailInput=document.getElementById("email");
var addressInput=document.getElementById("address");
var selectInput=document.getElementById("select");
var messageInput=document.getElementById("message");
var personImg=document.getElementById("personImg");
var  add=document.getElementById("add");
var myButton=document.getElementById("myButton");
var checkTwo=document.querySelector("#checktwo");
var checkOne=document.querySelector("#checkone");
var  searchInput=document.querySelector("#searchInput");
var h2Contant=document.querySelector("#h2Contant");
var updateBtn=document.querySelector("#updateBtn");
var modelContainer=document.querySelector(".modelContainer");
var close=modelContainer.querySelector(".close");
var submit=modelContainer.querySelector(".submit");
var cancel=modelContainer.querySelector(".cancel");
var open=document.querySelector(".open");
var form=document.querySelector("form");
var star=document.getElementById("star");

if(localStorage.getItem("numbers")==null ){
    numebrList=[];
}
else{
    numebrList=JSON.parse(localStorage.getItem("numbers"));
  display();
}
console.log();
if(numebrList==""){
 document.querySelector(".not-found").classList.remove("d-none");
}
if(numebrList!=""){
   document.querySelector(".not-found").classList.add("d-none");
}

function addPerson(){
  document.querySelector(".not-found").classList.add("d-none");
   if( nameInput.classList.contains("is-valid")&&
  phoneInput.classList.contains("is-valid")&&
   emailInput.classList.contains("is-valid")
   ){ 
      var person={
        name:nameInput.value,
        phone:phoneInput.value,
        email:emailInput.value,
        address:addressInput.value,
        select:selectInput.value,
        message:messageInput.value,
        // img:`images/${personImg.files[0]?.name || "icon.jpg"}`,
    };
    numebrList.push(person);
    display ();
    localStorage.setItem("numbers",JSON.stringify(numebrList));


    }
    // clear();
   else if(nameInput.classList.contains("is-valid")===false){
    modelContainer.classList.replace("d-none","d-flex");
    Swal.fire({
  icon: "error",
  title: "InValid Name",
  text: "Name Shoud Contain only laters and Spaces(2-50 Caracter)",
});
   }
   else if(phoneInput.classList.contains("is-valid")===false){
    modelContainer.classList.replace("d-none","d-flex");
    Swal.fire({
  icon: "error",
  title: "InValid phone",
  text: "Please Enter A Valid Egyption Phone  Number (e.g., 01012345678 +201012345678",
});
   }
   else if(emailInput.classList.contains("is-valid")===false){
    modelContainer.classList.replace("d-none","d-flex");
    Swal.fire({
  icon: "error",
  title: "InValid Email",
  text: "Please Enter A Valid Email Address",
});
   }
    
   
  
};

///


     function displayEmarg (index){
         var cartona="";
          var nom=numebrList[i].name.split(" ");
          cartona+=`
            <div class="col-md-6  mt-md-0">
                      <div class="person-card emergency">
                        <div class="person-header d-flex align-items-center gap-3">
                          <div class="person-icon">
                          <span class="position-relative">
                            <span class="position-absolute rounded-circle"><i class="fa-solid fa-heart-pulse"></i></span>
                             </span>
                        </div>
                        <div class="person-info">
                          <p class="m-0">${numebrList[i].name}</p>
                          <span>
                          <span class="me-1"><i class="fa-solid fa-phone"></i></span>
                          ${numebrList[i].phone}
                        </span>
                        </div>
                        </div>
                        <div class="person-body mt-3">
                          <p><span class="me-2"><i class="fa-solid fa-envelope"></i></span>
                             ${numebrList[i].email}</p>
                            <p><span class="me-2"><i class="fa-solid fa-location-dot"></i></span>
                              ${numebrList[i].address}
                            </p>
                            <span class="me-1">${numebrList[i].select}</span>
                            <span>
                              <span><i class="fa-solid fa-heart-pulse fa-sm"></i></span>
                              Emergency</span>
                        </div>
                        <div class="person-foot d-flex justify-content-between align-items-center mt-3 ">
                              <div class="foot-licon">
                                <a href="tel:01156284345"><span><i class="fa-solid fa-phone fa-sm"></i></span></a>
                                 <button class="border-0 ms-2">
                              <a href="https://mail.google.com"><span><i class="fa-solid fa-envelope fa-sm"></i></span></a>
                              </button>
                              </div>
                              <div class="foot-ricon">
                                <button class="me-1"><span id="ele"><i id="star" class="fa-regular fa-star fa-sm"></i></span></button>
                                <button  class="me-1"><span><i id="heart" class="fa-solid fa-heart-pulse fa-sm"></i></span></button>
                                <button onclick="edit(${i})" id="add" class="me-1"><span><i class="fa-solid fa-pen fa-sm"></i></span></button>
                                <button onclick="deleteProduct(${i})"><span><i class="fa-solid fa-trash fa-sm"></i></span></button>
                              </div>
                            </div>
                      </div>
                    </div>  `
        
         document.getElementById("myRow").innerHTML=cartona;
    }
    ///
    function displayFav(index){
         var cartona="";
          var nom=numebrList[i].name.split(" ");
             cartona+=`
                      <div class="col-md-6">
                      <div class="person-card favorites">
                        <div class="person-header d-flex align-items-center gap-3">
                          <div class="person-icon">
                          <span class="position-relative">
                            <span class="position-absolute rounded-circle"><i class="fa-solid fa-star"></i></span>
                          </span>
                        </div>
                        <div class="person-info">
                          <p class="m-0">${numebrList[i].name}</p>
                          <span>
                          <span class="me-1"><i class="fa-solid fa-phone"></i></span>
                          ${numebrList[i].phone}
                        </span>
                        </div>
                        </div>
                        <div class="person-body mt-3">
                          <p><span class="me-2"><i class="fa-solid fa-envelope"></i></span>
                            ${numebrList[i].email}</p>
                            <p><span class="me-2"><i class="fa-solid fa-location-dot"></i></span>
                             ${numebrList[i].address}
                            </p>
                            <span id="selectnone"> ${numebrList[i].select}</span>
                        </div>
                        <div class="person-foot d-flex justify-content-between align-items-center mt-3 ">
                              <div class="foot-licon">
                                <a href="tel:01156284345"><span><i class="fa-solid fa-phone fa-sm"></i></span></a>
                                 <button class="border-0 ms-2">
                              <a href="https://mail.google.com"><span><i class="fa-solid fa-envelope fa-sm"></i></span></a>
                              </button>
                              </div>
                              <div class="foot-ricon">
                                <button onclick="fa()" class="me-1"><span id="ele"><i id="star" class="fa-solid fa-star fa-sm"></i></span></button>
                                <button  class="me-1"><span><i id="heart" class="fa-regular fa-heart fa-sm"></i></span></button>
                                <button  onclick="edit(${i})" id="add" class="me-1"><span><i class="fa-solid fa-pen fa-sm"></i></span></button>
                                <button onclick="deleteProduct(${i})"><span><i class="fa-solid fa-trash fa-sm"></i></span></button>
                              </div>
                            </div>
                      </div>
                    </div>`
                   
              
         document.getElementById("myRow").innerHTML=cartona;
    }
   // 

function display (){
    document.getElementById("total").innerHTML=numebrList.length;
    document.getElementById("contacts").innerHTML=numebrList.length;
    var cartona="";
        for(var i=0; i<numebrList.length;i++){
            var nom=numebrList[i].name.split(" ");
        cartona+=`
          <div class="col-md-6">
                      <div class="person-card favorites">
                        <div class="person-header d-flex align-items-center gap-3">
                          <div class="person-icon">
                          <span class="position-relative">
                            <span class="position-absolute rounded-circle"><i class="fa-solid fa-star"></i></span>
                           ${nom[0][0]+nom[1][0]}</span>
                        </div>
                        <div class="person-info">
                          <p class="m-0">${numebrList[i].name}</p>
                          <span>
                          <span class="me-1"><i class="fa-solid fa-phone"></i></span>
                          ${numebrList[i].phone}
                        </span>
                        </div>
                        </div>
                        <div class="person-body mt-3">
                          <p><span class="me-2"><i class="fa-solid fa-envelope"></i></span>
                            ${numebrList[i].email}</p>
                            <p><span class="me-2"><i class="fa-solid fa-location-dot"></i></span>
                             ${numebrList[i].address}
                            </p>
                            <span id="selectnone"> ${numebrList[i].select}</span>
                        </div>
                        <div class="person-foot d-flex justify-content-between align-items-center mt-3 ">
                              <div class="foot-licon">
                                <a href="tel: "+ ${numebrList[i].phone}><span><i class="fa-solid fa-phone fa-sm"></i></span></a>
                              <button class="border-0 ms-2">
                              <a href="https://mail.google.com"><span><i class="fa-solid fa-envelope fa-sm"></i></span></a>
                              </button>
                              </div>
                              <div class="foot-ricon">
                                <button id="myButton" class="me-1"><span><i class="fa-solid fa-star fa-sm"></i></span></button>
                                <button  class="me-1"><span><i class="fa-regular fa-heart fa-sm"></i></span></button>
                                <button onclick="edit(${i})" id="add"  class="me-1"><span><i class="fa-solid fa-pen fa-sm"></i></span></button>
                                <button onclick="deleteProduct(${i})"><span><i class="fa-solid fa-trash fa-sm"></i></span></button>
                              </div>
                            </div>
                      </div>
                    </div>`
    }
    document.getElementById("myRow").innerHTML=cartona;
//  if(checkOne.checked){
//    displayFav (i);
   
//     }
//     else if(checkTwo.checked){
//     displayEmarg (i);
     
//     }
       
    
    }
    ///
    console.log(document.querySelector(".fa-star"));
    console.log(document.querySelector(".fa-heart"));
   

 document.querySelector(".fa-star").addEventListener("click",function(e){
   console.log("star");
    e.target.classList.replace("fa-solid","fa-regular");
    console.log(document.querySelector(".fa-star"));
});

//
submit.addEventListener("click",function(){
modelContainer.classList.add("d-none");
 display();
});
//clear function
function clear(){
  nameInput.value=null;
 phoneInput.value=null;
 emailInput.value=null;
 addressInput.value=null;
 selectInput.value=null;
 messageInput.value=null;
}
//search
function search(){
    var word=searchInput.value;
    var cartona="";
    console.log(searchInput);
    console.log(searchInput.value);
        for(var i=0; i<numebrList.length;i++){
             nom=numebrList[i].name.split(" ");
        if(numebrList[i].name.toLowerCase().includes(word.toLowerCase()) ||
        numebrList[i].email.toLowerCase().includes(word.toLowerCase())||
        numebrList[i].phone.includes(word)){
        cartona+=`
          <div class="col-md-6">
                      <div class="person-card favorites">
                        <div class="person-header d-flex align-items-center gap-3">
                          <div class="person-icon">
                          <span class="position-relative">
                            <span class="position-absolute rounded-circle"><i class="fa-solid fa-star"></i></span>
                           ${nom[0][0]+nom[1][0]}</span>
                        </div>
                        <div class="person-info">
                          <p class="m-0">${numebrList[i].name}</p>
                          <span>
                          <span class="me-1"><i class="fa-solid fa-phone"></i></span>
                          ${numebrList[i].phone}
                        </span>
                        </div>
                        </div>
                        <div class="person-body mt-3">
                          <p><span class="me-2"><i class="fa-solid fa-envelope"></i></span>
                            ${numebrList[i].email}</p>
                            <p><span class="me-2"><i class="fa-solid fa-location-dot"></i></span>
                             ${numebrList[i].address}
                            </p>
                            <span id="selectnone"> ${numebrList[i].select}</span>
                        </div>
                        <div class="person-foot d-flex justify-content-between align-items-center mt-3 ">
                              <div class="foot-licon">
                                <a href="tel: "+ ${numebrList[i].phone}><span><i class="fa-solid fa-phone fa-sm"></i></span></a>
                              <button class="border-0 ms-2">
                              <a href="https://mail.google.com"><span><i class="fa-solid fa-envelope fa-sm"></i></span></a>
                              </button>
                              </div>
                              <div class="foot-ricon">
                                <button id="myButton" class="me-1"><span><i class="fa-solid fa-star fa-sm"></i></span></button>
                                <button  class="me-1"><span><i class="fa-regular fa-heart fa-sm"></i></span></button>
                                <button onclick="edit(${i})" id="add"  class="me-1"><span><i class="fa-solid fa-pen fa-sm"></i></span></button>
                                <button onclick="deleteProduct(${i})"><span><i class="fa-solid fa-trash fa-sm"></i></span></button>
                              </div>
                            </div>
                      </div>
                    </div>`
    }
    
    }
    if(cartona===""){
        document.getElementById("myRow").innerHTML=`<div class="text-center mt-5 not-found">
        <span class="nav-icon text-center me-3"><i class="fa-solid fa-address-book "></i></span>
        <p class="m-0 mt-5">No contacts Found</p>
        <p>Click "Add Contant" To Get Started</p></div>`
    }
    else{
        document.getElementById("myRow").innerHTML=cartona;
    }
    
}
searchInput.addEventListener("input",function(){
search();
});
///
checkOne.addEventListener("click",function(){
checkOne.setAttribute("checked","true");
});
checkTwo.addEventListener("click",function(){
checkTwo.setAttribute("checked","true");
});
///....validation
function validatInputs(element){
    var regex={
        name:/^[a-zA-Z ]{2,50}$/,
        phone:/^(00201|\+201|01)[0-2,5]{1}[0-9]{8}$/,
        email:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    }
    if(regex[element.id].test(element.value)){
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        element.nextElementSibling.classList.add("d-none");
       
    }
    else{
       element.classList.add("is-invalid");
       element.classList.remove("is-valid");
        element.nextElementSibling.classList.remove("d-none");
    }
}
/// delete fumnction
function deleteProduct(deletedIndex){
  Swal.fire(
    {
  title: "Delete Contact?",
  text: `Are You Sure You Want to to delete ${numebrList[deletedIndex].name} ?This Action Cannot Be Undone`,
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#d33",
  cancelButtonColor: " #606773",
  confirmButtonText: "Yes, delete it!",
      }).then((result) => {
        if (result.isConfirmed) {
           numebrList.splice(deletedIndex,1);
           display();
            if(numebrList==""){
            document.querySelector(".not-found").classList.remove("d-none");
            }
            localStorage.setItem("numbers",JSON.stringify(numebrList));
          Swal.fire({
            title: "Deleted!",
            text: "Contact Has Been Deleted.",
            icon: "success",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  
    
    
    
}
//updat

var myindex;
function edit(index){
   var nom=numebrList[index].name.split(" ");
  modelContainer.classList.replace("d-none","d-flex");
  document.getElementById("h2Contant").innerHTML="Edit Contact";
  document.getElementById("udateIcon").innerHTML=`${nom[0][0]+nom[1][0]}`;
    myindex=index;
    nameInput.value=numebrList[index].name;
    phoneInput.value=numebrList[index].phone;
    emailInput.value=numebrList[index].email ;
    addressInput.value=numebrList[index].address;
    selectInput.value=numebrList[index].select;
    messageInput.value=numebrList[index].message;
    addIsValid();
    updateBtn.classList.remove("d-none");
   submit.classList.add("d-none");
   
}
function update(){
    if(nameInput.classList.contains("is-valid")&&
  phoneInput.classList.contains("is-valid")&&
   emailInput.classList.contains("is-valid")){
    numebrList[myindex].name=  nameInput.value;
    numebrList[myindex].phone=phoneInput.value;
    numebrList[myindex].email=  emailInput.value;
    numebrList[myindex].address=addressInput.value;
    numebrList[myindex].select=selectInput.value;
    numebrList[myindex].message=messageInput.value;
     removeIsValid()
     updateBtn.classList.add("d-none");
     submit.classList.remove("d-none");
    display();
    localStorage.setItem("numbers",JSON.stringify(numebrList));
    clear();

   }
    else{
    alert("no valid data to updat");
   }
    
}
/// funcyion add valid class
function addIsValid(){
    nameInput.classList.add("is-valid");
    phoneInput.classList.add("is-valid");
    emailInput.classList.add("is-valid");
}
/// funcyion add remove class
function removeIsValid(){
    nameInput.remove("is-valid");
    phoneInput.classList.remove("is-valid");
    emailInput.classList.remove("is-valid");
}



///preven default action of form
form.addEventListener("submit",function(e){
    e.preventDefault();
});
/// open button for form
open.addEventListener("click",function(){
 modelContainer.classList.replace("d-none","d-flex");
 document.getElementById("h2Contant").innerHTML="Add New Contact";
  document.getElementById("udateIcon").innerHTML=`<i class="fa-solid fa-user"></i>`
});

//close button
close.addEventListener("click",function(){
  updateBtn.classList.add("d-none");
  submit.classList.remove("d-none");
modelContainer.classList.add("d-none");

});
// Update Button
updateBtn.addEventListener("click",function(){
    update();
    Swal.fire({
  position: "center",
  icon: "success",
  title: "Added!",
  text:"Contact Has Been Updated Successflly",
  showConfirmButton: false,
  timer: 1500
});
modelContainer.classList.add("d-none");
});

//Submit form

submit.addEventListener("click",function(){
   if( nameInput.classList.contains("is-valid")&&
  phoneInput.classList.contains("is-valid")&&
   emailInput.classList.contains("is-valid")
   ){
      addPerson();
     modelContainer.classList.add("d-none");
      Swal.fire({
        position: "center",
        icon: "success",
        title: "Added!",
        text:"Contact Has Been Added Successflly",
        showConfirmButton: false,
        timer: 1500
      });  
}
else{
  modelContainer.classList.replace("d-none","d-flex");
  addPerson();
}
});
///

///cancel Button
cancel.addEventListener("click",function(){
  updateBtn.classList.add("d-none");
  submit.classList.remove("d-none");
modelContainer.classList.add("d-none");

});
