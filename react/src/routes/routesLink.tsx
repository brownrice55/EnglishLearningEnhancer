import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

import App from "../App";
import Home from "../pages/Home";
import Reading from "../pages/Reading";
import Typing from "../pages/Typing";
import Writing from "../pages/Writing";
import Dictation from "../pages/Dictation";
import NotFound from "../pages/NotFound";
import Add from "../pages/Add";
import Edit from "../pages/Edit";
import Other from "../pages/Other";

const routesLink = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<App />}>
      <Route path="/" element={<Home />} />
      <Route path="/reading" element={<Reading />} />
      <Route path="/typing" element={<Typing />} />
      <Route path="/writing" element={<Writing />} />
      <Route path="/dictation" element={<Dictation />} />
      <Route path="/add" element={<Add />} />
      <Route path="/edit" element={<Edit />} />
      <Route path="/other" element={<Other />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

export default routesLink;
