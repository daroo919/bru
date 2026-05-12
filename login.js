// login.js

import { auth } from "./firebase.js";

import {
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";

const email =
document.getElementById("email");

const password =
document.getElementById("password");

const loginBtn =
document.getElementById("loginBtn");

const errorMsg =
document.getElementById("errorMsg");

loginBtn.onclick = async()=>{

  const e =
  email.value.trim();

  const p =
  password.value.trim();

  errorMsg.innerText = "";

  if(!e || !p){

    errorMsg.innerText =
    "이메일과 비밀번호를 입력해주세요.";

    return;
  }

  try{

    await signInWithEmailAndPassword(
      auth,
      e,
      p
    );

    location.href =
    "index.html";

  }catch(err){

    console.error(err);

    errorMsg.innerText =
    "로그인 실패";

  }

};