import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "mongoose",
    "bcrypt",
    "bcryptjs",
    "@react-email/components",
    "react-email",
    "resend",
  ],
};

export default nextConfig;
