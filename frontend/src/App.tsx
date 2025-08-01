import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import AddOrUpdate from "./pages/addOrUpdate";
import ShowData from "./pages/ShowData";
import { Toaster } from "react-hot-toast";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import { useContext, useEffect } from "react";
import { ProductContext } from "./context/ProductDataContext";

const App = () => {
  const { isExistToken, setIsExistToken } = useContext(ProductContext);
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      setIsExistToken(true)
    }
  }, [setIsExistToken])


  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Router>
        <Routes>
          {
            isExistToken ? (
              <>
                <Route path="/" element={<Home />} />
                <Route path="/addOrUpdate/:id?" element={<AddOrUpdate />} />
                <Route path="/details/:id?" element={<ShowData />} />
                <Route path="/*" element={<Navigate to="/" replace />} />
              </>
            ) :
              (
                <>
                  <Route path="/" element={<SignIn />} />
                  <Route path="/signUp" element={<SignUp />} />
                  <Route path="/*" element={<Navigate to="/" replace />} />
                </>
              )
          }
        </Routes>
      </Router>
    </>
  );
};

export default App;
