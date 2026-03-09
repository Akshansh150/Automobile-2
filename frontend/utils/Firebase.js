import { getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";
const firebaseConfig = {
apiKey: "AIzaSyCSkUoEm_Kf6ZmPybq8XQjVHh_SssQb-gQ" ,
 authDomain: "loginautomobile.firebaseapp.com",
  projectId: "loginautomobile",
  storageBucket: "loginautomobile.firebasestorage.app",
  messagingSenderId: "702369529900",
  appId: "1:702369529900:web:e20252d325bdf1d0319189",

};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export  {auth , provider} 