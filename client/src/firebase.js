import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:web:  abcdef123456",
};


const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const token = await getToken(messaging, {
        vapidKey: "BEAZtszl7rvIv_v-p388kCZXHorOFxJGsActlULDH-KH09KkwQNQVtOHaihMf4hBLOnZiAf_9vnAVy0nAzQaz1Q",
      });
      console.log("FCM Token:", token);
      return token;
    }
  } catch (error) {
    console.error("Error getting FCM token:", error);
  }
};

onMessage(messaging, (payload) => {
  console.log("Notification received:", payload);
  alert(payload.notification.body);
});