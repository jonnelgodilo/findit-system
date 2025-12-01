import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDzCYriiINDxB0lTzkOR3_1po8QE3VgBi0",
  authDomain: "findit-auth-cc584.firebaseapp.com",
  projectId: "findit-auth-cc584",
  storageBucket: "findit-auth-cc584.appspot.com",
  messagingSenderId: "840740649159",
  appId: "1:840740649159:web:7860da2f934b76587b26e2"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 🟢 FIX: Handle multiple logout button IDs
function setupLogoutListener(buttonId) {
  const button = document.getElementById(buttonId);
  if (button) {
    button.addEventListener("click", handleLogout);
    console.log(`✅ Logout listener added for: ${buttonId}`);
  }
}

// 🟢 FIX: Single logout handler function
async function handleLogout() {
  // 🔥 Modern Confirm Logout - Smaller box
  const result = await Swal.fire({
    title: "Logout?",
    text: "Are you sure you want to log out?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Yes, Logout",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#2f8d46",
    cancelButtonColor: "#6B7280",
    width: 400,
    padding: '1.5rem',
    customClass: {
      popup: 'custom-swal-popup'
    }
  });

  if (!result.isConfirmed) return;

  // 🔥 Modern Loading - Smaller box
  Swal.fire({
    title: "Logging out...",
    text: "Please wait",
    icon: "info",
    allowOutsideClick: false,
    allowEscapeKey: false,
    showConfirmButton: false,
    width: 380,
    padding: '1.5rem',
    didOpen: () => {
      Swal.showLoading();
    },
    customClass: {
      popup: 'custom-swal-popup'
    }
  });

  try {
    await signOut(auth);

    // Clear localStorage
    localStorage.removeItem("currentUser");

    // 🔥 Modern Success - Smaller box with nice check
    setTimeout(() => {
      Swal.fire({
        icon: "success",
        title: "Logged out!",
        showConfirmButton: false,
        width: 360,
        padding: '2rem',
        timer: 1000,
        customClass: {
          popup: 'custom-swal-popup success-popup'
        }
      });

      setTimeout(() => {
        window.location.href = "login.html";
      }, 900);
    }, 800);

  } catch (error) {
    // 🔥 Modern Error - Smaller box
    Swal.fire({
      title: "Error",
      text: error.message,
      icon: "error",
      width: 400,
      padding: '1.5rem',
      confirmButtonColor: "#2f8d46",
      customClass: {
        popup: 'custom-swal-popup'
      }
    });
  }
}

// 🟢 FIX: Setup listeners for ALL possible logout button IDs
setupLogoutListener("logoutBtn");        // Standard desktop
setupLogoutListener("mobileLogoutBtn");  // Mobile

// Add CSS for modern styling
const style = document.createElement('style');
style.textContent = `
  .custom-swal-popup {
    border-radius: 12px !important;
    font-size: 14px !important;
  }
  
  .success-popup .swal2-success-ring {
    border-color: #2f8d46 !important;
  }
  
  .success-popup .swal2-success-line-tip,
  .success-popup .swal2-success-line-long {
    background-color: #2f8d46 !important;
  }
  
  .swal2-loader {
    border-color: #2f8d46 transparent #2f8d46 transparent !important;
  }
`;
document.head.appendChild(style);