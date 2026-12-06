import { renderToReadableStream } from "react-dom/server";
import "./Preloader.css";

function Preloader() {
  return (
    <div class="lds-ellipsis">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
}
export default Preloader;
