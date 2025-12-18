import { render } from "preact";
import App from "./App";
import "./global.css";
import { onINP } from 'web-vitals';

onINP((metric) => {
  console.log('INP:', metric.name, metric.value);
  // Optionnel: send to GA/Umami si besoin
});

render(<App />, document.getElementById("root")!);
