import React, { useState } from "react";

function SubscriptionList({ subscriptions, setSubscriptions, currency, getCurrencySymbol }) {

/* 🔹 DELETE */

const deleteSub = (id) => {
const updated = subscriptions.filter((s) => s.id !== id)
setSubscriptions(updated)
localStorage.setItem("subscriptions", JSON.stringify(updated))
}

/* 🔹 EDIT STATE */

const [editingId, setEditingId] = useState(null)
const [editName, setEditName] = useState("")
const [editPrice, setEditPrice] = useState("")
const [editDate, setEditDate] = useState("")

/* 🔹 START EDIT */

const startEdit = (sub) => {
setEditingId(sub.id)
setEditName(sub.name)
setEditPrice(sub.price)
setEditDate(sub.date)
}

/* 🔹 SAVE EDIT */

const saveEdit = (id) => {

const updated = subscriptions.map((sub) =>
sub.id === id
? { ...sub, name: editName, price: editPrice, date: editDate }
: sub
)

setSubscriptions(updated)
localStorage.setItem("subscriptions", JSON.stringify(updated))

setEditingId(null)

}

/* 🔹 LOGO */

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

if(name.includes("apple"))
return "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"

return "https://cdn-icons-png.flaticon.com/512/891/891419.png"
}

return(

<div>

{subscriptions.map((sub)=>(

<div key={sub.id} className="subscription-card">

{editingId === sub.id ? (

/* 🔹 EDIT MODE */

<div>

<input
value={editName}
onChange={(e)=>setEditName(e.target.value)}
/>

<input
type="number"
value={editPrice}
onChange={(e)=>setEditPrice(e.target.value)}
/>

<input
type="date"
value={editDate}
onChange={(e)=>setEditDate(e.target.value)}
/>

<button onClick={()=>saveEdit(sub.id)}>
Save
</button>

</div>

) : (

/* 🔹 NORMAL VIEW */

<>

<div className="sub-top">

<div className="sub-info">

<img 
src={getLogo(sub.name)}
className="sub-logo"
alt="logo"
/>

<h4>{sub.name}</h4>

</div>

<div style={{display:"flex", gap:"10px"}}>

<button
className="edit-btn"
onClick={()=>startEdit(sub)}
>
Edit
</button>

<button
className="delete-btn"
onClick={()=>deleteSub(sub.id)}
>
Delete
</button>

</div>

</div>

{/* ⭐ UPDATED CURRENCY */}
<p>Price: {getCurrencySymbol()}{sub.price}</p>

<p>Renewal: {sub.date}</p>

</>

)}

</div>

))}

</div>

)

}

export default SubscriptionList;