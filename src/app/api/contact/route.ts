import { NextResponse } from "next/server";

interface ContactPayload {
  nombre?: string;
  correo?: string;
  telefono?: string;
  area?: string;
  mensaje?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Cuerpo de la solicitud inválido." },
      { status: 400 }
    );
  }

  const nombre = (body.nombre ?? "").trim();
  const correo = (body.correo ?? "").trim();
  const telefono = (body.telefono ?? "").trim();
  const area = (body.area ?? "").trim();
  const mensaje = (body.mensaje ?? "").trim();

  const errors: string[] = [];
  if (nombre.length < 2) errors.push("El nombre es obligatorio.");
  if (!EMAIL_RE.test(correo)) errors.push("El correo electrónico no es válido.");
  if (mensaje.length < 10)
    errors.push("El mensaje debe contener al menos 10 caracteres.");
  if (nombre.length > 120) errors.push("El nombre es demasiado extenso.");
  if (correo.length > 160) errors.push("El correo es demasiado extenso.");
  if (telefono.length > 40) errors.push("El teléfono es demasiado extenso.");
  if (mensaje.length > 3000) errors.push("El mensaje es demasiado extenso.");

  if (errors.length > 0) {
    return NextResponse.json(
      { ok: false, error: errors.join(" ") },
      { status: 422 }
    );
  }

  // In a real deployment this would persist to the database and/or send an
  // email notification. For this demo we log a structured record.
  const record = {
    nombre,
    correo,
    telefono,
    area,
    mensaje,
    recibidoEn: new Date().toISOString(),
    ip:
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "desconocida",
  };

  console.log("[contacto] nueva solicitud de consulta:", record);

  return NextResponse.json({
    ok: true,
    message:
      "Hemos recibido su solicitud. Un abogado de nuestro equipo le contactará en un plazo máximo de 24 horas hábiles.",
  });
}
