import { Outlet, useLoaderData, useSubmit } from "react-router-dom";

import MainNavigation from "../components/MainNavigation";
import { useEffect } from "react";
import { tokenDuration } from "../util/auth";

function RootLayout() {
   // const navigation = useNavigation();
   const token = useLoaderData();
   const submit = useSubmit();
   useEffect(() => {
      if (!token) {
         return;
      }

      if (token === "EXPIRED") {
         submit(null, { method: "post", action: "/logout" });
      }

      if (tokenDuration < 0) {
         submit(null, { method: "post", action: "/logout" });
      }

      const tokenDurationTime = tokenDuration();
      console.log(tokenDurationTime);

      setTimeout(() => {
         submit(null, { method: "post", action: "/logout" });
      }, tokenDurationTime);
   }, [token, submit]);

   return (
      <>
         <MainNavigation />
         <main>
            {/* {navigation.state === 'loading' && <p>Loading...</p>} */}
            <Outlet />
         </main>
      </>
   );
}

export default RootLayout;
