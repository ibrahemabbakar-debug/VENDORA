Deno.serve(async (req) => {
  try {
    const body = await req.json();

    console.log("Supabase SMS hook received:", body);

    const termiiApiKey = Deno.env.get("TERMII_API_KEY");

    if (!termiiApiKey) {
      throw new Error("TERMII_API_KEY is not configured");
    }

    const phone = body.user?.phone;
    const otp = body.sms?.otp;

    if (!phone || !otp) {
      throw new Error("Phone number or OTP missing");
    }

    const response = await fetch(
      "https://api.ng.termii.com/api/sms/otp/send",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          api_key: termiiApiKey,
          message_type: "NUMERIC",
          to: phone,
          from: "VENDoRA",
          channel: "generic",
          pin_attempts: 3,
          pin_time_to_live: 10,
          pin_length: 6,
          pin_placeholder: "< 123456 >",
          message_text:
            "Your VENDoRA verification code is < 123456 >. It expires in 10 minutes.",
        }),
      },
    );

    const result = await response.json();

    console.log("Termii response:", result);

    if (!response.ok) {
      throw new Error(
        `Termii request failed: ${JSON.stringify(result)}`
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  } catch (error) {
    console.error("SMS error:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
  }
});