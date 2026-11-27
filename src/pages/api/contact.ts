import type { APIRoute } from 'astro';

export const prerender = false;

function jsonResponse(message: string, status = 200) {
  return new Response(JSON.stringify({ message }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function getField(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

export const POST: APIRoute = async ({ request }) => {
  const contentType = request.headers.get('content-type')?.split(';')[0];
  if (contentType !== 'multipart/form-data' && contentType !== 'application/x-www-form-urlencoded') {
    return jsonResponse('Please submit the contact form.', 415);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonResponse('The submitted form could not be read.', 400);
  }

  const name = getField(form, 'name');
  const email = getField(form, 'email');
  const message = getField(form, 'message');

  if (!name || name.length > 100) {
    return jsonResponse('Please enter a name of 100 characters or fewer.', 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return jsonResponse('Please enter a valid email address.', 400);
  }
  if (!message || message.length > 5000) {
    return jsonResponse('Please enter a message of 5,000 characters or fewer.', 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !sender) {
    console.error('Contact email is not configured. Set RESEND_API_KEY and RESEND_FROM_EMAIL.');
    return jsonResponse('The contact form is temporarily unavailable. Please try again later.', 503);
  }

  let response: Response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: sender,
        to: ['c20245518.fuentes@csav.edu.ph'],
        reply_to: email,
        subject: 'New website contact message',
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`
      })
    });
  } catch (error) {
    console.error('Contact email delivery failed:', error);
    return jsonResponse('Unable to send your message right now. Please try again later.', 502);
  }

  if (!response.ok) {
    console.error(`Contact email provider returned status ${response.status}.`);
    return jsonResponse('Unable to send your message right now. Please try again later.', 502);
  }

  return jsonResponse('Message sent.');
};
