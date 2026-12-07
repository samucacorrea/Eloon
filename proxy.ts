import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") return NextResponse.next();

  const user = process.env.DOCS_USER;
  const password = process.env.DOCS_PASSWORD;
  const auth = request.headers.get("authorization");

  if (user && password && auth?.startsWith("Basic ")) {
    try {
      const [givenUser, givenPassword] = atob(auth.slice(6)).split(":");
      if (givenUser === user && givenPassword === password) return NextResponse.next();
    } catch {
      // Credenciais inválidas seguem para a resposta protegida.
    }
  }

  return new NextResponse("ELOON Codex — acesso restrito", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="ELOON Codex"' },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
