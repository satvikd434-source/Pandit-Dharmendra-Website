Pandit Dharmendra Website — Firebase integrated build

1. Index.html ko hosting ke root me rakhein; sabhi assets isi folder me rakhein.
2. Firebase Console > Firestore > Rules me FIRESTORE_RULES.txt ke rules publish karein.
3. Firebase Authentication me Email/Password enabled hona chahiye. Admin email configured: dwivedi.dharmendra471@gmail.com
4. Firebase project ID: pandit-dharmendra-website
5. Website ko HTTPS hosting (Firebase Hosting/GitHub Pages) par chalayein; local file:// se Firebase login reliable nahi hoga.
6. AI Kundli/AI Report pages is build se hata diye gaye hain.

Note: Is build me Firebase Auth + Firestore booking/history sync wired hai. Firebase Storage media upload aur public Daily Updates CMS is package me abhi implement nahi kiye gaye hain. Browser end-to-end test is environment me nahi hua; code syntax/static checks kiye ja rahe hain.


================ DAILY UPDATES (PHOTO / VIDEO) ================
1. Firebase Console > Storage > Get started karke default bucket activate karein.
2. Storage > Rules mein FIREBASE_STORAGE_RULES.txt ka poora code publish karein.
3. Firestore > Rules mein FIRESTORE_RULES.txt ka updated code publish karein.
4. Website par logo ko 7 baar tap karke Admin Login kholein; authorized admin email/password se login karein.
5. Admin Panel mein 'फोटो / वीडियो और Daily Updates' section se title, detail aur optional media upload karke publish karein.
6. Public updates homepage par dikhte hain; admin unhe delete kar sakta hai.
NOTE: Firebase Storage activate aur rules publish karna Firebase Console mein project owner ko karna hoga. Is ZIP se remotely publish nahi kiya ja sakta.
