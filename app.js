

async function fetchUser(){
  let data = await fetch('https://randomuser.me/api');
  let users = await data.json();
console.log(users)
  let userDetails = users.results;
  
  let random = Math.floor(Math.random()*userDetails.length);
  let user = userDetails[random];
  
 document.querySelector('#name').innerText = `${user.name.title} ${user.name.first } ${user.name.last}`
document.querySelector('#email').innerText = user.email;
 document.querySelector('#gender').innerText  = user.gender;
 document.querySelector('#dob').innerText = user.dob.date;
 document.querySelector('#id').innerText = user.id.name;
 document.querySelector('#location').innerText = user.location.city
 document.querySelector('#phone').innerText = user.phone;
  
}
