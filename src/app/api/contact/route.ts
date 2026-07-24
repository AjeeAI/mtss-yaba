import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Save the inquiry to Supabase
    const { error: dbError } = await supabase.from('contacts').insert([
      {
        name: body.name,
        email: body.email,
        phone: body.phone,
        subject: body.subject,
        message: body.message,
      }
    ]);

    if (dbError) throw dbError;
    
    // 2. Send the Email Notification via Resend
    if (resend) {
      try {
        await resend.emails.send({
          // MUST use the testing email
          from: 'MTSS Contact Form <onboarding@resend.dev>', 
          // MUST send to your verified account email
          to: ['mtsswebsite@gmail.com'], 
          subject: `New Inquiry: ${body.subject} from ${body.name}`,
          html: `
            <h2 style="color: #3B2353; font-family: sans-serif;">New Website Inquiry</h2>
            <hr />
            <p style="font-family: sans-serif;"><strong>Name:</strong> ${body.name}</p>
            <p style="font-family: sans-serif;"><strong>Email:</strong> ${body.email}</p>
            <p style="font-family: sans-serif;"><strong>Phone:</strong> ${body.phone || 'Not provided'}</p>
            <p style="font-family: sans-serif;"><strong>Subject:</strong> ${body.subject}</p>
            <h3 style="font-family: sans-serif;">Message:</h3>
            <p style="font-family: sans-serif; white-space: pre-wrap;">${body.message}</p>
          `,
        });
      } catch (emailError) {
        console.error('Email failed to send:', emailError);
      }
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully' }, { status: 200 });

  } catch (error: any) {
    console.error('Contact API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}