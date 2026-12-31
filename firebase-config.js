// Firebase ডাটাবেসের সেটিংস — পরে যুক্ত করা হবে।
// এখন এই ফাইলটা খালি থাকলেও অ্যাপ পুরোপুরি চলবে;
// সব হিসাব ফোনের ব্রাউজারেই (localStorage) সেভ হয়।
//
// পরে Firebase প্রজেক্ট বানানোর পর এখানে আসল মানগুলো বসাতে হবে:
// Firebase Console → Project settings → Your apps → Web app থেকে পাওয়া যাবে।
// এই মানগুলো পাসওয়ার্ড নয়, ওয়েবসাইটে থাকেই; আসল সুরক্ষা আসে
// Firestore Security Rules আর লগইন থেকে।
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
