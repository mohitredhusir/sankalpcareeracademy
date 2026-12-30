# Sankalp Career Academy — Paid Notes & Quiz Store Setup Guide

Ye poora system **0 monthly server cost** par chalta hai:
- **Website (Frontend):** `store.html` & `admin.html` (Netlify par upload karein)
- **Storage (Backend):** Aapki Google Drive (`Notes_PDF` aur `Quiz_JSON` folders)
- **Database (Register):** Ek Google Sheet (`Catalog`, `Orders`, `Results`)

## Step 1: Google Drive me Folders Banayein
1. Google Drive me 2 private folders banayein:
   - `Notes_PDF` (PDF notes yahan upload karein — "Anyone with link" **mat** karein!)
   - `Quiz_JSON` (Quiz `.json` files yahan upload karein)
2. Har file ka **File ID** copy karein (URL me `/d/FILE_ID_YAHAN/view` wala hissa).

## Step 2: Google Sheet + Apps Script Setup (5 Minutes)
1. Ek nayi **Google Sheet** banayein (e.g., `Sankalp_Store_DB`).
2. Upar menu me **Extensions → Apps Script** kholein.
3. Purana code hata kar **`Code.gs`** ka poora code paste karein.
4. `CONFIG` me ye 3 cheezein update karein:
   - `ADMIN_KEY`: Apna secret password
   - `UPI_ID`: Apna Google Pay / PhonePe UPI ID
   - `WHATSAPP_NO`: `91` + 10-digit WhatsApp number
5. Save karein aur upar se **`setupSheets`** function select karke **Run** dabayein (permissions Allow karein). Isse `Catalog`, `Orders`, aur `Results` tabs apne aap ban jayenge.
6. **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - **Deploy** dabayein aur **Web App URL** copy kar lein (`https://script.google.com/macros/s/.../exec`).

## Step 3: Netlify Website Par Upload Karein
1. **`store.html`** aur **`admin.html`** ke top me `API_URL = ""` wali line me apna **Web App URL** paste karein.
2. Dono files apni Netlify website folder me upload kar dein:
   - Student Store Link: `https://sankalpcareeracademy.com/store.html`
   - Teacher Admin Link: `https://sankalpcareeracademy.com/admin.html`

## Step 4: Naya Paid Note ya Quiz Kaise Dalein?
1. File apni Google Drive me upload karein aur uska **File ID** copy karein.
2. **`admin.html`** kholein (apne `ADMIN_KEY` se login karein) → **Add Item** me Title, Class, Price (₹), Type (`Note` ya `Quiz`), aur Drive File ID dal kar **Add** dabate hi website par turant live ho jayega!

## Step 5: Student Payment & Approval Flow
1. Student `store.html` par jaakar apna Naam & 10-digit Phone dalta hai.
2. Kisi Note/Quiz par **Buy ₹49** dabata hai → **Dynamic UPI QR Code** + **Google Pay / PhonePe** button khulta hai.
3. Payment ke baad student **12-digit UTR number** submit karta hai (order `Pending` ho jata hai).
4. Aap **`admin.html`** me `Pending` order check karke **Approve** dabate hain → student ko **turant PDF download / Quiz Play** unlock ho jata hai!
