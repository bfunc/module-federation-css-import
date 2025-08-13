import { useEffect, useState } from "react";
import root from "react-shadow";
import ModuleFederation from "./ModuleFederation";

export default function ShadowApp() {
  const [cssContent, setCssContent] = useState("");
  useEffect(() => {
    // Dynamically fetch the CSS file
    fetch("/shadow.css")
      .then((response) => response.text())
      .then((css) => {
        setCssContent(css); // Set the CSS content to state
      })
      .catch((error) => console.error("Error loading CSS:", error));
  }, []);

  return (
    <div style={{ width: 500 }}>
      <button>Push me: host</button>
      <root.div className="quote">
        <q>Shadow Dom</q>
        <button>Push me: shadow css</button>
        <style type="text/css">{cssContent}</style>

        <div style={{ width: 500, height: 200, outline: "1px solid red" }}>
          <ModuleFederation />
        </div>
      </root.div>
    </div>
  );
}
