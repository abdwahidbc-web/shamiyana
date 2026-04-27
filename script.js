// --- 1. Scroll Animations (Runs on all pages) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); 
        }
    });
}, { threshold: 0.1 });

const hiddenElements = document.querySelectorAll('.fade-in');
hiddenElements.forEach((el) => observer.observe(el));


// --- 2. Firebase Form Logic (Only runs on the contact page) ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const bookingForm = document.getElementById('bookingForm');

// Only run this if the form exists on the current page
if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const btn = bookingForm.querySelector('.cta-button');
        btn.textContent = "Sending...";

        try {
            await addDoc(collection(db, "inquiries"), {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                eventDate: document.getElementById('eventDate').value,
                guests: document.getElementById('guests').value,
                submittedAt: new Date()
            });

            alert("Thank you! STAR WEDDING EVENTS has received your inquiry.");
            bookingForm.reset();
            btn.textContent = "Send Inquiry";
            
        } catch (error) {
            console.error("Error saving inquiry: ", error);
            alert("Something went wrong. Please try again.");
            btn.textContent = "Send Inquiry";
        }
    });
}