import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject =
      typeof body.subject === "string" && body.subject.trim().length > 0
        ? body.subject.trim()
        : "Contato via portfólio";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Informe seu nome (mínimo de 2 caracteres)." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Informe um endereço de e-mail válido." },
        { status: 400 }
      );
    }

    if (message.length < 12) {
      return NextResponse.json(
        {
          ok: false,
          error: "Escreva uma mensagem breve (mínimo de 12 caracteres).",
        },
        { status: 400 }
      );
    }

    // Integration hook: connect Resend, Formspree, or SMTP env vars for production email delivery.
    // Log metadata only (avoid storing full personal data in logs).
    console.info("[portfolio-contact]", {
      subject,
      hasMessage: message.length > 0,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Mensagem recebida e validada com sucesso. Obrigado pelo contato — para retorno imediato ou envio de anexos, utilize também marcolinoee@yahoo.com.br.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corpo da requisição inválido." },
      { status: 400 }
    );
  }
}
