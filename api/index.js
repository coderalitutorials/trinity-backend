




// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import nodemailer from "nodemailer";

// dotenv.config();

// const app = express();



// app.use(
//   cors({
//     origin: [
//       "http://localhost:5173", // Vite localhost
//       "https://knockoutpestcontrol.uk",
//       "https://www.knockoutpestcontrol.uk",
//       "https://knockout-frontend.vercel.app",
//     ],
//     credentials: true,
//   })
// );

// app.use(express.json());

// // Root Route
// app.get("/", (req, res) => {
//   res.send("knockout Backend Server is running");
// });

// // BRAND CONFIGURATION (Updated from Logo)
// const BRAND_NAME = "Knockout pest control";
// const BRAND_ORANGE = "#E66E26";
// const BRAND_GREY = "#464749";
// const BRAND_CREAM = "#FAF9F6";
// const BRAND_DARK = "#1E2022";

// // MAIN CONTACT FORM
// app.post("/api/contact", async (req, res) => {
//   try {
//     const { name, email, phone, postcode, service, message } = req.body;

//     if (!name || !phone || !postcode || !message || !email) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, email, phone number, postcode and message are required",
//       });
//     }

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       replyTo: email,
//       subject: `[Knockout pest control lead] 🚨 New Job: ${service || "Contact Form Submission"}`,
//       html: `
//         <!DOCTYPE html>
//         <html lang="en">
//         <head>
//           <meta charset="utf-8" />
//           <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//           <title>New Prime Shield Enquiry</title>
//         </head>

//         <body style="margin:0; padding:40px 10px; background-color:${BRAND_CREAM}; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
//           <div style="max-width:520px; margin:0 auto; background-color:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 12px 30px rgba(70,71,73,0.15); border:1px solid rgba(70,71,73,0.12);">
            
//             <div style="background:linear-gradient(135deg, ${BRAND_DARK} 0%, ${BRAND_GREY} 100%); padding:36px 22px; text-align:center; border-bottom:4px solid ${BRAND_ORANGE};">
//               <div style="font-size:38px; margin-bottom:10px;">🛡️</div>
//               <h1 style="margin:0; font-size:23px; font-weight:900; color:#ffffff; text-transform:uppercase; letter-spacing:-0.03em;">
//                 New Enquiry<br/>Received
//               </h1>
//               <p style="margin:10px 0 0; color:${BRAND_ORANGE}; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.12em;">
//                 ${BRAND_NAME}
//               </p>
//             </div>

//             <div style="padding:30px 25px; color:#3f3f46;">
//               <p style="margin:0 0 10px; font-size:15px; font-weight:800; color:${BRAND_GREY};">
//                 Hello knockout Team,
//               </p>

//               <p style="margin:0 0 25px; font-size:13px; color:#71717a; line-height:1.6;">
//                 A new customer enquiry has been submitted through the website. Customer details are below:
//               </p>

//               ${[
//                 ["Name", name, "#111827"],
//                 ["Email", `<a href="mailto:${email}" style="color:${BRAND_ORANGE}; text-decoration:none;">${email}</a>`, BRAND_ORANGE],
//                 ["Postcode", postcode, "#111827"],
//                 ["Phone Number", `<a href="tel:${phone}" style="color:#111827; text-decoration:none;">${phone}</a>`, "#111827"],
//                 ["Requested Service", service || "Not selected", BRAND_ORANGE],
//               ]
//                 .map(
//                   ([label, value, color]) => `
//                     <div style="background-color:${BRAND_CREAM}; padding:14px 18px; margin-bottom:10px; border-radius:8px; border:1px solid rgba(70,71,73,0.1);">
//                       <table style="width:100%; border-collapse:collapse;">
//                         <tr>
//                           <td style="color:#71717a; font-size:13px; font-weight:600; width:38%;">${label}</td>
//                           <td style="color:${color}; font-size:13px; font-weight:800; text-align:right; word-break:break-word;">${value}</td>
//                         </tr>
//                       </table>
//                     </div>
//                   `
//                 )
//                 .join("")}

