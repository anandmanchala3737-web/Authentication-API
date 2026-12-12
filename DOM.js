const signupBtn = document.getElementById("signup-btn");
const loginBtn = document.getElementById("login-btn");
const mess = document.getElementById("message");
// Signup route
signupBtn.addEventListener("click", async (event) => {
  event.preventDefault();
  const username = document.getElementById("name").value;
  const password = document.getElementById("password").value;
  const data = { username, password };
  const respons = await fetch("http://localhost:3000/signin", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await respons.text();
  console.log(result);
  if(result==='Signin successfully'){
    mess.innerText=result
    mess.style.color='green'
  }else{
   mess.innerText=result
   mess.style.color='red' 
  }
});

// login route
loginBtn.addEventListener("click", async (event) => {
  event.preventDefault();
  const username = document.getElementById("name").value;
  const password = document.getElementById("password").value;
  const data = { username, password };
  const respons = await fetch("http://localhost:3000/login",{
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await respons.text()
  console.log(result)
  if(result==='login successfully'){
    mess.innerText=result
    mess.style.color='green'
  }else{
   mess.innerText=result
   mess.style.color='red' 
  }
});