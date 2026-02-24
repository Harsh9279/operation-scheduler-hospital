import { auth, db } from "./firebase.js";

import { 
 createUserWithEmailAndPassword,
 signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js";

import { doc, setDoc, getDoc }
from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

import { logAction } from "./logger.js";

export async function registerUser(email,password,role){
 const cred = await createUserWithEmailAndPassword(auth,email,password);

 await setDoc(doc(db,"users",cred.user.uid),{
  email,
  role
 });

 logAction(email,"Registered User");
 alert("Registered Successfully");
}

export async function loginUser(email,password){
 try{
   const cred = await signInWithEmailAndPassword(auth,email,password);

   const snap = await getDoc(doc(db,"users",cred.user.uid));
   const role = snap.data().role;

   logAction(email,"Login Success");

   if(role==="admin")
     window.location.href="../admin/dashboard.html";
   else
     window.location.href="../user/dashboard.html";

 }catch(error){
   alert(error.message);
 }
}


