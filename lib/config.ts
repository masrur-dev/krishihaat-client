const config = {
  apiUrl:
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:5000/api",

  authUrl:
    process.env.NEXT_PUBLIC_AUTH_URL ??
    "http://localhost:5000",
};

export default config;



