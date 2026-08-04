# 📬 Setting Up Your Contact Form (FREE - 5 minutes)

Your portfolio has a contact form that can send messages directly to your email. Here's how to set it up:

## Option 1: Web3Forms (Recommended - Completely FREE)

### Step 1: Get Your Access Key
1. Go to **[https://web3forms.com/](https://web3forms.com/)**
2. Enter your email: `devanshgoyal7344@gmail.com`
3. Click **"Create Your Access Key"**
4. Check your email inbox (also check spam folder)
5. Copy the access key from the email

### Step 2: Add the Key to Your Code
1. Open `src/components/sections/Contact.tsx`
2. Find this line (around line 20):
   ```typescript
   const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE'
   ```
3. Replace `YOUR_ACCESS_KEY_HERE` with your actual key:
   ```typescript
   const WEB3FORMS_ACCESS_KEY = 'abc123-your-actual-key-here'
   ```
4. Save the file

### Step 3: Test It!
1. Go to your portfolio website
2. Fill out the contact form
3. Click "Send Message"
4. Check your email - you should receive the message!

---

## How It Works (Behind the Scenes)

```
User fills form → Your website → Web3Forms server → Your email inbox
```

1. **User submits form** - JavaScript collects the form data
2. **Data sent to Web3Forms** - Using their free API
3. **Web3Forms sends email** - To your registered email address
4. **You receive notification** - Check your inbox!

---

## Benefits of Web3Forms
- ✅ **100% FREE** - No limits on submissions
- ✅ **No backend needed** - Works with static sites
- ✅ **Spam protection** - Built-in honeypot & reCAPTCHA support
- ✅ **Instant delivery** - Messages arrive immediately
- ✅ **No signup required** - Just need your email

---

## Alternative Options

### Option 2: Formspree
1. Go to [formspree.io](https://formspree.io/)
2. Create a free account
3. Get your form endpoint
4. Replace the Web3Forms code with Formspree

### Option 3: EmailJS
1. Go to [emailjs.com](https://www.emailjs.com/)
2. Create account & email template
3. Get your service ID, template ID, user ID
4. More setup required but more customizable

### Option 4: Discord Webhook (Get notifications on Discord!)
Want messages to go to your Discord? Let me know and I can set that up!

---

## Troubleshooting

### Messages not arriving?
1. Check your spam/junk folder
2. Make sure access key is correct (no extra spaces)
3. Verify email address on Web3Forms

### Form shows error?
1. Check browser console for errors (F12 → Console)
2. Make sure you have internet connection
3. Try the form on Web3Forms website to test

---

## Need Help?

If you're stuck, the Web3Forms team is helpful:
- Documentation: https://docs.web3forms.com/
- Support: support@web3forms.com

Or just ask me! 🚀
