import {createAuthClient} from "better-auth/client"

export const {signUp,signIn,signOut,useSession}=createAuthClient({
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000"
});

export const googleSignIn=()=>{
    signIn.social({
        provider:"google",
        callbackURL:"/dashboard"
    })
}