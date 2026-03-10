export interface EmailTemplateData {
  name: string;
  email: string;
  types: string[];
  message: string;
  submittedAt: string;
}

export function generateEmailHtml(data: EmailTemplateData): string {
  const { name, email, types, message, submittedAt } = data;
  const projectTypes = types.length > 0 ? types.join(", ") : "Not specified";
  const formattedMessage = message.replace(/\n/g, "<br/>");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Contact Form Submission</title>
  <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Ubuntu:wght@300;400;500&display=swap" rel="stylesheet" />
  <style>
    body, table, td, p { margin: 0; padding: 0; }
    table { border-collapse: collapse; }
    
    .ds-bg { background-color: #000000; }
    .ds-card-bg { background-color: rgba(5, 5, 8, 0.95); }
    .ds-border { border: 1px solid rgba(255, 255, 255, 0.08); }
    .ds-text-primary { color: rgba(255, 255, 255, 0.90); }
    .ds-text-secondary { color: rgba(255, 255, 255, 0.55); }
    .ds-text-muted { color: rgba(255, 255, 255, 0.30); }
    .ds-font-display { font-family: 'Sora', -apple-system, BlinkMacSystemFont, sans-serif; }
    .ds-font-body { font-family: 'Ubuntu', -apple-system, BlinkMacSystemFont, sans-serif; }
  </style>
</head>
<body style="background-color: #000000; font-family: 'Ubuntu', -apple-system, BlinkMacSystemFont, sans-serif; margin: 0; padding: 40px 20px;">
  
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; width: 100%;">
          
          <tr>
            <td style="padding-bottom: 40px; text-align: center;">
              <span style="font-family: 'Sora', sans-serif; font-weight: 600; font-size: 13px; letter-spacing: 0.18em; color: rgba(255,255,255,0.50); text-transform: uppercase;">
                SW
              </span>
            </td>
          </tr>
          
          <tr>
            <td style="padding-bottom: 32px;">
              <h1 style="font-family: 'Sora', sans-serif; font-weight: 700; font-size: 28px; letter-spacing: -0.02em; color: rgba(255,255,255,0.90); margin: 0; text-transform: uppercase;">
                New Contact Form
              </h1>
              <p style="font-family: 'Ubuntu', sans-serif; font-weight: 300; font-size: 14px; color: rgba(255,255,255,0.55); margin: 8px 0 0 0;">
                Submitted on ${submittedAt}
              </p>
            </td>
          </tr>
          
          <tr>
            <td style="background-color: rgba(5,5,8,0.95); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                
                <tr>
                  <td style="padding-bottom: 28px;">
                    <p style="font-family: 'Ubuntu', sans-serif; font-weight: 400; font-size: 10px; letter-spacing: 0.26em; color: rgba(255,255,255,0.30); text-transform: uppercase; margin: 0 0 10px 0;">
                      From
                    </p>
                    <p style="font-family: 'Sora', sans-serif; font-weight: 600; font-size: 18px; color: rgba(255,255,255,0.90); margin: 0;">
                      ${name}
                    </p>
                    <p style="font-family: 'Ubuntu', sans-serif; font-weight: 300; font-size: 14px; color: rgba(255,255,255,0.55); margin: 4px 0 0 0;">
                      ${email}
                    </p>
                  </td>
                </tr>
                
                <tr>
                  <td style="padding-bottom: 28px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="border-top: 1px solid rgba(255,255,255,0.08); font-size: 0; line-height: 0;">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
                <tr>
                  <td style="padding-bottom: 28px;">
                    <p style="font-family: 'Ubuntu', sans-serif; font-weight: 400; font-size: 10px; letter-spacing: 0.26em; color: rgba(255,255,255,0.30); text-transform: uppercase; margin: 0 0 10px 0;">
                      Project Type
                    </p>
                    <p style="font-family: 'Ubuntu', sans-serif; font-weight: 300; font-size: 14px; color: rgba(255,255,255,0.55); margin: 0;">
                      ${projectTypes}
                    </p>
                  </td>
                </tr>
                
                <tr>
                  <td style="padding-bottom: 28px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="border-top: 1px solid rgba(255,255,255,0.08); font-size: 0; line-height: 0;">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
                <tr>
                  <td>
                    <p style="font-family: 'Ubuntu', sans-serif; font-weight: 400; font-size: 10px; letter-spacing: 0.26em; color: rgba(255,255,255,0.30); text-transform: uppercase; margin: 0 0 14px 0;">
                      Message
                    </p>
                    <p style="font-family: 'Ubuntu', sans-serif; font-weight: 300; font-size: 15px; line-height: 1.8; color: rgba(255,255,255,0.90); margin: 0;">
                      ${formattedMessage}
                    </p>
                  </td>
                </tr>
                
              </table>
            </td>
          </tr>
          
          <tr>
            <td style="padding-top: 40px; text-align: center;">
              <p style="font-family: 'Ubuntu', sans-serif; font-weight: 300; font-size: 11px; color: rgba(255,255,255,0.25); margin: 0;">
                This message was sent from the contact form on your portfolio website.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
  
</body>
</html>`;
}

export function generateEmailText(data: EmailTemplateData): string {
  const { name, email, types, message, submittedAt } = data;
  return `
NEW CONTACT FORM SUBMISSION
Submitted: ${submittedAt}

─────────────────────────────

FROM
Name: ${name}
Email: ${email}

PROJECT TYPE
${types.length > 0 ? types.join(", ") : "Not specified"}

MESSAGE
${message}

─────────────────────────────

Reply to: ${email}
`.trim();
}
