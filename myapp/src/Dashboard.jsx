import React, { useState, useEffect } from "react";
import CountUp from "react-countup";
import Navbar from "./Navbar";
import AddSubscription from "./AddSubscription";
import SubscriptionList from "./SubscriptionList";
import ExpenseChart from "./ExpenseChart";
import Payments from "./Payments";
import Profile from "./Profile";

function Dashboard({ setIsLoggedIn }) {

const [subscriptions,setSubscriptions] = useState([])

const [page, setPage] = useState(
  sessionStorage.getItem("currentPage") || "dashboard"
);
useEffect(() => {
  sessionStorage.setItem("currentPage", page);
}, [page]);

const [searchTerm,setSearchTerm] = useState("")

/* ⭐ Currency state */
const [currency,setCurrency] = useState(
localStorage.getItem("currency") || "USD"
)

useEffect(()=>{
localStorage.setItem("currency",currency)
},[currency])

/* Load subscriptions */
useEffect(()=>{
const saved = JSON.parse(localStorage.getItem("subscriptions")) || []
setSubscriptions(saved)
},[])

/* Save page */


/* Total spent */
const totalSpent = subscriptions.reduce(
(sum,item)=> sum + Number(item.price),
0
)

/* Currency symbol */
const getCurrencySymbol = () => {
if(currency === "INR") return "₹"
if(currency === "EUR") return "€"
return "$"
}

/* Greeting */
const getGreeting = () => {

const hour = new Date().getHours()

if (hour >= 5 && hour < 12) return "Good Morning"
if (hour >= 12 && hour < 17) return "Good Afternoon"
if (hour >= 17 && hour < 21) return "Good Evening"
return "Good Night"

}
return(

<div className="dashboard-container">

<div className="main">

<Navbar 
page={page}
setPage={setPage}
setIsLoggedIn={setIsLoggedIn}
setSearchTerm={setSearchTerm}
subscriptions={subscriptions}
currency={currency}
setCurrency={setCurrency}
/>

<div className="page-container">

{/* DASHBOARD */}
{page === "dashboard" && (

<div className="page-content">

<h2 className="greeting">
{getGreeting()}, Saran 👋
</h2>

<p className="greeting-sub">
Here's your subscription summary
</p>

<h2 className="dashboard-title">Dashboard</h2>

<div className="summary">

<div className="summary-card animate-card">
<h3>📦 Total Active</h3>
<p>
<CountUp end={subscriptions.length} duration={2}/>
</p>
</div>

<div className="summary-card animate-card">
<h3>💳 Monthly Spending</h3>
<p>
{getCurrencySymbol()}
<CountUp end={totalSpent} duration={2}/>
</p>
</div>

</div>

<ExpenseChart subscriptions={subscriptions}/>

</div>
)}

{/* SUBSCRIPTIONS */}
{page === "subscriptions" && (

<div className="page-content">

<h2>Subscriptions</h2>

<AddSubscription
subscriptions={subscriptions}
setSubscriptions={setSubscriptions}
/>

<SubscriptionList
subscriptions={subscriptions.filter(sub =>
sub.name.toLowerCase().includes(searchTerm.toLowerCase())
)}
setSubscriptions={setSubscriptions}

/* ⭐ PASS CURRENCY */
currency={currency}
getCurrencySymbol={getCurrencySymbol}
/>

</div>
)}

{/* PAYMENTS */}
{page === "payments" && (

<div className="page-content">

<Payments
subscriptions={subscriptions}
setSubscriptions={setSubscriptions}

/* ⭐ PASS CURRENCY */
currency={currency}
getCurrencySymbol={getCurrencySymbol}
/>

</div>
)}

{/* PROFILE */}
{page === "profile" && (

<div className="page-content">

<Profile subscriptions={subscriptions}/>

</div>
)}

</div>

</div>

</div>

)

}

export default Dashboard;