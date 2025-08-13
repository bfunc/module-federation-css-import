import { createInstance } from "@module-federation/enhanced/runtime";
import React, { useEffect, useState } from "react";

const mf = createInstance({
  name: "host",
  remotes: [
    {
      name: "mf_project_remote",
      entry: "http://localhost:3001/mf-manifest.json",
    },
  ],
});

mf.loadRemote("mf_project_remote");

export default () => {
  const [cssContent, setCssContent] = useState("");
  const Widget = React.lazy(() => mf.loadRemote("mf_project_remote/Widget1"));

  useEffect(() => {
    // Dynamically fetch the manifest and extract the CSS file path
    const cssFileUrl =
      "http://localhost:3001/static/css/async/__federation_expose_Widget1.css";

    fetch(cssFileUrl)
      .then((response) => response.text())
      .then((css) => {
        setCssContent(css); // Set the CSS content to state
      })
      .catch((error) => console.error("Error loading CSS:", error));
  }, []);

  return (
    <React.Suspense fallback="Loading Button">
      <style type="text/css">{cssContent}</style>
      <Widget />
    </React.Suspense>
  );
};
