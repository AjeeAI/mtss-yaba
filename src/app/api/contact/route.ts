import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { Resend } from 'resend';
import { escapeHtml } from '@/lib/security';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Validate required inputs
    if (!body.name || !body.email || !body.subject || !body.message) {
      return NextResponse.json(
        { error: 'Please provide name, email, subject, and message.' },
        { status: 400 }
      );
    }

    const cleanName = String(body.name).trim();
    const cleanEmail = String(body.email).trim().toLowerCase();
    const cleanPhone = body.phone ? String(body.phone).trim() : null;
    const cleanSubject = String(body.subject).trim();
    const cleanMessage = String(body.message).trim();

    // 2. Save the inquiry to Supabase
    const { error: dbError } = await supabase.from('contacts').insert([
      {
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
      },
    ]);

    if (dbError) throw dbError;

    // 3. Send Email Notification via Resend with escaped values
    if (resend) {
      try {
        const safeName = escapeHtml(cleanName);
        const safeEmail = escapeHtml(cleanEmail);
        const safePhone = cleanPhone ? escapeHtml(cleanPhone) : 'Not provided';
        const safeSubject = escapeHtml(cleanSubject);
        const safeMessage = escapeHtml(cleanMessage);

        await resend.emails.send({
          from: 'MTSS Contact Form <onboarding@resend.dev>',
          to: ['mtsswebsite@gmail.com'],
          subject: `New Inquiry: ${safeSubject} from ${safeName}`,
          html: `
            <h2 style="color: #3B2353; font-family: sans-serif;">New Website Inquiry</h2>
            <hr />
            <p style="font-family: sans-serif;"><strong>Name:</strong> ${safeName}</p>
            <p style="font-family: sans-serif;"><strong>Email:</strong> ${safeEmail}</p>
            <p style="font-family: sans-serif;"><strong>Phone:</strong> ${safePhone}</p>
            <p style="font-family: sans-serif;"><strong>Subject:</strong> ${safeSubject}</p>
            <h3 style="font-family: sans-serif;">Message:</h3>
            <p style="font-family: sans-serif; white-space: pre-wrap;">${safeMessage}</p>
          `,
        });
      } catch (emailError) {
        console.error('Email failed to send:', emailError);
      }
    }

    return NextResponse.json(
      { success: true, message: 'Message sent successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Contact API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
