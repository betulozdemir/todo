import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const navigate = useNavigate();

  const firebaseErrorMessages = {
    "auth/email-already-in-use": "Bu email zaten kullanılıyor.",
    "auth/invalid-email": "Geçersiz email adresi.",
    "auth/weak-password": "Şifre çok zayıf (en az 6 karakter).",
    "auth/user-not-found": "Kullanıcı bulunamadı.",
    "auth/wrong-password": "Yanlış şifre.",
    "auth/too-many-requests": "Çok fazla deneme. Lütfen bir süre sonra tekrar deneyin."
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          email: user.email,
          createdAt: serverTimestamp(),
        });
      }

      // Başarılı olursa todos sayfasına yönlendir
      navigate("/todos");
    } catch (error) {
      console.log(error);
      const msg = firebaseErrorMessages[error.code] || "Bir hata oluştu. Lütfen tekrar deneyin.";
      alert(msg);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">{isLogin ? "Giriş Yap" : "Kayıt Ol"}</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Şifre"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 border rounded"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          {isLogin ? "Giriş Yap" : "Kayıt Ol"}
        </button>
      </form>
      <button
        onClick={() => setIsLogin(!isLogin)}
        className="mt-4 text-blue-500 underline"
      >
        {isLogin ? "Hesap Oluştur" : "Zaten hesabın var mı?"}
      </button>
    </div>
  );
}
