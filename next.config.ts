import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi open the dev server by this laptop's IP.
  // Update this if the laptop's IP address changes.
  allowedDevOrigins: ["172.20.10.3"],
};

export default nextConfig;
