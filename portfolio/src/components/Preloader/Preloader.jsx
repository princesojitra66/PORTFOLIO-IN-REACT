import { useEffect } from "react";
import "./Preloader.css";

function Preloader() {

  useEffect(() => {

    const preloader = document.querySelector("#preloader");

    window.addEventListener("load", () => {

      preloader.classList.add("preloaded");

      setTimeout(() => {
        preloader.remove();
      }, 1000);

    });

  }, []);

  return (
    <div id="preloader">
      <div className="loader_line"></div>
    </div>
  );
}

export default Preloader;