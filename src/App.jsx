import BillMirror from "./pages/BillMirror";
import logo from "/BillMirror-logo.png";

function App() {
  return (
    <div className="min-h-screen bg-[#CDEDB3] flex items-center justify-center">
      <div className="w-full max-w-3xl p-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center">
            <img src={logo} alt="Logo" className="w-12 h-12 mr-4" />
            <h1 className="text-2xl font-bold mb-4">BillMirror</h1>
          </div>
          <div className="flex items-center space-x-4">
            
            
            
          </div>
          {/* <h1 className="text-2xl font-bold mb-4">Bill Mirror</h1> */}
        </div>
        <BillMirror />
      </div>
    </div>
  );
}

export default App;
