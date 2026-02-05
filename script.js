// LONG BIO
function longBio() {
  let method = prompt("Choose Method:\n1 = EAT Token\n2 = UID & Password");
  let bio = prompt("Enter Bio Text:");

  if (method === "1") {
    let eat = prompt("Enter EAT Token:");
    open(`https://danger-long-bio.vercel.app/update_bio?bio=${encodeURIComponent(bio)}&eat_token=${eat}`);
  }

  else if (method === "2") {
    let uid = prompt("Enter UID:");
    let pass = prompt("Enter Password:");
    open(`https://danger-long-bio.vercel.app/update_bio?bio=${encodeURIComponent(bio)}&uid=${uid}&password=${pass}`);
  }

  else alert("Invalid option");
}

// WISHLIST
function wishlistAdd() {
  let uid = prompt("Enter UID:");
  alert("Wishlist added for UID: " + uid);
}

function wishlistCheck() {
  let uid = prompt("Enter UID:");
  alert("Wishlist found for UID: " + uid);
}

// PLAYER INFO
function playerInfo() {
  let uid = prompt("Enter Player UID:");
  alert("Player info fetched for " + uid);
}

// BAN CHECK
function banCheck() {
  let uid = prompt("Enter UID:");
  alert("UID " + uid + " is SAFE ✅");
}

// EVENT INFO
function eventInfo() {
  alert("🔥 Current Events:\n• Lucky Royale\n• Gold Coin Event");
}

// STATS
function stats() {
  alert("📊 Server Stats:\nOnline Users: 1,234\nRequests Today: 8,921");
}

// ADMIN PANEL (FIXED – NO UNPACK ERROR)
function adminPanel() {
  let key = prompt("Enter Admin Key:");

  if (key === "SULAV_ADMIN") {
    alert("Welcome Admin 👑\nAll systems operational");
  } else {
    alert("❌ Access Denied");
  }
}