//               <div style="margin-top:20px;">
//                 <h4 style="margin:0 0 10px; font-size:11px; font-weight:800; color:${BRAND_GREY}; text-transform:uppercase; letter-spacing:0.08em;">
//                   Message Details
//                 </h4>

//                 <div style="background-color:${BRAND_CREAM}; border:1px solid rgba(70,71,73,0.1); border-radius:10px; padding:16px; font-size:13px; line-height:1.7; color:#3f3f46; font-style:italic;">
//                   "${message}"
//                 </div>
//               </div>

//               <p style="margin:30px 0 0; font-size:12px; color:#71717a; font-style:italic; text-align:center;">
//                 Please review and follow up with this lead as soon as possible.
//               </p>
//             </div>

//             <div style="padding:18px; background-color:${BRAND_GREY}; text-align:center; border-top:1px solid rgba(230,110,38,0.25);">
//               <p style="margin:0; font-size:10px; color:#ffffff;">
//                 Automated secure notification system for ${BRAND_NAME}.
//               </p>
//             </div>
//           </div>
//         </body>
//         </html>
//       `,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Message sent successfully",
//     });
//   } catch (error) {
//     console.error("Email Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Email sending failed",
//     });
//   }
// });

// // QUICK CALLBACK FORM
// app.post("/api/callback", async (req, res) => {
//   try {
//     const { name, postcode, phone } = req.body;

//     if (!name || !postcode || !phone) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, postcode, and phone number are required for call back",
//       });
//     }

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       subject: `[knockout pest control Callback] 📞 Quick Request from ${name}`,
//       html: `
//         <!DOCTYPE html>
//         <html lang="en">
//         <head>
//           <meta charset="utf-8" />
//           <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//           <title>Callback Request</title>
//         </head>

//         <body style="margin:0; padding:40px 10px; background-color:${BRAND_CREAM}; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
//           <div style="max-width:520px; margin:0 auto; background-color:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 12px 30px rgba(70,71,73,0.15); border:1px solid rgba(70,71,73,0.12);">
            
//             <div style="background:linear-gradient(135deg, ${BRAND_DARK} 0%, ${BRAND_GREY} 100%); padding:36px 22px; text-align:center; border-bottom:4px solid ${BRAND_ORANGE};">
//               <div style="font-size:38px; margin-bottom:10px;">📞</div>
//               <h1 style="margin:0; font-size:23px; font-weight:900; color:#ffffff; text-transform:uppercase; letter-spacing:-0.03em;">
//                 Call Back<br/>Requested
//               </h1>
//               <p style="margin:10px 0 0; color:${BRAND_ORANGE}; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.12em;">
//                 ${BRAND_NAME}
//               </p>
//             </div>

//             <div style="padding:30px 25px; color:#3f3f46;">
//               <p style="margin:0 0 10px; font-size:15px; font-weight:800; color:${BRAND_GREY};">
//                 Hello knockout Team,
//               </p>

//               <p style="margin:0 0 25px; font-size:13px; color:#71717a; line-height:1.6;">
//                 A user requested an immediate callback through the website. Details below:
//               </p>

//               ${[
//                 ["Name", name],
//                 ["Postcode", postcode],
//                 ["Phone Number", `<a href="tel:${phone}" style="color:${BRAND_ORANGE}; text-decoration:none;">${phone}</a>`],
//               ]
//                 .map(
//                   ([label, value]) => `
//                     <div style="background-color:${BRAND_CREAM}; padding:14px 18px; margin-bottom:10px; border-radius:8px; border:1px solid rgba(70,71,73,0.1);">
//                       <table style="width:100%; border-collapse:collapse;">
//                         <tr>
//                           <td style="color:#71717a; font-size:13px; font-weight:600; width:38%;">${label}</td>
//                           <td style="color:#111827; font-size:13px; font-weight:800; text-align:right; word-break:break-word;">${value}</td>
//                         </tr>
//                       </table>
//                     </div>
//                   `
//                 )
//                 .join("")}

