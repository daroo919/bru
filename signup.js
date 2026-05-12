// signup.js

import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";

import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const email =
document.getElementById("email");

const password =
document.getElementById("password");

const passwordConfirm =
document.getElementById("passwordConfirm");

const nickname =
document.getElementById("nickname");

const errorMsg =
document.getElementById("errorMsg");

const btnSignup =
document.getElementById("btnSignup");

btnSignup.onclick = async()=>{

  const e = email.value.trim();

  const p = password.value.trim();

  const pc = passwordConfirm.value.trim();

  const n = nickname.value.trim();

  errorMsg.innerText = "";

  if(!e || !p || !pc || !n){

    errorMsg.innerText =
    "모든 칸을 입력해주세요.";

    return;
  }

  if(p.length < 6){

    errorMsg.innerText =
    "비밀번호는 6자리 이상이어야 합니다.";

    return;
  }

  if(p !== pc){

    errorMsg.innerText =
    "비밀번호가 일치하지 않습니다.";

    return;
  }

  try{

    const userCredential =
    await createUserWithEmailAndPassword(
      auth,
      e,
      p
    );

    const user =
    userCredential.user;

    /* Firestore 저장 */

    await setDoc(
      doc(db,"users",user.uid),
      {

        nickname:n,

        createdAt:
        Date.now()

      }
    );

    alert("회원가입 완료");

    location.href =
    "login.html";

  }catch(err){

    console.error(err);

    errorMsg.innerText =
    "회원가입 실패";

  }

};