import BizzABC from "@/main/page";
import BizzABCFooter from "@/navfooter/footer";
import BizzABCNavbar from "@/navfooter/navbar";
import Image from "next/image";

export default function Home() {
  return (
   <>
   <BizzABCNavbar/>
   <BizzABC/>
   <BizzABCFooter/>
   </>
  );
}
