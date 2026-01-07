import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


import Welcome from "./components/Welcome";
import Authentication from "./components/Authentication";
import Dashboard from "./components/DashboardSection/Dashboard";
import Gateway from "./components/DashboardSection/Gateway";
import Voucher from "./components/DashboardSection/Voucher";
import DayBook from "./components/DashboardSection/DayBook";
import BankingActivities from "./components/DashboardSection/BankingActivities";
import ChequeRegister from "./components/DashboardSection/ChequeRegister";
import BalanceProfitRatio from "./components/DashboardSection/BalanceProfitRatio";
import StockSummary from "./components/DashboardSection/StockSummary";
import CashFundFlow from "./components/DashboardSection/CashFundFlow";
import TrialBalance from "./components/DashboardSection/TrialBalance";
import StockGroupModal from "./components/DashboardSection/StockGroup/StockGroupModal";
import GSTClassification from "./components/DashboardSection/StockGroup/GSTClassification";
import StockGroupSecondary from "./components/DashboardSection/StockGroup/StockGroupSecondary";
import MoreDetails from "./components/DashboardSection/StockGroup/MoreDetails/MoreDetails";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/authpage" element={<Authentication />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/gateway" element={<Gateway />} />
        <Route path="/vouchers" element={<Voucher />} />
        <Route path="/daybook" element={<DayBook />} />
        <Route path="/banking_activities" element={<BankingActivities />} />
        <Route path="/cheque_register" element={<ChequeRegister />} />
        <Route path="/balance_profit_ratio" element={<BalanceProfitRatio />} />
        <Route path="/stock_summary" element={<StockSummary />} />
        <Route path="/trial_balance" element={<TrialBalance />} />
        <Route path="/cash_fund_flow" element={<CashFundFlow />} />
        <Route path="/stock_group" element={<StockGroupModal />} />
        <Route path="/stock_group_creation(sec)" element={<StockGroupSecondary />} />
        <Route path="/gst_classification_creation" element={<GSTClassification />} />
        {/* <Route path="/more_details" element={<MoreDetails />} /> */}

        {/* JJ */}

      </Routes>


      <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
    </Router>
  )
}

export default App
