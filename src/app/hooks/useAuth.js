"use client";

import { useEffect, useState } from "react";
import { account } from "../../lib/appwrite";

export default function useAuth({ setMessage, onLoggedIn, onLoggedOut }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [login, setLogin] = useState({ email: "", password: "" });

  // Fuulli yeroo banamu session jiru deebisa
  useEffect(() => {
    (async () => {
      try {
        setUser(await account.get());
        await onLoggedIn();
      } catch (error) {
        console.log("No active session:", error.message);
      } finally {
        setChecking(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function signIn(event) {
    event.preventDefault();
    try {
      // Session durii yoo jiraate balleessi (dogoggora yoo dhufe ilaalcha hin qabu)
      try {
        await account.deleteSession({ sessionId: "current" });
      } catch {}

      await account.createEmailPasswordSession(login);
      setUser(await account.get());
      await onLoggedIn();
    } catch (error) {
      console.error("signIn failed:", error);
      setMessage(`${error.message} (${error.type || error.code || "unknown"})`);
    }
  }

  async function signOut() {
    try {
      await account.deleteSession({ sessionId: "current" });
    } catch (error) {
      setMessage(error.message);
    }
    setUser(null);
    onLoggedOut();
  }
  
  return { user, checking, login, setLogin, signIn, signOut };
}