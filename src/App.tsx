import { useEffect } from "react";
import "./App.css";
import { supabase } from "./lib/supabase";
// import ApplicationsPage from "./features/application/pages/ApplicationsPage";
import CreateApplicationPage from "./features/application/pages/CreateApplicationPage";

function App() {
  useEffect(() => {
    const test = async () => {
      const { data, error } = await supabase.from("applications").select("*");

      console.log("data:", data);
      console.log("errors:", error);
    };
    test();
  }, []);
  return (
    <>
      {/* <ApplicationsPage /> */}
      <CreateApplicationPage />
    </>
  );
}

export default App;
