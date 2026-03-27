// src/pages/AdminLogin.tsx
import { signInWithEmailAndPassword } from "firebase/auth";
import { Lock, LogIn, Mail, Sparkles } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

const AdminLogin = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin"); // page d'accueil admin après login
    } catch (err: any) {
      setError(err.message || "Email ou mot de passe incorrect");
    } finally {
      setLoading(false);
    }
  };

  // Navigation vers les formulaires respectifs
  const handleAddMembers = () => navigate("/admin/add-members");
  const handleAddFormations = () => navigate("/admin/add-formations");
  const handleAddDomaines = () => navigate("/admin/add-domaines");

  return (
    <div className="login-container">
      <div className="card-wrapper">
        <div className="card">
          <div className="logo-section">
            <div className="logo">
              <Sparkles className="sparkle-icon" />
            </div>
            <h1 className="title">Africa Ingénierie</h1>
            <p className="subtitle">Connexion administrateur sécurisée</p>
          </div>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleLogin} className="form">
            <div className="input-wrapper">
              <Mail className="input-icon" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="input-wrapper">
              <Lock className="input-icon" />
              <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? (
                <>
                  <div className="loader"></div> Connexion...
                </>
              ) : (
                <>
                  <LogIn className="login-icon" /> Se connecter
                </>
              )}
            </button>
          </form>


          <p className="footer-text">Accès strictement réservé</p>
        </div>
      </div>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; }

        .login-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: 100vh;
          padding-top: 8vh;
          background-color: #ffffff;
          font-family: Arial, sans-serif;
        }

        .card-wrapper {
          width: 100%;
          max-width: 28rem;
          margin: 0 1rem;
          z-index: 10;
        }

        .card {
          background: #ffffff;
          border-radius: 2rem;
          padding: 2.5rem;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          transition: transform 0.5s;
        }
        .card:hover { transform: scale(1.02); }

        .logo-section { text-align: center; margin-bottom: 1.5rem; }
        .logo {
          width: 5rem;
          height: 5rem;
          margin: 0 auto 1rem;
          background: linear-gradient(135deg, #60a5fa, #a78bfa);
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }
        .sparkle-icon { width: 2.5rem; height: 2.5rem; color: white; }

        .title { font-size: 1.875rem; font-weight: bold; color: #333; margin-bottom: 0.25rem; }
        .subtitle { color: #666; font-size: 0.875rem; }

        .error {
          padding: 0.75rem;
          background: rgba(239,68,68,0.2);
          border-radius: 1rem;
          color: #f87171;
          text-align: center;
          margin-bottom: 1rem;
        }

        .form { display: flex; flex-direction: column; gap: 1.5rem; }
        .input-wrapper { position: relative; width: 100%; }
        .input-wrapper input {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          border-radius: 1rem;
          border: 1px solid #ccc;
          background: #f9f9f9;
          color: #333;
          outline: none;
          transition: all 0.3s;
        }
        .input-wrapper input::placeholder { color: #aaa; }
        .input-wrapper input:focus { border-color: #a78bfa; box-shadow: 0 0 10px rgba(167,139,250,0.3); }
        .input-icon { position: absolute; top: 50%; left: 0.75rem; transform: translateY(-50%); color: #888; }

        .submit-btn {
          border-radius: 1rem;
          padding: 1rem;
          font-weight: bold;
          color: white;
          cursor: pointer;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899);
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s;
        }
        .submit-btn:hover { transform: scale(1.05); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .loader {
          width: 1.25rem;
          height: 1.25rem;
          border: 2px solid white;
          border-top-color: transparent;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        .login-icon { width: 1.25rem; height: 1.25rem; }

        .add-buttons {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border-radius: 1rem;
          border: none;
          cursor: pointer;
          background: linear-gradient(90deg, #10b981, #3b82f6);
          color: white;
          font-weight: bold;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .action-btn:hover { transform: scale(1.05); box-shadow: 0 5px 15px rgba(0,0,0,0.2); }

        .footer-text { text-align: center; color: #999; font-size: 0.75rem; margin-top: 0.5rem; }

        @keyframes spin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
      `}</style>
    </div>
  );
};

export default AdminLogin;