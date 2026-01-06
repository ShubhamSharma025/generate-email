# AI-Powered Email Template Generator Service

This is a backend microservice that generates customer-friendly email templates using Gemini AI. It is built with Node.js and Express.

<img width="1738" height="912" alt="Screenshot 2026-01-06 231150" src="https://github.com/user-attachments/assets/c76c8ef1-50e7-4996-ba14-eeb8bac3df74" />



## Features
- Modular Architecture (Controller-Service pattern)
- Integration with Google Gemini AI
- Response time logging
- Environment variable configuration

## Setup Instructions

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Configure Environment**
    Create a `.env` file in the root directory and add your Google Gemini API Key:
    ```env
    PORT=3000
    GEMINI_API_KEY=your_actual_api_key_here
    ```

3.  **Run the Server**
    ```bash
    node src/app.js
    ```

## API Usage

### Endpoint
`POST http://localhost:3000/api/generate-email`

### Request Body
```json
{
  "purpose": "Acknowledge receipt of a support ticket and promise a reply within 24 hours.",
  "recipient_name": "John Doe",
  "tone": "Polite and reassuring"
}
```

### Response Example
```json
{
    "template": "Subject: Support Request Received - [Ticket Number]  Dear John Doe,  Thank you for reaching out to our support team. This email is to confirm that we have successfully received your ticket.  Our team is currently reviewing your request, and you can expect a follow-up response from us within the next 24 hours. We appreciate your patience while we work to resolve this for you.  Best regards,  [Your Name/Company Name]",
    "meta": {
        "response_time_ms": 3647,
        "provider": "Gemini 3 Flash Preview"
    }
}
```

## Project Structure

```text
d:/int
├── src
│   ├── app.js
│   ├── routes
│   │   └── emailRoutes.js
│   ├── controllers
│   │   └── emailController.js
│   └── services
│       └── emailService.js
├── .env
└── package.json
```

## Brief explanation of how AI prompts were designed
The prompt is designed to be direct and structured to ensure consistency.
- **Recipient Context**: We explicitly include `recipientName` to make the email personalized.
- **Tone Instruction**: We pass the `tone` variable to guide the AI's style (e.g., "Professional", "Friendly").
- **Constraint**: We added "Keep it concise and professional" to preventing the AI from generating overly long or hallucinated content.


