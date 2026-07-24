import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { Resend } from 'resend';

// Initialize Resend (Make sure RESEND_API_KEY is in your .env.local file)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    // 1. Parse the incoming JSON payload from your React component
    const body = await request.json();
    
    // 2. Insert data into Supabase, mapping frontend variables to DB columns
    const { error: dbError } = await supabase
      .from('admissions')
      .insert([
        {
          parent_name: body.parentName,
          email: body.email,
          phone: body.phone,
          student_name: body.studentName,
          dob: body.dob,
          gender: body.gender,
          admission_level: body.admissionLevel,
          campus: body.campus,
          previous_school: body.previousSchool,
          address: body.address,
          start_term: body.startTerm,
          has_special_needs: body.hasSpecialNeeds,
          // Only save the description if they actually checked the box
          special_needs_description: body.hasSpecialNeeds ? body.specialNeedsDescription : null,
        }
      ]);

    // If Supabase rejects the insert (e.g., missing required fields), throw the error
    if (dbError) throw dbError;

    // 3. Send Email Notification (Fail silently if email fails, so the user still sees "Success" since DB saved)
    if (resend) {
      try {
        await resend.emails.send({
          from: 'MTSS Admissions <onboarding@resend.dev>', // Update this once you verify a custom domain
          to: ['mtsswebsite@gmail.com'], 
          subject: `New Application: ${body.studentName} - ${body.admissionLevel}`,
          html: `
            <h2 style="color: #3B2353; font-family: sans-serif;">New Admission Application Received</h2>
            <hr />
            <h3 style="font-family: sans-serif;">Student Details</h3>
            <p style="font-family: sans-serif;"><strong>Name:</strong> ${body.studentName}</p>
            <p style="font-family: sans-serif;"><strong>Date of Birth:</strong> ${body.dob}</p>
            <p style="font-family: sans-serif;"><strong>Gender:</strong> ${body.gender}</p>
            
            <h3 style="font-family: sans-serif;">Application Details</h3>
            <p style="font-family: sans-serif;"><strong>Level:</strong> ${body.admissionLevel}</p>
            <p style="font-family: sans-serif;"><strong>Campus:</strong> ${body.campus}</p>
            <p style="font-family: sans-serif;"><strong>Start Term:</strong> ${body.startTerm}</p>
            <p style="font-family: sans-serif;"><strong>Previous School:</strong> ${body.previousSchool || 'N/A'}</p>
            
            <h3 style="font-family: sans-serif;">Parent/Guardian Details</h3>
            <p style="font-family: sans-serif;"><strong>Name:</strong> ${body.parentName}</p>
            <p style="font-family: sans-serif;"><strong>Email:</strong> ${body.email}</p>
            <p style="font-family: sans-serif;"><strong>Phone:</strong> ${body.phone}</p>
            <p style="font-family: sans-serif;"><strong>Address:</strong> ${body.address}</p>
            
            <h3 style="font-family: sans-serif;">Medical/Special Needs</h3>
            <p style="font-family: sans-serif;"><strong>Has Needs:</strong> ${body.hasSpecialNeeds ? 'Yes' : 'No'}</p>
            ${body.hasSpecialNeeds ? `<p style="font-family: sans-serif;"><strong>Description:</strong> ${body.specialNeedsDescription}</p>` : ''}
            
            <br/>
            <p style="font-family: sans-serif;"><em>Log in to the MTSS Admin Portal to manage this application.</em></p>
          `,
        });
      } catch (emailError) {
        console.error('Email failed to send:', emailError);
      }
    }

    // 4. Return success to the frontend component
    return NextResponse.json({ success: true, message: 'Application submitted successfully' }, { status: 200 });

  } catch (error: any) {
    console.error('Admissions API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}