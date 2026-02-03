const REQUIRED_FIELDS = ["name", "phone", "suburb", "vehicle"];

export async function POST(request) {
  try {
    const data = await request.json();
    const missing = REQUIRED_FIELDS.filter((field) => {
      const value = data?.[field];
      return !value || String(value).trim().length === 0;
    });

    if (missing.length > 0) {
      return Response.json(
        {
          ok: false,
          message: "Please provide your name, phone number, suburb, and vehicle details.",
        },
        { status: 400 }
      );
    }

    return Response.json({
      ok: true,
      message: "Thanks! We’ll call you shortly to confirm your quote.",
    });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        message: "Invalid request. Please try again.",
      },
      { status: 400 }
    );
  }
}
