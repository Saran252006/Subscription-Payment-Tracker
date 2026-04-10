import React from "react";

function Payments({ subscriptions = [], setSubscriptions, currency, getCurrencySymbol }) {

const togglePayment = (id) => {

const updated = subscriptions.map((sub) =>
sub.id === id ? { ...sub, paid: !sub.paid } : sub
)

setSubscriptions(updated)
localStorage.setItem("subscriptions", JSON.stringify(updated))

}

const getLogo = (name) => {

name = name.toLowerCase()

if(name.includes("netflix"))
return "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg"

if(name.includes("spotify"))
return "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"

if(name.includes("prime"))
return "https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png"

if(name.includes("youtube"))
return "https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"

return "https://cdn-icons-png.flaticon.com/512/891/891419.png"

}

return (

<div>

<h2 className="dashboard-title">Payment Status</h2>

{subscriptions.length === 0 ? (

<p>Add your first payment to start tracking</p>

) : (

subscriptions.map((sub) => {

const status = sub.paid ? "Paid" : "Pending"

return (

<div key={sub.id} className="payment-card">

<div className="payment-top">

<div className="payment-info">

<img
src={getLogo(sub.name)}
className="sub-logo"
alt="logo"
/>

<h4>{sub.name}</h4>

</div>

<span className={sub.paid ? "status-paid" : "status-pending"}>
{status}
</span>

</div>

<div className="payment-details">

{/* ⭐ UPDATED CURRENCY */}
<p>Amount: {getCurrencySymbol()}{sub.price}</p>

<p>Renewal: {sub.date}</p>

</div>

<button
className="payment-btn"
onClick={() => togglePayment(sub.id)}
>
{sub.paid ? "Mark as Pending" : "Mark as Paid"}
</button>

</div>

)

})

)}

</div>

)

}

export default Payments;