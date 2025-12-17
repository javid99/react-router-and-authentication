import { redirect } from "react-router-dom";

export function tokenDuration() {
   const expiration = new Date(localStorage.getItem("expiration"));
   const currentTime = new Date();
   return expiration.getTime() - currentTime.getTime();
}

export function getToken() {
   const token = localStorage.getItem("token");

   if (!token) {
      return null;
   }

   const duration = tokenDuration();
   if (duration < 0) {
      return "EXPIRED";
   }

   return token;
}

export function tokenLoader() {
   return getToken();
}

export function checkAuthLoader() {
   const token = getToken();
   if (!token) {
      return redirect("/auth");
   }

   return null;
}