//               <p style="margin:30px 0 0; font-size:12px; color:#71717a; font-style:italic; text-align:center;">
//                 Please respond to this callback request as soon as possible.
//               </p>
//             </div>

//             <div style="padding:18px; background-color:${BRAND_GREY}; text-align:center; border-top:1px solid rgba(230,110,38,0.25);">
//               <p style="margin:0; font-size:10px; color:#ffffff;">
//                 Automated lead routing system for ${BRAND_NAME}.
//               </p>
//             </div>
//           </div>
//         </body>
//         </html>
//       `,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Call back request sent successfully!",
//     });
//   } catch (error) {
//     console.error("Callback Email Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Email sending failed",
//     });
//   }
// });

// // Server Initialization
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`${BRAND_NAME} server running on port ${PORT}`);
// });

// export default app;



























import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();

// ======================================================
// CORS CONFIGURATION
// ======================================================

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://trinitypestcontrol.uk",
      "https://www.trinitypestcontrol.uk",
      "https://trinity-frontend.vercel.app",
    ],
    credentials: true,
  })
);

app.use(express.json());

// ======================================================
// TRINITY PEST CONTROL — BRAND CONFIGURATION
// ======================================================

const BRAND_NAME = "Trinity Pest Control";
const BRAND_NAVY = "#001541";
const BRAND_GREEN = "#39951F";
const BRAND_WHITE = "#FFFFFF";

const BRAND_WEBSITE = "https://trinitypestcontrol.uk";
const BRAND_EMAIL = "info@trinitypestcontrol.uk";
const BRAND_PHONE = "07404 435870";
const BRAND_LOCATION = "Lewisham, London, UK";

// ======================================================
// ROOT ROUTE
// ======================================================

app.get("/", (req, res) => {
  res.send("Trinity Pest Control Backend Server is running");
});

// ======================================================
// EMAIL TRANSPORTER
// ======================================================

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ======================================================
// HTML INPUT SANITISATION
// ======================================================

