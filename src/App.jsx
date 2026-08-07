import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import MatchDetails from "./pages/MatchDetails";
import Upcoming from "./pages/Upcoming";
import News from "./pages/News";
import Recent from "./pages/Recent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/live" element={<Home />} />
<Route path="/upcoming" element={<Upcoming />} />
<Route path="/recent" element={<Recent />} />
<Route path="/news" element={<News />} />
<Route path="/match/:id" element={<MatchDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;