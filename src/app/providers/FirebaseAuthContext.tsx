import { GAuthUser, WorkspaceModel } from "@root/shared/zod-schemas";
import React, { createContext, useState } from "react";
const FirebaseAuthContext = React.createContext<any>("");
import { useCookies } from "react-cookie";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { app, isFirebaseAvailable } from "../firebase/clientFirebaseInit";
import moment from "moment";
// export const VF_DIALOGUE_API_KEY = 'VF.DM.65017d466ea1a50007276dbc.spLvwJkiRiO6xDmk'

export interface useGAuthUser {
  gauthUser: {
    email: string;
    uid: string;
    photoURL: string;
    displayName: string;
  };
  setGAuthUser: React.Dispatch<React.SetStateAction<GAuthUser>>;
  gauthLoading: boolean;
  isFirebaseEnabled: boolean;
}

export function useGAuth() {
  const context = React.useContext<useGAuthUser>(FirebaseAuthContext);
  // if (!context) {
  //     throw new Error('use gauth must be used within a its thing');
  // }
  return context;
}

// function emailToId(email) {
//     const hash = CryptoJS.MD5(email);
//     return hash.toString(CryptoJS.enc.Hex);
// }

const FirebaseAuthProvider = (props: { children: React.ReactNode }) => {
  const [cookies, setCookie] = useCookies(["auth-token"]);
  const [loading, setLoading] = useState(true);
  const [gauthUser, setGAuthUser] = useState<GAuthUser | null>(null);

  React.useEffect(() => {
    // If Firebase is not available, set loading to false and return
    if (!isFirebaseAvailable() || !app) {
      console.log("Firebase not configured - running without authentication");
      setLoading(false);
      return;
    }

    setLoading(true);
    const auth = getAuth(app);

    const unsub = onAuthStateChanged(auth, async (user) => {
      console.log("!VGDEBUG:AUTH:CHANGE", user);
      if (user?.email) {
        setGAuthUser({
          uid: user.uid,
          email: user.email || "",
          displayName: user.displayName || "",
          photoURL: user.photoURL || "",
        });
        const authToken = await user.getIdToken();
        setCookie("auth-token", authToken, {
          expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
        });

        // create new user if not exists

        let finalUser: WorkspaceModel = {
          uid: user.uid,
          name: user.displayName || "",
          emails: [user.email || ""],
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        console.log(`VGDEBUG:USER_DATA`, finalUser);
      } else {
        // console.log(`VGDEBUG:USER_EMAIL_NOT_THERE`)
        setCookie("auth-token", "", {
          expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
        });
        setGAuthUser(null);
      }
      setLoading(false);
    });
    return () => {
      // console.log('!VGDEBUG:AUTH:REMOVE')
      unsub();
      setLoading(false);
    };
  }, []);

  return (
    <FirebaseAuthContext.Provider
      value={
        {
          gauthUser,
          setGAuthUser,
          gauthLoading: loading,
          isFirebaseEnabled: isFirebaseAvailable(),
        } as useGAuthUser
      }
    >
      {props.children}
    </FirebaseAuthContext.Provider>
  );
};

export default FirebaseAuthProvider;
