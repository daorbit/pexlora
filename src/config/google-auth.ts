export const googleAuth = {
  clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "",
  buttonMaxWidth: 400,
  button: {
    type: "standard",
    theme: "outline",
    size: "large",
    text: "continue_with",
    shape: "rectangular",
  } satisfies Omit<GoogleButtonConfiguration, "width">,
};
