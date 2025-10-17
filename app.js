import {
    auth,
    googleProvider,
    signInWithPopup,
    GoogleAuthProvider,
    onAuthStateChanged,
    signOut
} from "./firebase.js";

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("user", user);
    } else {
        console.log("no user");
    }
});

let logOut = () => {
    signOut(auth).then(() => {
        console.log("Sign-out successful.");
    }).catch((error) => {
        // An error happened.
    });
}
let logOutBtn = document.getElementById("logOutBtn");
logOutBtn.addEventListener("click", logOut);


let loginWithGoogle = () => {
    signInWithPopup(auth, googleProvider)
        .then((result) => {
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential.accessToken;
            const user = result.user;
            console.log("--> token", token)
            console.log("--> user", user)

        }).catch((error) => {

            const errorCode = error.code;
            const credential = GoogleAuthProvider.credentialFromError(error);
            console.log("--> errorcode", errorCode)
            console.log("--> credential", credential)
        });
}

let googleBtn = document.getElementById("googleBtn");
googleBtn.addEventListener("click", loginWithGoogle)