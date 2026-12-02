// PUBLIC values only (this file is visible to everyone who opens the page).
// NEVER put a private key, client secret or password here.

// 1) Firebase Console -> Project settings -> General -> Your apps -> Web app -> Config
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD41lDo6eWv_oDarj4zZnRRKZsu7dmImHo",
  authDomain: "avatarbot-54bcc.firebaseapp.com",
  projectId: "avatarbot-54bcc",
  appId: "1:76841413786:web:1e2e2f82a143bcfd2ac323"
};

// 2) AWS -> Lambda -> AvatarBot-Alexa -> Configuration -> Function URL (no trailing slash)
export const BACKEND_URL = "https://dqm2b3ww3njqxv7vf564mx3yd40nngts.lambda-url.eu-west-1.on.aws";

// 3) Optional: link that opens your skill on Amazon. Leave as is until you have it.
export const ENABLE_SKILL_URL = "PASTE_ALEXA_ENABLE_SKILL_LINK";

// 4) Name shown on the page
export const SKILL_NAME = "AvatarBot";
