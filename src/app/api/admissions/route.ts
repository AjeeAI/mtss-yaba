import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { Resend } from 'resend';
import { escapeHtml } from '@/lib/security';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Basic input validation
    if (
      !body.parentName ||
      !body.email ||
      !body.phone ||
      !body.studentName ||
      !body.dob ||
      !body.gender ||
      !body.admissionLevel ||
      !body.campus ||
      !body.address ||
      !body.startTerm
    ) {
      return NextResponse.json(
        { error: 'Missing required application fields.' },
        { status: 400 }
      );
    }

    // 2. Check if admissions are currently open in site settings
    const { data: settings, error: settingsError } = await supabase
      .from('site_settings')
      .select('admissions_open')
      .eq('id', 1)
      .single();

    if (settingsError && settingsError.code !== 'PGRST116') {
      console.error('Error verifying admissions status:', settingsError);
    }

    if (!settings || settings.admissions_open !== true) {
      return NextResponse.json(
        { error: 'Admissions are currently closed. Applications cannot be submitted at this time.' },
        { status: 403 }
      );
    }

    // 3. Insert data into Supabase
    const { error: dbError } = await supabase
      .from('admissions')
      .insert([
        {
          parent_name: String(body.parentName).trim(),
          email: String(body.email).trim().toLowerCase(),
          phone: String(body.phone).trim(),
          student_name: String(body.studentName).trim(),
          dob: body.dob,
          gender: body.gender,
          admission_level: body.admissionLevel,
          campus: body.campus,
          previous_school: body.previousSchool ? String(body.previousSchool).trim() : null,
          address: String(body.address).trim(),
          start_term: body.startTerm,
          has_special_needs: Boolean(body.hasSpecialNeeds),
          special_needs_description: body.hasSpecialNeeds
            ? String(body.specialNeedsDescription || '').trim()
            : null,
        },
      ]);

    if (dbError) throw dbError;

    // 4. Send Email Notification with HTML-escaped content
    if (resend) {
      try {
        const studentNameSafe = escapeHtml(body.studentName);
        const dobSafe = escapeHtml(body.dob);
        const genderSafe = escapeHtml(body.gender);
        const levelSafe = escapeHtml(body.admissionLevel);
        const campusSafe = escapeHtml(body.campus);
        const termSafe = escapeHtml(body.startTerm);
        const prevSchoolSafe = escapeHtml(body.previousSchool || 'N/A');
        const parentNameSafe = escapeHtml(body.parentName);
        const emailSafe = escapeHtml(body.email);
        const phoneSafe = escapeHtml(body.phone);
        const addressSafe = escapeHtml(body.address);
        const specialNeedsSafe = body.hasSpecialNeeds
          ? escapeHtml(body.specialNeedsDescription)
          : 'None';

        await resend.emails.send({
          from: 'MTSS Admissions <onboarding@resend.dev>',
          to: ['mtsswebsite@gmail.com'],
          subject: `New Application: ${studentNameSafe} - ${levelSafe}`,
          html: `
            <h2 style="color: #3B2353; font-family: sans-serif;">New Admission Application Received</h2>
            <hr />
            <h3 style="font-family: sans-serif;">Student Details</h3>
            <p style="font-family: sans-serif;"><strong>Name:</strong> ${studentNameSafe}</p>
            <p style="font-family: sans-serif;"><strong>Date of Birth:</strong> ${dobSafe}</p>
            <p style="font-family: sans-serif;"><strong>Gender:</strong> ${genderSafe}</p>
            
            <h3 style="font-family: sans-serif;">Application Details</h3>
            <p style="font-family: sans-serif;"><strong>Level:</strong> ${levelSafe}</p>
            <p style="font-family: sans-serif;"><strong>Campus:</strong> ${campusSafe}</p>
            <p style="font-family: sans-serif;"><strong>Start Term:</strong> ${termSafe}</p>
            <p style="font-family: sans-serif;"><strong>Previous School:</strong> ${prevSchoolSafe}</p>
            
            <h3 style="font-family: sans-serif;">Parent/Guardian Details</h3>
            <p style="font-family: sans-serif;"><strong>Name:</strong> ${parentNameSafe}</p>
            <p style="font-family: sans-serif;"><strong>Email:</strong> ${emailSafe}</p>
            <p style="font-family: sans-serif;"><strong>Phone:</strong> ${phoneSafe}</p>
            <p style="font-family: sans-serif;"><strong>Address:</strong> ${addressSafe}</p>
            
            <h3 style="font-family: sans-serif;">Medical/Special Needs</h3>
            <p style="font-family: sans-serif;"><strong>Has Needs:</strong> ${body.hasSpecialNeeds ? 'Yes' : 'No'}</p>
            ${body.hasSpecialNeeds ? `<p style="font-family: sans-serif;"><strong>Description:</strong> ${specialNeedsSafe}</p>` : ''}
            
            <br/>
            <p style="font-family: sans-serif;"><em>Log in to the MTSS Admin Portal to manage this application.</em></p>
          `,
        });
      } catch (emailError) {
        console.error('Email failed to send:', emailError);
      }
    }

    return NextResponse.json(
      { success: true, message: 'Application submitted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Admissions API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