const escapeHTML = (value) => {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

// ======================================================
// REUSABLE EMAIL TEMPLATE
// ======================================================

const createEmailTemplate = ({
  title,
  subtitle,
  introduction,
  fields,
  message,
  closing,
}) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      />
      <title>${escapeHTML(title)} | ${BRAND_NAME}</title>
    </head>

    <body style="
      margin:0;
      padding:35px 12px;
      background-color:#f4f6f8;
      font-family:Arial,Helvetica,sans-serif;
    ">

      <div style="
        max-width:600px;
        margin:0 auto;
        background-color:${BRAND_WHITE};
        border-radius:12px;
        overflow:hidden;
        border:1px solid #e2e8f0;
      ">

        <!-- EMAIL HEADER -->

        <div style="
          background-color:${BRAND_NAVY};
          padding:40px 25px;
          text-align:center;
          border-bottom:5px solid ${BRAND_GREEN};
        ">

          <p style="
            margin:0 0 15px;
            font-size:12px;
            font-weight:700;
            letter-spacing:2px;
            color:${BRAND_WHITE};
            text-transform:uppercase;
          ">
            ${BRAND_NAME}
          </p>

          <h1 style="
            margin:0;
            color:${BRAND_WHITE};
            font-size:30px;
            font-weight:800;
            line-height:1.3;
          ">
            ${escapeHTML(title)}
          </h1>

          <p style="
            margin:14px 0 0;
            font-size:13px;
            font-weight:700;
            color:#ffffff;
          ">
            ${escapeHTML(subtitle)}
          </p>

        </div>

        <!-- EMAIL CONTENT -->

        <div style="
          padding:32px 25px;
          color:${BRAND_NAVY};
        ">

          <h2 style="
            margin:0 0 14px;
            font-size:20px;
            font-weight:700;
            color:${BRAND_NAVY};
          ">
            Hello Trinity Team,
          </h2>

          <p style="
            margin:0 0 28px;
            font-size:14px;
            line-height:1.8;
            color:${BRAND_NAVY};
          ">
            ${escapeHTML(introduction)}
          </p>

          <!-- CUSTOMER DETAILS -->

          ${fields
            .map(
              ([label, value]) => `
                <div style="
                  background-color:#f5f7f9;
                  padding:16px 18px;
                  margin-bottom:12px;
                  border-radius:6px;
                  border-left:3px solid ${BRAND_GREEN};
                ">

                  <table style="
                    width:100%;
                    border-collapse:collapse;
                  ">
                    <tr>
                      <td style="
                        width:40%;
                        color:${BRAND_NAVY};
                        font-size:13px;
                        font-weight:600;
                        vertical-align:top;
                      ">
                        ${escapeHTML(label)}
                      </td>

                      <td style="
                        color:${BRAND_NAVY};
                        font-size:13px;
                        font-weight:700;
                        text-align:right;
                        word-break:break-word;
                      ">
                        ${escapeHTML(value)}
                      </td>
                    </tr>
                  </table>

                </div>
              `
            )
            .join("")}

          <!-- CUSTOMER MESSAGE -->

          ${
            message
              ? `
                <div style="margin-top:28px;">

                  <h3 style="
                    margin:0 0 12px;
                    color:${BRAND_NAVY};
                    font-size:14px;
                    font-weight:800;
                    text-transform:uppercase;
                    letter-spacing:1px;
                  ">
                    Customer Message
                  </h3>

                  <div style="
                    background-color:#f5f7f9;
                    border:1px solid #e2e8f0;
                    border-radius:6px;
                    padding:20px;
                    font-size:14px;
                    line-height:1.8;
                    color:${BRAND_NAVY};
                    white-space:pre-wrap;
                    overflow-wrap:anywhere;
                  ">${escapeHTML(message)}</div>

                </div>
              `
              : ""
          }

          <!-- FOLLOW UP NOTICE -->

          <div style="
            margin-top:28px;
            padding:18px;
            background-color:#f5f7f9;
            border-left:4px solid ${BRAND_GREEN};
          ">

            <p style="
              margin:0;
              color:${BRAND_NAVY};
              font-size:13px;
              line-height:1.7;
              font-weight:600;
            ">
              ${escapeHTML(closing)}
            </p>

          </div>

        </div>

        <!-- EMAIL FOOTER -->

        <div style="
          padding:28px 20px;
          background-color:${BRAND_NAVY};
          text-align:center;
          border-top:4px solid ${BRAND_GREEN};
        ">

          <h3 style="
            margin:0 0 12px;
            color:${BRAND_WHITE};
            font-size:18px;
            font-weight:800;
          ">
            ${BRAND_NAME}
          </h3>

          <p style="
            margin:0 0 8px;
            color:#ffffff;
            font-size:12px;
          ">
            Professional Residential & Commercial Pest Control
          </p>

          <p style="
            margin:0 0 16px;
            color:#ffffff;
            font-size:12px;
          ">
            ${BRAND_LOCATION}
          </p>

          <p style="margin:0 0 8px;">
            <a
              href="tel:+447404435870"
              style="
                color:${BRAND_WHITE};
                font-size:13px;
                text-decoration:none;
              "
            >
              ${BRAND_PHONE}
            </a>
          </p>

          <p style="margin:0 0 8px;">
            <a
              href="mailto:${BRAND_EMAIL}"
              style="
                color:${BRAND_WHITE};
                font-size:13px;
                text-decoration:none;
              "
            >
              ${BRAND_EMAIL}
            </a>
          </p>

          <p style="margin:0 0 20px;">
            <a
              href="${BRAND_WEBSITE}"
              style="
                color:${BRAND_WHITE};
                font-size:13px;
                text-decoration:none;
              "
            >
              trinitypestcontrol.uk
            </a>
          </p>

          <div style="
            height:1px;
            background-color:rgba(255,255,255,0.2);
            margin:20px 0;
          "></div>

          <p style="
            margin:0;
            color:#ffffff;
            font-size:10px;
            line-height:1.7;
          ">
            Automated enquiry notification from
            ${BRAND_NAME}.
          </p>

        </div>

      </div>

    </body>
    </html>
  `;
};

// ======================================================
// MAIN CONTACT FORM API
// ======================================================

app.post("/api/contact", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      postcode,
      service,
      message,
    } = req.body;

    // REQUIRED FIELD VALIDATION

    if (!name || !email || !phone || !postcode || !message) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email, phone number, postcode and message are required",
      });
    }

    // EMAIL VALIDATION

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    // SEND CONTACT EMAIL

    await transporter.sendMail({
      from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,

      to: process.env.RECEIVER_EMAIL,

      replyTo: email,

      subject: `[Trinity Pest Control] New Enquiry - ${
        service || "Contact Form Submission"
      }`,

      text: `
New Trinity Pest Control Enquiry

Name: ${name}
Email: ${email}
Phone: ${phone}
Postcode: ${postcode}
Requested Service: ${service || "Not selected"}

Customer Message:
${message}
      `,

      html: createEmailTemplate({
        title: "New Customer Enquiry",

        subtitle: "Website Contact Form Submission",

        introduction:
          "A new pest control enquiry has been submitted through the Trinity Pest Control website. Please review the customer details below.",

        fields: [
          ["Customer Name", name],
          ["Email Address", email],
          ["Phone Number", phone],
          ["Property Postcode", postcode],
          ["Requested Service", service || "Not selected"],
        ],

        message,

        closing:
          "Please review this enquiry and contact the customer to discuss their pest control requirements.",
      }),
    });

    return res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });

  } catch (error) {
    console.error("Trinity Contact Email Error:", error);

    return res.status(500).json({
      success: false,
      message: "Email sending failed",
    });
  }
});

// ======================================================
// QUICK CALLBACK FORM API
// ======================================================

app.post("/api/callback", async (req, res) => {
  try {
    const { name, postcode, phone } = req.body;

    // REQUIRED FIELD VALIDATION

    if (!name || !postcode || !phone) {
      return res.status(400).json({
        success: false,
        message:
          "Name, postcode, and phone number are required for call back",
      });
    }

    // SEND CALLBACK EMAIL

    await transporter.sendMail({
      from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,

      to: process.env.RECEIVER_EMAIL,

      subject: `[Trinity Pest Control] New Callback Request - ${name}`,

      text: `
New Trinity Pest Control Callback Request

Customer Name: ${name}
Property Postcode: ${postcode}
Phone Number: ${phone}
      `,

      html: createEmailTemplate({
        title: "New Callback Request",

        subtitle: "Website Quick Callback Form",

        introduction:
          "A potential customer has requested a callback through the Trinity Pest Control website. Their contact information is provided below.",

        fields: [
          ["Customer Name", name],
          ["Property Postcode", postcode],
          ["Phone Number", phone],
        ],

        closing:
          "Please contact this customer as soon as possible to discuss their pest control requirements.",
      }),
    });

    return res.status(200).json({
      success: true,
      message: "Call back request sent successfully!",
    });

  } catch (error) {
    console.error("Trinity Callback Email Error:", error);

    return res.status(500).json({
      success: false,
      message: "Email sending failed",
    });
  }
});

// ======================================================
// SERVER INITIALISATION
// ======================================================

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`${BRAND_NAME} server running on port ${PORT}`);
  });
}

export default app;