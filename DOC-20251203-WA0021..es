const firebaseConfig = {
  apiKey: "AIzaSyAiq3Gyg4yGp9uU5k_G213bcM8l-Np_8O4",
  authDomain: "ebus-project-bc14f.firebaseapp.com",
  databaseURL: "https://ebus-project-bc14f-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ebus-project-bc14f",
  storageBucket: "ebus-project-bc14f.firebasestorage.app",
  messagingSenderId: "586912338844",
  appId: "1:586912338844:web:c2efe3ff4db434e76eae59"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();

function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(() => {
      alert("✅ Registered successfully!");
      document.getElementById("auth-section").style.display = "none";
      document.getElementById("driver-section").style.display = "block";
    })
    .catch((error) => {
      alert("❌ Error: " + error.message);
    });
}


function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      alert("✅ Login successful!");
      document.getElementById("auth-section").style.display = "none";
      document.getElementById("driver-section").style.display = "block";
    })
    .catch((error) => {
      alert("❌ Error: " + error.message);
    });
}
function postBusInfo() {
  const busNumber = document.getElementById("busNumber").value;
  const source = document.getElementById("source").value;
  const destination = document.getElementById("destination").value;

  if (busNumber && source && destination) {
    const busRef = database.ref("buses").push();
    busRef.set({
      busNumber: busNumber,
      source: source.toLowerCase(),
      destination: destination.toLowerCase()
    });
    alert("🚌 Bus information added successfully!");
  } else {
    alert("⚠️ Please fill all fields");
  }
}
function shareLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      // Save location to Firebase
      database.ref("busLocation").set({
        latitude: lat,
        longitude: lng
      });

      alert(`📍 Location shared: ${lat}, ${lng}`);
    }, () => {
      alert("⚠️ Please allow location access.");
    });
  } else {
    alert("❌ Geolocation not supported on this device.");
  }
}
function searchBus() {
  const searchSource = document.getElementById("searchSource").value.toLowerCase();
  const searchDestination = document.getElementById("searchDestination").value.toLowerCase();

  const busList = document.getElementById("busList");
  busList.innerHTML = "";

  database.ref("buses").once("value", (snapshot) => {
    snapshot.forEach((childSnapshot) => {
      const bus = childSnapshot.val();
      if (bus.source === searchSource && bus.destination === searchDestination) {
        const li = document.createElement("li");
        li.textContent = `Bus ${bus.busNumber} is running from ${bus.source} to ${bus.destination}`;
        busList.appendChild(li);
      }
    });
    if (busList.innerHTML === "") {
      busList.innerHTML = "<li>No buses found for this route.</li>";
    }
  });
}
function searchBus() {
  const searchSource = document.getElementById("searchSource").value.toLowerCase();
  const searchDestination = document.getElementById("searchDestination").value.toLowerCase();

  const busList = document.getElementById("busList");
  busList.innerHTML = "";

  // Check if database is connected
  if (!database) {
    alert("⚠️ Database not connected!");
    return;
  }

  database.ref("buses").once("value")
    .then((snapshot) => {
      let found = false;
      snapshot.forEach((childSnapshot) => {
        const bus = childSnapshot.val();
        if (bus.source === searchSource && bus.destination === searchDestination) {
          const li = document.createElement("li");
          li.textContent = `Bus ${bus.busNumber} is running from ${bus.source} to ${bus.destination}`;
          busList.appendChild(li);
          found = true;
        }
      });
      if (!found) {
        busList.innerHTML = "<li>No buses found for this route.</li>";
      }
    })
    .catch((error) => {
      alert("❌ Error: " + error.message);
    });
}
