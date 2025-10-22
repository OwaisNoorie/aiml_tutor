export const metadata = { title: "AIML Tutor", description: "Chat-first AI/ML tutor" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{fontFamily:"system-ui", margin:0}}>{children}</body>
    </html>
  );
}
