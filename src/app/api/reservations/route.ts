import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, partySize, specialRequests } = body;

    // Basic validation
    if (!name || !email || !phone || !date || !time || !partySize) {
      return NextResponse.json(
        { error: "All required fields must be filled." },
        { status: 400 }
      );
    }

    // Prevent past dates
    const bookingDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (bookingDate < today) {
      return NextResponse.json(
        { error: "Please select a future date." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

    // Insert into Supabase
    const { data, error } = await supabase
      .from("reservations")
      .insert({
        name,
        email,
        phone,
        date,
        time,
        party_size: partySize,
        special_requests: specialRequests || null,
        status: "pending",
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Failed to save reservation. Please try again." },
        { status: 500 }
      );
    }

    const bookingRef = data.id.slice(0, 8).toUpperCase();

    // Send emails via Resend (if configured)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const restaurantEmail = process.env.RESTAURANT_NOTIFICATION_EMAIL || "varadkanade4@gmail.com";

      const emailBody = {
        from: "Himalayan Essence <bookings@himalayan-essence.ie>",
        replyTo: restaurantEmail,
      };

      // Confirmation to customer
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...emailBody,
          to: [email],
          subject: `Booking Request Received — ${bookingRef} | Himalayan Essence`,
          html: `
            <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; background: #101813; color: #f5f0e8; padding: 40px;">
              <h1 style="color: #c9a84c; font-size: 28px; margin: 0 0 8px;">Himalayan Essence</h1>
              <p style="color: #a8a89e; margin: 0 0 32px; font-size: 13px; text-transform: uppercase; letter-spacing: 2px;">Contemporary Indian & Himalayan Cuisine</p>
              <h2 style="font-size: 22px; margin: 0 0 16px;">Booking Request Received</h2>
              <p style="color: #a8a89e; margin: 0 0 24px;">Thank you, ${name}! We've received your reservation request and will confirm shortly.</p>
              <div style="background: #152019; border: 1px solid #c9a84c33; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                <p style="margin: 0 0 8px;"><strong style="color: #c9a84c;">Booking Ref:</strong> #${bookingRef}</p>
                <p style="margin: 0 0 8px;"><strong style="color: #c9a84c;">Date:</strong> ${new Date(date).toLocaleDateString("en-IE", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
                <p style="margin: 0 0 8px;"><strong style="color: #c9a84c;">Time:</strong> ${time}</p>
                <p style="margin: 0;"><strong style="color: #c9a84c;">Party Size:</strong> ${partySize} ${Number(partySize) === 1 ? "guest" : "guests"}</p>
                ${specialRequests ? `<p style="margin: 8px 0 0;"><strong style="color: #c9a84c;">Special Requests:</strong> ${specialRequests}</p>` : ""}
              </div>
              <p style="color: #a8a89e; font-size: 13px; margin: 0;">Unit 4, Liosban Industrial Estate, Tuam Rd, Galway H91 KX6K</p>
            </div>
          `,
        }),
      }).catch(console.error);

      // Notification to restaurant
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...emailBody,
          to: [restaurantEmail],
          subject: `New Reservation Request — ${name}, ${partySize} guests, ${date} at ${time}`,
          html: `
            <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto;">
              <h2>New Reservation Request</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr><td style="padding: 8px; font-weight: bold;">Ref</td><td style="padding: 8px;">#${bookingRef}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold;">Name</td><td style="padding: 8px;">${name}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold;">Email</td><td style="padding: 8px;">${email}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold;">Phone</td><td style="padding: 8px;">${phone}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold;">Date</td><td style="padding: 8px;">${date}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold;">Time</td><td style="padding: 8px;">${time}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold;">Party Size</td><td style="padding: 8px;">${partySize}</td></tr>
                ${specialRequests ? `<tr><td style="padding: 8px; font-weight: bold;">Special Requests</td><td style="padding: 8px;">${specialRequests}</td></tr>` : ""}
              </table>
            </div>
          `,
        }),
      }).catch(console.error);
    }

    return NextResponse.json({ success: true, bookingRef });
  } catch (err) {
    console.error("Reservation API error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
