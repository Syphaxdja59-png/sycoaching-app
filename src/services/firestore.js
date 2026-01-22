import { db } from '../firebase'
import { collection, getDocs, addDoc, serverTimestamp, query, limit } from 'firebase/firestore'
import seed from '../data/exercisesSeed'
export async function ensureExercisesSeeded(){ const q=query(collection(db,'exercises'), limit(1)); const snap=await getDocs(q); if(!snap.empty) return false; for(const ex of seed){ await addDoc(collection(db,'exercises'), { ...ex, createdAt: serverTimestamp() }) } return true }
export async function saveContactMessage({name,email,message,lang}){ await addDoc(collection(db,'contactMessages'), { name, email, message, lang, createdAt: serverTimestamp() }) }
export async function createProgram(uid, program){ const ref=await addDoc(collection(db,'programs'), { uid, ...program, createdAt: serverTimestamp() }); return ref.id }
export async function saveSubscription(uid, plan, currency, amount){ await addDoc(collection(db,'subscriptions'), { uid, plan, currency, amount, createdAt: serverTimestamp() }) }
