import React from "react";
import "../globals.css";
import { ReactQueryProvider } from "@/lib/react-query/ReactQueryProvider";
const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
};

export default Layout;
