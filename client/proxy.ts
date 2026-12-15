import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
export const proxy = async (req: NextRequest) => {
  console.log("middleware chala:", req.nextUrl.pathname);
  const token = req.cookies.get("accessToken")?.value;
  const { pathname } = req.nextUrl;
  let isValid = false;
  //   if (!token) return NextResponse.redirect(new URL("/login", req.url));

  //   try {
  //     await jwtVerify(token, new TextEncoder().encode(process.env.ACCESS_TOKEN));
  //     isValid = true;
  //     return NextResponse.next();
  //   } catch (err) {
  //     return NextResponse.redirect(new URL("/login", req.url));
  //   }
  // };
  if (token) {
    try {
      const gg = await jwtVerify(
        token,
        new TextEncoder().encode(
          "273h23jejhhdwidwjgiuqwhdwqoi988nkjhdi68e723ekjhjwnnaaaouuuuu01ejjjj0jwljddj",
        ),
      );
      console.log(gg);
      isValid = true;
    } catch {}
  }
  if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
    if (isValid) return NextResponse.redirect(new URL("/", req.url));
    return NextResponse.next();
  }
  if (!isValid) return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.next();
};

export const config = {
  matcher: ["/", "/home/:path*", "/login", "/register"],
};
// proxy.ts
