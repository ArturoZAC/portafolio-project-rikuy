import { Outlet } from "react-router-dom";
import { Header } from "@/shared/components/layout/Header";
import { Footer } from "@/shared/components/layout/Footer";
import { WhatsAppFloat } from "@/shared/components/WhatsAppFloat";

export const AppLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppFloat />
    </>
  );
};
