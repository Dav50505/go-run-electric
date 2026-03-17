import { type ContactFormValues, type ServiceType } from "@/lib/schema";

type ContactRequestBody = ContactFormValues;
type ContactValidationResult =
  | { valid: false; error: string }
  | {
      valid: true;
      data: {
        fullName: string;
        phoneNumber: string;
        emailAddress: string;
        serviceType: ServiceType;
        projectDescription: string;
      };
    };

const allowedServiceTypes: readonly ServiceType[] = [
  "Residential",
  "Commercial",
  "Industrial",
  "Not sure",
];

function isContactRequestBody(value: unknown): value is ContactRequestBody {
  if (!value || typeof value !== "object") {
    return false;
  }

  const body = value as Record<string, unknown>;

  return (
    typeof body.fullName === "string" &&
    typeof body.phoneNumber === "string" &&
    typeof body.emailAddress === "string" &&
    typeof body.serviceType === "string" &&
    typeof body.projectDescription === "string"
  );
}

function validateContactRequest(body: ContactRequestBody): ContactValidationResult {
  const fullName = body.fullName.trim();
  const phoneNumber = body.phoneNumber.trim();
  const emailAddress = body.emailAddress.trim();
  const serviceType = body.serviceType;
  const projectDescription = body.projectDescription.trim();

  if (fullName.length < 2) {
    return { valid: false, error: "Full name must be at least 2 characters." };
  }

  if (phoneNumber.replace(/\D/g, "").length < 7) {
    return { valid: false, error: "Phone number is invalid." };
  }

  if (
    emailAddress !== "" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)
  ) {
    return { valid: false, error: "Email address is invalid." };
  }

  if (!allowedServiceTypes.includes(serviceType as ServiceType)) {
    return { valid: false, error: "Service type is invalid." };
  }

  if (projectDescription.length < 10) {
    return {
      valid: false,
      error: "Project description must be at least 10 characters.",
    };
  }

  return {
    valid: true,
    data: {
      fullName,
      phoneNumber,
      emailAddress,
      serviceType: serviceType as ServiceType,
      projectDescription,
    },
  };
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (!isContactRequestBody(body)) {
      return Response.json(
        { success: false, error: "Invalid request body." },
        { status: 400 },
      );
    }

    const validation = validateContactRequest(body);

    if (!validation.valid) {
      return Response.json(
        { success: false, error: validation.error },
        { status: 400 },
      );
    }

    const validatedData = validation.data;

    // TODO: Stan must register at web3forms.com and add his key to .env.local as WEB3FORMS_ACCESS_KEY
    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (!accessKey && process.env.NODE_ENV !== "production") {
      console.log("[contact-form:dev-fallback]", validatedData);

      return Response.json({ success: true, devFallback: true });
    }

    if (!accessKey) {
      return Response.json(
        { success: false, error: "Unable to send estimate request right now." },
        { status: 500 },
      );
    }

    const { fullName, phoneNumber, emailAddress, serviceType, projectDescription } =
      validatedData;

    const messageLines = [
      `Full Name: ${fullName}`,
      `Phone Number: ${phoneNumber}`,
      `Email Address: ${emailAddress || "Not provided"}`,
      `Service Type: ${serviceType}`,
      `Describe your project: ${projectDescription}`,
    ];

    const web3FormsResponse = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: "New Go-Run Electric estimate request",
        from_name: fullName,
        ...(emailAddress ? { replyto: emailAddress } : {}),
        message: messageLines.join("\n"),
      }),
    });

    const web3FormsBody: unknown = await web3FormsResponse.json().catch(() => null);
    const web3FormsSuccess =
      typeof web3FormsBody === "object" &&
      web3FormsBody !== null &&
      "success" in web3FormsBody &&
      web3FormsBody.success === true;

    if (!web3FormsResponse.ok || !web3FormsSuccess) {
      return Response.json(
        { success: false, error: "Unable to send estimate request." },
        { status: 502 },
      );
    }

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { success: false, error: "Unexpected error while sending estimate request." },
      { status: 500 },
    );
  }
}
