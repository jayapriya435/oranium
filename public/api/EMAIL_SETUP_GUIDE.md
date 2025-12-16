# Email Setup Guide for Oranium Tech

## Current Status
- ✅ **Popup works** - Form submission and success/error popups are functional
- ✅ **Database works** - Registrations are being saved (when PDO MySQL is available)
- ✅ **PDF attachments configured** - Only syllabus requests will send PDF attachments
- ❌ **Emails not sending** - Gmail SMTP authentication failing locally

## Why Emails Aren't Working Locally

Gmail SMTP requires proper configuration that may not work in local development:
1. **App Passwords** may be restricted to certain IP addresses
2. **2-Factor Authentication** must be enabled on the Gmail account
3. **Less Secure App Access** must be disabled (use App Passwords instead)
4. **Gmail may block** requests from unfamiliar locations/devices

## Gmail SMTP Setup (Required for Production)

### Step 1: Enable 2-Factor Authentication
1. Go to https://myaccount.google.com/security
2. Enable **2-Step Verification** for both:
   - `chrompet.oranium@gmail.com`
   - `velachery.oranium@gmail.com`

### Step 2: Generate App Passwords
1. Go to https://myaccount.google.com/apppasswords
2. Create a new App Password for "Mail" on "Other (Custom name)"
3. Name it "Oranium Website"
4. Copy the 16-character password (format: `xxxx xxxx xxxx xxxx`)
5. Update the passwords in `register.php` and `syllabus-request.php`

Current passwords in code:
- Chrompet: `lzlh fuxr zjmr ifse`
- Velachery: `oifo sodw papo lkco`

### Step 3: Verify Gmail Settings
1. Log into the Gmail account
2. Go to Settings → Forwarding and POP/IMAP
3. Enable **IMAP access**
4. Click "Save Changes"

## File Differences Explained

### register.php (Main Registration Form)
- **Location**: `/public/api/register.php`
- **Purpose**: Handle course registrations
- **Email Method**: cURL SMTP (plain text only, no attachments)
- **Sends**:
  - Admin notification email (to branch email)
  - Customer acknowledgement email (plain text)
- **NO PDF ATTACHMENTS**

### syllabus-request.php (Syllabus Request Form)
- **Location**: `/public/api/syllabus-request.php`
- **Purpose**: Handle syllabus PDF requests
- **Email Method**: PHPMailer (supports MIME multipart with attachments)
- **Sends**:
  - Customer email **WITH PDF ATTACHMENT** (if PDF file exists)
  - Admin notification email (plain text, no attachment)
- **ONLY THIS FILE SENDS PDF ATTACHMENTS**

## Testing in Production

### Upload to Production Server
1. Upload all files to your production server
2. Ensure the following paths exist:
   ```
   /public/api/register.php
   /public/api/syllabus-request.php
   /public/syllabi/*.pdf (all PDF files)
   /public/vendor/autoload.php (PHPMailer)
   ```

### Test Email Sending
Visit: `https://yourdomain.com/api/test-email.php` (create this file):

```php
<?php
require_once __DIR__ . '/../vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;

$mail = new PHPMailer(true);
$mail->isSMTP();
$mail->Host = 'smtp.gmail.com';
$mail->SMTPAuth = true;
$mail->Username = 'chrompet.oranium@gmail.com';
$mail->Password = 'lzlh fuxr zjmr ifse'; // Replace with correct app password
$mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
$mail->Port = 465;
$mail->SMTPDebug = 2; // Show debug output

$mail->setFrom('chrompet.oranium@gmail.com', 'Oranium Tech');
$mail->addAddress('your-test-email@example.com');
$mail->Subject = 'Test Email';
$mail->Body = 'This is a test email from production server.';

if ($mail->send()) {
    echo 'Email sent successfully!';
} else {
    echo 'Error: ' . $mail->ErrorInfo;
}
?>
```

## PDF Files Location

PDFs should be in: `/public/syllabi/`

Current PDF files found:
- Azure-traning-syllabus.pdf (note: typo "traning" instead of "training")
- Data-Analytics-syllabus.pdf
- DOT-NET-Full-Stack-Training-syllabus.pdf
- Python-Full-Stack-Training-syllabus.pdf
- SQL-for-Testers-syllabus.pdf

**NOTE**: Ensure PDF file names in `syllabus-request.php` match actual file names in the syllabi folder.

## Troubleshooting

### Error: "SMTP Error: Could not authenticate"
- **Cause**: Invalid Gmail app password or 2FA not enabled
- **Fix**: Generate new app password from Google Account settings

### Error: "PDF not found"
- **Cause**: PDF file doesn't exist or file name mismatch
- **Fix**: Check file names in `/public/syllabi/` and update `$courseSyllabusMap` array

### Error: "PDOException: could not find driver"
- **Cause**: PHP PDO MySQL extension not installed
- **Fix**: This is now handled gracefully - database insert is skipped, emails still sent

### Emails work in production but not locally
- **Cause**: Gmail blocks requests from unfamiliar IPs/locations
- **Fix**: This is normal. Test thoroughly on production server

## Production Checklist

Before deploying to production:

- [ ] Gmail 2FA enabled for both accounts
- [ ] App passwords generated and updated in code
- [ ] IMAP enabled in Gmail settings
- [ ] All PDF files uploaded to `/public/syllabi/`
- [ ] PHPMailer installed in `/public/vendor/`
- [ ] Database credentials updated for production
- [ ] Test email sending from production server
- [ ] Test form submission from live website
- [ ] Verify emails arrive with PDF attachments
- [ ] Check spam folder if emails don't arrive

## Summary

✅ **What works now**:
- Form submission without page reload
- Success/error popups
- Database storage (when available)
- PDF attachment logic (for syllabus requests ONLY)

❌ **What needs configuration**:
- Gmail SMTP authentication (requires valid app passwords)
- Production server setup
- PDF file uploads

🔧 **File responsibilities**:
- `register.php` → Plain text emails ONLY (no PDFs)
- `syllabus-request.php` → Emails WITH PDF attachments
- Both files use same Gmail credentials but different sending methods
