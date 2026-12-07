// Shop ERP settings.
//
// 1. firebaseConfig: copy it from Firebase console → Project settings → General → Your apps.
//    It is not a secret: access to the data is protected by the rules in firestore.rules.
// 2. ownerEmails: the people who manage the shop (up to three). Only they can add or remove staff.
//    The first one invoices with letter A, the second with B, the third with C.
//    Use the same emails in firestore.rules.

export const firebaseConfig = {
  apiKey: "AIzaSyCAm0X1rSHi8-RqJ_WnCbIyz14R17CucQQ",
  authDomain: "comatico-fb3a4.firebaseapp.com",
  projectId: "comatico-fb3a4",
  storageBucket: "comatico-fb3a4.firebasestorage.app",
  messagingSenderId: "41272561946",
  appId: "1:41272561946:web:396e34cd5b589845dedca3"
};

export const ownerEmails = ["ahmadkasherha4@gmail.com"];

// true: the app opens as a simple cash book (money in / money out, with a reason and a note).
// The owner can switch to the full app (sales, stock, purchases…) in Shop settings.
export const startInSimpleMode = true;
