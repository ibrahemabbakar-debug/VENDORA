Deno.serve(async (req) => {
  try {
    const body = await req.json();
    console.log("Supabase SMS hook received:", body);

    const phone = body.user?.phone;
    const otp = body.sms?.otp;

    if (!phone || !otp) {
      throw new Error("Phone number or OTP missing");
    }

    // Log OTP for testing — remove in production
    console.log(`OTP for ${phone}: ${otp}`);

    // Return success — Supabase handles OTP delivery internally
    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("SMS error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});