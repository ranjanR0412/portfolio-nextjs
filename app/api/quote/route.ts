import { Resend } from "resend";

const allowedServices = [
  "Website Design & Development",
  "Video Editing",
  "Graphic Design",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, phone, services } = body;

    // Validate customer details
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      !Array.isArray(services)
    ) {
      return Response.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (
      !cleanName ||
      cleanName.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      cleanEmail.length > 254 ||
      !/^\+?[0-9 ()-]{7,20}$/.test(cleanPhone) ||
      services.length === 0 ||
      services.length > allowedServices.length ||
      !services.every(
        (service: unknown) =>
          typeof service === "string" &&
          allowedServices.includes(service)
      ) ||
      new Set(services).size !== services.length
    ) {
      return Response.json(
        { error: "Please provide valid customer details and services." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.QUOTE_FROM_EMAIL;
    const to = process.env.QUOTE_TO_EMAIL;

    if (!apiKey || !from || !to) {
      console.error("Quote email configuration is missing.");

      return Response.json(
        { error: "Quote service is unavailable." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from,
      to: [to],

      subject: "New Quotation Request - R-Craft Digital",

      text: [
        "New quotation request received.",
        "",
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Phone: ${cleanPhone}`,
        "",
        "Requested Services:",
        ...services.map((service: string) => `- ${service}`),
      ].join("\n"),
    });

    if (error) {
      console.error("Quote email delivery failed:", error);

      return Response.json(
        { error: "Unable to send quote request." },
        { status: 502 }
      );
    }

    return Response.json(
      {
        success: true,
        message: "Quotation request submitted successfully.",
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Quote request error:", error);

    return Response.json(
      { error: "Unable to process your request." },
      { status: 500 }
    );
  }
}