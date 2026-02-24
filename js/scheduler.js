import { db } from "./firebase.js";
import { collection, addDoc } from 
"https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";
import { logAction } from "./logger.js";

export async function createSchedule(data){
 await addDoc(collection(db,"operationSchedules"),data);
 logAction("Admin","Created Operation Schedule");
}
import { deleteDoc, doc, updateDoc }
from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

export async function deleteSchedule(id){
 await deleteDoc(doc(db,"operationSchedules",id));
}

export async function updateSchedule(id,data){
 await updateDoc(doc(db,"operationSchedules",id),data);
}
import { storage } from "./firebase.js";
import { ref, uploadBytes, getDownloadURL }
from "https://www.gstatic.com/firebasejs/10.12.4/firebase-storage.js";

export async function uploadReport(file){
 const r = ref(storage,"reports/"+file.name);
 await uploadBytes(r,file);
 return await getDownloadURL(r);
}
